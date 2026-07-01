import { column, computed, belongsTo } from '@adonisjs/lucid/orm'
import BaseEnhancedModel from './base_enhanced_model.ts'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon';
import Tree from './tree.ts';
import User from './user.ts';

export enum TreeOwnershipStatusEnum {
  ACTIVE = 'active',       // this is the current owner
  TRANSFERRED = 'transferred', // ownership has moved on to someone else
}


export default class TreeOwnershipHistory extends BaseEnhancedModel {
  public static readonly table = 'tbl_tree_ownership_history';

  @column()
  declare treeId: string;

  @column()
  declare userId: string;

  @column()
  declare ownershipOrder: number;

  @column.dateTime()
  declare acquiredAt: DateTime;

  @column.dateTime()
  declare relinquishedAt: DateTime | null;

  @column()
  declare status: TreeOwnershipStatusEnum;

  @column()
  declare transferReason: string | null;

  @belongsTo(() => Tree)
  declare tree: BelongsTo<typeof Tree>;

  @belongsTo(() => User, { foreignKey: 'userId' })
  declare owner: BelongsTo<typeof User>;

  @computed()
  public get isCurrentOwner(): boolean {
    return this.status === TreeOwnershipStatusEnum.ACTIVE && this.relinquishedAt === null;
  }

  @computed()
  public get isFirstOwner(): boolean {
    return this.ownershipOrder === 1;
  }

  @computed()
  public get durationInDays(): number | null {
    const end = this.relinquishedAt ?? DateTime.now();
    return Math.floor(end.diff(this.acquiredAt, 'days').days);
  }
}