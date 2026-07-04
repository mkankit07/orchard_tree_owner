import { customMessages } from '#validators/messages/custom_messages';
import vine from '@vinejs/vine';

export const VerifyOtpValidator = vine.create(
  vine.object({
    otp: vine.string().minLength(6).maxLength(6).regex(/^\d+$/),
    hashCode: vine.string().minLength(64).maxLength(64),
  }),
);
VerifyOtpValidator.messagesProvider = customMessages;
