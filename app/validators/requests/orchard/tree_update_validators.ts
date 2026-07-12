import vine from '@vinejs/vine';
import { customMessages } from '#validators/messages/custom_messages';

export const TreeUpdateCreateValidator = vine.create(
  vine.object({
    recordedByUserId: vine.string().trim().maxLength(20),
    photoUrl: vine.string().trim().url(),
    height: vine.number().min(0),
    healthNote: vine.string().trim().minLength(2).maxLength(500),
    farmerNotes: vine.string().trim().maxLength(1000).optional(),
    cctvUrl: vine.string().trim().url().optional(),
  }),
);
TreeUpdateCreateValidator.messagesProvider = customMessages;
