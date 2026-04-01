import { createRoute, redirect } from '@tanstack/react-router';
import { Route as rootRoute } from './__root';
import { auth } from '@/src/lib/auth';
import { DashboardLayout } from '@/src/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/logs',
  beforeLoad: ({ location }) => {
    if (!auth.isAuthenticated()) {
      throw redirect({
        to: '/login',
        search: {
          redirect: location.href,
        },
      });
    }
  },
  component: LogsComponent,
});

function LogsComponent() {
  return (
    <DashboardLayout title="Logs Viewer">
      <Card>
        <CardHeader>
          <CardTitle>System Logs</CardTitle>
        </CardHeader>
        <CardContent>
          <p>View system activity and error logs.</p>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
