import { DateTime } from 'luxon';
import WelcomeKit, { WelcomeKitStatus } from '#models/welcome_kit';

class WelcomeKitService {
  public async createForSubscription(userId: string, subscriptionId: string): Promise<WelcomeKit> {
    return WelcomeKit.create({
      userId,
      subscriptionId,
      status: WelcomeKitStatus.PENDING_PRINT,
      courierTrackingNumber: null,
      dispatchedAt: null,
      deliveredAt: null,
      meta: {},
    });
  }

  public async updateStatus(
    id: string,
    status: WelcomeKitStatus,
    courierTrackingNumber?: string,
  ): Promise<WelcomeKit | null> {
    const kit = await WelcomeKit.find(id);
    if (!kit) {
      return null;
    }

    kit.status = status;
    if (courierTrackingNumber) {
      kit.courierTrackingNumber = courierTrackingNumber;
    }

    if (status === WelcomeKitStatus.DISPATCHED) {
      kit.dispatchedAt = DateTime.now();
    }
    if (status === WelcomeKitStatus.DELIVERED) {
      kit.deliveredAt = DateTime.now();
    }

    await kit.save();
    return kit;
  }
}

export default new WelcomeKitService();
