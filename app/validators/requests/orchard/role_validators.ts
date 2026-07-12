import vine from '@vinejs/vine';
import { customMessages } from '#validators/messages/custom_messages';

export const RoleCreateValidator = vine.create(
  vine.object({
    name: vine.string().trim().minLength(2).maxLength(50),
    description: vine.string().trim().minLength(2).maxLength(255),
    accessList: vine.object({}).allowUnknownProperties(),
  }),
);
RoleCreateValidator.messagesProvider = customMessages;

export const RoleUpdateValidator = vine.create(
  vine.object({
    name: vine.string().trim().minLength(2).maxLength(50).optional(),
    description: vine.string().trim().minLength(2).maxLength(255).optional(),
    accessList: vine.object({}).allowUnknownProperties().optional(),
    isActive: vine.boolean().optional(),
  }),
);
RoleUpdateValidator.messagesProvider = customMessages;

export const AssignRoleValidator = vine.create(
  vine.object({
    userId: vine.string().trim().maxLength(20),
    roleName: vine.string().trim().minLength(2).maxLength(50),
  }),
);
AssignRoleValidator.messagesProvider = customMessages;
