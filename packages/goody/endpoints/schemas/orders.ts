import { z } from 'zod';
import {
	GoodyIdSchema,
	GoodyPaginationQuerySchema,
	goodyListOutput,
	MailingAddressInputSchema,
	NonEmptyStringSchema,
	OrderActivityStatusSchema,
	OrderBatchInternationalShippingTierSchema,
	OrderBatchSendMethodSchema,
	OrderBatchSendStatusSchema,
	OrderBatchSwapSchema,
	OrderStatusSchema,
	SenderSchema,
	ShipmentStatusSchema,
} from './common';

export const CartItemProductBrandSchema = z.looseObject({
	id: z.string(),
	name: z.string(),
});

export const CartItemProductSchema = z.looseObject({
	id: z.string(),
	name: z.string(),
	brand: CartItemProductBrandSchema,
});

export const CartItemSchema = z.looseObject({
	id: z.string(),
	product: CartItemProductSchema,
	quantity: z.number().int(),
});

export type CartItem = z.infer<typeof CartItemSchema>;

export const CartSchema = z.looseObject({
	id: z.string(),
	items: z.array(CartItemSchema),
});

export type Cart = z.infer<typeof CartSchema>;

export const CartSelectionSchema = z.looseObject({
	id: z.string(),
	cart_item_id: z.string(),
	quantity_index: z.number().int(),
	variants: z.array(z.string()),
});

export type CartSelection = z.infer<typeof CartSelectionSchema>;

export const ShipmentSchema = z.looseObject({
	id: z.string(),
	status: ShipmentStatusSchema,
	brand_name: z.string(),
	tracking_carrier: z.string().nullable().optional(),
	tracking_number: z.string().nullable().optional(),
	tracking_url: z.string().nullable().optional(),
	shipped_at: z.string().nullable().optional(),
	delivered_at: z.string().nullable().optional(),
	delivery_eta: z.string().nullable().optional(),
});

export type Shipment = z.infer<typeof ShipmentSchema>;

export const OrderAmountsSchema = z.looseObject({
	amount_product: z.number().int(),
	amount_shipping: z.number().int(),
	amount_processing_fee: z.number().int().nullable().optional(),
	amount_credit_applied: z.number().int().nullable().optional(),
	amount_pre_tax_total: z.number().int(),
	amount_tax: z.number().int().nullable().optional(),
	amount_total: z.number().int().nullable().optional(),
	amount_global_relay_cost: z.number().int().nullable().optional(),
});

export type OrderAmounts = z.infer<typeof OrderAmountsSchema>;

export const OrderEventTimesSchema = z.looseObject({
	created_at: z.string(),
	notified_at: z.string().nullable().optional(),
	opened_at: z.string().nullable().optional(),
	accepted_at: z.string().nullable().optional(),
	pending_payment_at: z.string().nullable().optional(),
	paid_at: z.string().nullable().optional(),
	shipped_at: z.string().nullable().optional(),
	delivered_at: z.string().nullable().optional(),
});

export type OrderEventTimes = z.infer<typeof OrderEventTimesSchema>;

export const OrderOriginalAmountsSchema = z.looseObject({
	original_amount_product: z.number().int().nullable().optional(),
	original_amount_shipping: z.number().int().nullable().optional(),
	original_amount_credit_applied: z.number().int().nullable().optional(),
	original_amount_pre_tax_total: z.number().int().nullable().optional(),
});

export type OrderOriginalAmounts = z.infer<typeof OrderOriginalAmountsSchema>;

export const OrderSchema = z.looseObject({
	id: z.string(),
	recipient_first_name: z.string(),
	recipient_last_name: z.string().nullable().optional(),
	recipient_email: z.string().nullable().optional(),
	status: OrderStatusSchema,
	individual_gift_link: z.string(),
	cart: CartSchema,
	cart_selections: z.array(CartSelectionSchema).nullable().optional(),
	shipments: z.array(ShipmentSchema),
	workspace_id: z.string().nullable().optional(),
	workspace_name: z.string().nullable().optional(),
	expires_at: z.string().nullable().optional(),
	card_id: z.string().nullable().optional(),
	payment_method_id: z.string().nullable().optional(),
	message: z.string().nullable().optional(),
	thank_you_note: z.string().nullable().optional(),
	view_count_recipient: z.number().int().optional(),
	is_swapped: z.boolean().optional(),
	order_batch_id: z.string().optional(),
	amounts: OrderAmountsSchema,
	event_times: OrderEventTimesSchema.nullable().optional(),
	original_cart: CartSchema.nullable().optional(),
	original_amounts: OrderOriginalAmountsSchema.nullable().optional(),
	sender: SenderSchema,
	payment_link: z.string().nullable().optional(),
	reference_id: z.string(),
	funding_source: z.string().nullable().optional(),
});

export type Order = z.infer<typeof OrderSchema>;

