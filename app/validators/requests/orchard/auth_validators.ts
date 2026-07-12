import vine from '@vinejs/vine';
import { customMessages } from '#validators/messages/custom_messages';

export const ResendOtpValidator = vine.create(
  vine.object({
    phone: vine.string().trim().minLength(10).maxLength(15),
    deviceDetails: vine.object({}).allowUnknownProperties().optional(),
  }),
);
ResendOtpValidator.messagesProvider = customMessages;

export const VerifyOtpValidator = vine.create(
  vine.object({
    phone: vine.string().trim().minLength(10).maxLength(15),
    otp: vine.string().trim().fixedLength(6),
    hashCode: vine.string().trim().fixedLength(64),
  }),
);
VerifyOtpValidator.messagesProvider = customMessages;

export const LoginValidator = vine.create(
  vine.object({
    phone: vine.string().trim().minLength(10).maxLength(15),
    fullName: vine.string().trim().minLength(2).maxLength(255).optional(),
    email: vine.string().trim().email().optional(),
    deviceDetails: vine.object({}).allowUnknownProperties().optional(),
  }),
);
LoginValidator.messagesProvider = customMessages;

export const UpdateProfileValidator = vine.create(
  vine.object({
    fullName: vine.string().trim().minLength(2).maxLength(255),
  }),
);
UpdateProfileValidator.messagesProvider = customMessages;
