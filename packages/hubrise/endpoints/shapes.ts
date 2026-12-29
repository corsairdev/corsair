import { z } from 'zod';

export const id = z.string().min(1);
export const dateTime = z.iso.datetime({ offset: true });
const decimal = z.string().regex(/^-?\d+(?:\.\d+)?$/);
const money = z.string().regex(/^\d+\.\d{2} [A-Z]{3}$/);
const text = z.string().optional();
const at = dateTime.optional();
const customFields = z.record(z.string(), z.json());
const time = z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/);
const period = z.strictObject({ from: time, to: time });
const opening = z.partialRecord(
	z.enum([
		'monday',
		'tuesday',
		'wednesday',
		'thursday',
		'friday',
		'saturday',
		'sunday',
	]),
	z.array(period),
);
const locationStatus = z.discriminatedUnion('mode', [
	z.strictObject({ mode: z.literal('normal') }),
	z.strictObject({
		mode: z.literal('busy'),
		resume_at: dateTime.nullish(),
		extra_preparation_time: z.int().min(0),
	}),
	z.strictObject({
		mode: z.literal('paused'),
		resume_at: dateTime.nullish(),
		reason: text,
	}),
]);
export const locationUpdate = z.strictObject({
	cutoff_time: time.optional(),
	opening_hours: opening.optional(),
	preparation_time: z.int().min(0).optional(),
	order_acceptance: locationStatus.optional(),
	custom_fields: customFields.optional(),
});

const orderStatus = z.enum([
	'new',
	'received',
	'accepted',
	'in_preparation',
	'awaiting_collection',
	'in_delivery',
	'completed',
	'rejected',
	'cancelled',
	'delivery_failed',
]);
const phone = z.e164().optional();
export const customerInput = z.strictObject({
	private_ref: text,
	email: z.email().optional(),
	first_name: text,
	last_name: text,
	gender: z.enum(['male', 'female']).optional(),
	birth_date: z.iso.date().optional(),
	company_name: text,
	phone,
	phone_access_code: text,
	address_1: text,
	address_2: text,
	postal_code: text,
	city: text,
	state: text,
	country: z
		.string()
		.regex(/^[A-Z]{2}$/)
		.optional(),
	latitude: decimal.optional(),
	longitude: decimal.optional(),
	delivery_notes: text,
	sms_marketing: z.boolean().optional(),
	email_marketing: z.boolean().optional(),
	custom_fields: customFields.optional(),
});
const guestInput = customerInput.omit({
	private_ref: true,
	custom_fields: true,
});
const refFields = { private_ref: text, ref: text, name: text };
const itemOption = z.strictObject({
	option_list_name: text,
	name: z.string(),
	ref: text,
	price: money,
	quantity: z.int().positive(),
});
const item = z.strictObject({
	private_ref: text,
	product_name: z.string(),
	sku_name: text,
	sku_ref: text,
	price: money,
	quantity: decimal,
	subtotal: money.optional(),
	tax_rate: decimal.optional(),
	subset: text,
	customer_notes: text,
	points_earned: decimal.optional(),
	points_used: decimal.optional(),
	options: z.array(itemOption).optional(),
	deal_line: z
		.strictObject({
			deal_key: z.string(),
			position: z.int().optional(),
			label: text,
			pricing_effect: text,
			pricing_value: text,
		})
		.optional(),
});
const discount = z.strictObject({
	...refFields,
	price_off: money.optional(),
	pricing_effect: text,
	pricing_value: text,
});
const charge = z.strictObject({
	...refFields,
	name: z.string(),
	type: text,
	price: money,
	tax_rate: decimal.optional(),
});
const payment = z.strictObject({
	...refFields,
	name: z.string(),
	type: text,
	amount: money,
	info: customFields.optional(),
});
const loyaltyRef = z.strictObject({ ref: text, delta: decimal, reason: text });
const orderMetadata = {
	status: orderStatus.optional(),
	confirmed_time: at,
	driver_pickup_url: z.url({ protocol: /^https?$/ }).optional(),
	seller_notes: text,
	collection_code: text,
	private_ref: text,
	custom_fields: customFields.optional(),
};
export const orderInput = z
	.strictObject({
		...orderMetadata,
		status: orderStatus,
		ref: text,
		service_type: z.enum(['delivery', 'collection', 'eat_in']).optional(),
		service_type_ref: text,
		channel: text,
		expected_time: at,
		expected_time_pickup: z.boolean().optional(),
		asap: z.boolean().optional(),
		customer_notes: text,
		items: z.array(item).min(1).optional(),
		deals: z
			.record(z.string(), z.strictObject({ name: text, ref: text }))
			.optional(),
		discounts: z.array(discount).optional(),
		charges: z.array(charge).optional(),
		payments: z.array(payment).optional(),
		coupon_codes: z.array(z.string()).optional(),
		customer_id: id.optional(),
		customer_list_id: id.optional(),
		customer_private_ref: text,
		customer: guestInput.optional(),
		loyalty_operations: z.array(loyaltyRef).optional(),
	})
	.refine(
		(order) => {
			const hasReference =
				order.customer_list_id !== undefined ||
				order.customer_private_ref !== undefined;
			if (
				hasReference &&
				(!order.customer_list_id || !order.customer_private_ref)
			)
				return false;
			return (
				Number(order.customer_id !== undefined) +
					Number(hasReference) +
					Number(order.customer !== undefined) <=
				1
			);
		},
		{
			message:
				'Choose an existing customer ID, a list and private reference, or guest customer data.',
		},
	);

