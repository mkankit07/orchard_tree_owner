import Tree from '#models/tree';
import { BaseSchema } from '@adonisjs/lucid/schema';

export default class CreateTreesTable extends BaseSchema {
  async up(): Promise<void> {
    this.schema.createTable(Tree.table, (table) => {
      table.string(Tree.columnName('id'), 20).primary();
      table.string(Tree.columnName('name'), 255).index().notNullable();
      table.string(Tree.columnName('species'), 255).notNullable();
      table.integer(Tree.columnName('age')).notNullable();
      table.string(Tree.columnName('gardenId'), 20).notNullable().index();
      table.string(Tree.columnName('status'), 255).defaultTo('active');
      table.boolean(Tree.columnName('isHealthy')).defaultTo(true);
      table.boolean(Tree.columnName('isFruitBearing')).defaultTo(false);
      table.integer(Tree.columnName('height')).notNullable();
      table.string(Tree.columnName('photoUrl'), 255).notNullable();

      table.timestamp(Tree.columnName('createdAt'), { useTz: true }).index().notNullable();
      table.timestamp(Tree.columnName('updatedAt'), { useTz: true }).index().notNullable();
    });
  }

  async down(): Promise<void> {
    this.schema.dropTable(Tree.table);
  }
}
