import router from '@adonisjs/core/services/router';
import { middleware } from '#start/kernel';

const TreeOwnershipController = (): Promise<typeof import('#controllers/tree_ownership_controller')> =>
  import('#controllers/tree_ownership_controller');

router
  .group(() => {
    router
      .get('/:id/tree', [TreeOwnershipController, 'userTree'])
      .middleware(middleware.auth())
      .use(middleware.caseConverter());
  })
  .prefix('/api/v1/users');
