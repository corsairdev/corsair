import { z } from 'zod';
import { NonEmptyStringSchema, PodTypeSchema } from './common';

export const OnDemandAvailabilityInputSchema = z.object({
	pickupAddress: NonEmptyStringSchema,
	deliveryAddress: NonEmptyStringSchema,
	deliveryTime: z.string().optional(),
	pickUpTime: z.string().optional(),
});

export type OnDemandAvailabilityInput = z.infer<
	typeof OnDemandAvailabilityInputSchema
>;

export const OnDemandAvailabilityItemSchema = z.looseObject({
	id: z.string().nullable().optional(),
	name: z.string(),
	fee: z.number().nullable().optional(),
	pickupTime: z.string().nullable().optional(),
	deliveryTime: z.string().nullable().optional(),
	pickupDuration: z.number().nullable().optional(),
	deliveryDuration: z.number().nullable().optional(),
	error: z.boolean(),
	errorCode: z.string().nullable().optional(),
	errorMessage: z.string().nullable().optional(),
	errorDescription: z.string().nullable().optional(),
	isProd: z.boolean().optional(),
	isInternal: z.boolean().optional(),
	probableAssignment: z.boolean().optional(),
	minBillableFee: z.number().nullable().optional(),
	regulatoryFee: z.number().nullable().optional(),
});

export type OnDemandAvailabilityItem = z.infer<
	typeof OnDemandAvailabilityItemSchema
>;

export const OnDemandAvailabilityOutputSchema = z.array(
	OnDemandAvailabilityItemSchema,
);

export type OnDemandAvailabilityOutput = z.infer<
	typeof OnDemandAvailabilityOutputSchema
>;

export const OnDemandAssignInputSchema = z.object({
	name: NonEmptyStringSchema,
	orderId: z.number().int().positive(),
	tip: z.number().optional(),
	estimateReference: z.string().optional(),
	contactlessDelivery: z.boolean().optional(),
	podType: PodTypeSchema.optional(),
	podTypes: z.array(PodTypeSchema).optional(),
});

export type OnDemandAssignInput = z.infer<typeof OnDemandAssignInputSchema>;

export const OnDemandAssignOutputSchema = z.looseObject({
	id: z.number().int(),
	orderId: z.number().int(),
	companyId: z.number().int().optional(),
	adminId: z.number().int().optional(),
	thirdPartyName: z.string(),
	referenceId: z.string().nullable().optional(),
	referenceTag: z.string().nullable().optional(),
	thirdPartyFee: z.number().nullable().optional(),
	shipdayCharge: z.number().nullable().optional(),
	totalBillableAmount: z.number().nullable().optional(),
	charged: z.boolean().optional(),
	timestamp: z.string().optional(),
	insertedAt: z.number().int().optional(),
	data: z.string().nullable().optional(),
	trackingUrl: z.string().nullable().optional(),
	driverName: z.string().nullable().optional(),
	driverPhone: z.string().nullable().optional(),
	driverLat: z.number().nullable().optional(),
	driverLng: z.number().nullable().optional(),
	driverImageUrl: z.string().nullable().optional(),
	driverVehicleDescription: z.string().nullable().optional(),
	tip: z.number().nullable().optional(),
	processingFee: z.number().nullable().optional(),
	status: z.string().optional(),
	billable: z.boolean().optional(),
});

export type OnDemandAssignOutput = z.infer<typeof OnDemandAssignOutputSchema>;
