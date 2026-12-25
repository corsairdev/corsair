import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { send } from '../client';
import type { SaleorContext } from '../index';

/** The name the plugin gives each event, by the name Saleor sends. */
const events = {
	account_email_changed: 'account.emailChanged',
	account_confirmed: 'account.confirmed',
	account_deleted: 'account.deleted',
	address_created: 'address.created',
	address_updated: 'address.updated',
	address_deleted: 'address.deleted',
	app_installed: 'app.installed',
	app_updated: 'app.updated',
	app_deleted: 'app.deleted',
	app_status_changed: 'app.statusChanged',
	attribute_created: 'attribute.created',
	attribute_updated: 'attribute.updated',
	attribute_deleted: 'attribute.deleted',
	attribute_value_created: 'attributeValue.created',
	attribute_value_updated: 'attributeValue.updated',
	attribute_value_deleted: 'attributeValue.deleted',
	category_created: 'category.created',
	category_updated: 'category.updated',
	category_deleted: 'category.deleted',
	channel_created: 'channel.created',
	channel_updated: 'channel.updated',
	channel_deleted: 'channel.deleted',
	channel_status_changed: 'channel.statusChanged',
	channel_metadata_updated: 'channel.metadataUpdated',
	gift_card_created: 'giftCard.created',
	gift_card_updated: 'giftCard.updated',
	gift_card_deleted: 'giftCard.deleted',
	gift_card_sent: 'giftCard.sent',
	gift_card_status_changed: 'giftCard.statusChanged',
	gift_card_metadata_updated: 'giftCard.metadataUpdated',
	menu_created: 'menu.created',
	menu_updated: 'menu.updated',
	menu_deleted: 'menu.deleted',
	menu_item_created: 'menuItem.created',
	menu_item_updated: 'menuItem.updated',
	menu_item_deleted: 'menuItem.deleted',
	order_created: 'order.created',
	order_confirmed: 'order.confirmed',
	order_paid: 'order.paid',
	order_fully_paid: 'order.fullyPaid',
	order_refunded: 'order.refunded',
	order_fully_refunded: 'order.fullyRefunded',
	order_updated: 'order.updated',
	order_cancelled: 'order.cancelled',
	order_expired: 'order.expired',
	order_fulfilled: 'order.fulfilled',
	order_metadata_updated: 'order.metadataUpdated',
	order_bulk_created: 'order.bulkCreated',
	fulfillment_created: 'fulfillment.created',
	fulfillment_canceled: 'fulfillment.canceled',
	fulfillment_approved: 'fulfillment.approved',
	fulfillment_metadata_updated: 'fulfillment.metadataUpdated',
	fulfillment_tracking_number_updated: 'fulfillment.trackingNumberUpdated',
	draft_order_created: 'draftOrder.created',
	draft_order_updated: 'draftOrder.updated',
	draft_order_deleted: 'draftOrder.deleted',
	promotion_created: 'promotion.created',
	promotion_updated: 'promotion.updated',
	promotion_deleted: 'promotion.deleted',
	promotion_started: 'promotion.started',
	promotion_ended: 'promotion.ended',
	promotion_rule_created: 'promotionRule.created',
	promotion_rule_updated: 'promotionRule.updated',
	promotion_rule_deleted: 'promotionRule.deleted',
	invoice_requested: 'invoice.requested',
	invoice_deleted: 'invoice.deleted',
	invoice_sent: 'invoice.sent',
	customer_created: 'customer.created',
	customer_updated: 'customer.updated',
	customer_deleted: 'customer.deleted',
	customer_metadata_updated: 'customer.metadataUpdated',
	customer_type_created: 'customerType.created',
	customer_type_updated: 'customerType.updated',
	customer_type_deleted: 'customerType.deleted',
	collection_created: 'collection.created',
	collection_updated: 'collection.updated',
	collection_deleted: 'collection.deleted',
	collection_metadata_updated: 'collection.metadataUpdated',
	product_created: 'product.created',
	product_updated: 'product.updated',
	product_deleted: 'product.deleted',
	product_metadata_updated: 'product.metadataUpdated',
	product_type_created: 'productType.created',
	product_type_updated: 'productType.updated',
	product_type_deleted: 'productType.deleted',
	product_media_created: 'productMedia.created',
	product_media_updated: 'productMedia.updated',
	product_media_deleted: 'productMedia.deleted',
	product_variant_created: 'productVariant.created',
	product_variant_updated: 'productVariant.updated',
	product_variant_deleted: 'productVariant.deleted',
	product_variant_metadata_updated: 'productVariant.metadataUpdated',
	product_variant_out_of_stock: 'productVariant.outOfStock',
	product_variant_back_in_stock: 'productVariant.backInStock',
	product_variant_stock_updated: 'productVariant.stockUpdated',
	product_variant_out_of_stock_in_channel: 'productVariant.outOfStockInChannel',
	product_variant_back_in_stock_in_channel:
		'productVariant.backInStockInChannel',
	product_variant_out_of_stock_for_click_and_collect:
		'productVariant.outOfStockForClickAndCollect',
	product_variant_back_in_stock_for_click_and_collect:
		'productVariant.backInStockForClickAndCollect',
	product_variant_discounted_price_updated:
		'productVariant.discountedPriceUpdated',
	checkout_created: 'checkout.created',
	checkout_updated: 'checkout.updated',
	checkout_fully_authorized: 'checkout.fullyAuthorized',
	checkout_fully_paid: 'checkout.fullyPaid',
	checkout_metadata_updated: 'checkout.metadataUpdated',
	page_created: 'page.created',
	page_updated: 'page.updated',
	page_deleted: 'page.deleted',
	page_type_created: 'pageType.created',
	page_type_updated: 'pageType.updated',
	page_type_deleted: 'pageType.deleted',
	permission_group_created: 'permissionGroup.created',
	permission_group_updated: 'permissionGroup.updated',
	permission_group_deleted: 'permissionGroup.deleted',
	shipping_price_created: 'shippingPrice.created',
	shipping_price_updated: 'shippingPrice.updated',
	shipping_price_deleted: 'shippingPrice.deleted',
	shipping_zone_created: 'shippingZone.created',
	shipping_zone_updated: 'shippingZone.updated',
	shipping_zone_deleted: 'shippingZone.deleted',
	shipping_zone_metadata_updated: 'shippingZone.metadataUpdated',
	staff_created: 'staff.created',
	staff_updated: 'staff.updated',
	staff_deleted: 'staff.deleted',
	transaction_item_metadata_updated: 'transactionItem.metadataUpdated',
	translation_created: 'translation.created',
	translation_updated: 'translation.updated',
	warehouse_created: 'warehouse.created',
	warehouse_updated: 'warehouse.updated',
	warehouse_deleted: 'warehouse.deleted',
	warehouse_metadata_updated: 'warehouse.metadataUpdated',
	voucher_created: 'voucher.created',
	voucher_updated: 'voucher.updated',
	voucher_deleted: 'voucher.deleted',
	voucher_codes_created: 'voucher.codesCreated',
	voucher_codes_deleted: 'voucher.codesDeleted',
	voucher_metadata_updated: 'voucher.metadataUpdated',
	shop_metadata_updated: 'shop.metadataUpdated',
} as const;
type Event = keyof typeof events;

