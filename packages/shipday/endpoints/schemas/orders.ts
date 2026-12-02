import { z } from 'zod';
import {
	CreditCardTypeSchema,
	DeliveryOrderStateSchema,
	DeliveryPaymentMethodSchema,
	NonEmptyStringSchema,
	OrderIdSchema,
	ShipdayAddressBreakdownSchema,
	ShipdayOrderItemInputSchema,
	TrackingIdSchema,
} from './common';

export const DeliveryOrderCustomerSchema = z.looseObject({
	name: z.string(),
	address: z.string().nullable().optional(),
	phoneNumber: z.string().nullable().optional(),
	emailAddress: z.string().nullable().optional(),
	latitude: z.number().nullable().optional(),
	longitude: z.number().nullable().optional(),
});

export const DeliveryOrderRestaurantSchema = z.looseObject({
	id: z.number().int().nullable().optional(),
	name: z.string(),
	address: z.string().nullable().optional(),
	phoneNumber: z.string().nullable().optional(),
	latitude: z.number().nullable().optional(),
	longitude: z.number().nullable().optional(),
});

export const DeliveryOrderAssignedCarrierSchema = z.looseObject({
	id: z.number().int(),
	personalId: z.union([z.number().int(), z.string()]).nullable().optional(),
	name: z.string(),
	codeName: z.string().nullable().optional(),
	phoneNumber: z.string().nullable().optional(),
	companyId: z.number().int().nullable().optional(),
	areaId: z.number().int().nullable().optional(),
	isOnShift: z.boolean().nullable().optional(),
	email: z.string().nullable().optional(),
	carrierPhoto: z.string().nullable().optional(),
	isActive: z.boolean().nullable().optional(),
});

export const DeliveryOrderActivityLogSchema = z.looseObject({
	placementTime: z.string().nullable().optional(),
	expectedPickupTime: z.string().nullable().optional(),
	expectedDeliveryDate: z.string().nullable().optional(),
	expectedDeliveryTime: z.string().nullable().optional(),
	assignedTime: z.string().nullable().optional(),
	startTime: z.string().nullable().optional(),
	pickedUpTime: z.string().nullable().optional(),
	arrivedTime: z.string().nullable().optional(),
	deliveryTime: z.string().nullable().optional(),
});

export const DeliveryOrderCostingSchema = z.looseObject({
	totalCost: z.number().nullable().optional(),
	deliveryFee: z.number().nullable().optional(),
	tip: z.number().nullable().optional(),
	discountAmount: z.number().nullable().optional(),
	tax: z.number().nullable().optional(),
	cashTip: z.number().nullable().optional(),
});

export const DeliveryOrderItemSchema = z.looseObject({
	name: z.string(),
	quantity: z.number().int(),
	unitPrice: z.number(),
	addOns: z.array(z.string()).nullable().optional(),
	detail: z.string().nullable().optional(),
});

export const DeliveryOrderStatusSchema = z.looseObject({
	incomplete: z.boolean(),
	accepted: z.boolean(),
	orderState: DeliveryOrderStateSchema,
});

export const ProofOfDeliverySchema = z.looseObject({
	signaturePath: z.string().nullable().optional(),
	latitude: z.number().nullable().optional(),
	longitude: z.number().nullable().optional(),
	imageUrls: z.array(z.string()).nullable().optional(),
});

