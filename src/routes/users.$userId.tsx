
import { useState, useMemo, useEffect } from 'react';
import { createRoute, redirect, Link } from '@tanstack/react-router';
import { Route as rootRoute } from './__root';
import { auth } from '@/src/lib/auth';
import { DashboardLayout } from '@/src/components/layout/DashboardLayout';
import { 
  user_info as mockUsers, 
  user_in_group as mockUserInGroup, 
  Group_info as mockGroups, 
  app_info as mockApps, 
  Group_app as mockGroupApp 
} from '@/src/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { 
  User, 
  Shield, 
  LayoutGrid, 
  ArrowLeft, 
  Edit, 
  Calendar, 
  Hash, 
  Building2,
  ExternalLink
} from 'lucide-react';
import { toast } from 'sonner';
import { UserInfo, AppInfo } from '@/src/types';

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/users/$userId',
  beforeLoad: ({ location }) => {
    if (!auth.isAuthenticated()) {
      throw redirect({
        // @ts-ignore
        to: '/login',
        search: {
          // @ts-ignore
          redirect: location.href,
        },
      });
    }
  },
  component: UserDetailsComponent,
});

function UserDetailsComponent() {
  const { userId } = Route.useParams();
  const [users, setUsers] = useState<UserInfo[]>(mockUsers);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  
  const user = useMemo(() => users.find(u => u.UUID_USER === userId), [users, userId]);

  const [editForm, setEditForm] = useState<Partial<UserInfo>>({
    username: '',
    discripton: '',
    dept_id: '',
  });

  useEffect(() => {
    if (user) {
      setEditForm({
        username: user.username,
        discripton: user.discripton,
        dept_id: user.dept_id,
      });
    }
  }, [user]);

  if (!user) {
    return (
      <DashboardLayout title="User Not Found">
        <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
          <p className="text-muted-foreground text-lg">The user you are looking for does not exist.</p>
          <Link to="/users">
            <Button variant="outline" className="gap-2">
              <ArrowLeft className="h-4 w-4" /> Back to Users
            </Button>
          </Link>
        </div>
      </DashboardLayout>
    );
  }

  const userGroups = mockUserInGroup
    .filter(ug => ug.UUID_USER === user.UUID_USER)
    .map(ug => mockGroups.find(g => g.UUID_GROUP === ug.UUID_GROUP))
    .filter(Boolean);

  const userApps = useMemo(() => {
    const groupIds = userGroups.map(g => g?.UUID_GROUP);
    const appIds = mockGroupApp
      .filter(ga => groupIds.includes(ga.UUID_GROUP))
      .map(ga => ga.UUID_app);
    
    const uniqueAppIds = Array.from(new Set(appIds));
    const apps = mockApps.filter(app => uniqueAppIds.includes(app.UUID_APP));

    const grouped: Record<string, AppInfo[]> = {};
    apps.forEach(app => {
      if (!grouped[app.app_class]) grouped[app.app_class] = [];
      grouped[app.app_class].push(app);
    });
    return grouped;
  }, [userGroups]);

  const handleEditSubmit = () => {
    const updatedUsers = users.map(u => 
      u.UUID_USER === userId 
        ? { ...u, ...editForm, UPDATE_TIME: new Date().toISOString(), UPDATE_USER: auth.getUser()?.username || 'system' } 
        : u
    );
    setUsers(updatedUsers);
    setIsEditDialogOpen(false);
    if (user) {
      auth.logActivity('User Update', `Updated user details for: ${user.username} via details page`);
    }
    toast.success('User details updated successfully');
  };

  return (
    <DashboardLayout title={`User Details: ${user.username}`}>
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <Link to="/users">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" /> Back to Users
            </Button>
          </Link>
          <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
            <DialogTrigger render={<Button className="gap-2" />}>
              <Edit className="h-4 w-4" /> Edit User
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit User Details</DialogTitle>
                <DialogDescription>
                  Update the user's description and department information.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="username">Username (Read-only)</Label>
                  <Input 
                    id="username" 
                    value={user.username} 
                    disabled
                    className="bg-muted"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="description">Description</Label>
                  <Input 
                    id="description" 
                    value={editForm.discripton} 
                    onChange={(e) => setEditForm({ ...editForm, discripton: e.target.value })} 
                    placeholder="Enter user description"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="dept">Department ID</Label>
                  <Input 
                    id="dept" 
                    value={editForm.dept_id} 
                    onChange={(e) => setEditForm({ ...editForm, dept_id: e.target.value })} 
                    placeholder="Enter department ID"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleEditSubmit}>Save Changes</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* User Info Card */}
          <Card className="md:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-primary" />
                Profile Info
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <Hash className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase">UUID</p>
                  <p className="text-sm font-mono">{user.UUID_USER}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <Building2 className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase">Department</p>
                  <p className="text-sm">{user.dept_id}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase">Last Updated</p>
                  <p className="text-sm">{user.UPDATE_TIME}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <User className="h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase">Updated By</p>
                  <p className="text-sm">{user.UPDATE_USER}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Groups and Apps */}
          <div className="md:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  Assigned Groups
                </CardTitle>
                <CardDescription>Groups this user belongs to</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {userGroups.length > 0 ? (
                    userGroups.map(group => (
                      <Badge key={group?.UUID_GROUP} variant="secondary" className="px-3 py-1 text-sm">
                        {group?.group_name}
                      </Badge>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground italic">No groups assigned</p>
                  )}
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2 px-1">
                <LayoutGrid className="h-5 w-5 text-primary" />
                Application Access
              </h3>
              
              {Object.keys(userApps).length > 0 ? (
                Object.entries(userApps).map(([category, apps]) => (
                  <div key={category} className="space-y-3">
                    <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest px-1">
                      {category}
                    </h4>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {apps.map(app => (
                        <Card key={app.UUID_APP} className="hover:bg-accent/50 transition-colors">
                          <CardContent className="p-4 flex items-center justify-between">
                            <div className="space-y-1">
                              <p className="font-medium text-sm">{app.App_name}</p>
                              <p className="text-xs text-muted-foreground font-mono">{app.app_route}</p>
                            </div>
                            <ExternalLink className="h-4 w-4 text-muted-foreground" />
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center border-2 border-dashed rounded-xl">
                  <p className="text-muted-foreground">This user has no application access.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
