import router from '@adonisjs/core/services/router';
import { middleware } from '#start/kernel';

const CertificateWelcomeKitController = (): Promise<typeof import('#controllers/certificate_welcome_kit_controller')> =>
  import('#controllers/certificate_welcome_kit_controller');

router
  .group(() => {
    router
      .post('/generate', [CertificateWelcomeKitController, 'generateCertificate'])
      .middleware([middleware.auth(), middleware.access({ permission: 'certificate.generate' })])
      .use(middleware.caseConverter());
    router
      .get('/:userId', [CertificateWelcomeKitController, 'getCertificates'])
      .middleware(middleware.auth())
      .use(middleware.caseConverter());
  })
  .prefix('/api/v1/certificates');
