import { DateTime } from 'luxon';
import Subscription from '#models/subscription';
import Plan from '#models/plan';

class SubscriptionService {
  public async createPending(userId: string, planId: string): Promise<Subscription> {
    const now = DateTime.now();
    return Subscription.create({
      userId,
      planId,
      isActive: false,
      startDate: now,
      endDate: now,
    });
  }

  public async activate(subscriptionId: string): Promise<Subscription> {
    const subscription = await Subscription.findOrFail(subscriptionId);
    const plan = await Plan.findOrFail(subscription.planId);
    const startDate = DateTime.now();
    const endDate = startDate.plus({ days: plan.durationInDays });

    subscription.isActive = true;
    subscription.startDate = startDate;
    subscription.endDate = endDate;
    await subscription.save();

    return subscription;
  }

  public async renew(subscriptionId: string, durationInDays: number): Promise<Subscription> {
    const subscription = await Subscription.findOrFail(subscriptionId);
    const baseDate = subscription.endDate > DateTime.now() ? subscription.endDate : DateTime.now();
    subscription.endDate = baseDate.plus({ days: durationInDays });
    subscription.isActive = true;
    await subscription.save();
    return subscription;
  }
}

export default new SubscriptionService();
