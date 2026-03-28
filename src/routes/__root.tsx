
import * as React from 'react';
import { createRootRoute, Link, Outlet, useNavigate } from '@tanstack/react-router';
import { auth } from '@/src/lib/auth';
import { useEffect } from 'react';
import { Toaster } from '@/components/ui/sonner';

export const Route = createRootRoute({
  component: () => {
    return (
      <div className="min-h-screen bg-background font-sans antialiased">
        <Outlet />
        <Toaster position="top-right" />
      </div>
    );
  },
});
