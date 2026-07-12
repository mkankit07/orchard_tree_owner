import { column, belongsTo } from '@adonisjs/lucid/orm';
import type { BelongsTo } from '@adonisjs/lucid/types/relations';
import { DateTime } from 'luxon';
import BaseEnhancedModel from './base_enhanced_model.ts';
import Tree from './tree.ts';
import User from './user.ts';
import Garden from './garden.ts';
import Subscription from './subscription.ts';

export enum HarvestStatus {
  PLANNED = 'planned',
  QUALITY_CHECK = 'quality_check',
  PACKED = 'packed',
  SHIPPED = 'shipped',
  DELIVERED = 'delivered',
}

export default class Harvest extends BaseEnhancedModel {
  public static readonly table = 'tbl_harvests';

  @column()
  declare treeId: string;

  @column()
  declare userId: string;

  @column()
  declare gardenId: string;

  @column()
  declare subscriptionId: string;

  @column()
  declare season: string;

  @column()
  declare estimatedYieldKg: number;

  @column()
  declare status: HarvestStatus;

  @column()
  declare qualityCheckNote: string | null;

  @column()
  declare courierTrackingNumber: string | null;

  @column.dateTime()
  declare harvestedAt: DateTime | null;

  @column.dateTime()
  declare shippedAt: DateTime | null;

  @column.dateTime()
  declare deliveredAt: DateTime | null;

  @column()
  declare meta: Record<string, unknown>;

  @belongsTo(() => Tree)
  declare tree: BelongsTo<typeof Tree>;

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>;

  @belongsTo(() => Garden)
  declare garden: BelongsTo<typeof Garden>;

  @belongsTo(() => Subscription)
  declare subscription: BelongsTo<typeof Subscription>;
}