const editElement = <T extends z.ZodType>(shape: T) =>
	z
		.array(
			z.union([
				shape,
				z.strictObject({ id, deleted: z.literal(true) }),
				z.strictObject({ id, private_ref: z.string() }),
			]),
		)
		.optional();
export const orderUpdate = z.strictObject({
	...orderMetadata,
	items: editElement(item),
	discounts: editElement(discount),
	charges: editElement(charge),
	payments: editElement(payment),
});
const deliveryStatus = z.enum([
	'pending',
	'pickup_enroute',
	'pickup_approaching',
	'pickup_waiting',
	'dropoff_enroute',
	'dropoff_approaching',
	'dropoff_waiting',
	'delivered',
	'cancelled',
]);
export const deliveryInput = z.strictObject({
	carrier: z.string(),
	carrier_ref: text,
	ref: text,
	status: deliveryStatus,
	fee: money.optional(),
	estimated_pickup_at: at,
	estimated_dropoff_at: at,
	tracking_url: z.url({ protocol: /^https?$/ }).optional(),
	driver_name: text,
	driver_phone: phone,
	driver_phone_access_code: text,
	driver_latitude: decimal.optional(),
	driver_longitude: decimal.optional(),
	assigned_at: at,
	pickup_at: at,
	delivered_at: at,
	cancelled_at: at,
	driver_position_updated_at: at,
});
const stockFields = {
	stock: z
		.string()
		.regex(/^\d+(?:\.\d{1,3})?$/)
		.nullable(),
	expires_at: dateTime.nullish(),
};
export const stockInput = z
	.union([
		z.strictObject({ sku_ref: z.string(), ...stockFields }),
		z.strictObject({ option_ref: z.string(), ...stockFields }),
	])
	.refine(
		(row) => row.expires_at == null || /^0+(?:\.0+)?$/.test(row.stock ?? ''),
		{ message: 'Only zero stock can have an expiry.' },
	);
