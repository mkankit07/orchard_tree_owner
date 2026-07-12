import type { HttpContext } from '@adonisjs/core/http';
import type { NextFn } from '@adonisjs/core/types/http';
import Role from '#models/role';

export default class AccessListMiddleware {
  public async handle(ctx: HttpContext, next: NextFn, options: { permission?: string } = {}): Promise<void> {
    await ctx.auth.authenticate();

    const permission = options.permission;
    if (!permission) {
      return next();
    }

    const user = ctx.auth.user;
    if (!user?.role) {
      ctx.response.forbidden({ message: 'Forbidden' });
      return;
    }

    const role = await Role.findOne({ name: user.role as never, isActive: true });
    if (!role) {
      ctx.response.forbidden({ message: 'Forbidden' });
      return;
    }

    const accessList = role.accessList;
    let allowed = false;

    if (Array.isArray(accessList)) {
      allowed = accessList.includes(permission);
    } else if (accessList && typeof accessList === 'object') {
      allowed = Boolean((accessList as Record<string, unknown>)[permission]);
    }

    if (!allowed) {
      ctx.response.forbidden({ message: 'Forbidden' });
      return;
    }

    return next();
  }
}
