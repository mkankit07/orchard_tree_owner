import router from '@adonisjs/core/services/router';
import { middleware } from '#start/kernel';

const RoleController = (): Promise<typeof import('#controllers/role_controller')> =>
  import('#controllers/role_controller');

router
  .group(() => {
    router
      .get('/', [RoleController, 'index'])
      .middleware([middleware.auth(), middleware.access({ permission: 'roles.read' })])
      .use(middleware.caseConverter());
    router
      .post('/', [RoleController, 'store'])
      .middleware([middleware.auth(), middleware.access({ permission: 'roles.write' })])
      .use(middleware.caseConverter());
    router
      .patch('/:id', [RoleController, 'update'])
      .middleware([middleware.auth(), middleware.access({ permission: 'roles.write' })])
      .use(middleware.caseConverter());
    router
      .delete('/:id', [RoleController, 'destroy'])
      .middleware([middleware.auth(), middleware.access({ permission: 'roles.write' })])
      .use(middleware.caseConverter());
    router
      .post('/assign', [RoleController, 'assign'])
      .middleware([middleware.auth(), middleware.access({ permission: 'roles.assign' })])
      .use(middleware.caseConverter());
  })
  .prefix('/api/v1/roles');
