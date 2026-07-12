import { column, belongsTo } from '@adonisjs/lucid/orm';
import type { BelongsTo } from '@adonisjs/lucid/types/relations';
import { DateTime } from 'luxon';
import BaseEnhancedModel from './base_enhanced_model.ts';
import Tree from './tree.ts';
import User from './user.ts';

export default class TreeUpdate extends BaseEnhancedModel {
  public static readonly table = 'tbl_tree_updates';

  @column()
  declare treeId: string;

  @column()
  declare recordedByUserId: string;

  @column()
  declare photoUrl: string;

  @column()
  declare height: number;

  @column()
  declare healthNote: string;

  @column()
  declare farmerNotes: string | null;

  @column()
  declare cctvUrl: string | null;

  @column.dateTime()
  declare measuredAt: DateTime;

  @belongsTo(() => Tree)
  declare tree: BelongsTo<typeof Tree>;

  @belongsTo(() => User, { foreignKey: 'recordedByUserId' })
  declare recorder: BelongsTo<typeof User>;
}
