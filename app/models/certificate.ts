import { column, belongsTo } from '@adonisjs/lucid/orm';
import type { BelongsTo } from '@adonisjs/lucid/types/relations';
import { DateTime } from 'luxon';
import BaseEnhancedModel from './base_enhanced_model.ts';
import User from './user.ts';
import Tree from './tree.ts';
import Subscription from './subscription.ts';

export default class Certificate extends BaseEnhancedModel {
  public static readonly table = 'tbl_certificates';

  @column()
  declare userId: string;

  @column()
  declare treeId: string;

  @column()
  declare subscriptionId: string;

  @column()
  declare certificateNumber: string;

  @column()
  declare pdfUrl: string;

  @column.dateTime()
  declare issuedAt: DateTime;

  @column.dateTime()
  declare archivedAt: DateTime | null;

  @column()
  declare meta: Record<string, unknown>;

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>;

  @belongsTo(() => Tree)
  declare tree: BelongsTo<typeof Tree>;

  @belongsTo(() => Subscription)
  declare subscription: BelongsTo<typeof Subscription>;
}
