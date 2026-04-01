
import * as React from 'react';
import { createRootRoute, Link, Outlet, useNavigate, redirect } from '@tanstack/react-router';
import { auth } from '@/src/lib/auth';
import { useEffect } from 'react';
import { Toaster } from '@/components/ui/sonner';

export const Route = createRootRoute({
  beforeLoad: ({ location }) => {
    // Public routes (login and not-found) are always allowed
    if (['/login', '/not-found'].includes(location.pathname)) return;

    // If not authenticated, redirect to login
    if (!auth.isAuthenticated()) {
      throw redirect({
        to: '/login',
        search: {
          redirect: location.href,
        },
      });
    }

    // If authenticated, check if route is allowed
    if (!auth.isRouteAllowed(location.pathname)) {
      throw redirect({
        to: '/not-found',
      });
    }
  },
  component: () => {
    return (
      <div className="min-h-screen bg-background font-sans antialiased">
        <Outlet />
        <Toaster position="top-right" />
      </div>
    );
  },
});
