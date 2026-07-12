import router from '@adonisjs/core/services/router';
import { middleware } from '#start/kernel';

const SubscriptionPaymentController = (): Promise<typeof import('#controllers/subscription_payment_controller')> =>
  import('#controllers/subscription_payment_controller');
const RenewalController = (): Promise<typeof import('#controllers/renewal_controller')> =>
  import('#controllers/renewal_controller');

router
  .group(() => {
    router
      .post('/', [SubscriptionPaymentController, 'createSubscription'])
      .middleware(middleware.auth())
      .use(middleware.caseConverter());
    router
      .post('/:id/renew', [RenewalController, 'renewSubscription'])
      .middleware(middleware.auth())
      .use(middleware.caseConverter());
    router
      .post('/:id/expire', [RenewalController, 'expireWithoutRenewal'])
      .middleware([middleware.auth(), middleware.access({ permission: 'subscription.expire' })])
      .use(middleware.caseConverter());
  })
  .prefix('/api/v1/subscriptions');
