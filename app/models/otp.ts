import { column } from '@adonisjs/lucid/orm';
import BaseEnhancedModel from './base_enhanced_model.ts';

export default class Otp extends BaseEnhancedModel {
  public static readonly table = 'tbl_otps';

  @column()
  declare code: string;

  @column()
  declare userId: string;

  @column()
  declare expiresAt: Date;

  @column()
  declare hashCode: string;

  @column()
  declare deviceDetails: Record<string, unknown>;
}
