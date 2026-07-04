import { belongsTo, column, computed } from '@adonisjs/lucid/orm';
import BaseEnhancedModel from './base_enhanced_model.ts';
import { DateTime } from 'luxon';
import User from './user.ts';
import type { BelongsTo } from '@adonisjs/lucid/types/relations';
import Plan from './plan.ts';

export enum SubscriptionEnum {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  CANCELLED = 'cancelled',
}

export default class Subscription extends BaseEnhancedModel {
  public static readonly table = 'tbl_subscriptions';

  @column()
  declare userId: string;

  @column()
  declare planId: string;

  @column.date()
  declare startDate: DateTime;

  @column.date()
  declare endDate: DateTime;

  @column()
  declare status: SubscriptionEnum;

  @column()
  declare isActive: boolean;

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>;

  @belongsTo(() => Plan)
  declare plan: BelongsTo<typeof Plan>;

  @computed()
  public get isExpired(): boolean {
    return this.endDate < DateTime.now();
  }

  @computed()
  public get daysRemaining(): number {
    return Math.max(0, Math.floor(this.endDate.diff(DateTime.now(), 'days').days));
  }
}
