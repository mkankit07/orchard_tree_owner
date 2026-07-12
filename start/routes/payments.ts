import router from '@adonisjs/core/services/router';
import { middleware } from '#start/kernel';

const SubscriptionPaymentController = (): Promise<typeof import('#controllers/subscription_payment_controller')> =>
  import('#controllers/subscription_payment_controller');

router
  .group(() => {
    router
      .post('/razorpay/order', [SubscriptionPaymentController, 'createOrder'])
      .middleware(middleware.auth())
      .use(middleware.caseConverter());
    router.post('/razorpay/webhook', [SubscriptionPaymentController, 'webhook']).use(middleware.caseConverter());
    router
      .post('/retry', [SubscriptionPaymentController, 'retryPayment'])
      .middleware(middleware.auth())
      .use(middleware.caseConverter());
  })
  .prefix('/api/v1/payments');
