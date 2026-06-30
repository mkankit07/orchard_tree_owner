import { column } from '@adonisjs/lucid/orm';
import BaseEnhancedModel from './base_enhanced_model.ts';
import { CronProcessLogStatus } from '#contracts/enums/cron';

export default class CronProcessLog extends BaseEnhancedModel {
  public static readonly table = 'tbl_cron_process_logs';

  @column()
  declare processId: string;

  @column()
  declare processName: string;

  @column()
  declare status: CronProcessLogStatus;

  @column()
  declare errorDetails: Record<string, unknown> | null;

  @column()
  declare meta: Record<string, unknown> | null;
}
