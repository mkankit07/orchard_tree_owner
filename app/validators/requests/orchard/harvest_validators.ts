import vine from '@vinejs/vine';
import { customMessages } from '#validators/messages/custom_messages';

export const HarvestPlanValidator = vine.create(
  vine.object({
    treeId: vine.string().trim().maxLength(20),
    userId: vine.string().trim().maxLength(20),
    gardenId: vine.string().trim().maxLength(20),
    subscriptionId: vine.string().trim().maxLength(20),
    season: vine.string().trim().minLength(2).maxLength(60),
    estimatedYieldKg: vine.number().positive(),
  }),
);
HarvestPlanValidator.messagesProvider = customMessages;

export const HarvestStatusUpdateValidator = vine.create(
  vine.object({
    status: vine.enum(['planned', 'quality_check', 'packed', 'shipped', 'delivered'] as const),
    qualityCheckNote: vine.string().trim().maxLength(500).optional(),
    courierTrackingNumber: vine.string().trim().maxLength(100).optional(),
  }),
);
HarvestStatusUpdateValidator.messagesProvider = customMessages;
