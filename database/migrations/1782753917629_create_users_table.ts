import User from '#models/user';
import { BaseSchema } from '@adonisjs/lucid/schema';

export default class CreateUsersTable extends BaseSchema {
  async up(): Promise<void> {
    this.schema.createTable(User.table, (table) => {
      table.string(User.columnName('id'), 20).primary();
      table.string(User.columnName('fullName'), 255).notNullable();
      table.string(User.columnName('email'), 255).notNullable().index();
      table.string(User.columnName('phone'), 20).notNullable().index();
      table.string(User.columnName('status'), 20);
      table.boolean(User.columnName('isActive')).defaultTo(true);
      table.string(User.columnName('role'), 20);
      table.timestamp(User.columnName('createdAt'), { useTz: true }).index().notNullable();
      table.timestamp(User.columnName('updatedAt'), { useTz: true }).index().notNullable();
    });
  }

  async down(): Promise<void> {
    this.schema.dropTable(User.table);
  }
}
