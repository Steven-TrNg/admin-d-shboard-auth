
import * as React from 'react';
import { createRoute, redirect } from '@tanstack/react-router';
import { Route as rootRoute } from './__root';
import { auth } from '@/src/lib/auth';
import { DashboardLayout } from '@/src/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, User, Shield, LayoutGrid, ExternalLink, Plus, Trash2 } from 'lucide-react';
import { user_info as mockUsers, user_in_group as mockUserInGroup, Group_info as mockGroups, app_info as mockApps, Group_app as mockGroupApp } from '@/src/lib/mock-data';
import { UserInfo, AppInfo, UserInGroup } from '@/src/types';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: DashboardComponent,
});

function DashboardComponent() {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedUser, setSelectedUser] = React.useState<UserInfo | null>(null);
  const [userGroups, setUserGroups] = React.useState<UserInGroup[]>([]);
  const [selectedGroupToAdd, setSelectedGroupToAdd] = React.useState<string>('');

  const handleSearch = () => {
    const user = mockUsers.find(
      (u) => u.username.toLowerCase() === searchQuery.toLowerCase() || u.UUID_USER === searchQuery
    );
    if (user) {
      setSelectedUser(user);
      const groups = mockUserInGroup.filter((ug) => ug.UUID_USER === user.UUID_USER);
      setUserGroups(groups);
    } else {
      setSelectedUser(null);
      setUserGroups([]);
    }
  };

  const handleAddGroup = () => {
    if (!selectedUser || !selectedGroupToAdd) return;
    
    // Check if already in group
    if (userGroups.some(ug => ug.UUID_GROUP === selectedGroupToAdd)) return;

    const newMembership: UserInGroup = {
      UUID: `ug-${Math.random().toString(36).substr(2, 9)}`,
      UUID_USER: selectedUser.UUID_USER,
      UUID_GROUP: selectedGroupToAdd,
      UPDATE_USER: auth.getUser()?.username || 'system',
      UPDATE_TIME: new Date().toISOString(),
    };

    // In a real app, we'd call an API. Here we update local state and mock data
    setUserGroups([...userGroups, newMembership]);
    mockUserInGroup.push(newMembership);
    setSelectedGroupToAdd('');
  };

  const handleRemoveGroup = (membershipId: string) => {
    setUserGroups(userGroups.filter(ug => ug.UUID !== membershipId));
    const index = mockUserInGroup.findIndex(ug => ug.UUID === membershipId);
    if (index !== -1) mockUserInGroup.splice(index, 1);
  };

  const getUserApps = (userId: string) => {
    const userGroupIds = mockUserInGroup
      .filter((ug) => ug.UUID_USER === userId)
      .map((ug) => ug.UUID_GROUP);

    const appIds = mockGroupApp
      .filter((ga) => userGroupIds.includes(ga.UUID_GROUP))
      .map((ga) => ga.UUID_app);

    const uniqueAppIds = Array.from(new Set(appIds));
    const userApps = mockApps.filter((app) => uniqueAppIds.includes(app.UUID_APP) && app.is_active !== false);

    // Deduplicate by app_route (link)
    const uniqueRoutes = new Set<string>();
    const deduplicatedApps: AppInfo[] = [];
    userApps.forEach((app) => {
      if (!uniqueRoutes.has(app.app_route)) {
        uniqueRoutes.add(app.app_route);
        deduplicatedApps.push(app);
      }
    });

    const groupedApps: Record<string, AppInfo[]> = {};
    deduplicatedApps.forEach((app) => {
      if (!groupedApps[app.app_class]) {
        groupedApps[app.app_class] = [];
      }
      groupedApps[app.app_class].push(app);
    });

    return groupedApps;
  };

  const groupedApps = selectedUser ? getUserApps(selectedUser.UUID_USER) : null;

  return (
    <DashboardLayout title="User Access Management">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Search User</CardTitle>
            <CardDescription>Enter username or UUID to view and manage application access</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by username (e.g., admin, jdoe, asmith)..."
                  className="pl-8"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
              <Button onClick={handleSearch}>Search</Button>
            </div>
          </CardContent>
        </Card>

        {selectedUser && (
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="md:col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  User Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Username</label>
                  <p className="text-lg font-semibold">{selectedUser.username}</p>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Description</label>
                  <p className="text-sm">{selectedUser.discripton}</p>
                </div>
                
                <div className="pt-4 border-t space-y-4">
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Manage Groups</label>
                  
                  <div className="flex gap-2">
                    <Select value={selectedGroupToAdd} onValueChange={(val) => setSelectedGroupToAdd(val || '')}>
                      <SelectTrigger className="flex-1">
                        <SelectValue placeholder="Add to group..." />
                      </SelectTrigger>
                      <SelectContent>
                        {mockGroups.map(g => (
                          <SelectItem key={g.UUID_GROUP} value={g.UUID_GROUP}>
                            {g.group_name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button size="icon" onClick={handleAddGroup} disabled={!selectedGroupToAdd}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="space-y-2">
                    {userGroups.map((ug) => {
                      const group = mockGroups.find((g) => g.UUID_GROUP === ug.UUID_GROUP);
                      return (
                        <div key={ug.UUID} className="flex items-center justify-between p-2 bg-secondary rounded-md text-sm">
                          <div className="flex items-center gap-2">
                            <Shield className="h-3 w-3" />
                            {group?.group_name}
                          </div>
                          <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive" onClick={() => handleRemoveGroup(ug.UUID)}>
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="md:col-span-2 space-y-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <LayoutGrid className="h-5 w-5" />
                Accessible Applications
              </h3>
              
              {groupedApps && Object.keys(groupedApps).length > 0 ? (
                Object.entries(groupedApps).map(([appClass, apps]) => (
                  <div key={appClass} className="space-y-3">
                    <h4 className="text-sm font-bold text-muted-foreground uppercase tracking-widest border-b pb-1">
                      {appClass}
                    </h4>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {apps.map((app) => (
                        <Card key={app.UUID_APP} className="hover:bg-accent/50 transition-colors cursor-pointer group">
                          <CardContent className="p-4 flex items-center justify-between">
                            <div className="space-y-1">
                              <p className="font-medium group-hover:text-primary transition-colors">{app.App_name}</p>
                              <p className="text-xs text-muted-foreground font-mono">{app.app_route}</p>
                            </div>
                            <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-12 text-center border-2 border-dashed rounded-lg">
                  <p className="text-muted-foreground">No applications found for this user.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {!selectedUser && searchQuery && (
          <div className="py-12 text-center">
            <p className="text-muted-foreground">No user found matching "{searchQuery}"</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}


