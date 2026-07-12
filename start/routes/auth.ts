import router from '@adonisjs/core/services/router';
import { middleware } from '#start/kernel';

const AuthController = (): Promise<typeof import('#controllers/auth_controller')> =>
  import('#controllers/auth_controller');

router
  .group(() => {
    router.post('/otp/resend', [AuthController, 'resendOtp']).use(middleware.caseConverter());
    router.post('/otp/verify', [AuthController, 'verifyOtp']).use(middleware.caseConverter());
    router.post('/login', [AuthController, 'login']).use(middleware.caseConverter());
    router
      .patch('/profile', [AuthController, 'updateProfile'])
      .middleware(middleware.auth())
      .use(middleware.caseConverter());
  })
  .prefix('/api/v1/auth');
