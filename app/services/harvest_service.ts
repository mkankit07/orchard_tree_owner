import { DateTime } from 'luxon';
import Harvest, { HarvestStatus } from '#models/harvest';
import notificationService from '#services/notification_service';

class HarvestService {
  public async plan(payload: {
    treeId: string;
    userId: string;
    gardenId: string;
    subscriptionId: string;
    season: string;
    estimatedYieldKg: number;
  }): Promise<Harvest> {
    return Harvest.create({
      ...payload,
      status: HarvestStatus.PLANNED,
      qualityCheckNote: null,
      courierTrackingNumber: null,
      harvestedAt: null,
      shippedAt: null,
      deliveredAt: null,
      meta: {},
    });
  }

  public async updateStatus(
    id: string,
    status: HarvestStatus,
    payload: { qualityCheckNote?: string; courierTrackingNumber?: string },
  ): Promise<Harvest | null> {
    const harvest = await Harvest.find(id);
    if (!harvest) {
      return null;
    }

    harvest.status = status;
    if (payload.qualityCheckNote) {
      harvest.qualityCheckNote = payload.qualityCheckNote;
    }
    if (payload.courierTrackingNumber) {
      harvest.courierTrackingNumber = payload.courierTrackingNumber;
    }

    if (status === HarvestStatus.SHIPPED) {
      harvest.shippedAt = DateTime.now();
    }
    if (status === HarvestStatus.DELIVERED) {
      harvest.deliveredAt = DateTime.now();
    }

    await harvest.save();

    await notificationService.sendWhatsApp({
      userId: harvest.userId,
      type: 'harvest_status',
      subject: 'Harvest Status Updated',
      message: `Harvest moved to ${status}.`,
      meta: { harvestId: harvest.id, status },
    });

    return harvest;
  }

  public async listByUser(userId: string, page: number, perPage: number): Promise<unknown> {
    return Harvest.query().where('userId', userId).orderBy('createdAt', 'desc').paginate(page, perPage);
  }
}

export default new HarvestService();
