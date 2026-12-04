import { column, hasMany } from '@adonisjs/lucid/orm';
import BaseEnhancedModel from './base_enhanced_model.ts';
import Subscription, { SubscriptionEnum } from './subscription.ts';
import type { HasMany } from '@adonisjs/lucid/types/relations';
import TreeOwnershipHistory from './tree_ownership_history.ts';
import { DbAccessTokensProvider } from '@adonisjs/auth/access_tokens';

export default class User extends BaseEnhancedModel {
  public static readonly table = 'tbl_users';

  public static readonly accessTokens = DbAccessTokensProvider.forModel(User, {
    expiresIn: '30 days',
    prefix: 'oat_',
    table: 'tbl_auth_access_tokens',
    type: 'auth_token',
    tokenSecretLength: 40,
  });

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

  public async currentSubscription(): Promise<Subscription | null> {
    return Subscription.query()
      .where('userId', this.id)
      .andWhere('status', SubscriptionEnum.ACTIVE)
      .orderBy('startDate', 'desc')
      .first();
  }
}
