import vine from '@vinejs/vine';
import { customMessages } from '#validators/messages/custom_messages';

export const RenewSubscriptionValidator = vine.create(
  vine.object({
    durationInDays: vine.number().positive(),
  }),
);
RenewSubscriptionValidator.messagesProvider = customMessages;
