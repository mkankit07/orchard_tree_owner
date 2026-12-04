import Plan from '#models/plan';
import { BaseSchema } from '@adonisjs/lucid/schema';

export default class CreatePlansTable extends BaseSchema {
  async up(): Promise<void> {
    this.schema.createTable(Plan.table, (table) => {
      table.string(Plan.columnName('id'), 20).primary();
      table.string(Plan.columnName('name'), 255).index().notNullable();
      table.string(Plan.columnName('description'), 255).notNullable();
      table.integer(Plan.columnName('price')).notNullable();
      table.integer(Plan.columnName('durationInDays')).notNullable();
      table.boolean(Plan.columnName('isActive')).defaultTo(true);
      table.timestamp(Plan.columnName('createdAt'), { useTz: true }).index().notNullable();
      table.timestamp(Plan.columnName('updatedAt'), { useTz: true }).index().notNullable();
    });
  }

  async down(): Promise<void> {
    this.schema.dropTable(Plan.table);
  }
}
