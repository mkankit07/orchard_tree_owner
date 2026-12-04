import { column } from '@adonisjs/lucid/orm';
import BaseEnhancedModel from './base_enhanced_model.ts';

export enum RoleEnum {
  ADMIN = 'admin',
  USER = 'user',
  GUEST = 'guest',
}

export default class Role extends BaseEnhancedModel {
  public static readonly table = 'tbl_roles';

  @column()
  declare name: RoleEnum;

  @column()
  declare description: string;

  @column()
  declare isActive: boolean;

  @column()
  declare accessList: Record<string, unknown>;
}
