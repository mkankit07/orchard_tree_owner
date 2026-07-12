import Subscription from '#models/subscription';
import TreeOwnershipHistory, { TreeOwnershipStatusEnum } from '#models/tree_ownership_history';
import Tree from '#models/tree';
import TreeUpdate from '#models/tree_update';
import Harvest from '#models/harvest';
import Certificate from '#models/certificate';

class DashboardService {
  public async customer(userId: string): Promise<Record<string, unknown>> {
    const activeSubscription = await Subscription.query()
      .where('userId', userId)
      .where('isActive', true)
      .orderBy('endDate', 'desc')
      .preload('plan')
      .first();

    const activeOwnership = await TreeOwnershipHistory.query()
      .where('userId', userId)
      .where('status', TreeOwnershipStatusEnum.ACTIVE)
      .preload('tree')
      .first();

    const latestUpdate = activeOwnership
      ? await TreeUpdate.query().where('treeId', activeOwnership.treeId).orderBy('measuredAt', 'desc').first()
      : null;

    const latestHarvest = await Harvest.query().where('userId', userId).orderBy('createdAt', 'desc').first();

    const latestCertificate = await Certificate.query().where('userId', userId).orderBy('issuedAt', 'desc').first();

    return {
      activeSubscription,
      tree: activeOwnership?.tree || null,
      latestGrowthUpdate: latestUpdate,
      latestHarvest,
      certificateUrl: latestCertificate?.pdfUrl || null,
    };
  }

  public async admin(): Promise<Record<string, number>> {
    const totalTrees = await Tree.query().count('* as count').first();
    const availableTrees = await Tree.query().whereIn('status', ['active', 'available']).count('* as count').first();
    const activeSubscriptions = await Subscription.query().where('isActive', true).count('* as count').first();
    const pendingRenewals = await Subscription.query()
      .where('isActive', true)
      .whereRaw("end_date <= now() + interval '10 day'")
      .count('* as count')
      .first();
    const pendingHarvestTasks = await Harvest.query()
      .whereIn('status', ['planned', 'quality_check', 'packed'])
      .count('* as count')
      .first();

    return {
      totalTrees: Number(totalTrees?.$extras.count || 0),
      availableTrees: Number(availableTrees?.$extras.count || 0),
      activeSubscriptions: Number(activeSubscriptions?.$extras.count || 0),
      pendingRenewals: Number(pendingRenewals?.$extras.count || 0),
      pendingHarvestTasks: Number(pendingHarvestTasks?.$extras.count || 0),
    };
  }
}

export default new DashboardService();
