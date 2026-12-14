import { z } from 'zod';
import { NonEmptyStringSchema, OrderIdSchema, PodTypeSchema } from './common';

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
	id: z.string().nullish(),
	name: z.string().nullish(),
	fee: z.number().nullish(),
	pickupTime: z.string().nullish(),
	deliveryTime: z.string().nullish(),
	pickupDuration: z.number().nullish(),
	deliveryDuration: z.number().nullish(),
	error: z.boolean().nullish(),
	errorCode: z.string().nullish(),
	errorMessage: z.string().nullish(),
	errorDescription: z.string().nullish(),
	isProd: z.boolean().nullish(),
	isInternal: z.boolean().nullish(),
	probableAssignment: z.boolean().nullish(),
	minBillableFee: z.number().nullish(),
	regulatoryFee: z.number().nullish(),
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
	id: z.number().int().nullish(),
	orderId: z.number().int().nullish(),
	companyId: z.number().int().nullish(),
	adminId: z.number().int().nullish(),
	thirdPartyName: z.string().nullish(),
	referenceId: z.string().nullish(),
	referenceTag: z.string().nullish(),
	thirdPartyFee: z.number().nullish(),
	shipdayCharge: z.number().nullish(),
	totalBillableAmount: z.number().nullish(),
	charged: z.boolean().nullish(),
	timestamp: z.string().nullish(),
	insertedAt: z.number().int().nullish(),
	data: z.string().nullish(),
	trackingUrl: z.string().nullish(),
	driverName: z.string().nullish(),
	driverPhone: z.string().nullish(),
	driverLat: z.number().nullish(),
	driverLng: z.number().nullish(),
	driverImageUrl: z.string().nullish(),
	driverVehicleDescription: z.string().nullish(),
	tip: z.number().nullish(),
	processingFee: z.number().nullish(),
	status: z.string().nullish(),
	billable: z.boolean().nullish(),
});

export type OnDemandAssignOutput = z.infer<typeof OnDemandAssignOutputSchema>;

export const OnDemandOrderInputSchema = z.object({ orderId: OrderIdSchema });
export const OnDemandServicesInputSchema = z.object({});
export const OnDemandServicesOutputSchema = z.array(
	z.looseObject({
		prod: z.boolean().nullish(),
		name: z.string().nullish(),
		status: z.boolean().nullish(),
	}),
);
// Live 12-05: one row per delivery service, errors such as
// TPD_OUTSIDE_SERVICE_AREA included as rows.
export const OnDemandEstimateOutputSchema = OnDemandAvailabilityOutputSchema;
// Live 12-05: an order with no third-party delivery answers 200 with no body.
export const OnDemandDetailsOutputSchema = z.preprocess(
	(value) => (value === '' || value === undefined ? null : value),
	OnDemandAssignOutputSchema.nullable(),
);
export const OnDemandCancelOutputSchema = z.looseObject({
	success: z.boolean().nullish(),
});
