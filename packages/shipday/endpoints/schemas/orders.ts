import { z } from 'zod';
import {
	CreditCardTypeSchema,
	DeliveryPaymentMethodSchema,
	NonEmptyStringSchema,
	OrderIdSchema,
	ShipdayAddressBreakdownSchema,
	ShipdayOrderItemInputSchema,
	TrackingIdSchema,
} from './common';

export const DeliveryOrderCustomerSchema = z.looseObject({
	name: z.string().nullish(),
	address: z.string().nullish(),
	phoneNumber: z.string().nullish(),
	emailAddress: z.string().nullish(),
	latitude: z.number().nullish(),
	longitude: z.number().nullish(),
});

export const DeliveryOrderRestaurantSchema = z.looseObject({
	id: z.number().int().nullish(),
	name: z.string().nullish(),
	address: z.string().nullish(),
	phoneNumber: z.string().nullish(),
	latitude: z.number().nullish(),
	longitude: z.number().nullish(),
});

export const DeliveryOrderAssignedCarrierSchema = z.looseObject({
	id: z.number().int().nullish(),
	personalId: z.union([z.number().int(), z.string()]).nullish(),
	name: z.string().nullish(),
	codeName: z.string().nullish(),
	phoneNumber: z.string().nullish(),
	companyId: z.number().int().nullish(),
	areaId: z.number().int().nullish(),
	isOnShift: z.boolean().nullish(),
	email: z.string().nullish(),
	carrierPhoto: z.string().nullish(),
	isActive: z.boolean().nullish(),
});

export const DeliveryOrderActivityLogSchema = z.looseObject({
	placementTime: z.string().nullish(),
	expectedPickupTime: z.string().nullish(),
	expectedDeliveryDate: z.string().nullish(),
	expectedDeliveryTime: z.string().nullish(),
	assignedTime: z.string().nullish(),
	startTime: z.string().nullish(),
	pickedUpTime: z.string().nullish(),
	arrivedTime: z.string().nullish(),
	deliveryTime: z.string().nullish(),
});

export const DeliveryOrderCostingSchema = z.looseObject({
	totalCost: z.number().nullish(),
	deliveryFee: z.number().nullish(),
	tip: z.number().nullish(),
	discountAmount: z.number().nullish(),
	tax: z.number().nullish(),
	cashTip: z.number().nullish(),
});

export const DeliveryOrderItemSchema = z.looseObject({
	name: z.string().nullish(),
	quantity: z.number().int().nullish(),
	unitPrice: z.number().nullish(),
	addOns: z.array(z.string()).nullish(),
	detail: z.string().nullish(),
});

export const DeliveryOrderStatusSchema = z.looseObject({
	incomplete: z.boolean().nullish(),
	accepted: z.boolean().nullish(),
	orderState: z.string().nullish(),
});

export const ProofOfDeliverySchema = z.looseObject({
	signaturePath: z.string().nullish(),
	latitude: z.number().nullish(),
	longitude: z.number().nullish(),
	imageUrls: z.array(z.string()).nullish(),
});

export const DeliveryOrderSchema = z.looseObject({
	orderId: z.number().int().nullish(),
	orderNumber: z.string().nullish(),
	companyId: z.number().int().nullish(),
	areaId: z.number().int().nullish(),
	customer: DeliveryOrderCustomerSchema.nullish(),
	restaurant: DeliveryOrderRestaurantSchema.nullish(),
	assignedCarrier: DeliveryOrderAssignedCarrierSchema.nullish(),
	distance: z.number().nullish(),
	activityLog: DeliveryOrderActivityLogSchema.nullish(),
	costing: DeliveryOrderCostingSchema.nullish(),
	paymentMethod: z.string().nullish(),
	orderItems: z.array(DeliveryOrderItemSchema).nullish(),
	assignedCarrierId: z.number().int().nullish(),
	orderStatus: DeliveryOrderStatusSchema.nullish(),
	trackingLink: z.string().nullish(),
	feedback: z.union([z.string(), z.number()]).nullish(),
	schedule: z.boolean().nullish(),
	parentId: z.number().int().nullish(),
	etaTime: z.string().nullish(),
	pickupInstruction: z.string().nullish(),
	deliveryInstruction: z.string().nullish(),
	deliveryWindowInMinutes: z.number().int().nullish(),
	proofOfDelivery: ProofOfDeliverySchema.nullish(),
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
	success: z.boolean().nullish(),
	response: z.string().nullish(),
	orderId: z.number().int().nullish(),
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
	success: z.boolean().nullish(),
	response: z.string().nullish(),
});

export type OrdersUpdateOutput = z.infer<typeof OrdersUpdateOutputSchema>;

export const OrdersProgressInputSchema = z.object({
	trackingId: TrackingIdSchema,
	isStaticDataRequired: z.boolean().default(false),
});

export type OrdersProgressInput = z.input<typeof OrdersProgressInputSchema>;

export const EtaFixedDataSchema = z.looseObject({
	order: z
		.looseObject({
			orderNumber: z.string().nullish(),
		})
		.nullish(),
	customer: z
		.looseObject({
			name: z.string().nullish(),
			address: z.string().nullish(),
			latitude: z.number().nullish(),
			longitude: z.number().nullish(),
		})
		.nullish(),
	restaurant: z
		.looseObject({
			name: z.string().nullish(),
			address: z.string().nullish(),
			latitude: z.number().nullish(),
			longitude: z.number().nullish(),
		})
		.nullish(),
	carrier: z
		.looseObject({
			id: z.number().int().nullish(),
			name: z.string().nullish(),
			phoneNumber: z.string().nullish(),
			imagePath: z.string().nullish(),
		})
		.nullish(),
	isExpired: z.boolean().nullish(),
});

