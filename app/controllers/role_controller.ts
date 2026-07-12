import RequestValidator from '#decorators/request_validator';
import type { HttpContext } from '@adonisjs/core/http';
import { ResponseBuilder } from '#helpers/response';
import roleService from '#services/role_service';
import {
  AssignRoleValidator,
  RoleCreateValidator,
  RoleUpdateValidator,
} from '#validators/requests/orchard/role_validators';

export default class RoleController {
  public async index({ request, response }: HttpContext): Promise<void> {
    const page = Number(request.input('page', 1));
    const perPage = Number(request.input('perPage', 20));
    const roles = await roleService.list(page, perPage);
    response.status(200).send(new ResponseBuilder().setMessage('Roles fetched').setData(roles).build());
  }

  @RequestValidator(RoleCreateValidator)
  public async store({ request, response }: HttpContext): Promise<void> {
    const payload = request.only(['name', 'description', 'accessList']);
    const role = await roleService.create(payload);
    response.status(201).send(new ResponseBuilder().setMessage('Role created').setData(role).build());
  }

  @RequestValidator(RoleUpdateValidator)
  public async update({ params, request, response }: HttpContext): Promise<void> {
    const payload = request.only(['name', 'description', 'accessList', 'isActive']);
    const role = await roleService.update(params.id, payload);
    if (!role) {
      response.status(404).send(ResponseBuilder.error(404, 'Role not found'));
      return;
    }

    response.status(200).send(new ResponseBuilder().setMessage('Role updated').setData(role).build());
  }

  public async destroy({ params, response }: HttpContext): Promise<void> {
    const deleted = await roleService.remove(params.id);
    if (!deleted) {
      response.status(404).send(ResponseBuilder.error(404, 'Role not found'));
      return;
    }

    response.status(200).send(new ResponseBuilder().setMessage('Role deleted').setData({ deleted }).build());
  }

  @RequestValidator(AssignRoleValidator)
  public async assign({ request, response }: HttpContext): Promise<void> {
    const payload = request.only(['userId', 'roleName']);
    const user = await roleService.assignToUser(payload.userId, payload.roleName);
    response.status(200).send(new ResponseBuilder().setMessage('Role assigned').setData(user).build());
  }
}
