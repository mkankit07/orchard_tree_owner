import RequestValidator from '#decorators/request_validator';
import type { HttpContext } from '@adonisjs/core/http';
import { ResponseBuilder } from '#helpers/response';
import harvestService from '#services/harvest_service';
import { HarvestPlanValidator, HarvestStatusUpdateValidator } from '#validators/requests/orchard/harvest_validators';

export default class HarvestController {
  @RequestValidator(HarvestPlanValidator)
  public async plan({ request, response }: HttpContext): Promise<void> {
    const payload = request.only(['treeId', 'userId', 'gardenId', 'subscriptionId', 'season', 'estimatedYieldKg']);
    const harvest = await harvestService.plan(payload);
    response.status(201).send(new ResponseBuilder().setMessage('Harvest planned').setData(harvest).build());
  }

  @RequestValidator(HarvestStatusUpdateValidator)
  public async updateStatus({ params, request, response }: HttpContext): Promise<void> {
    const payload = request.only(['status', 'qualityCheckNote', 'courierTrackingNumber']);
    const harvest = await harvestService.updateStatus(params.id, payload.status as never, payload);
    if (!harvest) {
      response.status(404).send(ResponseBuilder.error(404, 'Harvest not found'));
      return;
    }

    response.status(200).send(new ResponseBuilder().setMessage('Harvest status updated').setData(harvest).build());
  }

  public async userHarvests({ params, request, response }: HttpContext): Promise<void> {
    const page = Number(request.input('page', 1));
    const perPage = Number(request.input('perPage', 20));
    const data = await harvestService.listByUser(params.id, page, perPage);
    response.status(200).send(new ResponseBuilder().setMessage('Harvests fetched').setData(data).build());
  }
}
