import { createRoute, redirect } from '@tanstack/react-router';
import { Route as rootRoute } from './__root';
import { auth } from '@/src/lib/auth';
import { DashboardLayout } from '@/src/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/recruitment',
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
  component: RecruitmentComponent,
});

function RecruitmentComponent() {
  return (
    <DashboardLayout title="Recruitment">
      <Card>
        <CardHeader>
          <CardTitle>Recruitment</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Manage job openings and candidates.</p>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}
