import router from '@adonisjs/core/services/router';
import { middleware } from '#start/kernel';

const UserController = (): Promise<typeof import('#controllers/user_controller')> =>
  import('#controllers/user_controller');

router
  .group(() => {
    router.post('/request-otp', [UserController, 'requestOtp']).use(middleware.caseConverter());
    router.post('/verify-otp', [UserController, 'verifyOtp']).use(middleware.caseConverter());
    router.get('/me', [UserController, 'me']).middleware(middleware.auth()).use(middleware.caseConverter());
  })
  .prefix('/api/v1/user');
