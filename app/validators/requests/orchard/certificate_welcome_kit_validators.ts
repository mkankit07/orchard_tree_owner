import vine from '@vinejs/vine';
import { customMessages } from '#validators/messages/custom_messages';

export const CertificateGenerateValidator = vine.create(
  vine.object({
    userId: vine.string().trim().maxLength(20),
    treeId: vine.string().trim().maxLength(20),
    subscriptionId: vine.string().trim().maxLength(20),
  }),
);
CertificateGenerateValidator.messagesProvider = customMessages;

export const WelcomeKitStatusValidator = vine.create(
  vine.object({
    status: vine.enum(['pending_print', 'printed', 'dispatched', 'delivered'] as const),
    courierTrackingNumber: vine.string().trim().maxLength(100).optional(),
  }),
);
WelcomeKitStatusValidator.messagesProvider = customMessages;