const descriptions: Record<(typeof events)[Event], string> = {
	'account.emailChanged':
		'The email address of a customer account was changed.',
	'account.confirmed': 'An account is confirmed.',
	'account.deleted': 'An account is deleted.',
	'address.created': 'A new address created.',
	'address.updated': 'An address updated.',
	'address.deleted': 'An address deleted.',
	'app.installed': 'A new app installed.',
	'app.updated': 'An app updated.',
	'app.deleted': 'An app deleted.',
	'app.statusChanged': 'An app status is changed.',
	'attribute.created': 'A new attribute is created.',
	'attribute.updated': 'An attribute is updated.',
	'attribute.deleted': 'An attribute is deleted.',
	'attributeValue.created': 'A new attribute value is created.',
	'attributeValue.updated': 'An attribute value is updated.',
	'attributeValue.deleted': 'An attribute value is deleted.',
	'category.created': 'A new category created.',
	'category.updated': 'A category is updated.',
	'category.deleted': 'A category is deleted.',
	'channel.created': 'A new channel created.',
	'channel.updated': 'A channel is updated.',
	'channel.deleted': 'A channel is deleted.',
	'channel.statusChanged': 'A channel status is changed.',
	'channel.metadataUpdated': 'A channel metadata is updated.',
	'giftCard.created': 'A new gift card created.',
	'giftCard.updated': 'A gift card is updated.',
	'giftCard.deleted': 'A gift card is deleted.',
	'giftCard.sent': 'A gift card has been sent.',
	'giftCard.statusChanged': 'A gift card status is changed.',
	'giftCard.metadataUpdated': 'A gift card metadata is updated.',
	'menu.created': 'A new menu created.',
	'menu.updated': 'A menu is updated.',
	'menu.deleted': 'A menu is deleted.',
	'menuItem.created': 'A new menu item created.',
	'menuItem.updated': 'A menu item is updated.',
	'menuItem.deleted': 'A menu item is deleted.',
	'order.created': 'A new order is placed.',
	'order.confirmed':
		'An order is confirmed, by a person or when the shop confirms new orders by itself.',
	'order.paid':
		'Payment has been made. The order may be partially or fully paid.',
	'order.fullyPaid': 'Payment is made and an order is fully paid.',
	'order.refunded':
		'The order received a refund. The order may be partially or fully refunded.',
	'order.fullyRefunded': 'The order is fully refunded.',
	'order.updated':
		'An order is updated. This covers every other order event except a new order.',
	'order.cancelled': 'An order is cancelled.',
	'order.expired': 'An order is expired.',
	'order.fulfilled': 'An order is fulfilled.',
	'order.metadataUpdated': 'An order metadata is updated.',
	'order.bulkCreated': 'Orders are imported.',
	'fulfillment.created': 'A new fulfillment is created.',
	'fulfillment.canceled': 'A fulfillment is cancelled.',
	'fulfillment.approved': 'A fulfillment is approved.',
	'fulfillment.metadataUpdated': 'A fulfillment metadata is updated.',
	'fulfillment.trackingNumberUpdated':
		'The tracking number of a fulfillment changed.',
	'draftOrder.created': 'A draft order is created.',
	'draftOrder.updated': 'A draft order is updated.',
	'draftOrder.deleted': 'A draft order is deleted.',
	'promotion.created': 'A promotion is created.',
	'promotion.updated': 'A promotion is updated.',
	'promotion.deleted': 'A promotion is deleted.',
	'promotion.started': 'A promotion is activated.',
	'promotion.ended': 'A promotion is deactivated.',
	'promotionRule.created': 'A promotion rule is created.',
	'promotionRule.updated': 'A promotion rule is updated.',
	'promotionRule.deleted': 'A promotion rule is deleted.',
	'invoice.requested': 'An invoice for order requested.',
	'invoice.deleted': 'An invoice is deleted.',
	'invoice.sent': 'Invoice has been sent.',
	'customer.created': 'A new customer account is created.',
	'customer.updated': 'A customer account is updated.',
	'customer.deleted': 'A customer account is deleted.',
	'customer.metadataUpdated': 'A customer account metadata is updated.',
	'customerType.created': 'A new customer type is created.',
	'customerType.updated': 'A customer type is updated.',
	'customerType.deleted': 'A customer type is deleted.',
	'collection.created': 'A new collection is created.',
	'collection.updated': 'A collection is updated.',
	'collection.deleted': 'A collection is deleted.',
	'collection.metadataUpdated': 'A collection metadata is updated.',
	'product.created': 'A new product is created.',
	'product.updated': 'A product is updated.',
	'product.deleted': 'A product is deleted.',
	'product.metadataUpdated': 'A product metadata is updated.',
	'productType.created': 'A new product type is created.',
	'productType.updated': 'A product type is updated.',
	'productType.deleted': 'A product type is deleted.',
	'productMedia.created': 'A new product media is created.',
	'productMedia.updated': 'A product media is updated.',
	'productMedia.deleted': 'A product media is deleted.',
	'productVariant.created': 'A new product variant is created.',
	'productVariant.updated': 'A product variant is updated.',
	'productVariant.deleted':
		'A product variant is deleted. Nothing is sent for the variants of a deleted product.',
	'productVariant.metadataUpdated': 'A product variant metadata is updated.',
	'productVariant.outOfStock': 'A product variant is out of stock.',
	'productVariant.backInStock': 'A product variant is back in stock.',
	'productVariant.stockUpdated': 'A product variant stock is updated.',
	'productVariant.outOfStockInChannel':
		'A product variant becomes out of stock across all other than click-and-collect warehouses in a channel.',
	'productVariant.backInStockInChannel':
		'A product variant becomes available again across other than click-and-collect warehouses in a channel.',
	'productVariant.outOfStockForClickAndCollect':
		'A product variant becomes out of stock across all click-and-collect warehouses in a channel.',
	'productVariant.backInStockForClickAndCollect':
		'A product variant becomes available again across click-and-collect warehouses in a channel.',
	'productVariant.discountedPriceUpdated':
		'The discounted price of a product variant changed in a channel.',
	'checkout.created': 'A new checkout is created.',
	'checkout.updated':
		'A checkout is updated. It also triggers all updates related to the checkout.',
	'checkout.fullyAuthorized':
		'A checkout was fully authorized (its authorizeStatus is FULL). This event is emitted only for checkouts whose payments are processed through the Transaction API.',
	'checkout.fullyPaid':
		'A checkout was fully paid (its chargeStatus is FULL or OVERCHARGED). This event is not sent if payments are only authorized but not fully charged. This event is emitted only for checkouts whose payments are processed through the Transaction API.',
	'checkout.metadataUpdated': 'A checkout metadata is updated.',
	'page.created': 'A new page is created.',
	'page.updated': 'A page is updated.',
	'page.deleted': 'A page is deleted.',
	'pageType.created': 'A new page type is created.',
	'pageType.updated': 'A page type is updated.',
	'pageType.deleted': 'A page type is deleted.',
	'permissionGroup.created': 'A new permission group is created.',
	'permissionGroup.updated': 'A permission group is updated.',
	'permissionGroup.deleted': 'A permission group is deleted.',
	'shippingPrice.created': 'A new shipping price is created.',
	'shippingPrice.updated': 'A shipping price is updated.',
	'shippingPrice.deleted': 'A shipping price is deleted.',
	'shippingZone.created': 'A new shipping zone is created.',
	'shippingZone.updated': 'A shipping zone is updated.',
	'shippingZone.deleted': 'A shipping zone is deleted.',
	'shippingZone.metadataUpdated': 'A shipping zone metadata is updated.',
	'staff.created': 'A new staff user is created.',
	'staff.updated': 'A staff user is updated.',
	'staff.deleted': 'A staff user is deleted.',
	'transactionItem.metadataUpdated': 'Transaction item metadata is updated.',
	'translation.created': 'A new translation is created.',
	'translation.updated': 'A translation is updated.',
	'warehouse.created': 'A new warehouse created.',
	'warehouse.updated': 'A warehouse is updated.',
	'warehouse.deleted': 'A warehouse is deleted.',
	'warehouse.metadataUpdated': 'A warehouse metadata is updated.',
	'voucher.created': 'A new voucher created.',
	'voucher.updated': 'A voucher is updated.',
	'voucher.deleted': 'A voucher is deleted.',
	'voucher.codesCreated': 'Codes were added to a voucher.',
	'voucher.codesDeleted': 'Codes of a voucher were deleted.',
	'voucher.metadataUpdated': 'A voucher metadata is updated.',
	'shop.metadataUpdated': 'Shop metadata is updated.',
};

