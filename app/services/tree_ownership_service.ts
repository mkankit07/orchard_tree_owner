import TreeOwnershipHistory, { TreeOwnershipStatusEnum } from '#models/tree_ownership_history';

class TreeOwnershipService {
  public async getUserTree(
    userId: string,
  ): Promise<{ current: TreeOwnershipHistory | null; history: TreeOwnershipHistory[] }> {
    const current = await TreeOwnershipHistory.query()
      .where('userId', userId)
      .where('status', TreeOwnershipStatusEnum.ACTIVE)
      .orderBy('acquiredAt', 'desc')
      .preload('tree')
      .first();

    const history = await TreeOwnershipHistory.query()
      .where('userId', userId)
      .orderBy('ownershipOrder', 'asc')
      .preload('tree');

    return { current, history };
  }
}

export default new TreeOwnershipService();
