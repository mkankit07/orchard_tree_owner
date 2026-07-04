import { column, computed, hasMany } from '@adonisjs/lucid/orm';
import BaseEnhancedModel from './base_enhanced_model.ts';
import type { HasMany } from '@adonisjs/lucid/types/relations';

import Tree from './tree.ts';

export default class Garden extends BaseEnhancedModel {
  public static readonly table = 'tbl_gardens';

  @column()
  declare name: string;

  @column()
  declare size: number;

  @column()
  declare state: string;

  @column()
  declare city: string;

  @column()
  declare country: string;

  @column()
  declare isActive: boolean;

  @column()
  declare isAvailable: boolean;

  @hasMany(() => Tree)
  declare trees: HasMany<typeof Tree>;

  // Derived, read-only, included automatically in JSON output
  @computed()
  public get location(): string {
    return [this.city, this.state, this.country].filter(Boolean).join(', ');
  }
}