/** Events, or their type in a subscription, that a newer Saleor added. An older one refuses a webhook that names them. */
const added: Record<string, readonly string[]> = {
	'3.24': [
		'product_type_created',
		'product_type_updated',
		'product_type_deleted',
	],
	'3.23': [
		'customer_type_created',
		'customer_type_updated',
		'customer_type_deleted',
		'product_variant_out_of_stock_in_channel',
		'product_variant_back_in_stock_in_channel',
		'product_variant_out_of_stock_for_click_and_collect',
		'product_variant_back_in_stock_for_click_and_collect',
		'customer_deleted',
	],
	'3.22': ['product_variant_discounted_price_updated'],
	'an early 3.21': ['checkout_fully_authorized'],
};

/** Where a subscription finds the record of an event, when it isn't named like the event. */
const RECORDS: Record<string, string> = {
	draftOrder: 'order',
	account: 'user',
	customer: 'user',
	staff: 'user',
	shippingPrice: 'shippingMethod',
	transactionItem: 'transaction',
	'order.bulkCreated': 'orders',
	'voucher.codesCreated': 'voucherCodes',
	'voucher.codesDeleted': 'voucherCodes',
};
function recordOf(event: Event) {
	const path = events[event];
	const group = path.split('.')[0]!;
	return RECORDS[path] ?? RECORDS[group] ?? group;
}

