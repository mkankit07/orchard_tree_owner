import { column, belongsTo } from '@adonisjs/lucid/orm';
import type { BelongsTo } from '@adonisjs/lucid/types/relations';
import { DateTime } from 'luxon';
import BaseEnhancedModel from './base_enhanced_model.ts';
import User from './user.ts';

export enum NotificationChannel {
  EMAIL = 'email',
  WHATSAPP = 'whatsapp',
}

export enum NotificationStatus {
  PENDING = 'pending',
  SENT = 'sent',
  FAILED = 'failed',
}

export default class Notification extends BaseEnhancedModel {
  public static readonly table = 'tbl_notifications';

  @column()
  declare userId: string;

  @column()
  declare channel: NotificationChannel;

  @column()
  declare type: string;

  @column()
  declare subject: string;

  @column()
  declare message: string;

  @column()
  declare status: NotificationStatus;

  @column.dateTime()
  declare sentAt: DateTime | null;

  @column()
  declare meta: Record<string, unknown>;

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>;
}
