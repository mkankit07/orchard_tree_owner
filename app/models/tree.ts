import { column, belongsTo, hasMany } from '@adonisjs/lucid/orm';
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations';
import BaseEnhancedModel from './base_enhanced_model.ts';
import TreeOwnershipHistory, { TreeOwnershipStatusEnum } from './tree_ownership_history.ts';
import Garden from './garden.ts';

export enum TreeStatusEnum {
  ACTIVE = 'active',
  AVAILABLE = 'available',
  OWNED = 'owned',
  ALIVE = 'alive',
  DECEASED = 'deceased',
  REMOVED = 'removed',
}

export default class Tree extends BaseEnhancedModel {
  public static readonly table = 'tbl_trees';

  @column()
  declare name: string;

  @column()
  declare species: string;

  @column()
  declare age: number;

  @column()
  declare height: number;

  @column()
  declare isFruitBearing: boolean;

  @column()
  declare gardenId: string;

  @column()
  declare photoUrl: string;

  @column()
  declare isHealthy: boolean;

  @column()
  declare status: TreeStatusEnum;

  @belongsTo(() => Garden)
  declare garden: BelongsTo<typeof Garden>;

  @hasMany(() => TreeOwnershipHistory, {
    foreignKey: 'treeId',
  })
  declare ownershipHistory: HasMany<typeof TreeOwnershipHistory>;

  public async firstOwner(): Promise<TreeOwnershipHistory | null> {
    return TreeOwnershipHistory.query().where('treeId', this.id).orderBy('ownershipOrder', 'asc').first();
  }

  public async currentOwner(): Promise<TreeOwnershipHistory | null> {
    return TreeOwnershipHistory.query()
      .where('treeId', this.id)
      .andWhere('status', TreeOwnershipStatusEnum.ACTIVE)
      .orderBy('ownershipOrder', 'desc')
      .first();
  }

  public async ownershipChain(): Promise<TreeOwnershipHistory[]> {
    return TreeOwnershipHistory.query().where('treeId', this.id).orderBy('ownershipOrder', 'asc').preload('owner');
  }
}
