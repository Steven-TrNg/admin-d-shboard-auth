
import { createRouter } from '@tanstack/react-router';
import { Route as rootRoute } from './routes/__root';
import { Route as indexRoute } from './routes/index';
import { Route as loginRoute } from './routes/login';
import { Route as usersRoute } from './routes/users';
import { Route as settingsRoute } from './routes/settings';
import { Route as invoicesRoute } from './routes/invoices';
import { Route as licensesRoute } from './routes/inventory/licenses';
import { Route as assetsRoute } from './routes/inventory/assets';
import { Route as notFoundRoute } from './routes/not-found';

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  usersRoute,
  settingsRoute,
  invoicesRoute,
  licensesRoute,
  assetsRoute,
  notFoundRoute,
]);

export const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