export const OrderBatchRecipientSchema = z.looseObject({
	first_name: z.string(),
	last_name: z.string().nullable().optional(),
	email: z.string().nullable().optional(),
});

export type OrderBatchRecipient = z.infer<typeof OrderBatchRecipientSchema>;

export const OrderBatchSchema = z.looseObject({
	id: z.string(),
	send_status: OrderBatchSendStatusSchema,
	from_name: z.string(),
	message: z.string().nullable().optional(),
	orders_count: z.number().int(),
	orders_preview: z.array(OrderSchema),
	recipients_count: z.number().int(),
	recipients_preview: z.array(OrderBatchRecipientSchema),
	cart: CartSchema,
	is_scheduled_send: z.boolean().optional(),
	scheduled_send_on: z.string().nullable().optional(),
	expires_at: z.string().nullable().optional(),
	send_method: OrderBatchSendMethodSchema.nullable().optional(),
	batch_name: z.string().nullable().optional(),
	card_id: z.string().nullable().optional(),
	payment_method_id: z.string().nullable().optional(),
	sender: SenderSchema,
	workspace_id: z.string().nullable().optional(),
	workspace_name: z.string().nullable().optional(),
	reference_id: z.string(),
	customer_reference_id: z.string().nullable().optional(),
	funding_source: z.string().nullable().optional(),
});

export type OrderBatch = z.infer<typeof OrderBatchSchema>;

export const OrderActivitySchema = z.looseObject({
	id: z.string(),
	order_status: OrderActivityStatusSchema,
	created_at: z.string(),
	order: OrderSchema,
});

export type OrderActivity = z.infer<typeof OrderActivitySchema>;

export const CartItemInputSchema = z
	.object({
		product_id: NonEmptyStringSchema.nullable().optional(),
		product_url: NonEmptyStringSchema.nullable().optional(),
		quantity: z.number().int().positive(),
		variable_price: z.number().int().positive().optional(),
		variants: z.array(z.string()).optional(),
	})
	.refine((item) => Boolean(item.product_id || item.product_url), {
		message: 'Either product_id or product_url must be provided',
	});

export type CartItemInput = z.infer<typeof CartItemInputSchema>;

export const CartInputSchema = z.object({
	items: z.array(CartItemInputSchema).min(1),
});

export type CartInput = z.infer<typeof CartInputSchema>;

export const RecipientInputSchema = z.object({
	first_name: NonEmptyStringSchema,
	last_name: z.string().optional(),
	email: z.string().optional(),
	phone: z.string().nullable().optional(),
	mailing_address: MailingAddressInputSchema.optional(),
});

export type RecipientInput = z.infer<typeof RecipientInputSchema>;

export const OrderBatchesListInputSchema = GoodyPaginationQuerySchema.extend({
	customer_reference_id: NonEmptyStringSchema.optional(),
});

export type OrderBatchesListInput = z.infer<typeof OrderBatchesListInputSchema>;
export const OrderBatchesListOutputSchema = goodyListOutput(OrderBatchSchema);
export type OrderBatchesListOutput = z.infer<
	typeof OrderBatchesListOutputSchema
>;

export const OrderBatchesGetInputSchema = z.object({
	id: GoodyIdSchema,
});

export type OrderBatchesGetInput = z.infer<typeof OrderBatchesGetInputSchema>;
export const OrderBatchesGetOutputSchema = OrderBatchSchema;
export type OrderBatchesGetOutput = OrderBatch;

export const OrderBatchesCreateInputSchema = z.object({
	from_name: NonEmptyStringSchema,
	message: z.string().optional(),
	recipients: z.array(RecipientInputSchema).min(1),
	cart: CartInputSchema,
	send_method: OrderBatchSendMethodSchema,
	card_id: NonEmptyStringSchema.optional(),
	payment_method_id: NonEmptyStringSchema.nullable().optional(),
	workspace_id: NonEmptyStringSchema.nullable().optional(),
	scheduled_send_on: z.string().nullable().optional(),
	expires_at: z.string().nullable().optional(),
	swap: OrderBatchSwapSchema.optional(),
	international_shipping_tier:
		OrderBatchInternationalShippingTierSchema.optional(),
	international_gift_cards_enabled: z.boolean().optional(),
	notifications_enabled: z.boolean().optional(),
	commerce_end_user_id: z.string().nullable().optional(),
	customer_reference_id: z.string().nullable().optional(),
	reserved_options: z
		.object({
			custom_price_tier: z.number().int().nullable().optional(),
		})
		.nullable()
		.optional(),
});

export type OrderBatchesCreateInput = z.infer<
	typeof OrderBatchesCreateInputSchema
>;
export const OrderBatchesCreateOutputSchema = OrderBatchSchema;
export type OrderBatchesCreateOutput = OrderBatch;

export const OrderBatchPriceCartSchema = z.looseObject({
	price_product: z.number().int(),
	price_shipping: z.number().int(),
	price_processing_fee: z.number().int(),
	price_pre_tax: z.number().int(),
	price_est_tax_low: z.number().int(),
	price_est_tax_high: z.number().int(),
	price_est_total_low: z.number().int(),
	price_est_total_high: z.number().int(),
});

