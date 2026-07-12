import db from '@adonisjs/lucid/services/db';
import subscriptionService from '#services/subscription_service';
import treeAllocationService from '#services/tree_allocation_service';
import paymentGatewayService from '#services/payment_gateway_service';
import certificateService from '#services/certificate_service';
import welcomeKitService from '#services/welcome_kit_service';
import notificationService from '#services/notification_service';
import Subscription from '#models/subscription';

class PaymentService {
  public async createOrder(subscriptionId: string): Promise<unknown> {
    const subscription = await Subscription.findOrFail(subscriptionId);
    await subscription.load('plan');

    return paymentGatewayService.createRazorpayOrder({
      amount: subscription.plan.price,
      currency: 'INR',
      receipt: `subscription:${subscription.id}`,
      notes: {
        subscriptionId: subscription.id,
        userId: subscription.userId,
      },
    });
  }

  public async handlePaymentSuccess(subscriptionId: string): Promise<void> {
    await db.transaction(async () => {
      const subscription = await subscriptionService.activate(subscriptionId);
      const { tree } = await treeAllocationService.allocateTreeToUser(subscription.userId);
      await certificateService.generate(subscription.userId, tree.id, subscription.id);
      await welcomeKitService.createForSubscription(subscription.userId, subscription.id);

      await notificationService.sendEmail({
        userId: subscription.userId,
        type: 'welcome',
        subject: 'Welcome to Orchard Ownership',
        message: `Your tree ${tree.name} is now assigned to you.`,
        meta: { treeId: tree.id, subscriptionId: subscription.id },
      });
      await notificationService.sendWhatsApp({
        userId: subscription.userId,
        type: 'welcome',
        subject: 'Tree Allocation Confirmed',
        message: `Tree ${tree.name} allocated. Track updates in your dashboard.`,
        meta: { treeId: tree.id },
      });
    });
  }

  public async retry(subscriptionId: string): Promise<unknown> {
    return this.createOrder(subscriptionId);
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  public async processWebhook(rawBody: string, signature: string, payload: Record<string, any>): Promise<string> {
    if (!paymentGatewayService.verifyRazorpaySignature(rawBody, signature)) {
      throw new Error('Invalid webhook signature');
    }

    const receipt =
      payload?.payload?.payment?.entity?.notes?.subscriptionId || payload?.payload?.order?.entity?.receipt;
    const subscriptionId = String(receipt || '').replace('subscription:', '');
    if (!subscriptionId) {
      throw new Error('subscriptionId not found in webhook payload');
    }

    await this.handlePaymentSuccess(subscriptionId);
    return subscriptionId;
  }
}

export default new PaymentService();
