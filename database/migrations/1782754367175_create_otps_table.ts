import Otp from '#models/otp';
import { BaseSchema } from '@adonisjs/lucid/schema';

export default class CreateOtpsTable extends BaseSchema {
  async up(): Promise<void> {
    this.schema.createTable(Otp.table, (table) => {
      table.string(Otp.columnName('id'), 20).primary();
      table.string(Otp.columnName('code'), 10).notNullable();
      table.string(Otp.columnName('hashCode')).index();
      table.string(Otp.columnName('userId'), 20).notNullable().index();
      table.timestamp(Otp.columnName('expiresAt'), { useTz: true }).index().notNullable();
      table.json(Otp.columnName('deviceDetails'));
      table.timestamp(Otp.columnName('createdAt'), { useTz: true }).index().notNullable();
      table.timestamp(Otp.columnName('updatedAt'), { useTz: true }).index().notNullable();
    });
  }

  async down(): Promise<void> {
    this.schema.dropTable(Otp.table);
  }
}
