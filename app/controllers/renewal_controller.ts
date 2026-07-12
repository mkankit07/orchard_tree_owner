import RequestValidator from '#decorators/request_validator';
import type { HttpContext } from '@adonisjs/core/http';
import { ResponseBuilder } from '#helpers/response';
import renewalService from '#services/renewal_service';
import { RenewSubscriptionValidator } from '#validators/requests/orchard/renewal_validators';

export default class RenewalController {
  @RequestValidator(RenewSubscriptionValidator)
  public async renewSubscription({ params, request, response }: HttpContext): Promise<void> {
    const payload = request.only(['durationInDays']);
    const subscription = await renewalService.renew(params.id, payload.durationInDays);
    response.status(200).send(new ResponseBuilder().setMessage('Subscription renewed').setData(subscription).build());
  }

  public async expireWithoutRenewal({ params, response }: HttpContext): Promise<void> {
    await renewalService.expireWithoutRenewal(params.id);
    response
      .status(200)
      .send(
        new ResponseBuilder().setMessage('Subscription expired and tree released').setData({ id: params.id }).build(),
      );
  }
}
