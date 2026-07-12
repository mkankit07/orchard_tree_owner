import Certificate from '#models/certificate';
import { BaseSchema } from '@adonisjs/lucid/schema';

export default class CreateCertificatesTable extends BaseSchema {
  async up(): Promise<void> {
    this.schema.createTable(Certificate.table, (table) => {
      table.string(Certificate.columnName('id'), 20).primary();
      table.string(Certificate.columnName('userId'), 20).notNullable().index();
      table.string(Certificate.columnName('treeId'), 20).notNullable().index();
      table.string(Certificate.columnName('subscriptionId'), 20).notNullable().index();
      table.string(Certificate.columnName('certificateNumber'), 50).notNullable().unique();
      table.string(Certificate.columnName('pdfUrl'), 1024).notNullable();
      table.dateTime(Certificate.columnName('issuedAt')).notNullable();
      table.dateTime(Certificate.columnName('archivedAt')).nullable();
      table.jsonb(Certificate.columnName('meta')).notNullable().defaultTo('{}');
      table.timestamp(Certificate.columnName('createdAt'), { useTz: true }).index().notNullable();
      table.timestamp(Certificate.columnName('updatedAt'), { useTz: true }).index().notNullable();
    });
  }

  async down(): Promise<void> {
    this.schema.dropTable(Certificate.table);
  }
}
