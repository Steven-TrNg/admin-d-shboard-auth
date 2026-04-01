import { createRoute, redirect } from '@tanstack/react-router';
import { Route as rootRoute } from './__root';
import { auth } from '@/src/lib/auth';
import { DashboardLayout } from '@/src/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/editor',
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
  component: EditorComponent,
});

function EditorComponent() {
  return (
    <DashboardLayout title="Code Editor">
      <Card>
        <CardHeader>
          <CardTitle>Editor</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Advanced code editing tools.</p>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
