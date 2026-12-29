import { z } from 'zod';

export const NonEmptyStringSchema = z.string().trim().min(1);

export const SafeRouteIdSchema = z
	.string()
	.trim()
	.min(1, 'Route identifier must not be empty')
	.refine(
		(id) =>
			id !== '.' &&
			id !== '..' &&
			!id.includes('..') &&
			!/[/\\'"%\s\x00-\x1f\x7f]/.test(id),
		'Route identifier contains unsafe path characters',
	);

export const OrderIdSchema = z.union([
	z.number().int().positive(),
	z
		.string()
		.trim()
		.regex(/^[1-9]\d*$/, 'orderId must be a positive integer'),
]);

export type OrderId = z.infer<typeof OrderIdSchema>;

export const TrackingIdSchema = SafeRouteIdSchema;

export type TrackingId = z.infer<typeof TrackingIdSchema>;

export const DeliveryOrderStateSchema = z.enum([
	'ACTIVE',
	'NOT_ASSIGNED',
	'NOT_ACCEPTED',
	'NOT_STARTED_YET',
	'STARTED',
	'PICKED_UP',
	'READY_TO_DELIVER',
	'ALREADY_DELIVERED',
	'FAILED_DELIVERY',
	'INCOMPLETE',
]);

export type DeliveryOrderState = z.infer<typeof DeliveryOrderStateSchema>;

export const PickupOrderStatusSchema = z.enum([
	'IN_PROGRESS',
	'READY',
	'DONE',
	'CANCEL',
]);

export type PickupOrderStatus = z.infer<typeof PickupOrderStatusSchema>;

export const DeliveryPaymentMethodSchema = z.enum(['cash', 'credit_card']);

export type DeliveryPaymentMethod = z.infer<typeof DeliveryPaymentMethodSchema>;

export const PickupPaymentMethodSchema = z.enum(['CARD', 'CASH', 'ONLINE']);

export type PickupPaymentMethod = z.infer<typeof PickupPaymentMethodSchema>;

export const CreditCardTypeSchema = z.enum([
	'VISA',
	'MASTER_CARD',
	'AMEX',
	'OTHER',
	'visa',
	'master_card',
	'other',
]);

export type CreditCardType = z.infer<typeof CreditCardTypeSchema>;

export const PodTypeSchema = z.enum(['PHOTO', 'SIGNATURE', 'PIN', 'NONE']);

export type PodType = z.infer<typeof PodTypeSchema>;

export const ShipdayOrderItemInputSchema = z.object({
	name: NonEmptyStringSchema,
	quantity: z.number().int().min(1),
	unitPrice: z.number(),
	addOns: z.array(z.string()).nullable().optional(),
	detail: z.string().optional(),
});

export type ShipdayOrderItemInput = z.infer<typeof ShipdayOrderItemInputSchema>;

export const ShipdayAddressBreakdownSchema = z.object({
	address: z
		.object({
			unit: z.string().optional(),
			street: z.string().optional(),
			city: z.string().optional(),
			state: z.string().optional(),
			zip: z.string().optional(),
			country: z.string().optional(),
		})
		.optional(),
});

export type ShipdayAddressBreakdown = z.infer<
	typeof ShipdayAddressBreakdownSchema
>;
