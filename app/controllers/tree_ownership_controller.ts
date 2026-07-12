import type { HttpContext } from '@adonisjs/core/http';
import { ResponseBuilder } from '#helpers/response';
import treeOwnershipService from '#services/tree_ownership_service';

export default class TreeOwnershipController {
  public async userTree({ params, response }: HttpContext): Promise<void> {
    const data = await treeOwnershipService.getUserTree(params.id);
    response.status(200).send(new ResponseBuilder().setMessage('User tree fetched').setData(data).build());
  }
}