export const DeliveryOrderSchema = z.looseObject({
	orderId: z.number().int(),
	orderNumber: z.string(),
	companyId: z.number().int(),
	areaId: z.number().int().nullable().optional(),
	customer: DeliveryOrderCustomerSchema,
	restaurant: DeliveryOrderRestaurantSchema,
	assignedCarrier: DeliveryOrderAssignedCarrierSchema.nullable().optional(),
	distance: z.number().nullable().optional(),
	activityLog: DeliveryOrderActivityLogSchema.nullable().optional(),
	costing: DeliveryOrderCostingSchema.nullable().optional(),
	paymentMethod: z.string().nullable().optional(),
	orderItems: z.array(DeliveryOrderItemSchema).nullable().optional(),
	assignedCarrierId: z.number().int().nullable().optional(),
	orderStatus: DeliveryOrderStatusSchema.nullable().optional(),
	trackingLink: z.string().nullable().optional(),
	feedback: z.union([z.string(), z.number()]).nullable().optional(),
	schedule: z.boolean().nullable().optional(),
	parentId: z.number().int().nullable().optional(),
	etaTime: z.string().nullable().optional(),
	pickupInstruction: z.string().nullable().optional(),
	deliveryInstruction: z.string().nullable().optional(),
	deliveryWindowInMinutes: z.number().int().nullable().optional(),
	proofOfDelivery: ProofOfDeliverySchema.nullable().optional(),
});

export type DeliveryOrder = z.infer<typeof DeliveryOrderSchema>;

export const OrdersListInputSchema = z.object({});

export type OrdersListInput = z.infer<typeof OrdersListInputSchema>;

export const OrdersListOutputSchema = z.array(DeliveryOrderSchema);

export type OrdersListOutput = z.infer<typeof OrdersListOutputSchema>;

export const OrdersCreateInputSchema = z.object({
	orderNumber: NonEmptyStringSchema,
	customerName: NonEmptyStringSchema,
	customerAddress: NonEmptyStringSchema,
	customerEmail: z.string().optional(),
	customerPhoneNumber: NonEmptyStringSchema,
	restaurantName: NonEmptyStringSchema,
	restaurantAddress: NonEmptyStringSchema,
	restaurantPhoneNumber: z.string().optional(),
	expectedDeliveryDate: z.string().optional(),
	expectedPickupTime: z.string().optional(),
	expectedDeliveryTime: z.string().optional(),
	deliveryWindowInMinutes: z.number().int().min(1).optional(),
	pickupLatitude: z.number().optional(),
	pickupLongitude: z.number().optional(),
	deliveryLatitude: z.number().optional(),
	deliveryLongitude: z.number().optional(),
	orderItem: z.array(ShipdayOrderItemInputSchema).optional(),
	tips: z.number().optional(),
	tax: z.number().optional(),
	discountAmount: z.number().optional(),
	deliveryFee: z.number().optional(),
	totalOrderCost: z.number().optional(),
	pickupInstruction: z.string().optional(),
	deliveryInstruction: z.string().optional(),
	orderSource: z.string().optional(),
	additionalId: z.string().optional(),
	clientRestaurantId: z.number().int().optional(),
	paymentMethod: DeliveryPaymentMethodSchema.optional(),
	creditCardType: CreditCardTypeSchema.optional(),
	creditCardId: z.number().int().optional(),
	pickup: ShipdayAddressBreakdownSchema.optional(),
	dropoff: ShipdayAddressBreakdownSchema.optional(),
	isCatering: z.boolean().optional(),
});

export type OrdersCreateInput = z.infer<typeof OrdersCreateInputSchema>;

export const OrdersCreateOutputSchema = z.looseObject({
	success: z.boolean(),
	response: z.string().optional(),
	orderId: z.number().int().optional(),
});

export type OrdersCreateOutput = z.infer<typeof OrdersCreateOutputSchema>;