export type OrderBatchPriceCart = z.infer<typeof OrderBatchPriceCartSchema>;

export const OrderBatchPriceTotalSchema = z.looseObject({
	recipients: z.number().int(),
	est_tax_calculated: z.number().int().nullable().optional(),
	est_total_calculated: z.number().int().nullable().optional(),
	est_group_total_low: z.number().int().nullable().optional(),
	est_group_total_high: z.number().int().nullable().optional(),
});

export type OrderBatchPriceTotal = z.infer<typeof OrderBatchPriceTotalSchema>;

export const OrderBatchesCalculatePriceInputSchema = z.object({
	recipients: z.array(RecipientInputSchema).min(1),
	cart: CartInputSchema,
	send_method: OrderBatchSendMethodSchema,
});

export type OrderBatchesCalculatePriceInput = z.infer<
	typeof OrderBatchesCalculatePriceInputSchema
>;

export const OrderBatchPriceSchema = z
	.looseObject({
		cart_price: OrderBatchPriceCartSchema.optional(),
		total_price: OrderBatchPriceTotalSchema.optional(),
		cart_price_estimate: OrderBatchPriceCartSchema.optional(),
		total_price_estimate: OrderBatchPriceTotalSchema.optional(),
	})
	.refine(
		(val) =>
			(val.cart_price !== undefined || val.cart_price_estimate !== undefined) &&
			(val.total_price !== undefined || val.total_price_estimate !== undefined),
		{
			message:
				'Order batch price response must include cart_price and total_price',
		},
	);

export type OrderBatchPrice = z.infer<typeof OrderBatchPriceSchema>;
export const OrderBatchesCalculatePriceOutputSchema = OrderBatchPriceSchema;
export type OrderBatchesCalculatePriceOutput = OrderBatchPrice;

export const OrderBatchesGetOrdersInputSchema =
	GoodyPaginationQuerySchema.extend({
		id: GoodyIdSchema,
	});

export type OrderBatchesGetOrdersInput = z.infer<
	typeof OrderBatchesGetOrdersInputSchema
>;
export const OrderBatchesGetOrdersOutputSchema = goodyListOutput(OrderSchema);
export type OrderBatchesGetOrdersOutput = z.infer<
	typeof OrderBatchesGetOrdersOutputSchema
>;

export const OrderBatchesGetRecipientsInputSchema =
	GoodyPaginationQuerySchema.extend({
		id: GoodyIdSchema,
	});

export type OrderBatchesGetRecipientsInput = z.infer<
	typeof OrderBatchesGetRecipientsInputSchema
>;
export const OrderBatchesGetRecipientsOutputSchema = goodyListOutput(
	OrderBatchRecipientSchema,
);
export type OrderBatchesGetRecipientsOutput = z.infer<
	typeof OrderBatchesGetRecipientsOutputSchema
>;

export const OrdersListInputSchema = GoodyPaginationQuerySchema.extend({
	'created_at[after]': z.string().nullable().optional(),
	'created_at[before]': z.string().nullable().optional(),
});

export type OrdersListInput = z.infer<typeof OrdersListInputSchema>;
export const OrdersListOutputSchema = goodyListOutput(OrderSchema);
export type OrdersListOutput = z.infer<typeof OrdersListOutputSchema>;

export const OrdersGetInputSchema = z.object({
	id: GoodyIdSchema,
});

export type OrdersGetInput = z.infer<typeof OrdersGetInputSchema>;
export const OrdersGetOutputSchema = OrderSchema;
export type OrdersGetOutput = Order;

export const OrdersCancelInputSchema = z.object({
	id: GoodyIdSchema,
});

export type OrdersCancelInput = z.infer<typeof OrdersCancelInputSchema>;
export const OrdersCancelOutputSchema = OrderSchema;
export type OrdersCancelOutput = Order;

export const OrdersUpdateExpirationInputSchema = z.object({
	id: GoodyIdSchema,
	expiration: NonEmptyStringSchema,
});

export type OrdersUpdateExpirationInput = z.infer<
	typeof OrdersUpdateExpirationInputSchema
>;
export const OrdersUpdateExpirationOutputSchema = OrderSchema;
export type OrdersUpdateExpirationOutput = Order;

export const OrderActivitiesListInputSchema = GoodyPaginationQuerySchema.extend(
	{
		after: z.string().nullable().optional(),
		before: z.string().nullable().optional(),
		statuses: z.string().nullable().optional(),
	},
);

export type OrderActivitiesListInput = z.infer<
	typeof OrderActivitiesListInputSchema
>;
export const OrderActivitiesListOutputSchema =
	goodyListOutput(OrderActivitySchema);
export type OrderActivitiesListOutput = z.infer<
	typeof OrderActivitiesListOutputSchema
>;
