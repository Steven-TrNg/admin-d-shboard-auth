
import { createRouter } from '@tanstack/react-router';
import { Route as rootRoute } from './routes/__root';
import { Route as indexRoute } from './routes/index';
import { Route as loginRoute } from './routes/login';
import { Route as usersRoute } from './routes/users';
import { Route as groupsRoute } from './routes/groups';
import { Route as userDetailsRoute } from './routes/users.$userId';
import { Route as settingsRoute } from './routes/settings';
import { Route as invoicesRoute } from './routes/invoices';
import { Route as licensesRoute } from './routes/inventory/licenses';
import { Route as assetsRoute } from './routes/inventory/assets';
import { Route as adminToolsRoute } from './routes/admin-tools';
import { Route as logsRoute } from './routes/logs';
import { Route as pagesRoute } from './routes/pages';
import { Route as testAdminRoute } from './routes/test/admin';
import { Route as testJdoeRoute } from './routes/test/jdoe';
import { Route as testAsmithRoute } from './routes/test/asmith';
import { Route as notFoundRoute } from './routes/not-found';
import { Route as catchAllRoute } from './routes/catch-all';

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  usersRoute,
  groupsRoute,
  userDetailsRoute,
  settingsRoute,
  invoicesRoute,
  licensesRoute,
  assetsRoute,
  adminToolsRoute,
  logsRoute,
  pagesRoute,
  testAdminRoute,
  testJdoeRoute,
  testAsmithRoute,
  notFoundRoute,
  catchAllRoute,
]);

export const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
