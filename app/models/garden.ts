import { column } from '@adonisjs/lucid/orm';
import BaseEnhancedModel from './base_enhanced_model.ts';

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
}
