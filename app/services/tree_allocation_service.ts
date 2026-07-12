import db from '@adonisjs/lucid/services/db';
import { DateTime } from 'luxon';
import Tree from '#models/tree';
import TreeOwnershipHistory, { TreeOwnershipStatusEnum } from '#models/tree_ownership_history';

class TreeAllocationService {
  public async allocateTreeToUser(userId: string): Promise<{ tree: Tree; ownership: TreeOwnershipHistory }> {
    return db.transaction(async (trx) => {
      const tree = await Tree.query({ client: trx })
        .where('status', 'active')
        .whereIn(
          'gardenId',
          db.from('tbl_gardens').select('id').where('is_active', true).andWhere('is_available', true),
        )
        .whereNotExists(
          TreeOwnershipHistory.query({ client: trx })
            .from(TreeOwnershipHistory.table)
            .select('*')
            .whereRaw(`${TreeOwnershipHistory.table}.tree_id = ${Tree.table}.id`)
            .where(TreeOwnershipHistory.columnName('status'), TreeOwnershipStatusEnum.ACTIVE),
        )
        .first();

      if (!tree) {
        throw new Error('No available tree found');
      }

      const lastOwnership = await TreeOwnershipHistory.query({ client: trx })
        .where('treeId', tree.id)
        .orderBy('ownershipOrder', 'desc')
        .first();

      const ownership = await TreeOwnershipHistory.create(
        {
          treeId: tree.id,
          userId,
          ownershipOrder: (lastOwnership?.ownershipOrder || 0) + 1,
          status: TreeOwnershipStatusEnum.ACTIVE,
          acquiredAt: DateTime.now(),
          relinquishedAt: null,
        },
        { client: trx },
      );

      tree.status = 'owned' as never;
      await tree.useTransaction(trx).save();

      return { tree, ownership };
    });
  }

  public async releaseTree(treeId: string): Promise<void> {
    await Tree.updateOneBy({ id: treeId }, { status: 'available' as never });
  }
}

export default new TreeAllocationService();
