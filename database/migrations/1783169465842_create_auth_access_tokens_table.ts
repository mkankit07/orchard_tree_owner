import { BaseSchema } from '@adonisjs/lucid/schema';

export default class CreateUserAccessTokensTable extends BaseSchema {
  public readonly table = 'tbl_auth_access_tokens';

  async up(): Promise<void> {
    this.schema.createTable(this.table, (table) => {
      table.increments('id');
      table.string('tokenable_id').notNullable().references('id').inTable('tbl_users').onDelete('CASCADE');

      table.string('type').notNullable();
      table.string('name').nullable();
      table.string('hash').notNullable();
      table.text('abilities').notNullable();
      table.timestamp('created_at');
      table.timestamp('updated_at');
      table.timestamp('last_used_at').nullable();
      table.timestamp('expires_at').nullable();
    });
  }

  async down(): Promise<void> {
    this.schema.dropTable(this.table);
  }
}
