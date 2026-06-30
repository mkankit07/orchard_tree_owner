import router from '@adonisjs/core/services/router';
import { middleware } from '#start/kernel';

const TestController = (): Promise<typeof import('#controllers/tests_controller')> =>
  import('#controllers/tests_controller');

router.post('/test', [TestController, 'index']).use(middleware.caseConverter());
