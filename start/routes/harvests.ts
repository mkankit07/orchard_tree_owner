import router from '@adonisjs/core/services/router';
import { middleware } from '#start/kernel';

const HarvestController = (): Promise<typeof import('#controllers/harvest_controller')> =>
  import('#controllers/harvest_controller');

router
  .group(() => {
    router
      .post('/plan', [HarvestController, 'plan'])
      .middleware([middleware.auth(), middleware.access({ permission: 'harvest.write' })])
      .use(middleware.caseConverter());
    router
      .patch('/:id/status', [HarvestController, 'updateStatus'])
      .middleware([middleware.auth(), middleware.access({ permission: 'harvest.write' })])
      .use(middleware.caseConverter());
  })
  .prefix('/api/v1/harvests');