export const EtaDynamicDataSchema = z.looseObject({
	orderStatus: z
		.looseObject({
			startTime: z.string().nullish(),
			pickedTime: z.string().nullish(),
			arrivedTime: z.string().nullish(),
			deliveryTime: z.string().nullish(),
			failedDeliveryTime: z.string().nullish(),
			status: z.string().nullish(),
		})
		.nullish(),
	carrierLocation: z
		.looseObject({
			latitude: z.number().nullish(),
			longitude: z.number().nullish(),
		})
		.nullish(),
	estimatedTimeInMinutes: z.string().nullish(),
	detailEta: z
		.looseObject({
			estimatedTimeInMinutes: z.number().nullish(),
			pickUpTime: z.number().nullish(),
			travelDistance: z.number().nullish(),
			travelDistanceTime: z.number().nullish(),
			deliveryTime: z.number().nullish(),
			orderPosition: z.number().int().nullish(),
			startedOrder: z.number().int().nullish(),
			calprog: z.string().nullish(),
		})
		.nullish(),
});

export const OrdersProgressOutputSchema = z.looseObject({
	fixedData: EtaFixedDataSchema.nullish(),
	dynamicData: EtaDynamicDataSchema.nullish(),
});

export type OrdersProgressOutput = z.infer<typeof OrdersProgressOutputSchema>;

export const OrdersUnassignInputSchema = z.object({
	orderId: OrderIdSchema,
});

export type OrdersUnassignInput = z.infer<typeof OrdersUnassignInputSchema>;

export const OrdersUnassignOutputSchema = z.looseObject({
	success: z.boolean().nullish(),
	response: z.string().nullish(),
});

export type OrdersUnassignOutput = z.infer<typeof OrdersUnassignOutputSchema>;

export const OrdersGetInputSchema = z.object({
	orderNumber: NonEmptyStringSchema.refine(
		(value) => value !== '.' && value !== '..',
	),
});
export const OrdersGetOutputSchema = OrdersListOutputSchema;

export const OrderQueryInputSchema = z.object({
	startTime: z.iso.datetime({ offset: true }).optional(),
	endTime: z.iso.datetime({ offset: true }).optional(),
	orderStatus: z.string().min(1).optional(),
	startCursor: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('First row to return, inclusive. Defaults to 1.'),
	endCursor: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Last row to return, inclusive. Defaults to 100.'),
});

const QueryOrderAddressSchema = z.looseObject({
	id: z.number().int().nullish(),
	name: z.string().nullish(),
	phone: z.string().nullish(),
	email: z.string().nullish(),
	address: z.string().nullish(),
	formattedAddress: z.string().nullish(),
	lat: z.number().nullish(),
	lng: z.number().nullish(),
});

const QueryOrderCarrierSchema = z.looseObject({
	id: z.number().int().nullish(),
	name: z.string().nullish(),
	phone: z.string().nullish(),
	email: z.string().nullish(),
	status: z.string().nullish(),
	vehiclePlateNumber: z.string().nullish(),
	vehicleDescription: z.string().nullish(),
	note: z.string().nullish(),
	imageUrl: z.string().nullish(),
	partner: z.string().nullish(),
});

export const OrderQueryOutputSchema = z.array(
	z.looseObject({
		orderId: z.number().int().nullish(),
		orderNumber: z.string().nullish(),
		companyId: z.number().int().nullish(),
		orderItem: z.string().nullish(),
		accepted: z.boolean().nullish(),
		placementTime: z.string().nullish(),
		requestedPickupTime: z.string().nullish(),
		requestedDeliveryTime: z.string().nullish(),
		deliveryWindowInMinutes: z.number().int().nullish(),
		assignedTime: z.string().nullish(),
		startTime: z.string().nullish(),
		pickedupTime: z.string().nullish(),
		arrivedTime: z.string().nullish(),
		deliveryTime: z.string().nullish(),
		failedDeliveryTime: z.string().nullish(),
		deliveryNote: z.string().nullish(),
		deliveryInstruction: z.string().nullish(),
		dispatcherNote: z.string().nullish(),
		paymentMethod: z.string().nullish(),
		orderSource: z.string().nullish(),
		additionalId: z.string().nullish(),
		incomplete: z.boolean().nullish(),
		orderTotal: z.number().nullish(),
		deliveryFee: z.number().nullish(),
		tip: z.number().nullish(),
		discount: z.number().nullish(),
		tax: z.number().nullish(),
		driverPayment: z.number().nullish(),
		distance: z.number().nullish(),
		carrier: QueryOrderCarrierSchema.nullish(),
		pickup: QueryOrderAddressSchema.nullish(),
		delivery: QueryOrderAddressSchema.nullish(),
		status: z.string().nullish(),
	}),
);

export const OrdersAssignInputSchema = z.object({
	orderId: OrderIdSchema,
	carrierId: OrderIdSchema,
});
export const OrdersAssignOutputSchema = OrdersUnassignOutputSchema;

export const OrdersDeleteInputSchema = OrdersUnassignInputSchema;
export const OrdersDeleteOutputSchema = z.looseObject({ success: z.boolean() });

export const OrdersSetStatusInputSchema = z.object({
	orderId: OrderIdSchema,
	status: z.enum([
		'STARTED',
		'PICKED_UP',
		'READY_TO_DELIVER',
		'ALREADY_DELIVERED',
		'INCOMPLETE',
		'FAILED_DELIVERY',
	]),
});
export const OrdersSetStatusOutputSchema = OrdersCreateOutputSchema;

export const OrdersSetReadyToPickupInputSchema = z.object({
	orderId: OrderIdSchema,
	readyToPickup: z.boolean(),
});
export const OrdersSetReadyToPickupOutputSchema = z.looseObject({});
