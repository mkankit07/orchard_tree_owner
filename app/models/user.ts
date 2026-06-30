import { column } from '@adonisjs/lucid/orm';
import BaseEnhancedModel from './base_enhanced_model.ts';

export default class User extends BaseEnhancedModel {
  public static readonly table = 'tbl_users';

  @column()
  declare fullName: string;

  @column()
  declare email: string;

  @column()
  declare phone: string;

  @column()
  declare status: string;

  @column()
  declare isActive: boolean;

  @column()
  declare role: string;
}
