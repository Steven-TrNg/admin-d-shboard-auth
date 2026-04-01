
import { useState } from 'react';
import { createRoute, redirect, Link, useRouter } from '@tanstack/react-router';
import { Route as rootRoute } from './__root';
import { auth } from '@/src/lib/auth';
import { DashboardLayout } from '@/src/components/layout/DashboardLayout';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { user_info as initialUsers, user_in_group as initialUserInGroup, Group_info as mockGroups } from '@/src/lib/mock-data';
import { UserInfo, UserInGroup, GroupInfo } from '@/src/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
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
import { MoreHorizontal, Plus, Search, UserPlus, Shield, UserX, UserCheck, Key, Trash2, Edit, User, ChevronLeft, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/users',
  component: UsersComponent,
});

function UsersComponent() {
  const router = useRouter();
  const [users, setUsers] = useState<UserInfo[]>(initialUsers);
  const [userInGroups, setUserInGroups] = useState<UserInGroup[]>(initialUserInGroup);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserInfo | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Group management state for the edit modal
  const [selectedAssignedGroups, setSelectedAssignedGroups] = useState<string[]>([]);
  const [selectedAvailableGroups, setSelectedAvailableGroups] = useState<string[]>([]);
  const [tempUserGroups, setTempUserGroups] = useState<string[]>([]);

  const [newUser, setNewUser] = useState<Partial<UserInfo>>({
    username: '',
    discripton: '',
    dept_id: '',
  });

  const filteredUsers = users.filter(user => 
    user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.discripton.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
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
    auth.logActivity('User Creation', `Created new user: ${userToAdd.username}`);
    toast.success('User added successfully');
  };

  const handleEditUser = () => {
    if (!currentUser) return;
    setUsers(users.map(u => u.UUID_USER === currentUser.UUID_USER ? currentUser : u));
    
    // Update group assignments
    const otherUserGroups = userInGroups.filter(ug => ug.UUID_USER !== currentUser.UUID_USER);
    const newUserGroups: UserInGroup[] = tempUserGroups.map((groupId, index) => ({
      UUID: `ug-${currentUser.UUID_USER}-${groupId}-${Date.now()}-${index}`,
      UUID_USER: currentUser.UUID_USER,
      UUID_GROUP: groupId,
      UPDATE_USER: auth.getUser()?.username || 'system',
      UPDATE_TIME: new Date().toISOString()
    }));
    setUserInGroups([...otherUserGroups, ...newUserGroups]);

    setIsEditDialogOpen(false);
    auth.logActivity('User Update', `Updated user details and groups for: ${currentUser.username}`);
    toast.success('User updated successfully');
  };

  const handleDeleteUser = (id: string) => {
    const userToDelete = users.find(u => u.UUID_USER === id);
    setUsers(users.filter(u => u.UUID_USER !== id));
    setUserInGroups(userInGroups.filter(ug => ug.UUID_USER !== id));
    if (userToDelete) {
      auth.logActivity('User Deletion', `Deleted user: ${userToDelete.username}`);
    }
    toast.success('User deleted successfully');
  };

  const getUserGroups = (userId: string) => {
    return userInGroups
      .filter(ug => ug.UUID_USER === userId)
      .map(ug => {
        const group = mockGroups.find(g => g.UUID_GROUP === ug.UUID_GROUP);
        return group?.group_name || 'Unknown';
      });
  };

  const openEditDialog = (user: UserInfo) => {
    setCurrentUser(user);
    const currentGroups = userInGroups
      .filter(ug => ug.UUID_USER === user.UUID_USER)
      .map(ug => ug.UUID_GROUP);
    setTempUserGroups(currentGroups);
    setSelectedAssignedGroups([]);
    setSelectedAvailableGroups([]);
    setIsEditDialogOpen(true);
  };

  const moveGroupsToAvailable = () => {
    setTempUserGroups(prev => prev.filter(id => !selectedAssignedGroups.includes(id)));
    setSelectedAssignedGroups([]);
  };

  const moveGroupsToAssigned = () => {
    setTempUserGroups(prev => [...prev, ...selectedAvailableGroups]);
    setSelectedAvailableGroups([]);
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
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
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
              {paginatedUsers.length > 0 ? (
                paginatedUsers.map((user) => (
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
                            <DropdownMenuItem onClick={() => router.navigate({ to: '/users/$userId', params: { userId: user.UUID_USER } })}>
                              <User className="mr-2 h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => openEditDialog(user)}>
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

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-2 py-4">
            <div className="text-sm text-muted-foreground">
              Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredUsers.length)} of {filteredUsers.length} users
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Previous
              </Button>
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "outline"}
                    size="sm"
                    className="w-8 h-8 p-0"
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </Button>
                ))}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
              >
                Next
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Edit User Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
            <DialogDescription>
              Update user information and group assignments.
            </DialogDescription>
          </DialogHeader>
          {currentUser && (
            <div className="grid gap-6 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="edit-username">Username</Label>
                  <Input 
                    id="edit-username" 
                    value={currentUser.username}
                    onChange={(e) => currentUser && setCurrentUser({...currentUser, username: e.target.value})}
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
                <div className="grid gap-2 col-span-2">
                  <Label htmlFor="edit-discripton">Description</Label>
                  <Input 
                    id="edit-discripton" 
                    value={currentUser.discripton}
                    onChange={(e) => currentUser && setCurrentUser({...currentUser, discripton: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label>Group Management</Label>
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
                  {/* Assigned Groups */}
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-muted-foreground uppercase">Assigned Groups</p>
                    <div className="border rounded-md">
                      <ScrollArea className="h-48">
                        <div className="p-1">
                          {mockGroups.filter(g => tempUserGroups.includes(g.UUID_GROUP)).map(group => (
                            <div 
                              key={group.UUID_GROUP}
                              className={`px-2 py-1.5 text-sm rounded-sm cursor-pointer transition-colors ${
                                selectedAssignedGroups.includes(group.UUID_GROUP) 
                                  ? 'bg-primary text-primary-foreground' 
                                  : 'hover:bg-accent'
                              }`}
                              onClick={() => {
                                setSelectedAssignedGroups(prev => 
                                  prev.includes(group.UUID_GROUP) 
                                    ? prev.filter(id => id !== group.UUID_GROUP) 
                                    : [...prev, group.UUID_GROUP]
                                );
                              }}
                            >
                              {group.group_name}
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                    </div>
                  </div>

                  {/* Transfer Buttons */}
                  <div className="flex flex-col gap-2">
                    <Button 
                      variant="outline" 
                      size="icon" 
                      onClick={moveGroupsToAvailable}
                      disabled={selectedAssignedGroups.length === 0}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="icon" 
                      onClick={moveGroupsToAssigned}
                      disabled={selectedAvailableGroups.length === 0}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Available Groups */}
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-muted-foreground uppercase">Available Groups</p>
                    <div className="border rounded-md">
                      <ScrollArea className="h-48">
                        <div className="p-1">
                          {mockGroups.filter(g => !tempUserGroups.includes(g.UUID_GROUP)).map(group => (
                            <div 
                              key={group.UUID_GROUP}
                              className={`px-2 py-1.5 text-sm rounded-sm cursor-pointer transition-colors ${
                                selectedAvailableGroups.includes(group.UUID_GROUP) 
                                  ? 'bg-primary text-primary-foreground' 
                                  : 'hover:bg-accent'
                              }`}
                              onClick={() => {
                                setSelectedAvailableGroups(prev => 
                                  prev.includes(group.UUID_GROUP) 
                                    ? prev.filter(id => id !== group.UUID_GROUP) 
                                    : [...prev, group.UUID_GROUP]
                                );
                              }}
                            >
                              {group.group_name}
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                    </div>
                  </div>
                </div>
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
