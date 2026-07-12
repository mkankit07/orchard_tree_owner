import router from '@adonisjs/core/services/router';
import { middleware } from '#start/kernel';

const CatalogController = (): Promise<typeof import('#controllers/catalog_controller')> =>
  import('#controllers/catalog_controller');
const TreeUpdateController = (): Promise<typeof import('#controllers/tree_update_controller')> =>
  import('#controllers/tree_update_controller');

router
  .group(() => {
    router.get('/', [CatalogController, 'trees']).use(middleware.caseConverter());
    router
      .post('/', [CatalogController, 'createTree'])
      .middleware([middleware.auth(), middleware.access({ permission: 'catalog.write' })])
      .use(middleware.caseConverter());
    router
      .patch('/:id', [CatalogController, 'updateTree'])
      .middleware([middleware.auth(), middleware.access({ permission: 'catalog.write' })])
      .use(middleware.caseConverter());

    router
      .post('/:id/updates', [TreeUpdateController, 'create'])
      .middleware([middleware.auth(), middleware.access({ permission: 'tree_update.write' })])
      .use(middleware.caseConverter());
    router
      .get('/:id/updates', [TreeUpdateController, 'index'])
      .middleware(middleware.auth())
      .use(middleware.caseConverter());
  })
  .prefix('/api/v1/trees');
