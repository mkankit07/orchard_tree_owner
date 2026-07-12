import { customMessages } from '#validators/messages/custom_messages';
import vine from '@vinejs/vine';

export const UserRequestValidator = vine.create(
  vine.object({
    phone: vine.string().minLength(10).maxLength(15).regex(/^\d+$/),
  }),
);
UserRequestValidator.messagesProvider = customMessages;

export const TestRequestValidator = vine.create(
  vine.object({
    name: vine.string().trim().minLength(2),
    email: vine.string().trim().email(),
    age: vine.number().positive(),
    gender: vine.enum(['male', 'female', 'other'] as const),
  }),
);
TestRequestValidator.messagesProvider = customMessages;
