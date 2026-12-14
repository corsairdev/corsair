import { z } from 'zod';
import { NonEmptyStringSchema, OrderIdSchema } from './common';

export const CarrierSchema = z.looseObject({
	id: z.number().int().nullish(),
	personalId: z.union([z.string(), z.number().int()]).nullish(),
	name: z.string().nullish(),
	codeName: z.string().nullish(),
	phoneNumber: z.string().nullish(),
	companyId: z.number().int().nullish(),
	areaId: z.number().int().nullish(),
	isOnShift: z.boolean().nullish(),
	email: z.string().nullish(),
	carrierPhoto: z.string().nullish(),
	isActive: z.boolean().nullish(),
	carrrierLocationLat: z.number().nullish(),
	carrrierLocationLng: z.number().nullish(),
});

export type Carrier = z.infer<typeof CarrierSchema>;

export const CarriersListInputSchema = z.object({});

export type CarriersListInput = z.infer<typeof CarriersListInputSchema>;

export const CarriersListOutputSchema = z.array(CarrierSchema);

export type CarriersListOutput = z.infer<typeof CarriersListOutputSchema>;

export const CarriersCreateInputSchema = z.object({
	name: NonEmptyStringSchema,
	email: z.string().trim().email('email must be a valid email address'),
	phoneNumber: NonEmptyStringSchema,
});

export type CarriersCreateInput = z.infer<typeof CarriersCreateInputSchema>;

export const CarriersCreateOutputSchema = z.looseObject({
	carrierId: z.number().int().nullish(),
	email: z.string().nullish(),
	password: z.string().nullish(),
	message: z.string().nullish(),
});

export type CarriersCreateOutput = z.infer<typeof CarriersCreateOutputSchema>;

export const CarriersDeleteInputSchema = z.object({ carrierId: OrderIdSchema });
export const CarriersDeleteOutputSchema = z.looseObject({
	success: z.boolean().nullish(),
	response: z.string().nullish(),
});
