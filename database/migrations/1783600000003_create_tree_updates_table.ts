import TreeUpdate from '#models/tree_update';
import { BaseSchema } from '@adonisjs/lucid/schema';

export default class CreateTreeUpdatesTable extends BaseSchema {
  async up(): Promise<void> {
    this.schema.createTable(TreeUpdate.table, (table) => {
      table.string(TreeUpdate.columnName('id'), 20).primary();
      table.string(TreeUpdate.columnName('treeId'), 20).notNullable().index();
      table.string(TreeUpdate.columnName('recordedByUserId'), 20).notNullable().index();
      table.string(TreeUpdate.columnName('photoUrl'), 1024).notNullable();
      table.integer(TreeUpdate.columnName('height')).notNullable();
      table.string(TreeUpdate.columnName('healthNote'), 500).notNullable();
      table.string(TreeUpdate.columnName('farmerNotes'), 1000).nullable();
      table.string(TreeUpdate.columnName('cctvUrl'), 1024).nullable();
      table.dateTime(TreeUpdate.columnName('measuredAt')).notNullable();
      table.timestamp(TreeUpdate.columnName('createdAt'), { useTz: true }).index().notNullable();
      table.timestamp(TreeUpdate.columnName('updatedAt'), { useTz: true }).index().notNullable();
    });
  }

  async down(): Promise<void> {
    this.schema.dropTable(TreeUpdate.table);
  }
}
