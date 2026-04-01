import * as React from 'react';
import { createRoute, redirect } from '@tanstack/react-router';
import { Route as rootRoute } from './__root';
import { auth } from '@/src/lib/auth';
import { DashboardLayout } from '@/src/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Plus, LayoutGrid, Users } from 'lucide-react';
import { app_info as mockApps, Group_info as mockGroups } from '@/src/lib/mock-data';
import { AppInfo, GroupInfo } from '@/src/types';

import { toast } from 'sonner';

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin-tools',
  beforeLoad: () => {
    if (!auth.isAuthenticated() || !auth.isInGroup('Admins')) {
      // @ts-ignore
      throw redirect({ to: '/' });
    }
  },
  component: AdminToolsComponent,
});

function AdminToolsComponent() {
  const [newAppName, setNewAppName] = React.useState('');
  const [newAppRoute, setNewAppRoute] = React.useState('');
  const [newAppClass, setNewAppClass] = React.useState('');

  const [newGroupName, setNewGroupName] = React.useState('');
  const [newGroupDesc, setNewGroupDesc] = React.useState('');

  const handleAddApp = (e: React.FormEvent) => {
    e.preventDefault();
    const newApp: AppInfo = {
      UUID_APP: `a-${Math.random().toString(36).substr(2, 9)}`,
      App_name: newAppName,
      app_route: newAppRoute,
      app_class: newAppClass,
    };
    mockApps.push(newApp);
    setNewAppName('');
    setNewAppRoute('');
    setNewAppClass('');
    toast.success('App added successfully!');
  };

  const handleAddGroup = (e: React.FormEvent) => {
    e.preventDefault();
    const newGroup: GroupInfo = {
      UUID_GROUP: `g-${Math.random().toString(36).substr(2, 9)}`,
      group_name: newGroupName,
      discripton: newGroupDesc,
      UPDATE_USER: auth.getUser()?.username || 'system',
      UPDATE_TIME: new Date().toISOString(),
    };
    mockGroups.push(newGroup);
    setNewGroupName('');
    setNewGroupDesc('');
    toast.success('Group added successfully!');
  };

  return (
    <DashboardLayout title="Admin Tools">
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LayoutGrid className="h-5 w-5" />
              Add New Application
            </CardTitle>
            <CardDescription>Create a new application entry in the system</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddApp} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="appName">App Name</Label>
                <Input id="appName" value={newAppName} onChange={(e) => setNewAppName(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="appRoute">App Route</Label>
                <Input id="appRoute" value={newAppRoute} onChange={(e) => setNewAppRoute(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="appClass">App Class (Group)</Label>
                <Input id="appClass" value={newAppClass} onChange={(e) => setNewAppClass(e.target.value)} required />
              </div>
              <Button type="submit" className="w-full">
                <Plus className="mr-2 h-4 w-4" /> Add App
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Add New Group
            </CardTitle>
            <CardDescription>Create a new user group</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddGroup} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="groupName">Group Name</Label>
                <Input id="groupName" value={newGroupName} onChange={(e) => setNewGroupName(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="groupDesc">Description</Label>
                <Input id="groupDesc" value={newGroupDesc} onChange={(e) => setNewGroupDesc(e.target.value)} required />
              </div>
              <Button type="submit" className="w-full">
                <Plus className="mr-2 h-4 w-4" /> Add Group
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
