import { z } from 'zod';
import { NonEmptyStringSchema } from './common';

export const CarrierSchema = z.looseObject({
	id: z.number().int(),
	personalId: z.union([z.string(), z.number().int()]).nullable().optional(),
	name: z.string(),
	codeName: z.string().nullable().optional(),
	phoneNumber: z.string().nullable().optional(),
	companyId: z.number().int().nullable().optional(),
	areaId: z.number().int().nullable().optional(),
	isOnShift: z.boolean().nullable().optional(),
	email: z.string().nullable().optional(),
	carrierPhoto: z.string().nullable().optional(),
	isActive: z.boolean().nullable().optional(),
	carrrierLocationLat: z.number().nullable().optional(),
	carrrierLocationLng: z.number().nullable().optional(),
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
	carrierId: z.number().int(),
	email: z.string(),
	password: z.string().optional(),
	message: z.string().optional(),
});

export type CarriersCreateOutput = z.infer<typeof CarriersCreateOutputSchema>;
