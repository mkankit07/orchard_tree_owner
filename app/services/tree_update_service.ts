import { DateTime } from 'luxon';
import TreeUpdate from '#models/tree_update';
import notificationService from '#services/notification_service';
import TreeOwnershipHistory, { TreeOwnershipStatusEnum } from '#models/tree_ownership_history';

class TreeUpdateService {
  public async create(
    treeId: string,
    recordedByUserId: string,
    payload: {
      photoUrl: string;
      height: number;
      healthNote: string;
      farmerNotes?: string;
      cctvUrl?: string;
    },
  ): Promise<void> {
    const update = await TreeUpdate.create({
      treeId,
      recordedByUserId,
      photoUrl: payload.photoUrl,
      height: payload.height,
      healthNote: payload.healthNote,
      farmerNotes: payload.farmerNotes || null,
      cctvUrl: payload.cctvUrl || null,
      measuredAt: DateTime.now(),
    });

    const activeOwner = await TreeOwnershipHistory.query()
      .where('treeId', treeId)
      .where('status', TreeOwnershipStatusEnum.ACTIVE)
      .first();

    if (activeOwner) {
      await notificationService.sendWhatsApp({
        userId: activeOwner.userId,
        type: 'tree_update',
        subject: 'Monthly Tree Update',
        message: 'Your tree has a new growth update.',
        meta: { treeId, treeUpdateId: update.id },
      });
    }

    return;
  }

  public async listByTree(treeId: string, page: number, perPage: number): Promise<unknown> {
    return TreeUpdate.query().where('treeId', treeId).orderBy('measuredAt', 'desc').paginate(page, perPage);
  }
}

export default new TreeUpdateService();