const words = z.string().nullish().catch(undefined);
const ref = z.union([z.string(), z.number()]).nullish().catch(undefined);
const linked = z.looseObject({ id: ref }).nullish().catch(undefined);
const record = z.looseObject({
	id: ref,
	type: words,
	__typename: words,
	status: words,
	number: ref,
	order: linked,
	warehouse: linked,
	channel: linked,
});
// Saleor sends a list of records. With a subscription query it sends the fields
// of the event, which each webhook chooses, so nothing in there is required.
const incoming = z.union([
	z.array(record),
	z.looseObject({ order: linked, warehouse: linked, channel: linked }),
]);
// Names, addresses and amounts stay out.
const normalized = z.object({
	/** The name Saleor uses, such as order_created. */
	event: z.enum(Object.keys(events) as [Event, ...Event[]]),
	/** The record. Missing when the subscription of the webhook does not ask for it. */
	id: ref,
	/** All records, when the event is about several. */
	ids: z.array(z.union([z.string(), z.number()])).optional(),
	/** The kind of record, such as Order. */
	type: words,
	status: words,
	/** The order number people see. */
	number: ref,
	/** The order of a fulfillment or an invoice. */
	orderId: ref,
	/** The warehouse of a stock event. */
	warehouseId: ref,
	/** The channel of a stock or price event. */
	channelId: ref,
});

