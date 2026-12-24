import { z } from 'zod';

const text = z.string().min(1);
const id = z.union([text, z.number().int()]);
const ids = z.array(id).min(1);
const segment = id.refine(
	(v) => !/^(?:\.|\.\.)$|[/\\\x00-\x1f\x7f]/.test(String(v)),
);
const amount = z.union([text, z.number()]);
const pageParams = {
	limit: z.number().int().positive().optional(),
	offset: z.number().int().nonnegative().optional(),
};
const updated = {
	updated_at_from: text.optional(),
	updated_at_to: text.optional(),
};
const cartFilters = {
	...pageParams,
	filter: z
		.strictObject({
			...updated,
			created_at_from: text.optional(),
			created_at_to: text.optional(),
		})
		.optional(),
};
const discountFilters = {
	...pageParams,
	filter: z.strictObject({ status: z.enum(['active', 'expired']) }).optional(),
};
const shippingStatus = z.enum(['shipped', 'unshipped']);
const orderFilters = {
	...pageParams,
	search: text.optional(),
	sort: z
		.enum([
			'created_at',
			'-created_at',
			'updated_at',
			'-updated_at',
			'completed_at',
			'-completed_at',
		])
		.optional(),
	filter: z
		.strictObject({
			...updated,
			shipping_status: shippingStatus.optional(),
			completed_at_from: text.optional(),
			completed_at_to: text.optional(),
		})
		.optional(),
};
const status = z.enum(['active', 'coming_soon', 'hidden', 'sold_out']);
const selection = z.union([ids, id]).optional();
const productFilters = {
	...pageParams,
	search: text.optional(),
	search_type: z.enum(['substring', 'exact']).optional(),
	filter: z
		.strictObject({
			status: status.optional(),
			artist_id: selection,
			category_id: selection,
			quantity_gte: z.number().int().nonnegative().optional(),
			quantity_lte: z.number().int().nonnegative().optional(),
		})
		.optional(),
};
const nameFields = z.strictObject({ name: text });
const discount = z.strictObject({
	name: text,
	code: text,
	active_at: text.optional(),
	expires_at: text.nullish(),
	requirement_type: z.enum([
		'any_order',
		'minimum_cart_total',
		'minimum_cart_quantity',
	]),
	expiration_type: z.enum(['never', 'on_date', 'on_limit']),
	reward_type: z.enum([
		'percent_discount',
		'flat_rate_discount',
		'free_shipping',
	]),
	application_type: z.enum(['all', 'category', 'product']),
	percent_discount: z.number().int().min(1).max(99).nullish(),
	flat_rate_discount: amount.nullish(),
	use_limit: z.number().int().positive().nullish(),
	minimum_cart_total: amount.nullish(),
	minimum_cart_quantity: z.number().int().positive().nullish(),
	automatic: z.boolean().optional(),
	single_use_per_email: z.boolean().optional(),
	internal_note: z.string().nullish(),
	shipping_region: z
		.enum(['everywhere', 'domestic_only', 'international_only'])
		.optional(),
	includes_free_shipping: z.boolean().optional(),
});
const orderChanges = z.strictObject({
	customer_first_name: text.optional(),
	customer_last_name: text.optional(),
	customer_email: text.optional(),
	customer_phone_number: z.string().nullish(),
	customer_note: z.string().nullish(),
	shipping_address_1: text.optional(),
	shipping_address_2: z.string().nullish(),
	shipping_city: text.optional(),
	shipping_state: z.string().nullish(),
	shipping_zip: z.string().optional(),
	shipping_country_id: text.optional(),
	shipping_status: shippingStatus.optional(),
});
const page = nameFields.extend({
	content: z.string().optional(),
	use_layout: z.union([z.boolean(), z.enum(['true', 'false'])]).optional(),
});
const productText = z.strictObject({
	name: text.optional(),
	description: z.string().nullish(),
});
const productChanges = productText.extend({
	status: status.optional(),
	on_sale: z.boolean().optional(),
	permalink: text.optional(),
	password: z.string().nullish(),
});
const shipment = z.strictObject({
	carrier: z.string().nullish(),
	tracking_number: z.string().nullish(),
	tracking_url: z.string().nullish(),
	notify_customer: z.boolean().optional(),
	items: z
		.array(
			z.strictObject({
				quantity: z.number().int().positive(),
				order_line_item_id: id,
			}),
		)
		.min(1),
});

