import { customMessages } from '#validators/messages/custom_messages';
import vine from '@vinejs/vine';

export const UserRequestValidator = vine.create(
  vine.object({
    phone: vine.string().minLength(10).maxLength(15).regex(/^\d+$/),
  }),
);
UserRequestValidator.messagesProvider = customMessages;
