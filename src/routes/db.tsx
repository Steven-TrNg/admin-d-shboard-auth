import { createRoute, redirect } from '@tanstack/react-router';
import { Route as rootRoute } from './__root';
import { auth } from '@/src/lib/auth';
import { DashboardLayout } from '@/src/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/db',
  beforeLoad: ({ location }) => {
    if (!auth.isAuthenticated()) {
      throw redirect({
        // @ts-ignore
        to: '/login',
        search: {
          redirect: location.href,
        },
      });
    }
  },
  component: DBComponent,
});

function DBComponent() {
  return (
    <DashboardLayout title="Database Explorer">
      <Card>
        <CardHeader>
          <CardTitle>Database</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Explore and manage database tables.</p>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
