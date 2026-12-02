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
	name: z.string(),
	address: z.string(),
	phone: z.string().nullable().optional(),
	latitude: z.number().nullable().optional(),
	longitude: z.number().nullable().optional(),
});

export const PickupOrderCustomerOutputSchema = z.looseObject({
	name: z.string(),
	phone: z.string(),
	email: z.string().nullable().optional(),
});

export const PickupOrderItemOutputSchema = z.looseObject({
	name: z.string(),
	quantity: z.number().int(),
	unitPrice: z.number(),
	addOns: z.array(z.string()).nullable().optional(),
	detail: z.string().nullable().optional(),
});

export const PickupOrderDetailsSchema = z.looseObject({
	orderId: z.number().int(),
	orderNumber: z.string(),
	additionalId: z.string().nullable().optional(),
	companyId: z.number().int().nullable().optional(),
	restaurant: PickupOrderRestaurantOutputSchema,
	customer: PickupOrderCustomerOutputSchema,
	tips: z.number().nullable().optional(),
	tax: z.number().nullable().optional(),
	discountAmount: z.number().nullable().optional(),
	totalOrderCost: z.number().nullable().optional(),
	orderItem: z.array(PickupOrderItemOutputSchema).nullable().optional(),
	paymentMethod: z.string().nullable().optional(),
	pickupInstruction: z.string().nullable().optional(),
	expectedPickupDate: z.string().nullable().optional(),
	expectedPickupTime: z.string().nullable().optional(),
	orderSource: z.string().nullable().optional(),
	status: PickupOrderStatusSchema.nullable().optional(),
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
	success: z.boolean(),
	orderId: z.number().int().optional(),
	message: z.string().optional(),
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
	success: z.boolean(),
	orderId: z.number().int().optional(),
	message: z.string().optional(),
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
