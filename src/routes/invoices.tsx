
import { createRoute, redirect } from '@tanstack/react-router';
import { Route as rootRoute } from './__root';
import { auth } from '@/src/lib/auth';
import { DashboardLayout } from '@/src/components/layout/DashboardLayout';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { FileText, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/invoices',
  beforeLoad: ({ location }) => {
    if (!auth.isAuthenticated()) {
      throw redirect({
        to: '/login',
        search: {
          // @ts-ignore
          redirect: location.href,
        },
      });
    }

    const user = auth.getUser();
    // user and admin can see link and access link, user1 can't
    if (user?.role === 'user1') {
      throw redirect({
        to: '/',
      });
    }
  },
  component: InvoicesComponent,
});

const mockInvoices = [
  { id: 'INV-001', customer: 'Alice Johnson', amount: '$1,200.00', status: 'paid', date: '2024-03-20' },
  { id: 'INV-002', customer: 'Bob Smith', amount: '$850.00', status: 'pending', date: '2024-03-21' },
  { id: 'INV-003', customer: 'Charlie Brown', amount: '$2,400.00', status: 'overdue', date: '2024-03-15' },
  { id: 'INV-004', customer: 'Diana Ross', amount: '$450.00', status: 'paid', date: '2024-03-22' },
  { id: 'INV-005', customer: 'Edward Norton', amount: '$1,100.00', status: 'pending', date: '2024-03-23' },
];

type SortKey = 'id' | 'customer' | 'amount' | 'status' | 'date';
type SortDirection = 'asc' | 'desc' | null;

function InvoicesComponent() {
  const [selectedInvoice, setSelectedInvoice] = useState<typeof mockInvoices[0] | null>(null);
  const [sortConfig, setSortConfig] = useState<{ key: SortKey; direction: SortDirection }>({
    key: 'date',
    direction: 'desc',
  });

  const handleSort = (key: SortKey) => {
    let direction: SortDirection = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    } else if (sortConfig.key === key && sortConfig.direction === 'desc') {
      direction = null;
    }
    setSortConfig({ key, direction });
  };

  const sortedInvoices = useMemo(() => {
    if (!sortConfig.direction) return mockInvoices;

    return [...mockInvoices].sort((a, b) => {
      let aValue: any = a[sortConfig.key];
      let bValue: any = b[sortConfig.key];

      // Special handling for amount string to sort numerically
      if (sortConfig.key === 'amount') {
        aValue = parseFloat(a.amount.replace(/[^0-9.-]+/g, ''));
        bValue = parseFloat(b.amount.replace(/[^0-9.-]+/g, ''));
      }

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [sortConfig]);

  const SortIcon = ({ column }: { column: SortKey }) => {
    if (sortConfig.key !== column || !sortConfig.direction) {
      return <ArrowUpDown className="ml-2 h-4 w-4" />;
    }
    return sortConfig.direction === 'asc' ? (
      <ArrowUp className="ml-2 h-4 w-4" />
    ) : (
      <ArrowDown className="ml-2 h-4 w-4" />
    );
  };

  return (
    <DashboardLayout title="Invoices">
      <div className="rounded-md border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => handleSort('id')}
                  className="hover:bg-transparent p-0 font-semibold"
                >
                  Invoice ID
                  <SortIcon column="id" />
                </Button>
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => handleSort('customer')}
                  className="hover:bg-transparent p-0 font-semibold"
                >
                  Customer
                  <SortIcon column="customer" />
                </Button>
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => handleSort('amount')}
                  className="hover:bg-transparent p-0 font-semibold"
                >
                  Amount
                  <SortIcon column="amount" />
                </Button>
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => handleSort('status')}
                  className="hover:bg-transparent p-0 font-semibold"
                >
                  Status
                  <SortIcon column="status" />
                </Button>
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  onClick={() => handleSort('date')}
                  className="hover:bg-transparent p-0 font-semibold"
                >
                  Date
                  <SortIcon column="date" />
                </Button>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedInvoices.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell className="font-medium">
                  <button
                    onClick={() => setSelectedInvoice(invoice)}
                    className="flex items-center gap-2 hover:underline text-left"
                  >
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    {invoice.id}
                  </button>
                </TableCell>
                <TableCell>{invoice.customer}</TableCell>
                <TableCell>{invoice.amount}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      invoice.status === 'paid'
                        ? 'default'
                        : invoice.status === 'pending'
                          ? 'secondary'
                          : 'destructive'
                    }
                  >
                    {invoice.status}
                  </Badge>
                </TableCell>
                <TableCell>{invoice.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={!!selectedInvoice} onOpenChange={(open) => !open && setSelectedInvoice(null)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Invoice Details</DialogTitle>
            <DialogDescription>
              Detailed information for invoice {selectedInvoice?.id}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right font-bold">Customer</Label>
              <div className="col-span-3 text-sm">{selectedInvoice?.customer}</div>
            </div>
            <Separator />
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right font-bold">Amount</Label>
              <div className="col-span-3 text-sm">{selectedInvoice?.amount}</div>
            </div>
            <Separator />
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right font-bold">Status</Label>
              <div className="col-span-3">
                <Badge
                  variant={
                    selectedInvoice?.status === 'paid'
                      ? 'default'
                      : selectedInvoice?.status === 'pending'
                        ? 'secondary'
                        : 'destructive'
                  }
                >
                  {selectedInvoice?.status}
                </Badge>
              </div>
            </div>
            <Separator />
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right font-bold">Date</Label>
              <div className="col-span-3 text-sm">{selectedInvoice?.date}</div>
            </div>
          </div>
          <div className="flex justify-end">
            <Button variant="outline" onClick={() => setSelectedInvoice(null)}>
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
