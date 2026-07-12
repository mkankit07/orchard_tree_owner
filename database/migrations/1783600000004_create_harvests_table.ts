import Harvest from '#models/harvest';
import { BaseSchema } from '@adonisjs/lucid/schema';

export default class CreateHarvestsTable extends BaseSchema {
  async up(): Promise<void> {
    this.schema.createTable(Harvest.table, (table) => {
      table.string(Harvest.columnName('id'), 20).primary();
      table.string(Harvest.columnName('treeId'), 20).notNullable().index();
      table.string(Harvest.columnName('userId'), 20).notNullable().index();
      table.string(Harvest.columnName('gardenId'), 20).notNullable().index();
      table.string(Harvest.columnName('subscriptionId'), 20).notNullable().index();
      table.string(Harvest.columnName('season'), 60).notNullable().index();
      table.integer(Harvest.columnName('estimatedYieldKg')).notNullable();
      table.string(Harvest.columnName('status'), 40).notNullable().index();
      table.string(Harvest.columnName('qualityCheckNote'), 500).nullable();
      table.string(Harvest.columnName('courierTrackingNumber'), 100).nullable();
      table.dateTime(Harvest.columnName('harvestedAt')).nullable();
      table.dateTime(Harvest.columnName('shippedAt')).nullable();
      table.dateTime(Harvest.columnName('deliveredAt')).nullable();
      table.jsonb(Harvest.columnName('meta')).notNullable().defaultTo('{}');
      table.timestamp(Harvest.columnName('createdAt'), { useTz: true }).index().notNullable();
      table.timestamp(Harvest.columnName('updatedAt'), { useTz: true }).index().notNullable();
    });
  }

  async down(): Promise<void> {
    this.schema.dropTable(Harvest.table);
  }
}
