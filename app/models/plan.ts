import { column } from '@adonisjs/lucid/orm';
import BaseEnhancedModel from './base_enhanced_model.ts';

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
}
