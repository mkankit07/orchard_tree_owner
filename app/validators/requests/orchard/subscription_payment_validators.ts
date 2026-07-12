import vine from '@vinejs/vine';
import { customMessages } from '#validators/messages/custom_messages';

export const SubscriptionCreateValidator = vine.create(
  vine.object({
    userId: vine.string().trim().maxLength(20),
    planId: vine.string().trim().maxLength(20),
  }),
);
SubscriptionCreateValidator.messagesProvider = customMessages;

export const CreateOrderValidator = vine.create(
  vine.object({
    subscriptionId: vine.string().trim().maxLength(20),
  }),
);
CreateOrderValidator.messagesProvider = customMessages;

export const RetryPaymentValidator = CreateOrderValidator;
