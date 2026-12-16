import { z } from 'zod';

export const NonEmptyStringSchema = z.string().trim().min(1);

const UNSAFE_PATH_CHARS_RE = /[\s/\\'"\x00-\x1f\x7f]/;
const ENCODED_SLASH_RE = /%2f|%5c/i;

/**
 * Validates Goody resource identifiers before interpolating them into URL paths.
 * Rejects empty strings, `.` / `..`, whitespace, control characters, quotes,
 * slashes, and percent-encoded slashes/backslashes.
 */
export const GoodyIdSchema = z
	.string()
	.min(1, 'Resource ID must not be empty')
	.refine((value) => {
		if (value === '.' || value === '..') return false;
		if (UNSAFE_PATH_CHARS_RE.test(value)) return false;
		if (ENCODED_SLASH_RE.test(value)) return false;
		return true;
	}, 'Invalid Goody resource ID');

export type GoodyId = z.infer<typeof GoodyIdSchema>;

export const GoodyPaginationQuerySchema = z.object({
	page: z.number().int().min(1).optional(),
	per_page: z.number().int().min(1).max(100).optional(),
});

export type GoodyPaginationQuery = z.infer<typeof GoodyPaginationQuerySchema>;

export const ListMetaSchema = z.looseObject({
	total_count: z.number().int().optional(),
});

export type ListMeta = z.infer<typeof ListMetaSchema>;

export function goodyListOutput<TItem extends z.ZodType>(itemSchema: TItem) {
	return z.looseObject({
		data: z.array(itemSchema),
		list_meta: ListMetaSchema,
	});
}

export const ImageSchema = z.looseObject({
	url: z.string(),
	width: z.number().int().optional(),
	height: z.number().int().optional(),
});

export type GoodyImage = z.infer<typeof ImageSchema>;

export const MailingAddressInputSchema = z.object({
	first_name: z.string().nullable().optional(),
	last_name: z.string().nullable().optional(),
	address_1: NonEmptyStringSchema,
	address_2: z.string().nullable().optional(),
	city: NonEmptyStringSchema,
	state: NonEmptyStringSchema,
	postal_code: NonEmptyStringSchema,
	country: NonEmptyStringSchema,
});

export type MailingAddressInput = z.infer<typeof MailingAddressInputSchema>;

export const MailingAddressSchema = z.looseObject({
	first_name: z.string().nullable().optional(),
	last_name: z.string().nullable().optional(),
	address_1: z.string(),
	address_2: z.string().nullable().optional(),
	city: z.string(),
	state: z.string(),
	postal_code: z.string(),
	country: z.string().nullable(),
});

export type MailingAddress = z.infer<typeof MailingAddressSchema>;

export const SenderSchema = z.looseObject({
	first_name: z.string(),
	last_name: z.string(),
	email: z.string(),
});

export type Sender = z.infer<typeof SenderSchema>;

export const OrderStatusSchema = z.enum([
	'created',
	'notified',
	'opened',
	'accepted',
	'pending_payment',
	'paid',
	'ordered',
	'shipped',
	'delivered',
	'failed',
	'canceled',
]);

export type OrderStatus = z.infer<typeof OrderStatusSchema>;

export const OrderActivityStatusSchema = z.enum([
	'created',
	'opened',
	'pending_payment',
	'paid',
	'ordered',
	'shipped',
	'delivered',
	'failed',
	'pending_user_approval',
]);

export type OrderActivityStatus = z.infer<typeof OrderActivityStatusSchema>;

export const OrderBatchSendMethodSchema = z.enum([
	'email_and_link',
	'link_multiple_custom_list',
	'direct_send',
]);

export type OrderBatchSendMethod = z.infer<typeof OrderBatchSendMethodSchema>;

export const OrderBatchSendStatusSchema = z.enum([
	'pending',
	'complete',
	'failed',
	'canceled',
]);

export type OrderBatchSendStatus = z.infer<typeof OrderBatchSendStatusSchema>;

export const OrderBatchSwapSchema = z.enum(['single', 'multiple', 'disabled']);

export type OrderBatchSwap = z.infer<typeof OrderBatchSwapSchema>;

export const OrderBatchInternationalShippingTierSchema = z.enum([
	'disabled',
	'standard',
	'full',
]);

export type OrderBatchInternationalShippingTier = z.infer<
	typeof OrderBatchInternationalShippingTierSchema
>;

export const ShipmentStatusSchema = z.enum([
	'pending',
	'tracking',
	'shipped',
	'delivered',
	'delivered_override',
	'failed',
	'failed_unset_tracking',
	'failed_with_reship',
]);

export type ShipmentStatus = z.infer<typeof ShipmentStatusSchema>;