export const OrdersUpdateInputSchema = z.object({
	orderId: OrderIdSchema,
	orderNo: NonEmptyStringSchema,
	customerName: NonEmptyStringSchema,
	customerAddress: NonEmptyStringSchema,
	customerEmail: NonEmptyStringSchema,
	customerPhoneNumber: NonEmptyStringSchema,
	restaurantName: NonEmptyStringSchema,
	restaurantAddress: NonEmptyStringSchema,
	restaurantPhoneNumber: z.string().optional(),
	expectedDeliveryDate: z.string().optional(),
	expectedPickupTime: z.string().optional(),
	expectedDeliveryTime: z.string().optional(),
	deliveryWindowInMinutes: z.number().int().min(1).optional(),
	pickupLatitude: z.number().optional(),
	pickupLongitude: z.number().optional(),
	deliveryLatitude: z.number().optional(),
	deliveryLongitude: z.number().optional(),
	orderItems: z.array(ShipdayOrderItemInputSchema).optional(),
	tip: z.number().optional(),
	tax: z.number().optional(),
	discountAmount: z.number().optional(),
	deliveryFee: z.number().optional(),
	totalCost: z.union([z.string(), z.number()]).optional(),
	deliveryInstruction: z.string().optional(),
	orderSource: z.string().optional(),
	additionalId: z.string().optional(),
	clientRestaurantId: z.number().int().optional(),
	paymentMethod: DeliveryPaymentMethodSchema.optional(),
	creditCardType: CreditCardTypeSchema.optional(),
	creditCardId: z.number().int().optional(),
	pickup: ShipdayAddressBreakdownSchema.optional(),
	dropoff: ShipdayAddressBreakdownSchema.optional(),
});

export type OrdersUpdateInput = z.infer<typeof OrdersUpdateInputSchema>;

export const OrdersUpdateOutputSchema = z.looseObject({
	success: z.boolean(),
	response: z.string().optional(),
});

export type OrdersUpdateOutput = z.infer<typeof OrdersUpdateOutputSchema>;

export const OrdersProgressInputSchema = z.object({
	trackingId: TrackingIdSchema,
	isStaticDataRequired: z.boolean().default(false),
});

export type OrdersProgressInput = z.input<typeof OrdersProgressInputSchema>;

export const EtaFixedDataSchema = z.looseObject({
	order: z.looseObject({
		orderNumber: z.string(),
	}),
	customer: z.looseObject({
		name: z.string(),
		address: z.string(),
		latitude: z.number(),
		longitude: z.number(),
	}),
	restaurant: z.looseObject({
		name: z.string(),
		address: z.string(),
		latitude: z.number(),
		longitude: z.number(),
	}),
	carrier: z.looseObject({
		id: z.number().int(),
		name: z.string(),
		phoneNumber: z.string(),
		imagePath: z.string(),
	}),
	isExpired: z.boolean(),
});

export const EtaDynamicDataSchema = z.looseObject({
	orderStatus: z.looseObject({
		startTime: z.string().nullable().optional(),
		pickedTime: z.string().nullable().optional(),
		arrivedTime: z.string().nullable().optional(),
		deliveryTime: z.string().nullable().optional(),
		failedDeliveryTime: z.string().nullable().optional(),
		status: z.string(),
	}),
	carrierLocation: z
		.looseObject({
			latitude: z.number(),
			longitude: z.number(),
		})
		.nullable()
		.optional(),
	estimatedTimeInMinutes: z.string(),
	detailEta: z
		.looseObject({
			estimatedTimeInMinutes: z.number(),
			pickUpTime: z.number(),
			travelDistance: z.number(),
			travelDistanceTime: z.number(),
			deliveryTime: z.number(),
			orderPosition: z.number().int(),
			startedOrder: z.number().int(),
			calprog: z.string(),
		})
		.nullable()
		.optional(),
});

export const OrdersProgressOutputSchema = z.looseObject({
	fixedData: EtaFixedDataSchema.nullable(),
	dynamicData: EtaDynamicDataSchema.nullable().optional(),
});

export type OrdersProgressOutput = z.infer<typeof OrdersProgressOutputSchema>;

export const OrdersUnassignInputSchema = z.object({
	orderId: OrderIdSchema,
});

export type OrdersUnassignInput = z.infer<typeof OrdersUnassignInputSchema>;

export const OrdersUnassignOutputSchema = z.looseObject({
	success: z.boolean(),
	response: z.string().optional(),
});

export type OrdersUnassignOutput = z.infer<typeof OrdersUnassignOutputSchema>;
