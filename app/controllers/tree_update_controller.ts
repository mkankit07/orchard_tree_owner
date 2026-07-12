import RequestValidator from '#decorators/request_validator';
import type { HttpContext } from '@adonisjs/core/http';
import { ResponseBuilder } from '#helpers/response';
import treeUpdateService from '#services/tree_update_service';
import { TreeUpdateCreateValidator } from '#validators/requests/orchard/tree_update_validators';

export default class TreeUpdateController {
  @RequestValidator(TreeUpdateCreateValidator)
  public async create({ params, request, response }: HttpContext): Promise<void> {
    const payload = request.only(['recordedByUserId', 'photoUrl', 'height', 'healthNote', 'farmerNotes', 'cctvUrl']);
    await treeUpdateService.create(params.id, payload.recordedByUserId, payload);
    response.status(201).send(new ResponseBuilder().setMessage('Tree update created').build());
  }

  public async index({ params, request, response }: HttpContext): Promise<void> {
    const page = Number(request.input('page', 1));
    const perPage = Number(request.input('perPage', 20));
    const updates = await treeUpdateService.listByTree(params.id, page, perPage);
    response.status(200).send(new ResponseBuilder().setMessage('Tree updates fetched').setData(updates).build());
  }
}
