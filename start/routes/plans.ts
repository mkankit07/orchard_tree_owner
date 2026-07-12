import router from '@adonisjs/core/services/router';
import { middleware } from '#start/kernel';

const CatalogController = (): Promise<typeof import('#controllers/catalog_controller')> =>
  import('#controllers/catalog_controller');

router
  .group(() => {
    router.get('/', [CatalogController, 'plans']).use(middleware.caseConverter());
    router
      .post('/', [CatalogController, 'createPlan'])
      .middleware([middleware.auth(), middleware.access({ permission: 'catalog.write' })])
      .use(middleware.caseConverter());
    router
      .patch('/:id', [CatalogController, 'updatePlan'])
      .middleware([middleware.auth(), middleware.access({ permission: 'catalog.write' })])
      .use(middleware.caseConverter());
  })
  .prefix('/api/v1/plans');
