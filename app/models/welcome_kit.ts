import { column, belongsTo } from '@adonisjs/lucid/orm';
import type { BelongsTo } from '@adonisjs/lucid/types/relations';
import { DateTime } from 'luxon';
import BaseEnhancedModel from './base_enhanced_model.ts';
import User from './user.ts';
import Subscription from './subscription.ts';

export enum WelcomeKitStatus {
  PENDING_PRINT = 'pending_print',
  PRINTED = 'printed',
  DISPATCHED = 'dispatched',
  DELIVERED = 'delivered',
}

export default class WelcomeKit extends BaseEnhancedModel {
  public static readonly table = 'tbl_welcome_kits';

  @column()
  declare userId: string;

  @column()
  declare subscriptionId: string;

  @column()
  declare status: WelcomeKitStatus;

  @column()
  declare courierTrackingNumber: string | null;

  @column.dateTime()
  declare dispatchedAt: DateTime | null;

  @column.dateTime()
  declare deliveredAt: DateTime | null;

  @column()
  declare meta: Record<string, unknown>;

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>;

  @belongsTo(() => Subscription)
  declare subscription: BelongsTo<typeof Subscription>;
}
