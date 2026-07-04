import Garden from '#models/garden';
import { BaseSchema } from '@adonisjs/lucid/schema';

export default class CreateGardensTable extends BaseSchema {
  async up(): Promise<void> {
    this.schema.createTable(Garden.table, (table) => {
      table.string(Garden.columnName('id'), 20).primary();
      table.string(Garden.columnName('name'), 255).index().notNullable();
      table.integer(Garden.columnName('size')).notNullable();
      table.string(Garden.columnName('state'), 255).notNullable();
      table.string(Garden.columnName('city'), 255).index().notNullable();
      table.string(Garden.columnName('country'), 255).notNullable();
      table.boolean(Garden.columnName('isActive')).defaultTo(true);
      table.boolean(Garden.columnName('isAvailable')).defaultTo(true);
      table.timestamp(Garden.columnName('createdAt'), { useTz: true }).index().notNullable();
      table.timestamp(Garden.columnName('updatedAt'), { useTz: true }).index().notNullable();
    });
  }

  async down(): Promise<void> {
    this.schema.dropTable(Garden.table);
  }
}
