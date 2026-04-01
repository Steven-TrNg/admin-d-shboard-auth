
import * as React from 'react';
import { createRoute } from '@tanstack/react-router';
import { Route as rootRoute } from './__root';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/not-found',
  component: NotFoundComponent,
});

function NotFoundComponent() {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">404 - Not Found</h1>
      <p className="text-muted-foreground">The page you are looking for does not exist.</p>
      <Button variant="outline" render={<Link to="/" />}>
        Go to Dashboard
      </Button>
    </div>
  );
}