// JSON:API side-loaded resources vary by relation and shop plan.
const entity = z.looseObject({
	id,
	type: text,
	attributes: z.record(z.string(), z.json()).nullish(),
});
const envelope = z.looseObject({
	links: z.record(z.string(), z.json()).nullish(),
	meta: z.looseObject({ count: amount.nullish() }).nullish(),
	included: z.array(entity).nullish(),
});
function one<T extends z.ZodType>(item: T) {
	return envelope.extend({ data: item });
}
function many<T extends z.ZodType>(item: T) {
	return envelope.extend({ data: z.array(item) });
}
const accounts = entity.extend({
	attributes: z.looseObject({
		store_name: z.string().nullish(),
		subdomain: z.string().nullish(),
		url: z.string().nullish(),
		inventory_enabled: z.boolean().nullish(),
		under_maintenance: z.boolean().nullish(),
	}),
});
const currentShop = z.union([one(accounts), many(accounts)]);
const app_config = entity.extend({
	attributes: z.looseObject({ variables: z.record(z.string(), z.json()) }),
});
const artists = entity.extend({ attributes: z.looseObject({ name: text }) });
const categories = artists;
const countries = artists;
const totals = {
	item_count: amount.nullish(),
	item_total: amount.nullish(),
	shipping_total: amount.nullish(),
	customer_opted_in_to_marketing: z.boolean().nullish(),
};
const carts = entity.extend({
	attributes: z.looseObject({
		...totals,
		order_total: amount.nullish(),
		cart_url: z.string().nullish(),
	}),
});
const orders = entity.extend({
	attributes: z.looseObject({
		...totals,
		total: amount.nullish(),
		shipping_status: text.nullish(),
		payment_status: text.nullish(),
		completed_at: text.nullish(),
	}),
});
const discounts = entity.extend({
	attributes: z.looseObject({
		name: text.nullish(),
		code: text.nullish(),
		reward_type: text.nullish(),
		active_at: text.nullish(),
		expires_at: text.nullish(),
		use_count: amount.nullish(),
	}),
});
const pages = entity.extend({
	attributes: z.looseObject({
		name: text.nullish(),
		category: text.nullish(),
		content: z.string().nullish(),
		is_published: z.boolean().nullish(),
	}),
});
const products = entity.extend({
	attributes: z.looseObject({
		name: text.nullish(),
		permalink: text.nullish(),
		status: text.nullish(),
		default_price: amount.nullish(),
		on_sale: z.boolean().nullish(),
		position: amount.nullish(),
	}),
});
const shipments = entity.extend({
	attributes: z.looseObject({
		carrier: z.string().nullish(),
		tracking_number: z.string().nullish(),
		tracking_url: z.string().nullish(),
		last_notified_at: text.nullish(),
	}),
});
const receipt = z.union([
	envelope.extend({ data: entity.nullish() }),
	z.record(z.string(), z.json()),
	z.null(),
]);

