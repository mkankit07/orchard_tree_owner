import vine from '@vinejs/vine';
import { customMessages } from '#validators/messages/custom_messages';

export const GardenCreateValidator = vine.create(
  vine.object({
    name: vine.string().trim().minLength(2).maxLength(255),
    size: vine.number().positive(),
    state: vine.string().trim().minLength(2).maxLength(255),
    city: vine.string().trim().minLength(2).maxLength(255),
    country: vine.string().trim().minLength(2).maxLength(255),
    isActive: vine.boolean().optional(),
    isAvailable: vine.boolean().optional(),
  }),
);
GardenCreateValidator.messagesProvider = customMessages;

export const GardenUpdateValidator = vine.create(
  vine.object({
    name: vine.string().trim().minLength(2).maxLength(255).optional(),
    size: vine.number().positive().optional(),
    state: vine.string().trim().minLength(2).maxLength(255).optional(),
    city: vine.string().trim().minLength(2).maxLength(255).optional(),
    country: vine.string().trim().minLength(2).maxLength(255).optional(),
    isActive: vine.boolean().optional(),
    isAvailable: vine.boolean().optional(),
  }),
);
GardenUpdateValidator.messagesProvider = customMessages;

export const TreeCreateValidator = vine.create(
  vine.object({
    name: vine.string().trim().minLength(2).maxLength(255),
    species: vine.string().trim().minLength(2).maxLength(255),
    age: vine.number().min(0),
    gardenId: vine.string().trim().maxLength(20),
    status: vine.string().trim().maxLength(30).optional(),
    isHealthy: vine.boolean().optional(),
    isFruitBearing: vine.boolean().optional(),
    height: vine.number().min(0),
    photoUrl: vine.string().trim().url(),
  }),
);
TreeCreateValidator.messagesProvider = customMessages;

export const TreeUpdateValidator = vine.create(
  vine.object({
    name: vine.string().trim().minLength(2).maxLength(255).optional(),
    species: vine.string().trim().minLength(2).maxLength(255).optional(),
    age: vine.number().min(0).optional(),
    gardenId: vine.string().trim().maxLength(20).optional(),
    status: vine.string().trim().maxLength(30).optional(),
    isHealthy: vine.boolean().optional(),
    isFruitBearing: vine.boolean().optional(),
    height: vine.number().min(0).optional(),
    photoUrl: vine.string().trim().url().optional(),
  }),
);
TreeUpdateValidator.messagesProvider = customMessages;

export const PlanCreateValidator = vine.create(
  vine.object({
    name: vine.string().trim().minLength(2).maxLength(255),
    description: vine.string().trim().minLength(2).maxLength(255),
    price: vine.number().positive(),
    durationInDays: vine.number().positive(),
    isActive: vine.boolean().optional(),
  }),
);
PlanCreateValidator.messagesProvider = customMessages;

export const PlanUpdateValidator = vine.create(
  vine.object({
    name: vine.string().trim().minLength(2).maxLength(255).optional(),
    description: vine.string().trim().minLength(2).maxLength(255).optional(),
    price: vine.number().positive().optional(),
    durationInDays: vine.number().positive().optional(),
    isActive: vine.boolean().optional(),
  }),
);
PlanUpdateValidator.messagesProvider = customMessages;
