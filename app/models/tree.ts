import { column } from '@adonisjs/lucid/orm';
import BaseEnhancedModel from './base_enhanced_model.ts';

export default class Tree extends BaseEnhancedModel {
  public static readonly table = 'tbl_trees';

  @column()
  declare name: string;

  @column()
  declare species: string;

  @column()
  declare age: number;

  @column()
  declare height: number;

  @column()
  declare isFruitBearing: boolean;

  @column()
  declare gardenId: string;

  @column()
  declare photoUrl: string;

  @column()
  declare isHealthy: boolean;

  @column()
  declare status: string;
}