export const bigcartelEndpointInputSchemas = {
	'account.current': z.strictObject({}),
	'scripts.getConfig': z.strictObject({ clientId: segment }),
	'scripts.replaceConfig': z.strictObject({
		clientId: segment,
		variables: z.record(z.string(), z.json()),
		replaceAll: z.literal(true),
	}),
	'account.get': z.strictObject({}),
	'artists.list': z.strictObject({}),
	'artists.get': z.strictObject({ artistId: segment }),
	'artists.create': z.strictObject({ attributes: nameFields }),
	'artists.update': z.strictObject({
		artistId: segment,
		attributes: nameFields,
	}),
	'artists.reorder': z.strictObject({ ids, replaceAll: z.literal(true) }),
	'artists.delete': z.strictObject({ artistId: segment }),
	'carts.listAbandoned': z.strictObject({ ...cartFilters }),
	'carts.getAbandoned': z.strictObject({ cartId: segment }),
	'categories.list': z.strictObject({}),
	'categories.get': z.strictObject({ categoryId: segment }),
	'categories.create': z.strictObject({ attributes: nameFields }),
	'categories.update': z.strictObject({
		categoryId: segment,
		attributes: nameFields,
	}),
	'categories.reorder': z.strictObject({ ids, replaceAll: z.literal(true) }),
	'categories.delete': z.strictObject({ categoryId: segment }),
	'countries.list': z.strictObject({}),
	'discounts.list': z.strictObject({ ...discountFilters }),
	'discounts.get': z.strictObject({ discountId: segment }),
	'discounts.create': z.strictObject({
		attributes: discount.extend({ active_at: text }),
		categoryIds: ids.optional(),
		productIds: ids.optional(),
	}),
	'discounts.update': z.strictObject({
		discountId: segment,
		attributes: discount,
		categoryIds: ids.optional(),
		productIds: ids.optional(),
	}),
	'discounts.delete': z.strictObject({ discountId: segment }),
	'orders.list': z.strictObject({ ...orderFilters }),
	'orders.get': z.strictObject({ orderId: segment }),
	'orders.update': z.strictObject({
		orderId: segment,
		attributes: orderChanges,
	}),
	'pages.list': z.strictObject({ ...pageParams }),
	'pages.get': z.strictObject({ pageId: segment }),
	'pages.create': z.strictObject({ attributes: page }),
	'pages.update': z.strictObject({ pageId: segment, attributes: page }),
	'products.list': z.strictObject({ ...productFilters }),
	'products.get': z.strictObject({ productId: segment }),
	'products.update': z.strictObject({
		productId: segment,
		attributes: productChanges,
	}),
	'products.editText': z.strictObject({
		productId: segment,
		attributes: productText,
	}),
	'products.reorder': z.strictObject({ ids, replaceAll: z.literal(true) }),
	'shipments.list': z.strictObject({ orderId: segment, ...pageParams }),
	'shipments.get': z.strictObject({ orderId: segment, shipmentId: segment }),
	'shipments.create': z.strictObject({
		orderId: segment,
		attributes: shipment.extend({ notify_customer: z.boolean() }),
	}),
	'shipments.update': z.strictObject({
		orderId: segment,
		shipmentId: segment,
		attributes: shipment,
	}),
	'shipments.delete': z.strictObject({ orderId: segment, shipmentId: segment }),
};
export const bigcartelEndpointOutputSchemas = {
	'account.current': currentShop,
	'scripts.getConfig': one(app_config),
	'scripts.replaceConfig': receipt,
	'account.get': one(accounts),
	'artists.list': many(artists),
	'artists.get': one(artists),
	'artists.create': receipt,
	'artists.update': receipt,
	'artists.reorder': receipt,
	'artists.delete': receipt,
	'carts.listAbandoned': many(carts),
	'carts.getAbandoned': one(carts),
	'categories.list': many(categories),
	'categories.get': one(categories),
	'categories.create': receipt,
	'categories.update': receipt,
	'categories.reorder': receipt,
	'categories.delete': receipt,
	'countries.list': many(countries),
	'discounts.list': many(discounts),
	'discounts.get': one(discounts),
	'discounts.create': receipt,
	'discounts.update': receipt,
	'discounts.delete': receipt,
	'orders.list': many(orders),
	'orders.get': one(orders),
	'orders.update': receipt,
	'pages.list': many(pages),
	'pages.get': one(pages),
	'pages.create': receipt,
	'pages.update': receipt,
	'products.list': many(products),
	'products.get': one(products),
	'products.update': receipt,
	'products.editText': receipt,
	'products.reorder': receipt,
	'shipments.list': many(shipments),
	'shipments.get': one(shipments),
	'shipments.create': receipt,
	'shipments.update': receipt,
	'shipments.delete': receipt,
};
