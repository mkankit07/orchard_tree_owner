import router from '@adonisjs/core/services/router';
import { middleware } from '#start/kernel';

const HarvestController = (): Promise<typeof import('#controllers/harvest_controller')> =>
  import('#controllers/harvest_controller');

router
  .group(() => {
    router
      .get('/:id/harvests', [HarvestController, 'userHarvests'])
      .middleware(middleware.auth())
      .use(middleware.caseConverter());
  })
  .prefix('/api/v1/users');
