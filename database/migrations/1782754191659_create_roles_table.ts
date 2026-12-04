import Role from '#models/role';
import { BaseSchema } from '@adonisjs/lucid/schema';

export default class CreateRolesTable extends BaseSchema {
  async up(): Promise<void> {
    this.schema.createTable(Role.table, (table) => {
      table.string(Role.columnName('id'), 20).primary();
      table.string(Role.columnName('name')).notNullable().index();
      table.string(Role.columnName('description'), 255).notNullable();
      table.boolean(Role.columnName('isActive')).defaultTo(true);
      table.json(Role.columnName('accessList')).notNullable();
      table.timestamp(Role.columnName('createdAt'), { useTz: true }).index().notNullable();
      table.timestamp(Role.columnName('updatedAt'), { useTz: true }).index().notNullable();
    });
  }

  async down(): Promise<void> {
    this.schema.dropTable(Role.table);
  }
}
