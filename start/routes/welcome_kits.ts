import router from '@adonisjs/core/services/router';
import { middleware } from '#start/kernel';

const CertificateWelcomeKitController = (): Promise<typeof import('#controllers/certificate_welcome_kit_controller')> =>
  import('#controllers/certificate_welcome_kit_controller');

router
  .group(() => {
    router
      .patch('/:id/status', [CertificateWelcomeKitController, 'updateWelcomeKitStatus'])
      .middleware([middleware.auth(), middleware.access({ permission: 'welcome_kit.manage' })])
      .use(middleware.caseConverter());
  })
  .prefix('/api/v1/welcome-kits');
