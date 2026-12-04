import { column, hasMany } from '@adonisjs/lucid/orm';
import BaseEnhancedModel from './base_enhanced_model.ts';
import Subscription from './subscription.ts';
import type { HasMany } from '@adonisjs/lucid/types/relations';

export default class Plan extends BaseEnhancedModel {
  public static readonly table = 'tbl_plans';

  @column()
  declare name: string;

  @column()
  declare description: string;

  @column()
  declare price: number;

  @column()
  declare durationInDays: number;

  @column()
  declare isActive: boolean;

  @column()
  declare features: Record<string, unknown>;

  @hasMany(() => Subscription)
  declare subscriptions: HasMany<typeof Subscription>;
}
