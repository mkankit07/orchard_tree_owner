import Notification from '#models/notification';
import { BaseSchema } from '@adonisjs/lucid/schema';

export default class CreateNotificationsTable extends BaseSchema {
  async up(): Promise<void> {
    this.schema.createTable(Notification.table, (table) => {
      table.string(Notification.columnName('id'), 20).primary();
      table.string(Notification.columnName('userId'), 20).notNullable().index();
      table.string(Notification.columnName('channel'), 30).notNullable().index();
      table.string(Notification.columnName('type'), 100).notNullable().index();
      table.string(Notification.columnName('subject'), 255).notNullable();
      table.string(Notification.columnName('message'), 2000).notNullable();
      table.string(Notification.columnName('status'), 30).notNullable().index();
      table.dateTime(Notification.columnName('sentAt')).nullable();
      table.jsonb(Notification.columnName('meta')).notNullable().defaultTo('{}');
      table.timestamp(Notification.columnName('createdAt'), { useTz: true }).index().notNullable();
      table.timestamp(Notification.columnName('updatedAt'), { useTz: true }).index().notNullable();
    });
  }

  async down(): Promise<void> {
    this.schema.dropTable(Notification.table);
  }
}
