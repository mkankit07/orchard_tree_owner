import { column } from '@adonisjs/lucid/orm';
import BaseEnhancedModel from './base_enhanced_model.ts';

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

  @column()
  declare startDate: Date;

  @column()
  declare endDate: Date;

  @column()
  declare status: SubscriptionEnum;

  @column()
  declare isActive: boolean;
}
