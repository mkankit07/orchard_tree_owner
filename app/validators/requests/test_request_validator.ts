import { customMessages } from '#validators/messages/custom_messages';
import vine from '@vinejs/vine';

export const TestRequestValidator = vine.create(
  vine.object({
    name: vine.string().minLength(2).maxLength(100),
    email: vine.string().email(),
    age: vine.number().min(18).max(100),
    gender: vine.string(),
  }),
);
TestRequestValidator.messagesProvider = customMessages;
