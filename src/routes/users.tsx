
import { useState } from 'react';
import { createRoute, redirect } from '@tanstack/react-router';
import { Route as rootRoute } from './__root';
import { auth } from '@/src/lib/auth';
import { DashboardLayout } from '@/src/components/layout/DashboardLayout';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { user_info as initialUsers, user_in_group as mockUserInGroup, Group_info as mockGroups } from '@/src/lib/mock-data';
import { UserInfo, UserInGroup } from '@/src/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuGroup, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { MoreHorizontal, Plus, Search, UserPlus, Shield, UserX, UserCheck, Key, Trash2, Edit } from 'lucide-react';
import { toast } from 'sonner';

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/users',
  beforeLoad: ({ location }) => {
    if (!auth.isAuthenticated()) {
      throw redirect({
        to: '/login',
        search: {
          // @ts-ignore
          redirect: location.href,
        },
      });
    }

    if (!auth.isInGroup('Admins')) {
      throw redirect({
        to: '/',
      });
    }
  },
  component: UsersComponent,
});

function UsersComponent() {
  const [users, setUsers] = useState<UserInfo[]>(initialUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserInfo | null>(null);
  const [newUser, setNewUser] = useState<Partial<UserInfo>>({
    username: '',
    discripton: '',
    dept_id: '',
  });

  const filteredUsers = users.filter(user => 
    user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.discripton.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddUser = () => {
    if (!newUser.username) {
      toast.error('Please fill in all required fields');
      return;
    }
    const userToAdd: UserInfo = {
      UUID_USER: `u${users.length + 1}`,
      username: newUser.username,
      password: 'password123',
      discripton: newUser.discripton || '',
      dept_id: newUser.dept_id || 'd1',
      UPDATE_USER: auth.getUser()?.username || 'system',
      UPDATE_TIME: new Date().toISOString(),
    };
    setUsers([...users, userToAdd]);
    setIsAddDialogOpen(false);
    setNewUser({ username: '', discripton: '', dept_id: '' });
    toast.success('User added successfully');
  };

  const handleEditUser = () => {
    if (!currentUser) return;
    setUsers(users.map(u => u.UUID_USER === currentUser.UUID_USER ? currentUser : u));
    setIsEditDialogOpen(false);
    toast.success('User updated successfully');
  };

  const handleDeleteUser = (id: string) => {
    setUsers(users.filter(u => u.UUID_USER !== id));
    toast.success('User deleted successfully');
  };

  const getUserGroups = (userId: string) => {
    return mockUserInGroup
      .filter(ug => ug.UUID_USER === userId)
      .map(ug => {
        const group = mockGroups.find(g => g.UUID_GROUP === ug.UUID_GROUP);
        return group?.group_name || 'Unknown';
      });
  };

  return (
    <DashboardLayout title="Users Management">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search users..."
              className="pl-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger render={<Button className="gap-2" />}>
              <UserPlus className="h-4 w-4" />
              Add User
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New User</DialogTitle>
                <DialogDescription>
                  Create a new user account.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="username">Username</Label>
                  <Input 
                    id="username" 
                    placeholder="jdoe" 
                    value={newUser.username || ""} 
                    onChange={(e) => setNewUser({...newUser, username: e.target.value})}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="discripton">Description</Label>
                  <Input 
                    id="discripton" 
                    placeholder="Developer" 
                    value={newUser.discripton || ""} 
                    onChange={(e) => setNewUser({...newUser, discripton: e.target.value})}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="dept_id">Department ID</Label>
                  <Input 
                    id="dept_id" 
                    placeholder="d1" 
                    value={newUser.dept_id || ""} 
                    onChange={(e) => setNewUser({...newUser, dept_id: e.target.value})}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleAddUser}>Create User</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="rounded-md border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Username</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Groups</TableHead>
                <TableHead>Last Updated</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <TableRow key={user.UUID_USER}>
                    <TableCell className="font-medium">{user.username}</TableCell>
                    <TableCell>{user.discripton}</TableCell>
                    <TableCell>{user.dept_id}</TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {getUserGroups(user.UUID_USER).map(group => (
                          <Badge key={group} variant="secondary">
                            {group}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{user.UPDATE_TIME}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger render={
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Open menu</span>
                          </Button>
                        } />
                        <DropdownMenuContent align="end">
                          <DropdownMenuGroup>
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => {
                              setCurrentUser(user);
                              setIsEditDialogOpen(true);
                            }}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => toast.success(`Password reset link sent to ${user.username}`)}>
                              <Key className="mr-2 h-4 w-4" />
                              Reset Password
                            </DropdownMenuItem>
                          </DropdownMenuGroup>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem 
                            className="text-destructive focus:text-destructive"
                            onClick={() => handleDeleteUser(user.UUID_USER)}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete User
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center">
                    No users found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Edit User Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
            <DialogDescription>
              Update user information.
            </DialogDescription>
          </DialogHeader>
          {currentUser && (
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-username">Username</Label>
                <Input 
                  id="edit-username" 
                  value={currentUser.username}
                  onChange={(e) => currentUser && setCurrentUser({...currentUser, username: e.target.value})}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-discripton">Description</Label>
                <Input 
                  id="edit-discripton" 
                  value={currentUser.discripton}
                  onChange={(e) => currentUser && setCurrentUser({...currentUser, discripton: e.target.value})}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-dept">Department ID</Label>
                <Input 
                  id="edit-dept" 
                  value={currentUser.dept_id}
                  onChange={(e) => currentUser && setCurrentUser({...currentUser, dept_id: e.target.value})}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleEditUser}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
