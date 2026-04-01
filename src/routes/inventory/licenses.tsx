
import { createRoute, redirect } from '@tanstack/react-router';
import { Route as rootRoute } from '../__root';
import { auth } from '@/src/lib/auth';
import { DashboardLayout } from '@/src/components/layout/DashboardLayout';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { mockLicenses } from '@/src/lib/mock-data';

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/inventory/licenses',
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
  component: LicensesComponent,
});

function LicensesComponent() {
  return (
    <DashboardLayout title="Licenses Inventory">
      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>License Name</TableHead>
              <TableHead>License Key</TableHead>
              <TableHead>Expiry Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockLicenses.map((license) => (
              <TableRow key={license.id}>
                <TableCell className="font-medium">{license.name}</TableCell>
                <TableCell className="font-mono text-xs">{license.key}</TableCell>
                <TableCell>{license.expiry}</TableCell>
                <TableCell>
                  <Badge variant={license.status === 'active' ? 'default' : license.status === 'expired' ? 'destructive' : 'secondary'}>
                    {license.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </DashboardLayout>
  );
}
