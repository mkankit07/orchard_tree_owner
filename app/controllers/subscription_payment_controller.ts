import RequestValidator from '#decorators/request_validator';
import type { HttpContext } from '@adonisjs/core/http';
import { ResponseBuilder } from '#helpers/response';
import subscriptionService from '#services/subscription_service';
import paymentService from '#services/payment_service';
import {
  SubscriptionCreateValidator,
  CreateOrderValidator,
  RetryPaymentValidator,
} from '#validators/requests/orchard/subscription_payment_validators';

export default class SubscriptionPaymentController {
  @RequestValidator(SubscriptionCreateValidator)
  public async createSubscription({ request, response }: HttpContext): Promise<void> {
    const payload = request.only(['userId', 'planId']);
    const subscription = await subscriptionService.createPending(payload.userId, payload.planId);
    response
      .status(201)
      .send(new ResponseBuilder().setMessage('Pending subscription created').setData(subscription).build());
  }

  @RequestValidator(CreateOrderValidator)
  public async createOrder({ request, response }: HttpContext): Promise<void> {
    const payload = request.only(['subscriptionId']);
    const order = await paymentService.createOrder(payload.subscriptionId);
    response.status(200).send(new ResponseBuilder().setMessage('Razorpay order created').setData(order).build());
  }

  public async webhook({ request, response }: HttpContext): Promise<void> {
    const rawBody = request.raw() || '';
    const signature = request.header('x-razorpay-signature') || '';
    const payload = request.body();
    const subscriptionId = await paymentService.processWebhook(rawBody, signature, payload);
    response
      .status(200)
      .send(new ResponseBuilder().setMessage('Webhook processed').setData({ subscriptionId }).build());
  }

  @RequestValidator(RetryPaymentValidator)
  public async retryPayment({ request, response }: HttpContext): Promise<void> {
    const payload = request.only(['subscriptionId']);
    const order = await paymentService.retry(payload.subscriptionId);
    response.status(200).send(new ResponseBuilder().setMessage('Retry order created').setData(order).build());
  }
}
