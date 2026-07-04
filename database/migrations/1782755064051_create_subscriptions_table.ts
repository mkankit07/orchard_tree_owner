import Subscription from '#models/subscription';
import { BaseSchema } from '@adonisjs/lucid/schema';

export default class CreateSubscriptionsTable extends BaseSchema {
  async up(): Promise<void> {
    this.schema.createTable(Subscription.table, (table) => {
      table.string(Subscription.columnName('id'), 20).primary();
      table.string(Subscription.columnName('userId'), 20).notNullable().index();
      table.string(Subscription.columnName('planId'), 20).notNullable().index();
      table.timestamp(Subscription.columnName('startDate'), { useTz: true }).notNullable();
      table.timestamp(Subscription.columnName('endDate'), { useTz: true }).notNullable();
      table.boolean(Subscription.columnName('isActive')).defaultTo(true);
      table.timestamp(Subscription.columnName('createdAt'), { useTz: true }).index().notNullable();
      table.timestamp(Subscription.columnName('updatedAt'), { useTz: true }).index().notNullable();
    });
  }

  async down(): Promise<void> {
    this.schema.dropTable(Subscription.table);
  }
}
