import * as React from 'react';
import { createRoute, redirect } from '@tanstack/react-router';
import { Route as rootRoute } from '../__root';
import { auth } from '@/src/lib/auth';
import { DashboardLayout } from '@/src/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, User } from 'lucide-react';

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/test/admin',
  beforeLoad: () => {
    if (!auth.isAuthenticated()) throw redirect({ to: '/login' });
  },
  component: TestAdminComponent,
});

function TestAdminComponent() {
  const user = auth.getUser();
  const isAdmin = auth.isInGroup('Admins');

  return (
    <DashboardLayout title="Test Admin Page">
      <div className="space-y-6">
        <Card className={isAdmin ? "border-primary" : "border-destructive"}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Admin Access Verification
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <div className={`h-12 w-12 rounded-full flex items-center justify-center ${isAdmin ? 'bg-primary/10 text-primary' : 'bg-destructive/10 text-destructive'}`}>
                <User className="h-6 w-6" />
              </div>
              <div>
                <p className="font-bold">Current User: {user?.username}</p>
                <p className="text-sm text-muted-foreground">Groups: {user?.groups?.join(', ') || 'No groups'}</p>
              </div>
            </div>
            
            <div className={`p-4 rounded-lg border ${isAdmin ? 'bg-primary/5 border-primary/20' : 'bg-destructive/5 border-destructive/20'}`}>
              {isAdmin ? (
                <p className="text-primary font-medium">✅ ACCESS GRANTED: You are in the Admins group.</p>
              ) : (
                <p className="text-destructive font-medium">❌ ACCESS DENIED: You are not in the Admins group.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