/** Goes before a field that this plugin's own subscription had to rename. */
const SURE = 'sure_';
// A value of a delivery, before its schema has read it.
const isRecord = (value: unknown) =>
	Boolean(value) && typeof value === 'object' && !Array.isArray(value);
function read(value: z.output<typeof incoming>, event: Event): Payload {
	const name = recordOf(event);
	const around = Array.isArray(value) ? undefined : value;
	const named = around?.[name] ?? around?.[SURE + name];
	// A few events hold one record without a list or a name around it.
	const candidates = Array.isArray(value)
		? value
		: !named && around?.id
			? [around]
			: [named].flat();
	const records = candidates.filter(isRecord).map((item) => record.parse(item));
	const ids = records.flatMap(({ id }) => id ?? []);
	const [first] = records;
	const side = (key: 'order' | 'warehouse' | 'channel') =>
		key === name
			? undefined
			: (around?.[key]?.id ??
				linked.parse(around?.[SURE + key])?.id ??
				first?.[key]?.id);
	return {
		event,
		id: ids.length > 1 ? undefined : ids[0],
		ids: ids.length > 1 ? ids : undefined,
		type: first?.type ?? first?.__typename,
		status: records.length > 1 ? undefined : first?.status,
		number: records.length > 1 ? undefined : first?.number,
		orderId: side('order'),
		warehouseId: side('warehouse'),
		channelId: side('channel'),
	};
}
type Incoming = z.input<typeof incoming>;
type Payload = z.output<typeof normalized>;

function header(headers: RawWebhookRequest['headers'], name: string) {
	const found = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	// A header sent twice could show one value to the check and another to the reader.
	const value = found.length === 1 ? found[0]![1] : undefined;
	return typeof value === 'string' ? value : undefined;
}

// A delivery is untrusted until its signature and shape have been checked.
function parse(
	body: unknown,
	headers: RawWebhookRequest['headers'],
): Payload | undefined {
	const event = header(headers, 'saleor-event')?.toLowerCase() ?? '';
	if (!Object.hasOwn(events, event)) return undefined;
	try {
		const value = incoming.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		return value.success ? read(value.data, event as Event) : undefined;
	} catch {
		return undefined;
	}
}

type Delivery = { headers: RawWebhookRequest['headers']; rawBody?: string };

const marked = (headers: RawWebhookRequest['headers']) =>
	Boolean(
		header(headers, 'saleor-event') && header(headers, 'saleor-signature'),
	);

/** Saleor signs the raw body with the secretKey of the webhook. Without one it uses a key of its own, which is refused here. */
function verify({ headers, rawBody }: Delivery, secret: string) {
	const digest = /^[a-f0-9]{64}$/i.exec(
		header(headers, 'saleor-signature') ?? '',
	)?.[0];
	return Boolean(
		secret &&
			rawBody &&
			digest &&
			timingSafeEqual(
				Buffer.from(digest, 'hex'),
				createHmac('sha256', secret).update(rawBody).digest(),
			),
	);
}

/** The parts of an event to send: ids, and the state of an order. */
function selection(event: Event) {
	const name = recordOf(event);
	if (name === 'translation')
		return `translation { __typename ${[
			'Product',
			'ProductVariant',
			'Collection',
			'Category',
			'Attribute',
			'AttributeValue',
			'Page',
			'MenuItem',
			'ShippingMethod',
			'Promotion',
			'PromotionRule',
			'Voucher',
		]
			.map((kind) => `... on ${kind}Translation { id }`)
			.join(' ')} }`;
	const fields =
		name === 'order'
			? '__typename id number status'
			: ['fulfillment', 'invoice'].includes(name)
				? '__typename id status'
				: '__typename id';
	// These events always have their record, and GraphQL wants another name for a
	// field that can't be empty here but can be elsewhere.
	const as = (field: string) =>
		/_in_channel$|_click_and_collect$|_discounted_price_updated$|^invoice_requested$/.test(
			event,
		)
			? `${SURE}${field}: ${field}`
			: field;
	const beside = ['fulfillment', 'invoice'].includes(name)
		? ` ${as('order')} { id }`
		: /_(of|in)_stock$|_stock_updated$/.test(event)
			? ' warehouse { id }'
			: /_in_channel$|_click_and_collect$|_discounted_price_updated$/.test(
						event,
					)
				? ` ${as('channel')} { id }`
				: '';
	return `${as(name)} { ${fields} }${beside}`;
}

