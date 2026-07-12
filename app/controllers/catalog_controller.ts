import RequestValidator from '#decorators/request_validator';
import type { HttpContext } from '@adonisjs/core/http';
import { ResponseBuilder } from '#helpers/response';
import catalogService from '#services/catalog_service';
import type { TreeStatusEnum } from '#models/tree';
import {
  GardenCreateValidator,
  GardenUpdateValidator,
  PlanCreateValidator,
  PlanUpdateValidator,
  TreeCreateValidator,
  TreeUpdateValidator,
} from '#validators/requests/orchard/catalog_validators';

export default class CatalogController {
  public async gardens({ request, response }: HttpContext): Promise<void> {
    const page = Number(request.input('page', 1));
    const perPage = Number(request.input('perPage', 20));
    const { data, meta } = await catalogService.listGardens(page, perPage);
    response.status(200).send(
      new ResponseBuilder()
        .setMessage('Gardens fetched')
        .setData(data || {})
        .setMetaData(meta || {})
        .build(),
    );
  }

  @RequestValidator(GardenCreateValidator)
  public async createGarden({ request, response }: HttpContext): Promise<void> {
    const payload = request.only(['name', 'size', 'state', 'city', 'country', 'isActive', 'isAvailable']);
    await catalogService.createGarden(payload);
    response.status(201).send(new ResponseBuilder().setMessage('Garden created').build());
  }

  @RequestValidator(GardenUpdateValidator)
  public async updateGarden({ params, request, response }: HttpContext): Promise<void> {
    const payload = request.only(['name', 'size', 'state', 'city', 'country', 'isActive', 'isAvailable']);
    await catalogService.updateGarden(params.id, payload);
    response.status(200).send(new ResponseBuilder().setMessage('Garden updated').build());
  }

  public async trees({ request, response }: HttpContext): Promise<void> {
    const page = Number(request.input('page', 1));
    const perPage = Number(request.input('perPage', 20));
    const data = await catalogService.listTrees(page, perPage);
    response.status(200).send(new ResponseBuilder().setMessage('Trees fetched').setData(data).build());
  }

  @RequestValidator(TreeCreateValidator)
  public async createTree({ request, response }: HttpContext): Promise<void> {
    const payload = request.only([
      'name',
      'species',
      'age',
      'gardenId',
      'status',
      'isHealthy',
      'isFruitBearing',
      'height',
      'photoUrl',
    ]);
    await catalogService.createTree({
      ...payload,
      status: (payload.status || 'active') as TreeStatusEnum,
    });
    response.status(201).send(new ResponseBuilder().setMessage('Tree created').build());
  }

  @RequestValidator(TreeUpdateValidator)
  public async updateTree({ params, request, response }: HttpContext): Promise<void> {
    const payload = request.only([
      'name',
      'species',
      'age',
      'gardenId',
      'status',
      'isHealthy',
      'isFruitBearing',
      'height',
      'photoUrl',
    ]);
    const tree = await catalogService.updateTree(params.id, {
      ...payload,
      status: payload.status as TreeStatusEnum | undefined,
    });
    if (!tree) {
      response.status(404).send(ResponseBuilder.error(404, 'Tree not found'));
      return;
    }

    response.status(200).send(new ResponseBuilder().setMessage('Tree updated').build());
  }

  public async plans({ request, response }: HttpContext): Promise<void> {
    const page = Number(request.input('page', 1));
    const perPage = Number(request.input('perPage', 20));
    const data = await catalogService.listPlans(page, perPage);
    response.status(200).send(new ResponseBuilder().setMessage('Plans fetched').setData(data).build());
  }

  @RequestValidator(PlanCreateValidator)
  public async createPlan({ request, response }: HttpContext): Promise<void> {
    const payload = request.only(['name', 'description', 'price', 'durationInDays', 'isActive']);
    const plan = await catalogService.createPlan(payload);
    response.status(201).send(new ResponseBuilder().setMessage('Plan created').setData(plan).build());
  }

  @RequestValidator(PlanUpdateValidator)
  public async updatePlan({ params, request, response }: HttpContext): Promise<void> {
    const payload = request.only(['name', 'description', 'price', 'durationInDays', 'isActive']);
    const plan = await catalogService.updatePlan(params.id, payload);
    if (!plan) {
      response.status(404).send(ResponseBuilder.error(404, 'Plan not found'));
      return;
    }

    response.status(200).send(new ResponseBuilder().setMessage('Plan updated').setData(plan).build());
  }
}
