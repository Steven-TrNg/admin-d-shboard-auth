import * as React from 'react';
import { createRoute, redirect } from '@tanstack/react-router';
import { Route as rootRoute } from '../__root';
import { auth } from '@/src/lib/auth';
import { DashboardLayout } from '@/src/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, User } from 'lucide-react';

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/test/jdoe',
  beforeLoad: () => {
    if (!auth.isAuthenticated()) throw redirect({ to: '/login' });
  },
  component: TestJdoeComponent,
});

function TestJdoeComponent() {
  const user = auth.getUser();
  const isJdoe = user?.username === 'jdoe';

  return (
    <DashboardLayout title="Test Jdoe Page">
      <div className="space-y-6">
        <Card className={isJdoe ? "border-primary" : "border-destructive"}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Jdoe Access Verification
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <div className={`h-12 w-12 rounded-full flex items-center justify-center ${isJdoe ? 'bg-primary/10 text-primary' : 'bg-destructive/10 text-destructive'}`}>
                <User className="h-6 w-6" />
              </div>
              <div>
                <p className="font-bold">Current User: {user?.username}</p>
                <p className="text-sm text-muted-foreground">Groups: {user?.groups?.join(', ') || 'No groups'}</p>
              </div>
            </div>
            
            <div className={`p-4 rounded-lg border ${isJdoe ? 'bg-primary/5 border-primary/20' : 'bg-destructive/5 border-destructive/20'}`}>
              {isJdoe ? (
                <p className="text-primary font-medium">✅ ACCESS GRANTED: You are logged in as jdoe.</p>
              ) : (
                <p className="text-destructive font-medium">❌ ACCESS DENIED: You are not logged in as jdoe.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