/** What a webhook asks Saleor to send, for the events its version knows. */
export function subscription(names: readonly Event[]) {
	const parts = names.map((event) => {
		const type = event.replace(/(^|_)(\w)/g, (_, __, letter) =>
			letter.toUpperCase(),
		);
		return `... on ${type} { ${selection(event)} }`;
	});
	return `subscription { event { ${parts.join(' ')} } }`;
}

const webhookName = (target: string) =>
	`Corsair ${createHash('sha256').update(target).digest('hex').slice(0, 12)}`;
const own = z.looseObject({
	webhooks: z.array(
		z.looseObject({ id: z.string(), name: z.string().nullish() }),
	),
});
const made = z.looseObject({ webhook: z.looseObject({ id: z.string() }) });

/** Someone else may have deleted it a moment ago. */
function gone(error: unknown) {
	if (!(error instanceof ApiError && error.status === 404)) throw error;
}

/** Runs a change of webhooks, and says which refusals a person has to solve. */
async function asked<T>(work: () => Promise<T>) {
	try {
		return await work();
	} catch (error) {
		if (error instanceof ApiError && error.status === 403)
			throw new WebhookSubscribeError('needs_admin');
		throw error;
	}
}

export const match = (request: RawWebhookRequest) =>
	marked(request.headers) && parse(request.body, request.headers) !== undefined;

// What a caller's own hook made of a delivery, kept beside the request it belongs to.
const changed = new WeakMap<WebhookRequest, Payload>();

function receive(
	event: Event,
): CorsairWebhook<SaleorContext, Incoming, Payload> {
	return {
		match: (request) =>
			match(request) && parse(request.body, request.headers)?.event === event,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true && !(await verify(request, ctx.key)))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Saleor signature',
				};
			const data =
				changed.get(request) ??
				parse(request.rawBody ?? request.payload, request.headers);
			if (data?.event !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Saleor event',
				};
			return { success: true, data };
		},
	};
}

