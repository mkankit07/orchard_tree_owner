import WelcomeKit from '#models/welcome_kit';
import { BaseSchema } from '@adonisjs/lucid/schema';

export default class CreateWelcomeKitsTable extends BaseSchema {
  async up(): Promise<void> {
    this.schema.createTable(WelcomeKit.table, (table) => {
      table.string(WelcomeKit.columnName('id'), 20).primary();
      table.string(WelcomeKit.columnName('userId'), 20).notNullable().index();
      table.string(WelcomeKit.columnName('subscriptionId'), 20).notNullable().index();
      table.string(WelcomeKit.columnName('status'), 40).notNullable().index();
      table.string(WelcomeKit.columnName('courierTrackingNumber'), 100).nullable();
      table.dateTime(WelcomeKit.columnName('dispatchedAt')).nullable();
      table.dateTime(WelcomeKit.columnName('deliveredAt')).nullable();
      table.jsonb(WelcomeKit.columnName('meta')).notNullable().defaultTo('{}');
      table.timestamp(WelcomeKit.columnName('createdAt'), { useTz: true }).index().notNullable();
      table.timestamp(WelcomeKit.columnName('updatedAt'), { useTz: true }).index().notNullable();
    });
  }

  async down(): Promise<void> {
    this.schema.dropTable(WelcomeKit.table);
  }
}
