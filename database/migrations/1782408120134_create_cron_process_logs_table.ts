import CronProcessLog from '#models/cron_process_log';
import { BaseSchema } from '@adonisjs/lucid/schema';

export default class CreateCronProcessLogsTable extends BaseSchema {
  async up(): Promise<void> {
    this.schema.createTable(CronProcessLog.table, (table) => {
      table.string(CronProcessLog.columnName('id'), 20).primary();
      table.string(CronProcessLog.columnName('processName'), 100).index().notNullable();
      table.string(CronProcessLog.columnName('processId'), 50).index().notNullable();
      table.string(CronProcessLog.columnName('status'), 20).index();
      table.jsonb(CronProcessLog.columnName('meta')).nullable();
      table.jsonb(CronProcessLog.columnName('errorDetails')).nullable();
      table.timestamp(CronProcessLog.columnName('createdAt'));
      table.timestamp(CronProcessLog.columnName('updatedAt'));
    });
  }

  async down(): Promise<void> {
    this.schema.dropTable(CronProcessLog.table);
  }
}