export const webhooks = {
	account: {
		emailChanged: receive('account_email_changed'),
		confirmed: receive('account_confirmed'),
		deleted: receive('account_deleted'),
	},
	address: {
		created: receive('address_created'),
		updated: receive('address_updated'),
		deleted: receive('address_deleted'),
	},
	app: {
		installed: receive('app_installed'),
		updated: receive('app_updated'),
		deleted: receive('app_deleted'),
		statusChanged: receive('app_status_changed'),
	},
	attribute: {
		created: receive('attribute_created'),
		updated: receive('attribute_updated'),
		deleted: receive('attribute_deleted'),
	},
	attributeValue: {
		created: receive('attribute_value_created'),
		updated: receive('attribute_value_updated'),
		deleted: receive('attribute_value_deleted'),
	},
	category: {
		created: receive('category_created'),
		updated: receive('category_updated'),
		deleted: receive('category_deleted'),
	},
	channel: {
		created: receive('channel_created'),
		updated: receive('channel_updated'),
		deleted: receive('channel_deleted'),
		statusChanged: receive('channel_status_changed'),
		metadataUpdated: receive('channel_metadata_updated'),
	},
	giftCard: {
		created: receive('gift_card_created'),
		updated: receive('gift_card_updated'),
		deleted: receive('gift_card_deleted'),
		sent: receive('gift_card_sent'),
		statusChanged: receive('gift_card_status_changed'),
		metadataUpdated: receive('gift_card_metadata_updated'),
	},
	menu: {
		created: receive('menu_created'),
		updated: receive('menu_updated'),
		deleted: receive('menu_deleted'),
	},
	menuItem: {
		created: receive('menu_item_created'),
		updated: receive('menu_item_updated'),
		deleted: receive('menu_item_deleted'),
	},
	order: {
		created: receive('order_created'),
		confirmed: receive('order_confirmed'),
		paid: receive('order_paid'),
		fullyPaid: receive('order_fully_paid'),
		refunded: receive('order_refunded'),
		fullyRefunded: receive('order_fully_refunded'),
		updated: receive('order_updated'),
		cancelled: receive('order_cancelled'),
		expired: receive('order_expired'),
		fulfilled: receive('order_fulfilled'),
		metadataUpdated: receive('order_metadata_updated'),
		bulkCreated: receive('order_bulk_created'),
	},
	fulfillment: {
		created: receive('fulfillment_created'),
		canceled: receive('fulfillment_canceled'),
		approved: receive('fulfillment_approved'),
		metadataUpdated: receive('fulfillment_metadata_updated'),
		trackingNumberUpdated: receive('fulfillment_tracking_number_updated'),
	},
	draftOrder: {
		created: receive('draft_order_created'),
		updated: receive('draft_order_updated'),
		deleted: receive('draft_order_deleted'),
	},
	promotion: {
		created: receive('promotion_created'),
		updated: receive('promotion_updated'),
		deleted: receive('promotion_deleted'),
		started: receive('promotion_started'),
		ended: receive('promotion_ended'),
	},
	promotionRule: {
		created: receive('promotion_rule_created'),
		updated: receive('promotion_rule_updated'),
		deleted: receive('promotion_rule_deleted'),
	},
	invoice: {
		requested: receive('invoice_requested'),
		deleted: receive('invoice_deleted'),
		sent: receive('invoice_sent'),
	},
	customer: {
		created: receive('customer_created'),
		updated: receive('customer_updated'),
		deleted: receive('customer_deleted'),
		metadataUpdated: receive('customer_metadata_updated'),
	},
	customerType: {
		created: receive('customer_type_created'),
		updated: receive('customer_type_updated'),
		deleted: receive('customer_type_deleted'),
	},
	collection: {
		created: receive('collection_created'),
		updated: receive('collection_updated'),
		deleted: receive('collection_deleted'),
		metadataUpdated: receive('collection_metadata_updated'),
	},
	product: {
		created: receive('product_created'),
		updated: receive('product_updated'),
		deleted: receive('product_deleted'),
		metadataUpdated: receive('product_metadata_updated'),
	},
	productType: {
		created: receive('product_type_created'),
		updated: receive('product_type_updated'),
		deleted: receive('product_type_deleted'),
	},
	productMedia: {
		created: receive('product_media_created'),
		updated: receive('product_media_updated'),
		deleted: receive('product_media_deleted'),
	},
	productVariant: {
		created: receive('product_variant_created'),
		updated: receive('product_variant_updated'),
		deleted: receive('product_variant_deleted'),
		metadataUpdated: receive('product_variant_metadata_updated'),
		outOfStock: receive('product_variant_out_of_stock'),
		backInStock: receive('product_variant_back_in_stock'),
		stockUpdated: receive('product_variant_stock_updated'),
		outOfStockInChannel: receive('product_variant_out_of_stock_in_channel'),
		backInStockInChannel: receive('product_variant_back_in_stock_in_channel'),
		outOfStockForClickAndCollect: receive(
			'product_variant_out_of_stock_for_click_and_collect',
		),
		backInStockForClickAndCollect: receive(
			'product_variant_back_in_stock_for_click_and_collect',
		),
		discountedPriceUpdated: receive('product_variant_discounted_price_updated'),
	},
	checkout: {
		created: receive('checkout_created'),
		updated: receive('checkout_updated'),
		fullyAuthorized: receive('checkout_fully_authorized'),
		fullyPaid: receive('checkout_fully_paid'),
		metadataUpdated: receive('checkout_metadata_updated'),
	},
	page: {
		created: receive('page_created'),
		updated: receive('page_updated'),
		deleted: receive('page_deleted'),
	},
	pageType: {
		created: receive('page_type_created'),
		updated: receive('page_type_updated'),
		deleted: receive('page_type_deleted'),
	},
	permissionGroup: {
		created: receive('permission_group_created'),
		updated: receive('permission_group_updated'),
		deleted: receive('permission_group_deleted'),
	},
	shippingPrice: {
		created: receive('shipping_price_created'),
		updated: receive('shipping_price_updated'),
		deleted: receive('shipping_price_deleted'),
	},
	shippingZone: {
		created: receive('shipping_zone_created'),
		updated: receive('shipping_zone_updated'),
		deleted: receive('shipping_zone_deleted'),
		metadataUpdated: receive('shipping_zone_metadata_updated'),
	},
	staff: {
		created: receive('staff_created'),
		updated: receive('staff_updated'),
		deleted: receive('staff_deleted'),
	},
	transactionItem: {
		metadataUpdated: receive('transaction_item_metadata_updated'),
	},
	translation: {
		created: receive('translation_created'),
		updated: receive('translation_updated'),
	},
	warehouse: {
		created: receive('warehouse_created'),
		updated: receive('warehouse_updated'),
		deleted: receive('warehouse_deleted'),
		metadataUpdated: receive('warehouse_metadata_updated'),
	},
	voucher: {
		created: receive('voucher_created'),
		updated: receive('voucher_updated'),
		deleted: receive('voucher_deleted'),
		codesCreated: receive('voucher_codes_created'),
		codesDeleted: receive('voucher_codes_deleted'),
		metadataUpdated: receive('voucher_metadata_updated'),
	},
	shop: { metadataUpdated: receive('shop_metadata_updated') },
};
export const webhookSchemas = Object.fromEntries(
	Object.entries(events).map(([event, path]) => [
		path,
		{
			// What a before hook gets. `incoming` is what Saleor sends.
			payload: normalized.extend({ event: z.literal(event as Event) }),
			response: normalized,
			description: descriptions[path],
		},
	]),
);

