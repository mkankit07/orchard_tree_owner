import { column, hasMany } from '@adonisjs/lucid/orm';
import BaseEnhancedModel from './base_enhanced_model.ts';
import Subscription, { SubscriptionEnum } from './subscription.ts';
import type { HasMany } from '@adonisjs/lucid/types/relations';
import TreeOwnershipHistory from './tree_ownership_history.ts';

export default class User extends BaseEnhancedModel {
  public static readonly table = 'tbl_users';

  @column()
  declare fullName: string;

  @column()
  declare email: string;

  @column()
  declare phone: string;

  @column()
  declare status: string;

  @column()
  declare isActive: boolean;

  @column()
  declare role: string;

  @hasMany(() => Subscription)
  declare subscriptions: HasMany<typeof Subscription>;

  // Trees this user has owned at some point (via the history table)
  @hasMany(() => TreeOwnershipHistory, { foreignKey: 'userId' })
  declare treeOwnershipHistory: HasMany<typeof TreeOwnershipHistory>;

  public async currentSubscription() {
    return Subscription.query()
      .where('userId', this.id)
      .andWhere('status', SubscriptionEnum.ACTIVE)
      .orderBy('startDate', 'desc')
      .first();
  }
}