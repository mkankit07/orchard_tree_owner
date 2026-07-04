import { belongsTo, column } from '@adonisjs/lucid/orm';
import { type BelongsTo } from '@adonisjs/lucid/types/relations';
import User from './user.ts';
import { DateTime } from 'luxon';
import { AccessToken } from '@adonisjs/auth/access_tokens';

export default class UserAccessToken extends AccessToken {
  public static readonly table = 'tbl_user_access_tokens';

  @column()
  declare userId: string;

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>;

  @column()
  declare type: string;

  @column()
  declare token: string;

  @column()
  declare name: string;

  @column()
  declare expiresIn: DateTime;
}