export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(request) {
		const data = parse(request.rawBody, request.headers);
		return data ? events[data.event] : null;
	},
	subscribe: (ctx: { key: string }, { target, secret, current }) =>
		asked(async () => {
			const name = webhookName(target);
			const { webhooks: before } = own.parse(
				await send(ctx.key, 'apps.getCurrent', {}),
			);
			const mine = before.filter((hook) => hook.name === name);
			const kept = mine.find(({ id }) => id === current?.vendorId) ?? mine[0];
			// An app may always manage its own webhooks. A Saleor that does not know the
			// newest events refuses the whole webhook, so the next try leaves them out.
			const save = async (
				names: Event[],
				versions: string[],
			): Promise<string> => {
				const input = {
					name,
					targetUrl: target,
					secretKey: secret,
					isActive: true,
					asyncEvents: names.map((event) => event.toUpperCase()),
					query: subscription(names),
				};
				try {
					const saved = kept
						? await send(ctx.key, 'webhooks.update', { id: kept.id, input })
						: await send(ctx.key, 'webhooks.create', { input });
					return made.parse(saved).webhook.id;
				} catch (error) {
					const [version, ...older] = versions;
					if (
						!version ||
						!(error instanceof ApiError) ||
						![400, 422].includes(error.status)
					)
						throw error;
					return save(
						names.filter((event) => !added[version]!.includes(event)),
						older,
					);
				}
			};
			const id = await save(Object.keys(events) as Event[], Object.keys(added));
			// The new one works, so the ones it replaces can go.
			for (const old of before)
				if (
					old.id !== id &&
					(old.name === name || old.id === current?.vendorId)
				)
					await send(ctx.key, 'webhooks.delete', { id: old.id }).catch(gone);
			return { vendorId: id };
		}),
	unsubscribe: (ctx: { key: string }, { vendorId }) =>
		asked(async () => {
			const { webhooks: left } = own.parse(
				await send(ctx.key, 'apps.getCurrent', {}),
			);
			if (left.some(({ id }) => id === vendorId))
				await send(ctx.key, 'webhooks.delete', { id: vendorId }).catch(gone);
		}),
};

type Result = BeforeHookResult<SaleorContext, WebhookRequest<Payload>>;
type Hook = {
	before?: (
		ctx: SaleorContext,
		request: WebhookRequest<Payload>,
	) => Result | Promise<Result>;
	after?: (
		ctx: SaleorContext,
		response: WebhookResponse<Payload>,
		passToAfter?: string,
	) => void | Promise<void>;
};
export type SafeHooks = {
	[G in keyof typeof webhooks]?: {
		[K in keyof (typeof webhooks)[G]]?: Hook;
	};
};
type HookMap = Record<string, Record<string, Hook | undefined> | undefined>;

/** Runs a caller's `before` hook only on a delivery whose signature holds, and only with its normalized fields. */
export function protectHooks(hooks: SafeHooks | undefined) {
	const guard = (path: string, hook: Hook | undefined) => {
		const before = hook?.before;
		if (!before) return hook;
		return {
			...hook,
			async before(ctx: SaleorContext, request: WebhookRequest<Incoming>) {
				const payload =
					request.hubVerified === true || (await verify(request, ctx.key))
						? parse(request.rawBody ?? request.payload, request.headers)
						: undefined;
				if (!payload || events[payload.event] !== path)
					return { ctx, args: request, continue: true };
				const next = await before(ctx, {
					headers: { ...request.headers },
					query: request.query,
					payload,
				});
				const args = { ...request };
				changed.set(args, normalized.parse(next.args.payload));
				return { ...next, args };
			},
		};
	};
	return (
		hooks &&
		Object.fromEntries(
			Object.entries(hooks as HookMap).map(([group, actions]) => [
				group,
				Object.fromEntries(
					Object.entries(actions ?? {}).map(([name, hook]) => [
						name,
						guard(`${group}.${name}`, hook),
					]),
				),
			]),
		)
	);
}
