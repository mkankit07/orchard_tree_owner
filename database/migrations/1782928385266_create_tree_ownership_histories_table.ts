import TreeOwnershipHistory from '#models/tree_ownership_history';
import { BaseSchema } from '@adonisjs/lucid/schema';

export default class CreateTreeOwnershipHistoriesTable extends BaseSchema {
  async up(): Promise<void> {
    this.schema.createTable(TreeOwnershipHistory.table, (table) => {
      table.string(TreeOwnershipHistory.columnName('id'), 20).primary();
      table.string(TreeOwnershipHistory.columnName('treeId'), 20).notNullable().index();
      table.string(TreeOwnershipHistory.columnName('userId'), 20).notNullable().index();
      table.integer(TreeOwnershipHistory.columnName('ownershipOrder')).notNullable();
      table.string(TreeOwnershipHistory.columnName('status'), 20).notNullable();
      table.string(TreeOwnershipHistory.columnName('transferReason'), 255).nullable();
      table.dateTime(TreeOwnershipHistory.columnName('acquiredAt')).notNullable();
      table.dateTime(TreeOwnershipHistory.columnName('relinquishedAt')).nullable();
      table.timestamp(TreeOwnershipHistory.columnName('createdAt'), { useTz: true }).index().notNullable();
      table.timestamp(TreeOwnershipHistory.columnName('updatedAt'), { useTz: true }).index().notNullable();
    });
  }

  async down(): Promise<void> {
    this.schema.dropTable(TreeOwnershipHistory.table);
  }
}
