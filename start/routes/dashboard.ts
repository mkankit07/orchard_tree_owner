import router from '@adonisjs/core/services/router';
import { middleware } from '#start/kernel';

const DashboardController = (): Promise<typeof import('#controllers/dashboard_controller')> =>
  import('#controllers/dashboard_controller');

router
  .group(() => {
    router
      .get('/customer/:userId', [DashboardController, 'customer'])
      .middleware(middleware.auth())
      .use(middleware.caseConverter());
    router
      .get('/admin', [DashboardController, 'admin'])
      .middleware([middleware.auth(), middleware.access({ permission: 'dashboard.admin' })])
      .use(middleware.caseConverter());
  })
  .prefix('/api/v1/dashboard');