export const nameInput = z.strictObject({ name: z.string() });
export const cardCreate = z.strictObject({
	customer_id: id,
	name: text,
	ref: z.string().nullable(),
});
export const cardUpdate = z.strictObject({
	name: text,
	ref: z.string().nullish(),
});
export const loyaltyOperationInput = z.strictObject({
	order_id: id.optional(),
	reason: text,
	delta: decimal,
});
export const resource = z.looseObject({ id: z.string().optional() });
const named = resource.extend({
	name: z.string().nullish(),
	ref: z.string().nullish(),
});
export const account = named.extend({ currency: z.string().optional() });
export const location = named.extend({
	account: account.optional(),
	preparation_time: z.number().nullish(),
	order_acceptance: z.looseObject({ mode: z.string() }).optional(),
});
export const user = named.extend({
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
});
export const catalog = named.extend({
	updated_at: z.string().nullish(),
	products: z.array(resource).optional(),
});
export const catalogItem = named.extend({ description: z.string().nullish() });
export const customerList = named.extend({ created_at: z.string().optional() });
export const customer = resource.extend({
	id: id.nullish(),
	customer_list_id: z.string().optional(),
	anonymised: z.boolean().optional(),
	loyalty_cards: z.array(resource).optional(),
});
export const order = resource.extend({
	location_id: z.string().optional(),
	status: z.string().optional(),
	total: z.string().nullish(),
	items: z.array(resource).optional(),
	customer: customer.nullish(),
});
export const delivery = resource.extend({
	status: z.string().optional(),
	carrier: z.string().optional(),
	tracking_url: z.string().nullish(),
});
export const deliveryQuote = resource.extend({
	fee: z.string().nullish(),
	carrier: z.string().nullish(),
	accepted_at: z.string().nullish(),
});
export const stockResult = z.looseObject({
	sku_ref: z.string().optional(),
	option_ref: z.string().optional(),
	stock: z.string().nullish(),
	expires_at: z.string().nullish(),
});
export const loyaltyCard = named.extend({ balance: z.string().nullish() });
export const loyaltyOperation = resource.extend({
	customer_id: z.string().optional(),
	delta: z.string().optional(),
	new_balance: z.string().optional(),
});

const edits = z.enum(['create', 'update']);
const lifecycle = z.enum(['create', 'update', 'delete']);
const subscriptions = z.strictObject({
	order: z.array(edits).optional(),
	own_order: z.array(z.literal('update')).optional(),
	customer: z.array(edits).optional(),
	customer_list: z.array(lifecycle).optional(),
	delivery: z.array(edits).optional(),
	own_order_delivery: z.array(edits).optional(),
	catalog: z.array(lifecycle).optional(),
	location: z.array(z.literal('update')).optional(),
	inventory: z.array(z.enum(['patch', 'update'])).optional(),
});
export const callbackInput = z.strictObject({
	url: z.url({ protocol: /^https?$/ }).nullable(),
	events: subscriptions,
});
export const callback = z.looseObject({
	url: z.string().nullish(),
	events: z.record(z.string(), z.array(z.string())).optional(),
});
export const callbackEvent = z.looseObject({
	id: z.string().min(1),
	resource_type: z.string(),
	event_type: z.string(),
	created_at: dateTime,
});
const callbackScopeFields = z.enum([
	'account_id',
	'location_id',
	'catalog_id',
	'customer_list_id',
]);
export const callbackScope = z
	.partialRecord(callbackScopeFields, z.array(id).min(1))
	.refine(
		(scope) => Object.keys(scope).length > 0,
		'Provide at least one callback scope.',
	);
const callbackState = z.object({
	id: id.nullish(),
	status: z.union([orderStatus, deliveryStatus]).optional().catch(undefined),
});
export const callbackDelivery = z.object({
	...callbackEvent.shape,
	account_id: id.nullish(),
	location_id: id.nullish(),
	catalog_id: id.nullish(),
	customer_list_id: id.nullish(),
	customer_id: id.nullish(),
	order_id: id.nullish(),
	delivery_id: id.nullish(),
	inventory_id: id.nullish(),
	new_state: callbackState.nullish(),
	previous_state: callbackState.nullish(),
});
export const pageOf = <T extends z.ZodType>(schema: T) =>
	z.object({ items: z.array(schema), nextCursor: z.string().optional() });
