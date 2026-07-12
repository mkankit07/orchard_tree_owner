import { DateTime } from 'luxon';
import Subscription from '#models/subscription';
import TreeOwnershipHistory, { TreeOwnershipStatusEnum } from '#models/tree_ownership_history';
import subscriptionService from '#services/subscription_service';
import treeAllocationService from '#services/tree_allocation_service';
import notificationService from '#services/notification_service';
import cronProcessLogService from '#services/cron_process_log_service';

class RenewalService {
  public async runReminderCron(daysAhead = 10): Promise<void> {
    const processId = `renewal-reminder-${Date.now()}`;
    const log = await cronProcessLogService.start('renewal_reminder', processId, { daysAhead });

    try {
      const target = DateTime.now().plus({ days: daysAhead }).toISODate();
      const subscriptions = await Subscription.query()
        .where('isActive', true)
        .whereRaw('DATE(end_date) <= ?', [target]);

      for (const subscription of subscriptions) {
        await notificationService.sendEmail({
          userId: subscription.userId,
          type: 'renewal_reminder',
          subject: 'Renew your tree subscription',
          message: 'Your subscription is near expiry. Renew to continue ownership.',
          meta: { subscriptionId: subscription.id, endDate: subscription.endDate.toISO() },
        });
      }

      await cronProcessLogService.markSuccess(log.id, { notifiedCount: subscriptions.length });
    } catch (error) {
      await cronProcessLogService.markFailure(log.id, error, {});
      throw error;
    }
  }

  public async renew(subscriptionId: string, durationInDays: number): Promise<Subscription> {
    return subscriptionService.renew(subscriptionId, durationInDays);
  }

  public async expireWithoutRenewal(subscriptionId: string): Promise<void> {
    const subscription = await Subscription.findOrFail(subscriptionId);
    subscription.isActive = false;
    await subscription.save();

    const activeOwnership = await TreeOwnershipHistory.query()
      .where('userId', subscription.userId)
      .where('status', TreeOwnershipStatusEnum.ACTIVE)
      .orderBy('acquiredAt', 'desc')
      .first();

    if (!activeOwnership) {
      return;
    }

    activeOwnership.status = TreeOwnershipStatusEnum.TRANSFERRED;
    activeOwnership.relinquishedAt = DateTime.now();
    activeOwnership.transferReason = 'subscription_expired';
    await activeOwnership.save();

    await treeAllocationService.releaseTree(activeOwnership.treeId);
  }
}

export default new RenewalService();
