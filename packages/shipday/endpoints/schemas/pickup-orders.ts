import { z } from 'zod';
import {
	NonEmptyStringSchema,
	OrderIdSchema,
	PickupOrderStatusSchema,
	PickupPaymentMethodSchema,
	ShipdayOrderItemInputSchema,
} from './common';

export const PickupOrderRestaurantInputSchema = z.object({
	name: NonEmptyStringSchema,
	address: NonEmptyStringSchema,
	phone: z.string().optional(),
	latitude: z.number().optional(),
	longitude: z.number().optional(),
});

export const PickupOrderCustomerInputSchema = z.object({
	name: NonEmptyStringSchema,
	phone: NonEmptyStringSchema,
	email: z.string().optional(),
});

export const PickupOrderRestaurantOutputSchema = z.looseObject({
	name: z.string().nullish(),
	address: z.string().nullish(),
	phone: z.string().nullish(),
	latitude: z.number().nullish(),
	longitude: z.number().nullish(),
});

export const PickupOrderCustomerOutputSchema = z.looseObject({
	name: z.string().nullish(),
	phone: z.string().nullish(),
	email: z.string().nullish(),
});

export const PickupOrderItemOutputSchema = z.looseObject({
	name: z.string().nullish(),
	quantity: z.number().int().nullish(),
	unitPrice: z.number().nullish(),
	addOns: z.array(z.string()).nullish(),
	detail: z.string().nullish(),
});

export const PickupOrderDetailsSchema = z.looseObject({
	orderId: z.number().int().nullish(),
	orderNumber: z.string().nullish(),
	additionalId: z.string().nullish(),
	companyId: z.number().int().nullish(),
	restaurant: PickupOrderRestaurantOutputSchema.nullish(),
	customer: PickupOrderCustomerOutputSchema.nullish(),
	tips: z.number().nullish(),
	tax: z.number().nullish(),
	discountAmount: z.number().nullish(),
	totalOrderCost: z.number().nullish(),
	orderItem: z.array(PickupOrderItemOutputSchema).nullish(),
	paymentMethod: z.string().nullish(),
	pickupInstruction: z.string().nullish(),
	expectedPickupDate: z.string().nullish(),
	expectedPickupTime: z.string().nullish(),
	orderSource: z.string().nullish(),
	status: z.string().nullish(),
});

export type PickupOrderDetails = z.infer<typeof PickupOrderDetailsSchema>;

export const PickupOrdersCreateInputSchema = z.object({
	orderNumber: NonEmptyStringSchema,
	additionalId: z.string().optional(),
	restaurant: z.object({
		name: NonEmptyStringSchema,
		address: NonEmptyStringSchema,
		phone: z.string().optional(),
	}),
	customer: PickupOrderCustomerInputSchema,
	tips: z.number().optional(),
	tax: z.number().optional(),
	discountAmount: z.number().optional(),
	totalOrderCost: z.number().optional(),
	orderItem: z.array(ShipdayOrderItemInputSchema).optional(),
	paymentMethod: PickupPaymentMethodSchema.optional(),
	pickupInstruction: z.string().optional(),
	expectedPickupDate: z.string().optional(),
	expectedPickupTime: z.string().optional(),
	orderSource: z.string().optional(),
});

export type PickupOrdersCreateInput = z.infer<
	typeof PickupOrdersCreateInputSchema
>;

export const PickupOrdersCreateOutputSchema = z.looseObject({
	success: z.boolean().nullish(),
	orderId: z.number().int().nullish(),
	message: z.string().nullish(),
});

export type PickupOrdersCreateOutput = z.infer<
	typeof PickupOrdersCreateOutputSchema
>;

export const PickupOrdersGetInputSchema = z.object({
	orderId: OrderIdSchema,
});

export type PickupOrdersGetInput = z.infer<typeof PickupOrdersGetInputSchema>;

export const PickupOrdersGetOutputSchema = PickupOrderDetailsSchema;

export type PickupOrdersGetOutput = z.infer<typeof PickupOrdersGetOutputSchema>;

export const PickupOrdersUpdateInputSchema = z.object({
	orderId: OrderIdSchema,
	orderNumber: NonEmptyStringSchema,
	additionalId: z.string().optional(),
	restaurant: PickupOrderRestaurantInputSchema,
	customer: PickupOrderCustomerInputSchema,
	tips: z.number().optional(),
	tax: z.number().optional(),
	discountAmount: z.number().optional(),
	totalOrderCost: z.number().optional(),
	orderItem: z.array(ShipdayOrderItemInputSchema).optional(),
	paymentMethod: PickupPaymentMethodSchema.optional(),
	pickupInstruction: z.string().optional(),
	expectedPickupDate: z.string().optional(),
	expectedPickupTime: z.string().optional(),
	orderSource: z.string().optional(),
	companyId: z.number().int().optional(),
	status: PickupOrderStatusSchema.optional(),
});

export type PickupOrdersUpdateInput = z.infer<
	typeof PickupOrdersUpdateInputSchema
>;

export const PickupOrdersUpdateOutputSchema = z.looseObject({
	success: z.boolean().nullish(),
	orderId: z.number().int().nullish(),
	message: z.string().nullish(),
});

export type PickupOrdersUpdateOutput = z.infer<
	typeof PickupOrdersUpdateOutputSchema
>;

export const PickupOrdersDeleteInputSchema = z.object({
	orderId: OrderIdSchema,
});

export type PickupOrdersDeleteInput = z.infer<
	typeof PickupOrdersDeleteInputSchema
>;

export const PickupOrdersDeleteOutputSchema = z.looseObject({
	success: z.boolean(),
});

export type PickupOrdersDeleteOutput = z.infer<
	typeof PickupOrdersDeleteOutputSchema
>;
