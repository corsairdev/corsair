import { z } from 'zod';

// z.json() stands where the reference gives no shape, or where people choose the
// names of the fields themselves.

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One part of a path. Anything that could lead to another route is refused, also
// when it is encoded already. The client encodes the rest once.
const segment = identifier.refine(
	(v) =>
		!/^\.{1,2}$/.test(String(v)) && !/[\\/%?#\s\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
// 2026-02-30 would otherwise become March 2.
const exists = (v: string) => {
	const date = new Date(v.slice(0, 10) + 'T00:00:00Z');
	return (
		!Number.isNaN(date.getTime()) &&
		date.toISOString().startsWith(v.slice(0, 10))
	);
};
const day = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d$/)
	.refine(exists, 'Use a date that exists');
const moment = z
	.string()
	.regex(
		/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d+)?)?(Z|[+-]([01]\d|2[0-3]):?[0-5]\d)$/,
	)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	)
	.describe('A time with its offset, such as 2027-01-04T12:00:00Z.');
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
const some = <T extends z.ZodType>(schema: T) =>
	schema.refine(
		// An update without a single field would change nothing and still look done.
		(v) => Object.values(v as object).some((x) => x !== undefined),
		'Send at least one field',
	);
// An address that came back with its path hidden can't be saved.
const target = z
	.url({ protocol: /^https$/ })
	.max(2048)
	.refine(
		(v) => !/(\*\*\*|%2a%2a%2a)/i.test(v),
		'Give the whole address, *** stands for a part that is hidden',
	)
	.refine(
		(v) => !/^https:\/\/[^/]*@/.test(v),
		'Yotpo does not document a login in the address',
	);
// The number of an email type, and the addresses.
const emailTypes = z
	.record(z.string().regex(/^[1-9]\d?$/), z.array(email).min(1).max(150))
	.refine((v) => Object.keys(v).length > 0, 'Name at least one email type');
const couponAction = z
	.enum(['map_review', 'map_share', 'map_review_share'])
	.describe(
		'When the code is given out: map_review after a review, map_share after sharing one, map_review_share after both.',
	);
// With page_info Yotpo takes nothing beside it but the limit.
// Yotpo takes several IDs as one text with commas.
const ownId = identifier.refine(
	(v) => !String(v).includes(','),
	'An ID with a comma cannot be looked up',
);
type Page = {
	page_info?: string;
	limit?: number;
	external_ids?: z.infer<typeof identifier>[];
	handles?: string[];
};
const firstPageOnly = ({ page_info: next, limit: _, ...filters }: Page) =>
	next === undefined || Object.values(filters).every((x) => x === undefined);
const idsAlone = ({ limit, external_ids: ids, handles }: Page) =>
	limit === undefined || (ids === undefined && handles === undefined);
// The groups come from the reference. The names in them are the store's own.
const metadataFields = z
	.partialRecord(
		z.enum([
			'customer_properties',
			'customer_custom_properties',
			'product_properties',
			'product_specs_properties',
			'order_properties',
			'order_custom_properties',
			'order_product_properties',
			'order_product_custom_properties',
		]),
		z.array(z.string().min(1)).min(1),
	)
	.refine((v) => Object.keys(v).length > 0, 'Name at least one group')
	.describe(
		'What to list, by group, such as {"order_product_properties":["color","size"]}.',
	);
const oneShopper = (names: string[]) => (v: object) =>
	names.some((name) => Reflect.get(v, name) !== undefined);

const productsListInput = z
	.strictObject({
		page_info: z.string().optional().describe('Encoded page info.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'The number of results per page, from 1 to 100. Defaults to 100.',
			),
		external_ids: z
			.array(ownId)
			.min(1)
			.max(100)
			.describe(
				'Your own IDs, up to 100. Not together with page_info or limit.',
			)
			.optional(),
		handles: z
			.array(z.string().min(1))
			.min(1)
			.describe(
				'Only products with these handles. Not together with page_info or limit.',
			)
			.optional(),
	})
	.refine(firstPageOnly, {
		path: ['page_info'],
		message:
			'With page_info only the limit can be given. The filters of the first page still count',
	})
	.refine(idsAlone, {
		path: ['limit'],
		message: 'Yotpo takes no limit beside external_ids or handles',
	});
const productsGetInput = z.strictObject({
	yotpo_product_id: segment.describe(
		'The Yotpo ID for the product. This ID is created automatically upon creation of the product. You can find it by using the Retrieve endpoint.',
	),
});
const productsCreateInput = z.strictObject({
	body: z.strictObject({
		product: z
			.strictObject({
				external_id: identifier.describe(
					"The merchant's unique ID for the product. Max. length: 255 characters.",
				),
				name: z
					.string()
					.min(1)
					.describe('The name of the product. Max. length: 255 characters.'),
				description: z
					.string()
					.optional()
					.describe('The description of the product.'),
				status: z
					.enum(['active', 'draft', 'archived', 'inactive'])
					.optional()
					.describe('The status of the product.'),
				url: z
					.string()
					.optional()
					.describe('The URL of the product. Max. length: 2048 characters.'),
				image_url: z
					.string()
					.optional()
					.describe(
						'The URL of the product image. Max. length: 2048 characters.',
					),
				price: z.number().optional().describe('The price of the product.'),
				compare_at_price: z
					.number()
					.optional()
					.describe(
						'The original price of the product before any adjustments or sales.',
					),
				currency: z
					.string()
					.optional()
					.describe(
						'The currency of the product. Must be a valid 3-character ISO code. See currency codes',
					),
				inventory_quantity: z
					.number()
					.int()
					.optional()
					.describe('The number of items available in stock.'),
				is_discontinued: z
					.boolean()
					.optional()
					.describe(
						'Whether the product has been discontinued. Discontinued products are automatically added to the blocklist.',
					),
				group_name: z
					.string()
					.optional()
					.describe(
						'Products with the same group name will share reviews. If left empty, the product will be removed from its existing group. You can add up to 1,000 products to a group. Learn more about grouping products. Max. length: 100 characters.',
					),
				brand: z
					.string()
					.optional()
					.describe(
						'The brand of the product. Important for Google and retail syndication integrations. Max. length: 255 characters.',
					),
				sku: z
					.string()
					.optional()
					.describe(
						'Stock-Keeping Unit. Cannot contain spaces or the "/" symbol. Max. length: 255 characters.',
					),
				mpn: z
					.string()
					.optional()
					.describe(
						'The Manufacturer Part Number of the product. Important for Google and retail syndication integrations. Max. length: 255 characters.',
					),
				gtins: z
					.array(
						z.strictObject({
							declared_type: z
								.enum(['EAN', 'UPC', 'ISBN'])
								.describe('The GTIN standard.'),
							value: z.string().min(1).describe('The GTIN value.'),
						}),
					)
					.optional()
					.describe(
						'Global trade item numbers, often called barcodes. Important for Google and retail syndication integrations. See GTIN object description',
					),
				handle: z
					.string()
					.optional()
					.describe("The merchant's unique handle for the product."),
				custom_properties: z
					.strictObject({
						is_blocklisted: z
							.boolean()
							.optional()
							.describe(
								'Products on the blocklist are excluded from product recommendations and other customer-facing widgets, and automatic review requests are not sent for them. Learn more',
							),
						review_form_tag: z
							.string()
							.optional()
							.describe(
								'The name of the custom review form to use for this product. If left blank, the default review form is used.',
							),
					})
					.optional()
					.describe('A key-value set of additional properties.'),
			})
			.describe('The product to create.'),
	}),
});
const productsUpdateInput = z.strictObject({
	yotpo_product_id: segment.describe(
		'The Yotpo ID for the product. This ID is created automatically upon creation of the product. You can find it by using the Retrieve endpoint.',
	),
	body: z.strictObject({
		product: z
			.strictObject({
				name: z
					.string()
					.optional()
					.describe('The name of the product. Max. length: 255 characters.'),
				description: z
					.string()
					.optional()
					.describe('The description of the product.'),
				status: z
					.enum(['active', 'draft', 'archived', 'inactive'])
					.optional()
					.describe('The status of the product.'),
				url: z
					.string()
					.optional()
					.describe('The URL of the product. Max. length: 2048 characters.'),
				image_url: z
					.string()
					.optional()
					.describe(
						'The URL of the product image. Max. length: 2048 characters.',
					),
				price: z.number().optional().describe('The price of the product.'),
				compare_at_price: z
					.number()
					.optional()
					.describe(
						'The original price of the product before any adjustments or sales.',
					),
				currency: z
					.string()
					.optional()
					.describe(
						'The currency of the product. Must be a valid 3-character ISO code. See currency codes',
					),
				inventory_quantity: z
					.number()
					.int()
					.optional()
					.describe('The number of items available in stock.'),
				is_discontinued: z
					.boolean()
					.optional()
					.describe(
						'Whether the product has been discontinued. Discontinued products are automatically added to the blocklist.',
					),
				group_name: z
					.string()
					.optional()
					.describe(
						'Products with the same group name will share reviews. If left empty, the product will be removed from its existing group. You can add up to 1,000 products to a group. Learn more about grouping products. Max. length: 100 characters.',
					),
				brand: z
					.string()
					.optional()
					.describe(
						'The brand of the product. Important for Google and retail syndication integrations. Max. length: 255 characters.',
					),
				sku: z
					.string()
					.optional()
					.describe(
						'Stock-Keeping Unit. Cannot contain spaces or the "/" symbol. Max. length: 255 characters.',
					),
				mpn: z
					.string()
					.optional()
					.describe(
						'The Manufacturer Part Number of the product. Important for Google and retail syndication integrations. Max. length: 255 characters.',
					),
				gtins: z
					.array(
						z.strictObject({
							declared_type: z
								.enum(['EAN', 'UPC', 'ISBN'])
								.optional()
								.describe('The GTIN standard.'),
							value: z.string().min(1).describe('The GTIN value.'),
						}),
					)
					.optional()
					.describe(
						'Global trade item numbers, often called barcodes. Important for Google and retail syndication integrations. See GTIN object description',
					),
				handle: z
					.string()
					.optional()
					.describe("The merchant's unique handle for the product."),
				custom_properties: z
					.strictObject({
						is_blocklisted: z
							.boolean()
							.optional()
							.describe(
								'Products on the blocklist are excluded from product recommendations and other customer-facing widgets, and automatic review requests are not sent for them. Learn more',
							),
						review_form_tag: z
							.string()
							.optional()
							.describe(
								'The name of the custom review form to use for this product. If left blank, the default review form is used.',
							),
					})
					.optional()
					.describe('A key-value set of additional properties.'),
			})
			.describe(
				'The product fields to update. Send only the fields you want to change.',
			),
	}),
});
const variantsListInput = z
	.strictObject({
		yotpo_product_id: segment.describe(
			'The Yotpo ID for the product. This ID is created automatically upon creation of the product. You can find it by using the Retrieve endpoint.',
		),
		page_info: z.string().optional().describe('Encoded page info.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'The number of results per page, from 1 to 100. Defaults to 100.',
			),
		external_ids: z
			.array(ownId)
			.min(1)
			.max(100)
			.describe(
				'Your own IDs, up to 100. Not together with page_info or limit.',
			)
			.optional(),
	})
	.refine(firstPageOnly, {
		path: ['page_info'],
		message:
			'With page_info only the limit can be given. The filters of the first page still count',
	})
	.refine(idsAlone, {
		path: ['limit'],
		message: 'Yotpo takes no limit beside external_ids or handles',
	});
const variantsGetInput = z.strictObject({
	yotpo_product_id: segment.describe(
		'The Yotpo ID for the product. This ID is created automatically upon creation of the product. You can find it by using the Retrieve endpoint.',
	),
	yotpo_variant_id: segment.describe(
		'The Yotpo ID for the product variant. This ID is created automatically upon creation of the variant. You can find it by using the Retrieve endpoint.',
	),
});
const variantsCreateInput = z.strictObject({
	yotpo_product_id: segment.describe(
		'The Yotpo ID for the product. This ID is created automatically upon creation of the product. You can find it by using the Retrieve endpoint.',
	),
	body: z.strictObject({
		variant: z
			.strictObject({
				external_id: identifier.describe(
					"The merchant's unique ID for the product variant. Max. length: 255 characters.",
				),
				name: z
					.string()
					.optional()
					.describe(
						'The name of the product variant. Max. length: 255 characters.',
					),
				description: z
					.string()
					.optional()
					.describe('The description of the product variant.'),
				url: z
					.string()
					.optional()
					.describe(
						'The URL of the product variant on your store website. Max. length: 2048 characters.',
					),
				image_url: z
					.string()
					.optional()
					.describe(
						'The URL of the product variant image. Max. length: 2048 characters.',
					),
				price: z
					.number()
					.optional()
					.describe('The price of the product variant.'),
				compare_at_price: z
					.number()
					.optional()
					.describe(
						'The original price of the product variant before any adjustments or sales.',
					),
				currency: z
					.string()
					.optional()
					.describe(
						'The currency of the product variant. Must be a valid 3-character ISO code. See currency codes',
					),
				inventory_quantity: z
					.number()
					.int()
					.optional()
					.describe('The quantity of the product variant available for sale.'),
				is_discontinued: z
					.boolean()
					.optional()
					.describe(
						'Whether the product variant has been discontinued. Discontinued variants are excluded from product recommendations and other customer-facing widgets, and automatic review requests are not sent for them. Learn more',
					),
				sku: z
					.string()
					.optional()
					.describe(
						'Stock-Keeping Unit. Cannot contain spaces or the "/" symbol. Max. length: 255 characters.',
					),
				gtins: z
					.array(
						z.strictObject({
							declared_type: z
								.enum(['EAN', 'UPC', 'ISBN'])
								.describe('The GTIN standard.'),
							value: z.string().min(1).describe('The GTIN value.'),
						}),
					)
					.optional()
					.describe(
						'Global trade item numbers, often called barcodes. See GTIN object description',
					),
				options: z
					.array(
						z.strictObject({
							name: z
								.string()
								.min(1)
								.describe(
									'The option name, for example `color`, `size`, or `material`.',
								),
							value: z
								.string()
								.min(1)
								.describe(
									'The option value, for example `blue` for the color option.',
								),
						}),
					)
					.max(20)
					.optional()
					.describe(
						"The variant's options, for example color or size. You can add up to 20 options for each variant.",
					),
				custom_properties: z
					.record(z.string(), z.json())
					.optional()
					.describe('A key-value set of additional properties.'),
			})
			.describe('The variant to create.'),
	}),
});
const variantsUpdateInput = z.strictObject({
	yotpo_product_id: segment.describe(
		'The Yotpo ID for the product. This ID is created automatically upon creation of the product. You can find it by using the Retrieve endpoint.',
	),
	yotpo_variant_id: segment.describe(
		'The Yotpo ID for the product variant. This ID is created automatically upon creation of the variant. You can find it by using the Retrieve endpoint.',
	),
	body: z.strictObject({
		variant: z
			.strictObject({
				external_id: identifier
					.optional()
					.describe(
						"The merchant's unique ID for the product variant. Max. length: 255 characters.",
					),
				name: z
					.string()
					.optional()
					.describe(
						'The name of the product variant. Max. length: 255 characters.',
					),
				description: z
					.string()
					.optional()
					.describe('The description of the product variant.'),
				url: z
					.string()
					.optional()
					.describe(
						'The URL of the product variant on your store website. Max. length: 2048 characters.',
					),
				image_url: z
					.string()
					.optional()
					.describe(
						'The URL of the product variant image. Max. length: 2048 characters.',
					),
				price: z
					.number()
					.optional()
					.describe('The price of the product variant.'),
				compare_at_price: z
					.number()
					.optional()
					.describe(
						'The original price of the product variant before any adjustments or sales.',
					),
				currency: z
					.string()
					.optional()
					.describe(
						'The currency of the product variant. Must be a valid 3-character ISO code. See currency codes',
					),
				inventory_quantity: z
					.number()
					.int()
					.optional()
					.describe('The quantity of the product variant available for sale.'),
				is_discontinued: z
					.boolean()
					.optional()
					.describe(
						'Whether the product variant has been discontinued. Discontinued variants are excluded from product recommendations and other customer-facing widgets, and automatic review requests are not sent for them. Learn more',
					),
				sku: z
					.string()
					.optional()
					.describe(
						'Stock-Keeping Unit. Cannot contain spaces or the "/" symbol. Max. length: 255 characters.',
					),
				gtins: z
					.array(
						z.strictObject({
							declared_type: z
								.enum(['EAN', 'UPC', 'ISBN'])
								.optional()
								.describe('The GTIN standard.'),
							value: z.string().min(1).describe('The GTIN value.'),
						}),
					)
					.optional()
					.describe(
						'Global trade item numbers, often called barcodes. See GTIN object description',
					),
				options: z
					.array(
						z.strictObject({
							name: z
								.string()
								.min(1)
								.describe(
									'The option name, for example `color`, `size`, or `material`.',
								),
							value: z
								.string()
								.min(1)
								.describe(
									'The option value, for example `blue` for the color option.',
								),
						}),
					)
					.max(20)
					.optional()
					.describe(
						"The variant's options, for example color or size. You can add up to 20 options for each variant.",
					),
				custom_properties: z
					.record(z.string(), z.json())
					.optional()
					.describe('A key-value set of additional properties.'),
			})
			.describe(
				'The variant fields to update. Send only the fields you want to change.',
			),
	}),
});
const collectionsListInput = z
	.strictObject({
		page_info: z.string().optional().describe('Encoded page info.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'The number of results per page, from 1 to 100. Defaults to 100.',
			),
		external_ids: z
			.array(ownId)
			.min(1)
			.max(100)
			.describe(
				'Your own IDs, up to 100. Not together with page_info or limit.',
			)
			.optional(),
		names: z
			.array(z.string().min(1))
			.min(1)
			.describe('Only the ones with these names.')
			.optional(),
	})
	.refine(firstPageOnly, {
		path: ['page_info'],
		message:
			'With page_info only the limit can be given. The filters of the first page still count',
	})
	.refine(idsAlone, {
		path: ['limit'],
		message: 'Yotpo takes no limit beside external_ids or handles',
	});
const collectionsListForProductInput = z.strictObject({
	yotpo_product_id: segment.describe(
		'The Yotpo ID for the product. This ID is created automatically upon creation of the product. You can find it by using the Retrieve endpoint.',
	),
	page_info: z.string().optional().describe('Encoded page info.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'The number of results per page, from 1 to 100. Defaults to 100.',
		),
});
const collectionsListProductsInput = z.strictObject({
	yotpo_collection_id: segment.describe(
		'The Yotpo ID for the collection. This ID is created automatically upon creation of the collection. You can find it by using the Retrieve endpoint.',
	),
	page_info: z.string().optional().describe('Encoded page info.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'The number of results per page, from 1 to 100. Defaults to 100.',
		),
});
const collectionsCreateInput = z.strictObject({
	body: z.strictObject({
		collection: z
			.strictObject({
				external_id: identifier.describe(
					"The merchant's unique ID for the collection.",
				),
				name: z.string().min(1).describe('The name of the product collection.'),
			})
			.describe('The collection to create.'),
	}),
});
const collectionsUpdateInput = z.strictObject({
	yotpo_collection_id: segment.describe(
		'The Yotpo ID for the collection. This ID is created automatically upon creation of the collection. You can find it by using the Retrieve endpoint.',
	),
	body: z.strictObject({
		collection: z
			.strictObject({
				name: z.string().min(1).describe('The name of the product collection.'),
			})
			.describe('The collection fields to update.'),
	}),
});
const collectionsAddProductInput = z.strictObject({
	yotpo_collection_id: segment.describe(
		'The Yotpo ID for the collection. This ID is created automatically upon creation of the collection. You can find it by using the Retrieve endpoint.',
	),
	body: z.strictObject({
		product: z
			.strictObject({
				external_id: identifier.describe(
					'The merchant\'s unique ID for the product to add to the collection. Max. length: 255 characters. Send it as a string. A number is accepted and matched as its text form, so `23234` matches `"23234"`.',
				),
			})
			.describe('The product to add, identified by its `external_id`.'),
	}),
});
const collectionsRemoveProductInput = z.strictObject({
	yotpo_collection_id: segment.describe(
		'The Yotpo ID for the collection. This ID is created automatically upon creation of the collection. You can find it by using the Retrieve endpoint.',
	),
	body: z.strictObject({
		product: z
			.strictObject({
				external_id: identifier.describe(
					"The merchant's unique ID for the product to remove from the collection. Max. length: 255 characters.",
				),
			})
			.describe('The product to remove, identified by its `external_id`.'),
	}),
});
const ordersListInput = z
	.strictObject({
		page_info: z.string().optional().describe('Encoded page info.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'The number of results per page, from 1 to 100. Defaults to 100.',
			),
		external_ids: z
			.array(ownId)
			.min(1)
			.max(100)
			.describe(
				'Your own IDs, up to 100. Not together with page_info or limit.',
			)
			.optional(),
		order_date_min: moment
			.optional()
			.describe(
				'Show orders created on or after this date and time, in ISO 8601 date-time format (for example `2024-01-01T00:00:00Z`). A date without a time is rejected. Can be used alone or with `order_date_max`.',
			),
		order_date_max: moment
			.optional()
			.describe(
				'Show orders created on or before this date and time, in ISO 8601 date-time format (for example `2024-01-01T00:00:00Z`). A date without a time is rejected. Can be used alone or with `order_date_min`.',
			),
	})
	.refine(firstPageOnly, {
		path: ['page_info'],
		message:
			'With page_info only the limit can be given. The filters of the first page still count',
	})
	.refine(idsAlone, {
		path: ['limit'],
		message: 'Yotpo takes no limit beside external_ids or handles',
	});
const ordersGetInput = z.strictObject({
	yotpo_order_id: segment.describe(
		'The Yotpo ID for the order. This ID is created automatically upon creation of the order. You can find it by using the Retrieve endpoint.',
	),
});
const ordersCreateInput = z.strictObject({
	body: z.strictObject({
		order: z
			.strictObject({
				external_id: identifier.describe(
					"The merchant's unique ID for the order.",
				),
				order_name: z
					.string()
					.optional()
					.describe(
						'The human-readable identifier of the order, used when communicating with the customer (for example, in review requests). If omitted, the `external_id` is used.',
					),
				order_date: moment.describe(
					"The date the order was created in the store, in ISO 8601 date-time format. Automatic review request emails aren't sent for orders older than six months.",
				),
				checkout_token: z
					.string()
					.optional()
					.describe('The ID of the checkout associated with the order.'),
				payment_method: z
					.string()
					.optional()
					.describe(
						'The payment method used to pay for the order. For example, "Visa". Max. length: 64 characters.',
					),
				total_price: z
					.number()
					.optional()
					.describe(
						'The sum of all line item prices, discounts, shipping, taxes, and tips. Uses the shop currency.',
					),
				subtotal_price: z
					.number()
					.optional()
					.describe(
						'The price of the order after discounts but before shipping, taxes, and tips. Uses the shop currency.',
					),
				currency: z
					.string()
					.optional()
					.describe(
						'The currency in which the order was made. Must be a valid 3-character ISO code. See currency codes',
					),
				landing_site_url: z
					.string()
					.optional()
					.describe(
						'The URL of the page where the buyer landed when they entered the shop.',
					),
				payment_status: z
					.enum([
						'pending',
						'authorized',
						'partially_paid',
						'paid',
						'partially_refunded',
						'refunded',
						'voided',
					])
					.optional()
					.describe('The status of payments associated with the order.'),
				cancellation: z
					.strictObject({
						cancellation_date: moment.describe(
							'The date on which the order was cancelled. Format must be ISO 8601.',
						),
					})
					.optional()
					.describe('The cancellation info object.'),
				customer: z
					.strictObject({
						external_id: identifier
							.optional()
							.describe(
								"A unique customer identifier, used to create profiles, attribute events, and merge profiles. If you don't have a unique identifier for the customer, omit this property. On Shopify, use the Shopify customer ID. Max. length: 255 characters.",
							),
						email: z
							.string()
							.optional()
							.describe(
								'The email address of the customer. Max. length: 255 characters.',
							),
						phone_number: z
							.string()
							.optional()
							.describe(
								'The phone number of the customer. Max. length: 255 characters.',
							),
						first_name: z
							.string()
							.optional()
							.describe(
								"The first name of the customer. Max. length: 255 characters. The API doesn't require a name. Review requests do: if the first and last name are both empty, the order is saved but no review request is sent. A single name is enough. To send the request later, add a name with Update order.",
							),
						last_name: z
							.string()
							.optional()
							.describe(
								'The last name of the customer. Max. length: 255 characters. One name is enough for review requests. See `first_name` for details.',
							),
					})
					.describe('Information about the customer.'),
				billing_address: z
					.strictObject({
						address1: z
							.string()
							.optional()
							.describe(
								'The first line of the address. Max. length: 255 characters.',
							),
						address2: z
							.string()
							.optional()
							.describe(
								'The second line of the address. Max. length: 255 characters.',
							),
						city: z
							.string()
							.optional()
							.describe(
								'The name of the city, district, village, or town of the address. Max. length: 255 characters.',
							),
						company: z
							.string()
							.optional()
							.describe(
								'The name of the company or organization in the address. Max. length: 255 characters.',
							),
						state: z
							.string()
							.optional()
							.describe(
								'The state the address is located in. Max. length: 64 characters.',
							),
						zip: z
							.string()
							.optional()
							.describe(
								'The zip or postal code of the address. Max. length: 64 characters.',
							),
						province_code: z
							.string()
							.optional()
							.describe(
								'The two-letter code for the region of the address. Max. length: 64 characters.',
							),
						country_code: z
							.string()
							.optional()
							.describe(
								'The country of the address. Must be a valid 2-character ISO code. Default value: `US`. See country codes. Max. length: 64 characters.',
							),
						phone_number: z
							.string()
							.optional()
							.describe(
								'The phone number in E.164 format. Max. length: 64 characters.',
							),
					})
					.optional()
					.describe('The billing address for this order.'),
				shipping_address: z
					.strictObject({
						address1: z
							.string()
							.optional()
							.describe(
								'The first line of the address. Max. length: 255 characters.',
							),
						address2: z
							.string()
							.optional()
							.describe(
								'The second line of the address. Max. length: 255 characters.',
							),
						city: z
							.string()
							.optional()
							.describe(
								'The name of the city, district, village, or town of the address. Max. length: 255 characters.',
							),
						company: z
							.string()
							.optional()
							.describe(
								'The name of the company or organization in the address. Max. length: 255 characters.',
							),
						state: z
							.string()
							.optional()
							.describe(
								'The state the address is located in. Max. length: 64 characters.',
							),
						zip: z
							.string()
							.optional()
							.describe(
								'The zip or postal code of the address. Max. length: 64 characters.',
							),
						province_code: z
							.string()
							.optional()
							.describe(
								'The two-letter code for the region of the address. Max. length: 64 characters.',
							),
						country_code: z
							.string()
							.optional()
							.describe(
								'The country of the address. Must be a valid 2-character ISO code. Default value: `US`. See country codes. Max. length: 64 characters.',
							),
						phone_number: z
							.string()
							.optional()
							.describe(
								'The phone number in E.164 format. Max. length: 64 characters.',
							),
					})
					.optional()
					.describe('The shipping address for this order.'),
				custom_properties: z
					.strictObject({
						suppress_review_request: z
							.string()
							.optional()
							.describe(
								'When `"true"`, prevents Yotpo from sending automatic review requests for this order. To suppress requests for specific products only, set this on the relevant line items instead.',
							),
						coupon_used: z
							.string()
							.optional()
							.describe(
								'Indicates if a coupon was used in the purchase (review metadata).',
							),
						delivery_type: z
							.string()
							.optional()
							.describe(
								'The type of shipping or delivery used (review metadata).',
							),
						customer_state: z
							.string()
							.optional()
							.describe(
								'The state the customer is located in (review metadata). Max. length: 64 characters.',
							),
						customer_country: z
							.string()
							.optional()
							.describe(
								'The country the customer is located in (review metadata). Must be a valid 2-character ISO code. Default value: `US`. Required if you use Google seller ratings and gather site reviews from outside the US. Max. length: 64 characters.',
							),
						customer_address: z
							.string()
							.optional()
							.describe("The customer's home address (review metadata)."),
						customer_phonenumber: z
							.string()
							.optional()
							.describe(
								"The customer's phone number in E.164 format (review metadata). Max. length: 64 characters.",
							),
						custom: z
							.string()
							.optional()
							.describe(
								'Any other information you want to link to the order (review metadata).',
							),
					})
					.optional()
					.describe(
						'A key-value set of additional properties. Values are strings. Booleans and numbers are accepted and stored as their string form (`true` is stored as `"true"`). Max. properties: 100. Learn more',
					),
				line_items: z
					.array(
						z.strictObject({
							external_product_id: identifier.describe(
								"The merchant's unique ID for the product.",
							),
							quantity: z
								.number()
								.int()
								.describe('The quantity of the line item.'),
							total_price: z
								.number()
								.optional()
								.describe('The total price of the line item.'),
							subtotal_price: z
								.number()
								.optional()
								.describe(
									'The price of the products after discounts but before shipping, taxes, and tips.',
								),
							coupon_code: z
								.string()
								.optional()
								.describe(
									'The coupon code used in the purchase. Case sensitive. Max. length: 255 characters.',
								),
							custom_properties: z
								.strictObject({
									suppress_review_request: z
										.string()
										.optional()
										.describe(
											'When `"true"`, prevents Yotpo from sending automatic review requests for this product in the order.',
										),
									color: z
										.string()
										.optional()
										.describe(
											"The color of the line item's product (review metadata).",
										),
									size: z
										.string()
										.optional()
										.describe(
											"The size of the line item's product (review metadata).",
										),
									vendor: z
										.string()
										.optional()
										.describe(
											"The vendor of the line item's product (review metadata).",
										),
									material: z
										.string()
										.optional()
										.describe(
											"The material of the line item's product (review metadata).",
										),
									model: z
										.string()
										.optional()
										.describe(
											"The model of the line item's product (review metadata).",
										),
									coupon_used: z
										.string()
										.optional()
										.describe(
											'Indicates if a coupon was used in the purchase of this line item (review metadata).',
										),
									custom: z
										.string()
										.optional()
										.describe(
											'Any other information you want to link to the line item (review metadata).',
										),
								})
								.optional()
								.describe(
									'A key-value set of additional properties for the line item. Values are strings. Booleans and numbers are accepted and stored as their string form (`true` is stored as `"true"`).',
								),
							external_variant_id: identifier
								.optional()
								.describe('The variant ID'),
						}),
					)
					.describe(
						'The products purchased and the desired quantity. Each line item must refer to a unique product ID that is already synced to Yotpo; unknown IDs result in a bad request. Max. objects: 500. See line item object description',
					),
				fulfillments: z
					.array(
						z.strictObject({
							external_id: identifier.describe(
								"The merchant's unique ID for the fulfillment.",
							),
							fulfillment_date: moment.describe(
								'The date the fulfillment was created. Format must be ISO 8601. Required for sending review requests.',
							),
							status: z
								.enum([
									'pending',
									'open',
									'success',
									'cancelled',
									'error',
									'failure',
								])
								.describe(
									'The status of the fulfillment. Must be set to `success` for review requests to be sent.',
								),
							shipment_info: z
								.strictObject({
									shipment_status: z
										.enum([
											'label_printed',
											'label_purchased',
											'attempted_delivery',
											'ready_for_pickup',
											'confirmed',
											'in_transit',
											'out_for_delivery',
											'delivered',
											'failure',
										])
										.optional()
										.describe(
											'The current shipment status of the fulfillment.',
										),
									tracking_company: z
										.string()
										.optional()
										.describe('The name of the tracking company.'),
									tracking_url: z
										.string()
										.optional()
										.describe('The URL of the tracking page for the shipment.'),
									tracking_number: z
										.string()
										.optional()
										.describe(
											'The tracking number as provided by the shipping company.',
										),
								})
								.optional()
								.describe('The shipping info object.'),
							fulfilled_items: z
								.array(
									z.strictObject({
										external_product_id: identifier.describe(
											"The merchant's unique ID for the product.",
										),
										quantity: z
											.number()
											.int()
											.describe('The quantity actually fulfilled.'),
									}),
								)
								.describe(
									'Information about the specific items fulfilled (i.e. product and quantity). Providing a fulfillment with an external product ID that is not included in the order will result in a bad request.',
								),
						}),
					)
					.optional()
					.describe(
						'Fulfillment actions related to the order. Review requests are sent only for fulfilled orders (`status` = `success` with a `fulfillment_date`). Max. objects: 100. See order fulfillments',
					),
			})
			.describe('The order to create.'),
	}),
});
const ordersUpdateInput = z.strictObject({
	yotpo_order_id: segment.describe(
		'The Yotpo ID for the order. This ID is created automatically upon creation of the order. You can find it by using the Retrieve endpoint.',
	),
	body: z.strictObject({
		order: z
			.strictObject({
				order_name: z
					.string()
					.optional()
					.describe(
						'The human-readable identifier of the order, used when communicating with the customer (for example, in review requests). If omitted, the `external_id` is used.',
					),
				order_date: moment
					.optional()
					.describe(
						"The date the order was created in the store, in ISO 8601 date-time format. Automatic review request emails aren't sent for orders older than six months.",
					),
				checkout_token: z
					.string()
					.optional()
					.describe('The ID of the checkout associated with the order.'),
				payment_method: z
					.string()
					.optional()
					.describe(
						'The payment method used to pay for the order. For example, "Visa". Max. length: 64 characters.',
					),
				total_price: z
					.number()
					.optional()
					.describe(
						'The sum of all line item prices, discounts, shipping, taxes, and tips. Uses the shop currency.',
					),
				subtotal_price: z
					.number()
					.optional()
					.describe(
						'The price of the order after discounts but before shipping, taxes, and tips. Uses the shop currency.',
					),
				currency: z
					.string()
					.optional()
					.describe(
						'The currency in which the order was made. Must be a valid 3-character ISO code. See currency codes',
					),
				landing_site_url: z
					.string()
					.optional()
					.describe(
						'The URL of the page where the buyer landed when they entered the shop.',
					),
				payment_status: z
					.enum([
						'pending',
						'authorized',
						'partially_paid',
						'paid',
						'partially_refunded',
						'refunded',
						'voided',
					])
					.optional()
					.describe('The status of payments associated with the order.'),
				cancellation: z
					.strictObject({
						cancellation_date: moment
							.optional()
							.describe(
								'The date on which the order was cancelled. Format must be ISO 8601.',
							),
					})
					.optional()
					.describe('The cancellation info object.'),
				customer: z
					.strictObject({
						external_id: identifier
							.optional()
							.describe(
								"A unique customer identifier, used to create profiles, attribute events, and merge profiles. If you don't have a unique identifier for the customer, omit this property. On Shopify, use the Shopify customer ID. Max. length: 255 characters.",
							),
						email: z
							.string()
							.optional()
							.describe(
								'The email address of the customer. Max. length: 255 characters.',
							),
						phone_number: z
							.string()
							.optional()
							.describe(
								'The phone number of the customer. Max. length: 255 characters.',
							),
						first_name: z
							.string()
							.optional()
							.describe(
								"The first name of the customer. Max. length: 255 characters. The API doesn't require a name. Review requests do: if the first and last name are both empty, the order is saved but no review request is sent. A single name is enough. If the order was saved without a name, add one here to send the review request.",
							),
						last_name: z
							.string()
							.optional()
							.describe(
								'The last name of the customer. Max. length: 255 characters. One name is enough for review requests. See `first_name` for details.',
							),
					})
					.optional()
					.describe('Information about the customer.'),
				billing_address: z
					.strictObject({
						address1: z
							.string()
							.optional()
							.describe(
								'The first line of the address. Max. length: 255 characters.',
							),
						address2: z
							.string()
							.optional()
							.describe(
								'The second line of the address. Max. length: 255 characters.',
							),
						city: z
							.string()
							.optional()
							.describe(
								'The name of the city, district, village, or town of the address. Max. length: 255 characters.',
							),
						company: z
							.string()
							.optional()
							.describe(
								'The name of the company or organization in the address. Max. length: 255 characters.',
							),
						state: z
							.string()
							.optional()
							.describe(
								'The state the address is located in. Max. length: 64 characters.',
							),
						zip: z
							.string()
							.optional()
							.describe(
								'The zip or postal code of the address. Max. length: 64 characters.',
							),
						province_code: z
							.string()
							.optional()
							.describe(
								'The two-letter code for the region of the address. Max. length: 64 characters.',
							),
						country_code: z
							.string()
							.optional()
							.describe(
								'The country of the address. Must be a valid 2-character ISO code. Default value: `US`. See country codes. Max. length: 64 characters.',
							),
						phone_number: z
							.string()
							.optional()
							.describe(
								'The phone number in E.164 format. Max. length: 64 characters.',
							),
					})
					.optional()
					.describe('The billing address for this order.'),
				shipping_address: z
					.strictObject({
						address1: z
							.string()
							.optional()
							.describe(
								'The first line of the address. Max. length: 255 characters.',
							),
						address2: z
							.string()
							.optional()
							.describe(
								'The second line of the address. Max. length: 255 characters.',
							),
						city: z
							.string()
							.optional()
							.describe(
								'The name of the city, district, village, or town of the address. Max. length: 255 characters.',
							),
						company: z
							.string()
							.optional()
							.describe(
								'The name of the company or organization in the address. Max. length: 255 characters.',
							),
						state: z
							.string()
							.optional()
							.describe(
								'The state the address is located in. Max. length: 64 characters.',
							),
						zip: z
							.string()
							.optional()
							.describe(
								'The zip or postal code of the address. Max. length: 64 characters.',
							),
						province_code: z
							.string()
							.optional()
							.describe(
								'The two-letter code for the region of the address. Max. length: 64 characters.',
							),
						country_code: z
							.string()
							.optional()
							.describe(
								'The country of the address. Must be a valid 2-character ISO code. Default value: `US`. See country codes. Max. length: 64 characters.',
							),
						phone_number: z
							.string()
							.optional()
							.describe(
								'The phone number in E.164 format. Max. length: 64 characters.',
							),
					})
					.optional()
					.describe('The shipping address for this order.'),
				custom_properties: z
					.strictObject({
						suppress_review_request: z
							.string()
							.optional()
							.describe(
								'When `"true"`, prevents Yotpo from sending automatic review requests for this order. To suppress requests for specific products only, set this on the relevant line items instead.',
							),
						coupon_used: z
							.string()
							.optional()
							.describe(
								'Indicates if a coupon was used in the purchase (review metadata).',
							),
						delivery_type: z
							.string()
							.optional()
							.describe(
								'The type of shipping or delivery used (review metadata).',
							),
						customer_state: z
							.string()
							.optional()
							.describe(
								'The state the customer is located in (review metadata). Max. length: 64 characters.',
							),
						customer_country: z
							.string()
							.optional()
							.describe(
								'The country the customer is located in (review metadata). Must be a valid 2-character ISO code. Default value: `US`. Required if you use Google seller ratings and gather site reviews from outside the US. Max. length: 64 characters.',
							),
						customer_address: z
							.string()
							.optional()
							.describe("The customer's home address (review metadata)."),
						customer_phonenumber: z
							.string()
							.optional()
							.describe(
								"The customer's phone number in E.164 format (review metadata). Max. length: 64 characters.",
							),
						custom: z
							.string()
							.optional()
							.describe(
								'Any other information you want to link to the order (review metadata).',
							),
					})
					.optional()
					.describe(
						'A key-value set of additional properties. Values are strings. Booleans and numbers are accepted and stored as their string form (`true` is stored as `"true"`). Max. properties: 100. Learn more',
					),
				line_items: z
					.array(
						z.strictObject({
							external_product_id: identifier.describe(
								"The merchant's unique ID for the product.",
							),
							quantity: z
								.number()
								.int()
								.describe('The quantity of the line item.'),
							total_price: z
								.number()
								.optional()
								.describe('The total price of the line item.'),
							subtotal_price: z
								.number()
								.optional()
								.describe(
									'The price of the products after discounts but before shipping, taxes, and tips.',
								),
							coupon_code: z
								.string()
								.optional()
								.describe(
									'The coupon code used in the purchase. Case sensitive. Max. length: 255 characters.',
								),
							custom_properties: z
								.strictObject({
									suppress_review_request: z
										.string()
										.optional()
										.describe(
											'When `"true"`, prevents Yotpo from sending automatic review requests for this product in the order.',
										),
									color: z
										.string()
										.optional()
										.describe(
											"The color of the line item's product (review metadata).",
										),
									size: z
										.string()
										.optional()
										.describe(
											"The size of the line item's product (review metadata).",
										),
									vendor: z
										.string()
										.optional()
										.describe(
											"The vendor of the line item's product (review metadata).",
										),
									material: z
										.string()
										.optional()
										.describe(
											"The material of the line item's product (review metadata).",
										),
									model: z
										.string()
										.optional()
										.describe(
											"The model of the line item's product (review metadata).",
										),
									coupon_used: z
										.string()
										.optional()
										.describe(
											'Indicates if a coupon was used in the purchase of this line item (review metadata).',
										),
									custom: z
										.string()
										.optional()
										.describe(
											'Any other information you want to link to the line item (review metadata).',
										),
								})
								.optional()
								.describe(
									'A key-value set of additional properties for the line item. Values are strings. Booleans and numbers are accepted and stored as their string form (`true` is stored as `"true"`).',
								),
						}),
					)
					.optional()
					.describe(
						'The products purchased and the desired quantity. Each line item must refer to a unique product ID that is already synced to Yotpo; unknown IDs result in a bad request. Max. objects: 500. See line item object description',
					),
				fulfillments: z
					.array(
						z.strictObject({
							external_id: identifier.describe(
								'The fulfillment ID in your system. Used to match an existing fulfillment of this order or to add a new one.',
							),
							fulfillment_date: moment.describe(
								'The date the fulfillment was created. Format must be ISO 8601. Required for sending review requests.',
							),
							status: z
								.enum([
									'pending',
									'open',
									'success',
									'cancelled',
									'error',
									'failure',
								])
								.describe(
									'The status of the fulfillment. Must be set to `success` for review requests to be sent.',
								),
							shipment_info: z
								.strictObject({
									shipment_status: z
										.enum([
											'label_printed',
											'label_purchased',
											'attempted_delivery',
											'ready_for_pickup',
											'confirmed',
											'in_transit',
											'out_for_delivery',
											'delivered',
											'failure',
										])
										.optional()
										.describe(
											'The current shipment status of the fulfillment.',
										),
									tracking_company: z
										.string()
										.optional()
										.describe('The name of the tracking company.'),
									tracking_url: z
										.string()
										.optional()
										.describe('The URL of the tracking page for the shipment.'),
									tracking_number: z
										.string()
										.optional()
										.describe(
											'The tracking number as provided by the shipping company.',
										),
								})
								.optional()
								.describe('The shipping info object.'),
							fulfilled_items: z
								.array(
									z.strictObject({
										external_product_id: identifier.describe(
											"The merchant's unique ID for the product.",
										),
										quantity: z
											.number()
											.int()
											.describe('The quantity actually fulfilled.'),
									}),
								)
								.optional()
								.describe(
									'Information about the specific items fulfilled (i.e. product and quantity). Providing a fulfillment with an external product ID that is not included in the order will result in a bad request.',
								),
						}),
					)
					.optional()
					.describe(
						'Fulfillment actions related to the order. Review requests are sent only for fulfilled orders (`status` = `success` with a `fulfillment_date`). Max. objects: 100. See order fulfillments',
					),
			})
			.describe(
				'The order fields to update. Send only the fields you want to change.',
			),
	}),
});
const ordersRecordInput = z.strictObject({
	body: z.strictObject({
		purchase: z
			.strictObject({
				external_order_id: identifier.describe(
					"The merchant's unique ID for the order.",
				),
				order_date: moment.describe(
					"The date the order was created in the store, in ISO 8601 date-time format. Automatic review request emails aren't sent for orders older than six months.",
				),
				checkout_token: z
					.string()
					.optional()
					.describe('The ID of the checkout associated with the order.'),
				payment_method: z
					.string()
					.optional()
					.describe(
						'The payment method used to pay for the order. For example, "Visa". Max. length: 64 characters.',
					),
				currency: z
					.string()
					.optional()
					.describe(
						'The currency in which the order was made. Must be a valid 3-character ISO code. See currency codes',
					),
				total_price: z
					.number()
					.optional()
					.describe(
						'The sum of all line item prices, discounts, shipping, taxes, and tips. Uses the shop currency.',
					),
				subtotal_price: z
					.number()
					.optional()
					.describe(
						'The price of the order after discounts but before shipping, taxes, and tips. Uses the shop currency.',
					),
				landing_site_url: z
					.string()
					.optional()
					.describe(
						'The URL of the page where the buyer landed when they entered the shop.',
					),
				payment_status: z
					.enum([
						'pending',
						'authorized',
						'partially_paid',
						'paid',
						'partially_refunded',
						'refunded',
						'voided',
					])
					.optional()
					.describe('The status of payments associated with the order.'),
				cancellation: z
					.strictObject({
						cancellation_date: moment.describe(
							'The date on which the order was cancelled. Format must be ISO 8601.',
						),
					})
					.optional()
					.describe('The cancellation info object.'),
				customer: z
					.strictObject({
						external_id: identifier
							.optional()
							.describe(
								"A unique customer identifier, used to create profiles, attribute events, and merge profiles. If you don't have a unique identifier for the customer, omit this property. On Shopify, use the Shopify customer ID. Max. length: 255 characters.",
							),
						email: z
							.string()
							.optional()
							.describe(
								'The email address of the customer. Max. length: 255 characters.',
							),
						phone_number: z
							.string()
							.optional()
							.describe(
								'The phone number of the customer. Max. length: 255 characters.',
							),
						first_name: z
							.string()
							.optional()
							.describe(
								"The first name of the customer. Max. length: 255 characters. The API doesn't require a name. Review requests do: if the first and last name are both empty, the order is saved but no review request is sent. A single name is enough. To send the request later, add a name with Update order.",
							),
						last_name: z
							.string()
							.optional()
							.describe(
								'The last name of the customer. Max. length: 255 characters. One name is enough for review requests. See `first_name` for details.',
							),
						custom_properties: z
							.record(z.string(), z.json())
							.optional()
							.describe(
								"Custom key-value pairs about the customer. Each key is stored on the order's `custom_properties` with a `customer_` prefix (for example `membership` becomes `customer_membership`).",
							),
						accepts_sms_marketing: z
							.boolean()
							.optional()
							.describe('Whether the customer accepts SMS marketing.'),
						accepts_email_marketing: z
							.boolean()
							.optional()
							.describe('Whether the customer accepts email marketing.'),
					})
					.describe(
						'Information about the customer. Merchants using Yotpo Reviews must also send `first_name` and `last_name`.',
					),
				billing_address: z
					.strictObject({
						address1: z
							.string()
							.optional()
							.describe(
								'The first line of the address. Max. length: 255 characters.',
							),
						address2: z
							.string()
							.optional()
							.describe(
								'The second line of the address. Max. length: 255 characters.',
							),
						city: z
							.string()
							.optional()
							.describe(
								'The name of the city, district, village, or town of the address. Max. length: 255 characters.',
							),
						company: z
							.string()
							.optional()
							.describe(
								'The name of the company or organization in the address. Max. length: 255 characters.',
							),
						state: z
							.string()
							.optional()
							.describe(
								'The state the address is located in. Max. length: 64 characters.',
							),
						zip: z
							.string()
							.optional()
							.describe(
								'The zip or postal code of the address. Max. length: 64 characters.',
							),
						province_code: z
							.string()
							.optional()
							.describe(
								'The two-letter code for the region of the address. Max. length: 64 characters.',
							),
						country_code: z
							.string()
							.optional()
							.describe(
								'The country of the address. Must be a valid 2-character ISO code. Default value: `US`. See country codes. Max. length: 64 characters.',
							),
						phone_number: z
							.string()
							.optional()
							.describe(
								'The phone number in E.164 format. Max. length: 64 characters.',
							),
					})
					.optional()
					.describe('The billing address for this order.'),
				shipping_address: z
					.strictObject({
						address1: z
							.string()
							.optional()
							.describe(
								'The first line of the address. Max. length: 255 characters.',
							),
						address2: z
							.string()
							.optional()
							.describe(
								'The second line of the address. Max. length: 255 characters.',
							),
						city: z
							.string()
							.optional()
							.describe(
								'The name of the city, district, village, or town of the address. Max. length: 255 characters.',
							),
						company: z
							.string()
							.optional()
							.describe(
								'The name of the company or organization in the address. Max. length: 255 characters.',
							),
						state: z
							.string()
							.optional()
							.describe(
								'The state the address is located in. Max. length: 64 characters.',
							),
						zip: z
							.string()
							.optional()
							.describe(
								'The zip or postal code of the address. Max. length: 64 characters.',
							),
						province_code: z
							.string()
							.optional()
							.describe(
								'The two-letter code for the region of the address. Max. length: 64 characters.',
							),
						country_code: z
							.string()
							.optional()
							.describe(
								'The country of the address. Must be a valid 2-character ISO code. Default value: `US`. See country codes. Max. length: 64 characters.',
							),
						phone_number: z
							.string()
							.optional()
							.describe(
								'The phone number in E.164 format. Max. length: 64 characters.',
							),
					})
					.optional()
					.describe('The shipping address for this order.'),
				line_items: z
					.array(
						z.strictObject({
							quantity: z
								.number()
								.int()
								.describe('The quantity of the line item.'),
							total_price: z
								.number()
								.optional()
								.describe('The total price of the line item.'),
							subtotal_price: z
								.number()
								.optional()
								.describe(
									'The price of the products after discounts but before shipping, taxes, and tips.',
								),
							coupon_code: z
								.string()
								.optional()
								.describe(
									'The coupon code used in the purchase. Case sensitive. Max. length: 255 characters.',
								),
							custom_properties: z
								.strictObject({
									suppress_review_request: z
										.string()
										.optional()
										.describe(
											'When `"true"`, prevents Yotpo from sending automatic review requests for this product in the order.',
										),
									color: z
										.string()
										.optional()
										.describe(
											"The color of the line item's product (review metadata).",
										),
									size: z
										.string()
										.optional()
										.describe(
											"The size of the line item's product (review metadata).",
										),
									vendor: z
										.string()
										.optional()
										.describe(
											"The vendor of the line item's product (review metadata).",
										),
									material: z
										.string()
										.optional()
										.describe(
											"The material of the line item's product (review metadata).",
										),
									model: z
										.string()
										.optional()
										.describe(
											"The model of the line item's product (review metadata).",
										),
									coupon_used: z
										.string()
										.optional()
										.describe(
											'Indicates if a coupon was used in the purchase of this line item (review metadata).',
										),
									custom: z
										.string()
										.optional()
										.describe(
											'Any other information you want to link to the line item (review metadata).',
										),
								})
								.optional()
								.describe(
									'A key-value set of additional properties for the line item. Values are strings. Booleans and numbers are accepted and stored as their string form (`true` is stored as `"true"`).',
								),
							product: z
								.strictObject({
									external_id: identifier.describe(
										"The merchant's unique ID for the product. Max. length: 255 characters.",
									),
									name: z
										.string()
										.min(1)
										.describe(
											'The name of the product. Max. length: 255 characters.',
										),
									description: z
										.string()
										.optional()
										.describe('The description of the product.'),
									url: z
										.string()
										.optional()
										.describe(
											'The URL of the product. Max. length: 2048 characters.',
										),
									image_url: z
										.string()
										.optional()
										.describe(
											'The URL of the product image. Max. length: 2048 characters.',
										),
									price: z
										.number()
										.optional()
										.describe('The price of the product.'),
									currency: z
										.string()
										.optional()
										.describe(
											'The currency of the product. Must be a valid 3-character ISO code. See currency codes',
										),
									inventory_quantity: z
										.number()
										.int()
										.optional()
										.describe('The number of items available in stock.'),
									is_discontinued: z
										.boolean()
										.optional()
										.describe(
											'Whether the product has been discontinued. Discontinued products are automatically added to the blocklist.',
										),
									group_name: z
										.string()
										.optional()
										.describe(
											'Products with the same group name will share reviews. If left empty, the product will be removed from its existing group. You can add up to 1,000 products to a group. Learn more about grouping products. Max. length: 100 characters.',
										),
									brand: z
										.string()
										.optional()
										.describe(
											'The brand of the product. Important for Google and retail syndication integrations. Max. length: 255 characters.',
										),
									sku: z
										.string()
										.optional()
										.describe(
											'Stock-Keeping Unit. Cannot contain spaces or the "/" symbol. Max. length: 255 characters.',
										),
									mpn: z
										.string()
										.optional()
										.describe(
											'The Manufacturer Part Number of the product. Important for Google and retail syndication integrations. Max. length: 255 characters.',
										),
									gtins: z
										.array(
											z.strictObject({
												declared_type: z
													.enum(['EAN', 'UPC', 'ISBN'])
													.describe('The GTIN standard.'),
												value: z.string().min(1).describe('The GTIN value.'),
											}),
										)
										.optional()
										.describe(
											'Global trade item numbers, often called barcodes. Important for Google and retail syndication integrations. See GTIN object description',
										),
								})
								.describe(
									"The purchased product. Created in your catalog if it doesn't exist yet. See product properties",
								),
						}),
					)
					.describe(
						"The products purchased and the quantity of each. Each line item carries the full product, so products don't need to be synced beforehand.",
					),
				fulfillments: z
					.array(
						z.strictObject({
							external_id: identifier.describe(
								"The merchant's unique ID for the fulfillment.",
							),
							fulfillment_date: moment.describe(
								'The date the fulfillment was created. Format must be ISO 8601. Required for sending review requests.',
							),
							status: z
								.enum([
									'pending',
									'open',
									'success',
									'cancelled',
									'error',
									'failure',
								])
								.describe(
									'The status of the fulfillment. Must be set to `success` for review requests to be sent.',
								),
							shipment_info: z
								.strictObject({
									shipment_status: z
										.enum([
											'label_printed',
											'label_purchased',
											'attempted_delivery',
											'ready_for_pickup',
											'confirmed',
											'in_transit',
											'out_for_delivery',
											'delivered',
											'failure',
										])
										.optional()
										.describe(
											'The current shipment status of the fulfillment.',
										),
									tracking_company: z
										.string()
										.optional()
										.describe('The name of the tracking company.'),
									tracking_url: z
										.string()
										.optional()
										.describe('The URL of the tracking page for the shipment.'),
									tracking_number: z
										.string()
										.optional()
										.describe(
											'The tracking number as provided by the shipping company.',
										),
								})
								.optional()
								.describe('The shipping info object.'),
							fulfilled_items: z
								.array(
									z.strictObject({
										external_product_id: identifier.describe(
											"The merchant's unique ID for the product.",
										),
										quantity: z
											.number()
											.int()
											.describe('The quantity actually fulfilled.'),
									}),
								)
								.describe(
									'Information about the specific items fulfilled (i.e. product and quantity). Providing a fulfillment with an external product ID that is not included in the order will result in a bad request.',
								),
						}),
					)
					.optional()
					.describe(
						'Fulfillment actions related to the order. Review requests are sent only for fulfilled orders (`status` = `success` with a `fulfillment_date`). Max. objects: 100. See order fulfillments',
					),
				custom_properties: z
					.strictObject({
						suppress_review_request: z
							.string()
							.optional()
							.describe(
								'When `"true"`, prevents Yotpo from sending automatic review requests for this order. To suppress requests for specific products only, set this on the relevant line items instead.',
							),
						coupon_used: z
							.string()
							.optional()
							.describe(
								'Indicates if a coupon was used in the purchase (review metadata).',
							),
						delivery_type: z
							.string()
							.optional()
							.describe(
								'The type of shipping or delivery used (review metadata).',
							),
						customer_state: z
							.string()
							.optional()
							.describe(
								'The state the customer is located in (review metadata). Max. length: 64 characters.',
							),
						customer_country: z
							.string()
							.optional()
							.describe(
								'The country the customer is located in (review metadata). Must be a valid 2-character ISO code. Default value: `US`. Required if you use Google seller ratings and gather site reviews from outside the US. Max. length: 64 characters.',
							),
						customer_address: z
							.string()
							.optional()
							.describe("The customer's home address (review metadata)."),
						customer_phonenumber: z
							.string()
							.optional()
							.describe(
								"The customer's phone number in E.164 format (review metadata). Max. length: 64 characters.",
							),
						custom: z
							.string()
							.optional()
							.describe(
								'Any other information you want to link to the order (review metadata).',
							),
					})
					.optional()
					.describe(
						'A key-value set of additional properties. Values are strings. Booleans and numbers are accepted and stored as their string form (`true` is stored as `"true"`). Max. properties: 100. Learn more',
					),
			})
			.describe(
				"All of the order's information, including its products and fulfillments. See About aggregated order info",
			),
	}),
});
const fulfillmentsListInput = z
	.strictObject({
		yotpo_order_id: segment.describe(
			'The Yotpo ID for the order. This ID is created automatically upon creation of the order. You can find it by using the Retrieve endpoint.',
		),
		page_info: z.string().optional().describe('Encoded page info.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'The number of results per page, from 1 to 100. Defaults to 100.',
			),
		external_ids: z
			.array(ownId)
			.min(1)
			.max(100)
			.describe(
				'Your own IDs, up to 100. Not together with page_info or limit.',
			)
			.optional(),
	})
	.refine(firstPageOnly, {
		path: ['page_info'],
		message:
			'With page_info only the limit can be given. The filters of the first page still count',
	})
	.refine(idsAlone, {
		path: ['limit'],
		message: 'Yotpo takes no limit beside external_ids or handles',
	});
const fulfillmentsGetInput = z.strictObject({
	yotpo_order_id: segment.describe(
		'The Yotpo ID for the order. This ID is created automatically upon creation of the order. You can find it by using the Retrieve endpoint.',
	),
	yotpo_fulfillment_id: segment.describe(
		'The Yotpo ID for the order fulfillment. This ID is created automatically upon creation of the fulfillment. You can find it by using the Retrieve endpoint.',
	),
});
const fulfillmentsCreateInput = z.strictObject({
	yotpo_order_id: segment.describe(
		'The Yotpo ID for the order. This ID is created automatically upon creation of the order. You can find it by using the Retrieve endpoint.',
	),
	body: z.strictObject({
		fulfillment: z
			.strictObject({
				external_id: identifier.describe(
					"The merchant's unique ID for the fulfillment.",
				),
				fulfillment_date: moment.describe(
					'The date the fulfillment was created. Format must be ISO 8601. Required for sending review requests.',
				),
				status: z
					.enum(['pending', 'open', 'success', 'cancelled', 'error', 'failure'])
					.describe(
						'The status of the fulfillment. Must be set to `success` for review requests to be sent.',
					),
				shipment_info: z
					.strictObject({
						shipment_status: z
							.enum([
								'label_printed',
								'label_purchased',
								'attempted_delivery',
								'ready_for_pickup',
								'confirmed',
								'in_transit',
								'out_for_delivery',
								'delivered',
								'failure',
							])
							.optional()
							.describe('The current shipment status of the fulfillment.'),
						tracking_company: z
							.string()
							.optional()
							.describe('The name of the tracking company.'),
						tracking_url: z
							.string()
							.optional()
							.describe('The URL of the tracking page for the shipment.'),
						tracking_number: z
							.string()
							.optional()
							.describe(
								'The tracking number as provided by the shipping company.',
							),
					})
					.optional()
					.describe('The shipping info object.'),
				fulfilled_items: z
					.array(
						z.strictObject({
							external_product_id: identifier.describe(
								"The merchant's unique ID for the product.",
							),
							quantity: z
								.number()
								.int()
								.describe('The quantity actually fulfilled.'),
						}),
					)
					.describe(
						'Information about the specific items fulfilled (i.e. product and quantity). Providing a fulfillment with an external product ID that is not included in the order will result in a bad request.',
					),
			})
			.describe('The fulfillment to create for the order.'),
	}),
});
const fulfillmentsUpdateInput = z.strictObject({
	yotpo_order_id: segment.describe(
		'The Yotpo ID for the order. This ID is created automatically upon creation of the order. You can find it by using the Retrieve endpoint.',
	),
	yotpo_fulfillment_id: segment.describe(
		'The Yotpo ID for the order fulfillment. This ID is created automatically upon creation of the fulfillment. You can find it by using the Retrieve endpoint.',
	),
	body: z.strictObject({
		fulfillment: z
			.strictObject({
				fulfillment_date: moment
					.optional()
					.describe(
						'The date the fulfillment was created. Format must be ISO 8601. Required for sending review requests.',
					),
				status: z
					.enum(['pending', 'open', 'success', 'cancelled', 'error', 'failure'])
					.optional()
					.describe(
						'The status of the fulfillment. Must be set to `success` for review requests to be sent.',
					),
				shipment_info: z
					.strictObject({
						shipment_status: z
							.enum([
								'label_printed',
								'label_purchased',
								'attempted_delivery',
								'ready_for_pickup',
								'confirmed',
								'in_transit',
								'out_for_delivery',
								'delivered',
								'failure',
							])
							.optional()
							.describe('The current shipment status of the fulfillment.'),
						tracking_company: z
							.string()
							.optional()
							.describe('The name of the tracking company.'),
						tracking_url: z
							.string()
							.optional()
							.describe('The URL of the tracking page for the shipment.'),
						tracking_number: z
							.string()
							.optional()
							.describe(
								'The tracking number as provided by the shipping company.',
							),
					})
					.optional()
					.describe('The shipping info object.'),
				fulfilled_items: z
					.array(
						z.strictObject({
							external_product_id: identifier.describe(
								"The merchant's unique ID for the product.",
							),
							quantity: z
								.number()
								.int()
								.describe('The quantity actually fulfilled.'),
						}),
					)
					.optional()
					.describe(
						'Information about the specific items fulfilled (i.e. product and quantity). Providing a fulfillment with an external product ID that is not included in the order will result in a bad request.',
					),
			})
			.describe('The fulfillment fields to update.'),
	}),
});
const customersListInput = z
	.strictObject({
		page_info: z.string().optional().describe('Encoded page info.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'The number of results per page, from 1 to 100. Defaults to 100.',
			),
		external_ids: z
			.array(ownId)
			.min(1)
			.max(100)
			.describe(
				'Your own IDs, up to 100. Not together with page_info or limit.',
			)
			.optional(),
		expand: z
			.string()
			.optional()
			.describe(
				'Flag for Yotpo product information to be included in the response. Choose one or several of the following: reviews, loyalty, or all. For example "loyalty". Defaults to "all".',
			),
		email: z
			.string()
			.optional()
			.describe(
				'The customer’s email address. Special characters should be encoded.',
			),
		phone_number: z
			.string()
			.optional()
			.describe(
				'The customer’s phone number. Should be E.164 format, for example +11231234567. Phone number is not a unique identifier — multiple customers may share a phone number.',
			),
		updated_at_min: z
			.union([day, moment])
			.optional()
			.describe(
				'Retrieve all customer details updated from this date. The date format is YYYY-MM-DD',
			),
	})
	.refine(firstPageOnly, {
		path: ['page_info'],
		message:
			'With page_info only the limit can be given. The filters of the first page still count',
	})
	.refine(idsAlone, {
		path: ['limit'],
		message: 'Yotpo takes no limit beside external_ids or handles',
	});
const customersSaveInput = z.strictObject({
	body: z
		.strictObject({
			customer: z
				.strictObject({
					external_id: identifier
						.optional()
						.describe(
							"A unique customer identifier, used to create profiles, attribute events, and merge profiles. If you don't have a unique identifier for the customer, omit this property. On Shopify, use the Shopify customer ID.",
						),
					email: z
						.string()
						.optional()
						.describe('The email address of the customer.'),
					phone_number: z
						.string()
						.optional()
						.describe(
							'The phone number of the customer in E.164 format. Phone number is not a unique identifier: multiple customers may share a phone number.',
						),
					first_name: z
						.string()
						.optional()
						.describe('The first name of the customer.'),
					last_name: z
						.string()
						.optional()
						.describe('The last name of the customer.'),
					gender: z
						.enum(['F', 'M', 'Other'])
						.optional()
						.describe(
							'The gender of the customer. F (Female), M (Male), or Other.',
						),
					account_created_at: moment
						.optional()
						.describe(
							'The date the account was originally created in the store. Must be in ISO 8601 format.',
						),
					account_updated_at: moment
						.optional()
						.describe(
							"The timestamp when the customer's account was last updated. Must be in ISO 8601 format (in UTC).",
						),
				})
				.describe(
					"Identifiers and properties of the customer. Send `external_id` or `email` (or both); a customer identified only by `phone_number` is rejected. If a customer with the same identifier exists, it's updated.",
				),
		})
		.refine(
			(v) =>
				v.customer.external_id !== undefined || v.customer.email !== undefined,
			{ path: ['customer', 'email'], message: 'Give external_id or email' },
		),
});
const segmentsListInput = z.strictObject({
	include_profile_groups: z
		.array(z.number().int())
		.min(1)
		.optional()
		.describe(
			"IDs of `Specific customers` groups to add to the result, for example `include_profile_groups=10586632`. It doesn't narrow the list: every other segment is still returned.",
		),
});
const segmentsGetInput = z.strictObject({
	profile_group_id: segment.describe(
		'The segment `id` from List customer segments, for example `9256919`.',
	),
});
const reviewsListInput = z.strictObject({
	since_id: identifier.optional().describe('Lowest ID of the returned reviews'),
	since_date: day
		.optional()
		.describe('Earliest creation date of returned reviews'),
	since_updated_at: day
		.optional()
		.describe('Earliest update date of returned reviews'),
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of reviews to return'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Page number to return reviews for'),
	deleted: z
		.boolean()
		.optional()
		.describe(
			'Set to `true` to also return unpublished reviews (pending, rejected or escalated). By default, only published reviews are returned.',
		),
	source: z
		.enum(['native', 'syndicated'])
		.optional()
		.describe(
			'Return reviews from one source only: `syndicated` (copied to your store from another store by review syndication) or `native` (every other review, including imported ones). Lowercase. Omit to return both. Any other value is ignored and all reviews are returned.',
		),
	user_reference: z.string().optional().describe('Filter by user reference'),
	id: identifier.optional().describe('The ID of the review in Yotpo'),
});
const reviewsGetInput = z.strictObject({
	review_id: segment.describe('The review id'),
});
const reviewsListForUserInput = z.strictObject({
	user_reference: z
		.string()
		.min(1)
		.describe('External User ID for which to return the reviews.'),
	since_id: identifier
		.optional()
		.describe('Minimum ID of the returned reviews'),
	since_date: day
		.optional()
		.describe('Earliest creation date of returned reviews'),
	since_updated_at: day
		.optional()
		.describe('Earliest update date of returned reviews'),
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Number of reviews to return'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Page number to return reviews for'),
});
const reviewsCreateInput = z.strictObject({
	body: z.strictObject({
		domain: z.string().optional().describe('The account domain'),
		sku: z
			.string()
			.min(1)
			.describe(
				'The unique ID of the product on your site (doesn\'t have to be the SKU). To create a site review, use the value: `yotpo_site_reviews`. This parameter supports alphanumeric (a...z, A...Z, 0...9), "_" and "-" characters.',
			),
		product_title: z.string().min(1).describe('The title of the product'),
		product_description: z
			.string()
			.optional()
			.describe('The description of the product'),
		product_url: z
			.string()
			.optional()
			.describe(
				"The URL of the product page. Used only when the product doesn't exist in Yotpo yet.",
			),
		product_image_url: z
			.string()
			.optional()
			.describe('The url of the product image'),
		display_name: z.string().min(1).describe("The reviewer's name"),
		email: z.string().min(1).describe('The email of the reviewer'),
		is_incentivized: z
			.boolean()
			.optional()
			.describe(
				'Indicates if the review comes from an incentivized source (for example, a product sampling company)',
			),
		incentive_type: z
			.enum([
				'free_product',
				'coupon',
				'loyalty_points',
				'paid_promotion',
				'employee_review',
				'other',
			])
			.optional()
			.describe('The type of incentive provided for the review'),
		review_content: z.string().min(1).describe('The content of the review'),
		review_title: z.string().min(1).describe('The title of the review'),
		review_score: z.number().int().describe('The review score'),
		order_metadata: z
			.strictObject({
				external_order_id: identifier.optional().describe('Your order ID'),
				currency_iso: z
					.string()
					.optional()
					.describe('Order currency, as an ISO 4217 code, for example `USD`'),
				coupon_used: z
					.boolean()
					.optional()
					.describe(
						'Whether a coupon was used. Send a boolean. The string `"true"` (any case) also counts as `true`; any other value counts as `false`.',
					),
				delivery_type: z
					.string()
					.optional()
					.describe(
						'The type of shipping or delivery used, for example `express`, `expedited` or `standard`',
					),
				custom_properties: z
					.array(
						z.strictObject({
							name: z
								.string()
								.optional()
								.describe('Property name, for example `membership_type`.'),
							value: z
								.string()
								.optional()
								.describe('Property value, as you want it shown on your site.'),
						}),
					)
					.max(10)
					.optional()
					.describe(
						'Custom properties for the order, as name/value pairs. Up to 10. Items without both `name` and `value` are ignored.',
					),
			})
			.optional()
			.describe(
				'Order details to store with the review. Send `delivery_type` here.',
			),
		product_metadata: z
			.strictObject({
				price: z.number().optional().describe('The price paid for the product'),
				color: z.string().optional().describe('The color of the product'),
				size: z.string().optional().describe('The size of the product'),
				material: z
					.string()
					.optional()
					.describe('The material the product is made of'),
				vendor: z.string().optional().describe('The product vendor'),
				model: z.string().optional().describe('The product model'),
				coupon_used: z
					.boolean()
					.optional()
					.describe(
						'Whether a coupon was used. Send a boolean. The string `"true"` (any case) also counts as `true`; any other value counts as `false`.',
					),
				custom_properties: z
					.array(
						z.strictObject({
							name: z
								.string()
								.optional()
								.describe('Property name, for example `membership_type`.'),
							value: z
								.string()
								.optional()
								.describe('Property value, as you want it shown on your site.'),
						}),
					)
					.max(10)
					.optional()
					.describe(
						'Custom properties for the product, as name/value pairs. Up to 10. Items without both `name` and `value` are ignored.',
					),
			})
			.optional()
			.describe('Product details to store with the review.'),
		customer_metadata: z
			.strictObject({
				name: z.string().optional().describe("The customer's name"),
				address: z.string().optional().describe("The customer's address"),
				phone_number: z
					.string()
					.optional()
					.describe("The customer's phone number"),
				state: z
					.string()
					.optional()
					.describe('The state the customer is located in'),
				country: z
					.string()
					.optional()
					.describe(
						'Two-letter uppercase country code indicating the customer country. To comply with Google Seller Ratings conventions, the country code value must be from this list of compatible codes. Default value: `US`.',
					),
				custom_properties: z
					.array(
						z.strictObject({
							name: z
								.string()
								.optional()
								.describe('Property name, for example `membership_type`.'),
							value: z
								.string()
								.optional()
								.describe('Property value, as you want it shown on your site.'),
						}),
					)
					.max(10)
					.optional()
					.describe(
						'Custom properties for the customer, as name/value pairs. Up to 10. Items without both `name` and `value` are ignored.',
					),
			})
			.optional()
			.describe('Customer details to store with the review.'),
		custom_fields: z
			.record(z.string(), z.json())
			.optional()
			.describe(
				"Answers to the store's custom review-form questions, keyed by question ID (for example `--94251`). Values must match the question type: an array of strings for multiple-choice questions, a number for rating questions, text for text questions.",
			),
	}),
});
const reviewsAddImagesInput = z.strictObject({
	body: z.strictObject({
		image_upload_token: z
			.string()
			.min(1)
			.describe('The upload token received from the Create Reviews endpoint'),
		image_urls: z
			.array(z.url())
			.min(1)
			.max(4)
			.describe(
				'Array of image URLs to upload. You can upload up to 4 images per review.',
			),
	}),
});
const reviewsGetMetadataInput = z.strictObject({
	review_id: segment.describe('The unique review identifier'),
});
const reviewsAddMetadataInput = z.strictObject({
	review_id: segment.describe('The unique review identifier'),
	body: some(
		z.strictObject({
			customer: z
				.strictObject({
					name: z.string().optional().describe("The customer's name"),
					address: z.string().optional().describe("The customer's address"),
					phone_number: z
						.string()
						.optional()
						.describe("The customer's phone number"),
					state: z
						.string()
						.optional()
						.describe('The state the customer is located in'),
					country: z
						.string()
						.optional()
						.describe(
							'Two-letter uppercase country code indicating the customer country. To comply with Google Seller Ratings conventions, the country code value must be from this list of compatible codes. Default value: `US`.',
						),
					custom_properties: z
						.array(
							z.strictObject({
								name: z
									.string()
									.optional()
									.describe('Property name, for example `membership_type`.'),
								value: z
									.string()
									.optional()
									.describe(
										'Property value, as you want it shown on your site.',
									),
							}),
						)
						.max(10)
						.optional()
						.describe(
							'Custom properties for the customer, as name/value pairs. Up to 10. Items without both `name` and `value` are ignored.',
						),
				})
				.optional()
				.describe('Customer details to attach to the review.'),
			order: z
				.strictObject({
					external_order_id: identifier.optional().describe('Your order ID'),
					currency_iso: z
						.string()
						.optional()
						.describe('Order currency, as an ISO 4217 code, for example `USD`'),
					coupon_used: z
						.boolean()
						.optional()
						.describe(
							'Whether a coupon was used. Send a boolean. The string `"true"` (any case) also counts as `true`; any other value counts as `false`.',
						),
					delivery_type: z
						.string()
						.optional()
						.describe(
							'The type of shipping or delivery used, for example `express`, `expedited` or `standard`',
						),
					custom_properties: z
						.array(
							z.strictObject({
								name: z
									.string()
									.optional()
									.describe('Property name, for example `membership_type`.'),
								value: z
									.string()
									.optional()
									.describe(
										'Property value, as you want it shown on your site.',
									),
							}),
						)
						.max(10)
						.optional()
						.describe(
							'Custom properties for the order, as name/value pairs. Up to 10. Items without both `name` and `value` are ignored.',
						),
				})
				.optional()
				.describe('Order details to attach to the review.'),
			product: z
				.strictObject({
					price: z
						.number()
						.optional()
						.describe('The price paid for the product'),
					color: z.string().optional().describe('The color of the product'),
					size: z.string().optional().describe('The size of the product'),
					material: z
						.string()
						.optional()
						.describe('The material the product is made of'),
					vendor: z.string().optional().describe('The product vendor'),
					model: z.string().optional().describe('The product model'),
					coupon_used: z
						.boolean()
						.optional()
						.describe(
							'Whether a coupon was used. Send a boolean. The string `"true"` (any case) also counts as `true`; any other value counts as `false`.',
						),
					custom_properties: z
						.array(
							z.strictObject({
								name: z
									.string()
									.optional()
									.describe('Property name, for example `membership_type`.'),
								value: z
									.string()
									.optional()
									.describe(
										'Property value, as you want it shown on your site.',
									),
							}),
						)
						.max(10)
						.optional()
						.describe(
							'Custom properties for the product, as name/value pairs. Up to 10. Items without both `name` and `value` are ignored.',
						),
				})
				.optional()
				.describe(
					'Product details to attach to the review. The key is `product` (singular).',
				),
		}),
	),
});
const reviewsUpdateMetadataInput = z.strictObject({
	review_id: segment.describe('The unique review identifier'),
	body: some(
		z.strictObject({
			customer: z
				.strictObject({
					name: z.string().optional().describe("The customer's name"),
					address: z.string().optional().describe("The customer's address"),
					phone_number: z
						.string()
						.optional()
						.describe("The customer's phone number"),
					state: z
						.string()
						.optional()
						.describe('The state the customer is located in'),
					country: z
						.string()
						.optional()
						.describe(
							'Two-letter uppercase country code indicating the customer country. To comply with Google Seller Ratings conventions, the country code value must be from this list of compatible codes. Default value: `US`.',
						),
					custom_properties: z
						.array(
							z.strictObject({
								name: z
									.string()
									.optional()
									.describe('Property name, for example `membership_type`.'),
								value: z
									.string()
									.optional()
									.describe(
										'Property value, as you want it shown on your site.',
									),
							}),
						)
						.max(10)
						.optional()
						.describe(
							'Custom properties for the customer, as name/value pairs. Up to 10. Items without both `name` and `value` are ignored.',
						),
				})
				.optional()
				.describe('Customer details to attach to the review.'),
			order: z
				.strictObject({
					external_order_id: identifier.optional().describe('Your order ID'),
					currency_iso: z
						.string()
						.optional()
						.describe('Order currency, as an ISO 4217 code, for example `USD`'),
					coupon_used: z
						.boolean()
						.optional()
						.describe(
							'Whether a coupon was used. Send a boolean. The string `"true"` (any case) also counts as `true`; any other value counts as `false`.',
						),
					delivery_type: z
						.string()
						.optional()
						.describe(
							'The type of shipping or delivery used, for example `express`, `expedited` or `standard`',
						),
					custom_properties: z
						.array(
							z.strictObject({
								name: z
									.string()
									.optional()
									.describe('Property name, for example `membership_type`.'),
								value: z
									.string()
									.optional()
									.describe(
										'Property value, as you want it shown on your site.',
									),
							}),
						)
						.max(10)
						.optional()
						.describe(
							'Custom properties for the order, as name/value pairs. Up to 10. Items without both `name` and `value` are ignored.',
						),
				})
				.optional()
				.describe('Order details to attach to the review.'),
			product: z
				.strictObject({
					price: z
						.number()
						.optional()
						.describe('The price paid for the product'),
					color: z.string().optional().describe('The color of the product'),
					size: z.string().optional().describe('The size of the product'),
					material: z
						.string()
						.optional()
						.describe('The material the product is made of'),
					vendor: z.string().optional().describe('The product vendor'),
					model: z.string().optional().describe('The product model'),
					coupon_used: z
						.boolean()
						.optional()
						.describe(
							'Whether a coupon was used. Send a boolean. The string `"true"` (any case) also counts as `true`; any other value counts as `false`.',
						),
					custom_properties: z
						.array(
							z.strictObject({
								name: z
									.string()
									.optional()
									.describe('Property name, for example `membership_type`.'),
								value: z
									.string()
									.optional()
									.describe(
										'Property value, as you want it shown on your site.',
									),
							}),
						)
						.max(10)
						.optional()
						.describe(
							'Custom properties for the product, as name/value pairs. Up to 10. Items without both `name` and `value` are ignored.',
						),
				})
				.optional()
				.describe(
					'Product details to attach to the review. The key is `product` (singular).',
				),
		}),
	),
});
const reviewsSetIncentivizedInput = z.strictObject({
	body: z.strictObject({
		reviews: z
			.array(
				z.strictObject({
					review_id: identifier.describe('The Id of the relevant review'),
					is_incentivized: z
						.boolean()
						.describe(
							'True - the reviewer received a reward for submitting the reward. False - no reward was given for the review',
						),
					incentive_type: z
						.enum([
							'free_product',
							'coupon',
							'loyalty_points',
							'paid_promotion',
							'employee_review',
							'other',
						])
						.optional()
						.describe('The type of incentive given for the review'),
				}),
			)
			.describe('Reviews to update, one entry per review.'),
	}),
});
const reviewsGetFilterValuesInput = z.strictObject({
	product_id: segment.describe(
		'The product’s unique identifier e.g. product ID',
	),
	order_metadata_fields: metadataFields.describe(
		'The properties to return, as a URL-encoded JSON object. Each key is a property group and each value is an array of property names. For example: `{"order_product_properties":["color","size"],"customer_properties":["country"]}`. If you leave it out, `orders` is `null`. Invalid JSON returns `400`.',
	),
});
const reviewsGetSummaryInput = z.strictObject({
	productId: segment.describe(
		"The product's ID in your store (the domain key / external product ID).",
	),
});
const reviewsGetMetricsInput = z.strictObject({});
const reviewsListOpportunitiesInput = z.strictObject({});
const reviewsMarkOpportunityInput = z.strictObject({
	body: z.strictObject({
		type: z
			.enum([
				'TURN_ON_IMAGE_COLLECTION',
				'TURN_ON_VIDEO_COLLECTION',
				'PUBLISH_IMAGES_THAT_WERE_COLLECTED',
				'PUBLISH_VIDEOS_THAT_WERE_COLLECTED',
				'ENABLE_SMART_PROMPTS',
				'ENABLE_REMINDERS',
				'ENABLE_SMS_REVIEW_COLLECTION',
				'COLLECT_SITE_REVIEWS',
				'ENABLE_MULTILINGUAL_EMAILS',
				'ENABLE_COUPONS',
				'ENABLE_LOYALTY_POINTS',
				'ENABLE_AUTO_PUBLISH',
				'SEND_MULTI_PRODUCT_REVIEW_REQUESTS',
				'SEND_TARGETED_REVIEW_REQUESTS_PAST_SHOPPERS',
				'PUBLISH_REVIEWS_WITH_LOW_STAR_RATING',
			])
			.describe(
				'The action to update, as returned in List reviews opportunities, for example `ENABLE_COUPONS`.',
			),
		action_type: z
			.enum(['mark_done', 'unmark_done'])
			.describe(
				'`mark_done` sets `is_user_marked_done` to true; `unmark_done` sets it back to false.',
			),
	}),
});
const storefrontListProductReviewsInput = z.strictObject({
	productId: segment.describe(
		"The product's ID in your store (the domain key / external product ID), not Yotpo's internal product ID. Use `yotpo_site_reviews` for site reviews.",
	),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Page number, starting from 1. Default: 1.'),
	perPage: z
		.number()
		.int()
		.min(1)
		.max(150)
		.optional()
		.describe(
			'Number of results per page. Default: 5. Values above 150 are capped at 150 without an error; `pagination.perPage` in the response shows the value used.',
		),
	sort: z
		.enum([
			'smart',
			'date',
			'rating',
			'images',
			'votes_up',
			'votes_down',
			'badge',
		])
		.optional()
		.describe(
			'Sort order for reviews: `smart`, `date`, `rating`, `images`, `votes_up`, `votes_down`, `badge`. Unrecognized values are ignored. `smart` (Smart Sorting, part of the Pro and Premium plans) ranks reviews by a quality score based on verified buyer status, review length, photos and videos, and topics.',
		),
	direction: z
		.enum(['asc', 'desc'])
		.optional()
		.describe(
			'Sort direction: `asc` or `desc`. Unrecognized values are ignored.',
		),
	lang: z
		.string()
		.optional()
		.describe(
			"Language code (for example `fr`) to translate review content into. Each translated review's `translatedLanguage` is the language it was originally written in. Codes the service doesn't recognize (for example `zz`) currently return Spanish, not the original text.",
		),
});
const storefrontSearchProductReviewsInput = z.strictObject({
	productId: segment.describe(
		"The product's ID in your store (the domain key / external product ID), not Yotpo's internal product ID. Use `yotpo_site_reviews` for site reviews.",
	),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Page number, starting from 1. Default: 1.'),
	perPage: z
		.number()
		.int()
		.min(1)
		.max(150)
		.optional()
		.describe(
			'Number of results per page. Default: 5. Values above 150 are capped at 150 without an error; `pagination.perPage` in the response shows the value used.',
		),
	sort: z
		.enum([
			'smart',
			'date',
			'rating',
			'images',
			'votes_up',
			'votes_down',
			'badge',
		])
		.optional()
		.describe(
			'Sort order for reviews: `smart`, `date`, `rating`, `images`, `votes_up`, `votes_down`, `badge`. Unrecognized values are ignored. `smart` (Smart Sorting, part of the Pro and Premium plans) ranks reviews by a quality score based on verified buyer status, review length, photos and videos, and topics.',
		),
	direction: z
		.enum(['asc', 'desc'])
		.optional()
		.describe(
			'Sort direction: `asc` or `desc`. Unrecognized values are ignored.',
		),
	lang: z
		.string()
		.optional()
		.describe(
			"Language code (for example `fr`) to translate review content into. Each translated review's `translatedLanguage` is the language it was originally written in. Codes the service doesn't recognize (for example `zz`) currently return Spanish, not the original text.",
		),
	body: z.strictObject({
		ids: z.array(identifier).optional().describe('Review IDs to return.'),
		scores: z
			.array(z.number().int().min(1).max(5))
			.optional()
			.describe('Star ratings to include, for example `[4, 5]`.'),
		topicNames: z
			.array(z.string())
			.optional()
			.describe(
				'Topics mentioned in the review. Get available topics from Retrieve product data with `include=topics`.',
			),
		freeTextSearch: z
			.string()
			.optional()
			.describe('Free-text search across review content.'),
		pictured: z
			.boolean()
			.optional()
			.describe('Set to `true` to return only reviews with images or videos.'),
		picturesPerReview: z
			.number()
			.int()
			.optional()
			.describe(
				'Maximum number of images returned per review. Does not filter reviews.',
			),
		country: z
			.string()
			.optional()
			.describe(
				'Two-letter reviewer country code, for example `US`. Get available countries from Retrieve product data with `include=countries`.',
			),
		sortings: z
			.array(
				z.strictObject({
					sortBy: z
						.enum([
							'smart',
							'date',
							'rating',
							'images',
							'votes_up',
							'votes_down',
							'badge',
						])
						.optional()
						.describe(
							'Field to sort by: `smart`, `date`, `rating`, `images`, `votes_up`, `votes_down`, `badge`.',
						),
					ascending: z
						.boolean()
						.optional()
						.describe('`true` for ascending order.'),
				}),
			)
			.optional()
			.describe(
				"Sort order, applied before the `sort` query parameter (which then breaks ties). `sortBy` is case-sensitive. An unsupported or missing `sortBy` doesn't return an error: you get `200` with an empty `reviews` array, even when the product has reviews.",
			),
		crfs: z
			.array(
				z.strictObject({
					questionId: identifier.optional().describe('Custom question ID.'),
					answers: z
						.array(z.string())
						.optional()
						.describe('Answer values to match.'),
					displayAnswers: z
						.array(z.string())
						.optional()
						.describe('Answer labels as displayed.'),
				}),
			)
			.optional()
			.describe('Custom question (custom review form) answers to filter by.'),
		orders: z
			.array(
				z.strictObject({
					questionId: identifier.optional().describe('Order question ID.'),
					subType: z.string().optional().describe('Question subtype.'),
					question: z.string().optional().describe('Question text.'),
					answers: z
						.array(z.string())
						.optional()
						.describe('Answer values to match.'),
				}),
			)
			.optional()
			.describe('Order metadata filters.'),
		metadata: z
			.array(
				z.strictObject({
					fieldType: z.string().optional().describe('Metadata field type.'),
					question: z.string().optional().describe('Metadata field name.'),
					answers: z.array(z.string()).optional().describe('Values to match.'),
				}),
			)
			.optional()
			.describe('Review metadata filters.'),
		productVariants: z
			.record(z.string(), z.string())
			.optional()
			.describe('Variant attributes to filter by, as name/value pairs.'),
	}),
});
const storefrontListStoreReviewsInput = z.strictObject({
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Page number, starting from 1. Default: 1.'),
	perPage: z
		.number()
		.int()
		.min(1)
		.max(150)
		.optional()
		.describe(
			'Number of results per page. Default: 5. Values above 150 are capped at 150 without an error; `pagination.perPage` in the response shows the value used.',
		),
	sort: z
		.enum([
			'smart',
			'date',
			'rating',
			'images',
			'votes_up',
			'votes_down',
			'badge',
		])
		.optional()
		.describe(
			'Sort order for reviews: `smart`, `date`, `rating`, `images`, `votes_up`, `votes_down`, `badge`. Unrecognized values are ignored. `smart` (Smart Sorting, part of the Pro and Premium plans) ranks reviews by a quality score based on verified buyer status, review length, photos and videos, and topics.',
		),
	direction: z
		.enum(['asc', 'desc'])
		.optional()
		.describe(
			'Sort direction: `asc` or `desc`. Unrecognized values are ignored.',
		),
	lang: z
		.string()
		.optional()
		.describe(
			"Language code (for example `fr`) to translate review content into. Each translated review's `translatedLanguage` is the language it was originally written in. Codes the service doesn't recognize (for example `zz`) currently return Spanish, not the original text.",
		),
});
const storefrontSearchStoreReviewsInput = z.strictObject({
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Page number, starting from 1. Default: 1.'),
	perPage: z
		.number()
		.int()
		.min(1)
		.max(150)
		.optional()
		.describe(
			'Number of results per page. Default: 5. Values above 150 are capped at 150 without an error; `pagination.perPage` in the response shows the value used.',
		),
	sort: z
		.enum([
			'smart',
			'date',
			'rating',
			'images',
			'votes_up',
			'votes_down',
			'badge',
		])
		.optional()
		.describe(
			'Sort order for reviews: `smart`, `date`, `rating`, `images`, `votes_up`, `votes_down`, `badge`. Unrecognized values are ignored. `smart` (Smart Sorting, part of the Pro and Premium plans) ranks reviews by a quality score based on verified buyer status, review length, photos and videos, and topics.',
		),
	direction: z
		.enum(['asc', 'desc'])
		.optional()
		.describe(
			'Sort direction: `asc` or `desc`. Unrecognized values are ignored.',
		),
	lang: z
		.string()
		.optional()
		.describe(
			"Language code (for example `fr`) to translate review content into. Each translated review's `translatedLanguage` is the language it was originally written in. Codes the service doesn't recognize (for example `zz`) currently return Spanish, not the original text.",
		),
	body: z.strictObject({
		ids: z.array(identifier).optional().describe('Review IDs to return.'),
		scores: z
			.array(z.number().int().min(1).max(5))
			.optional()
			.describe('Star ratings to include, for example `[4, 5]`.'),
		topicNames: z
			.array(z.string())
			.optional()
			.describe(
				'Topics mentioned in the review. Get available topics from Retrieve product data with `include=topics`.',
			),
		freeTextSearch: z
			.string()
			.optional()
			.describe('Free-text search across review content.'),
		pictured: z
			.boolean()
			.optional()
			.describe('Set to `true` to return only reviews with images or videos.'),
		picturesPerReview: z
			.number()
			.int()
			.optional()
			.describe(
				'Maximum number of images returned per review. Does not filter reviews.',
			),
		country: z
			.string()
			.optional()
			.describe(
				'Two-letter reviewer country code, for example `US`. Get available countries from Retrieve product data with `include=countries`.',
			),
		sortings: z
			.array(
				z.strictObject({
					sortBy: z
						.enum([
							'smart',
							'date',
							'rating',
							'images',
							'votes_up',
							'votes_down',
							'badge',
						])
						.optional()
						.describe(
							'Field to sort by: `smart`, `date`, `rating`, `images`, `votes_up`, `votes_down`, `badge`.',
						),
					ascending: z
						.boolean()
						.optional()
						.describe('`true` for ascending order.'),
				}),
			)
			.optional()
			.describe(
				'Sort order, applied before the `sort` query parameter (which then breaks ties). `sortBy` is case-sensitive. An unsupported or missing `sortBy` returns `400`.',
			),
		crfs: z
			.array(
				z.strictObject({
					questionId: identifier.optional().describe('Custom question ID.'),
					answers: z
						.array(z.string())
						.optional()
						.describe('Answer values to match.'),
					displayAnswers: z
						.array(z.string())
						.optional()
						.describe('Answer labels as displayed.'),
				}),
			)
			.optional()
			.describe('Custom question (custom review form) answers to filter by.'),
		orders: z
			.array(
				z.strictObject({
					questionId: identifier.optional().describe('Order question ID.'),
					subType: z.string().optional().describe('Question subtype.'),
					question: z.string().optional().describe('Question text.'),
					answers: z
						.array(z.string())
						.optional()
						.describe('Answer values to match.'),
				}),
			)
			.optional()
			.describe('Order metadata filters.'),
		metadata: z
			.array(
				z.strictObject({
					fieldType: z.string().optional().describe('Metadata field type.'),
					question: z.string().optional().describe('Metadata field name.'),
					answers: z.array(z.string()).optional().describe('Values to match.'),
				}),
			)
			.optional()
			.describe('Review metadata filters.'),
		productVariants: z
			.record(z.string(), z.string())
			.optional()
			.describe('Variant attributes to filter by, as name/value pairs.'),
	}),
});
const storefrontListTopProductReviewsInput = z.strictObject({
	productId: segment.describe(
		"The product's ID in your store (the domain key / external product ID), not Yotpo's internal product ID. Ignored when `reviewType` is `site`: the endpoint returns site reviews for any `productId`.",
	),
	reviewType: z
		.enum(['site', 'product', 'both'])
		.describe(
			'Which reviews to return: `product`, `site` (store reviews) or `both`. Required.',
		),
});
const storefrontListTopStoreReviewsInput = z.strictObject({
	reviewType: z
		.enum(['site', 'product', 'both'])
		.describe(
			'Which reviews to return: `product`, `site` (store reviews) or `both`. Required.',
		),
});
const storefrontListRatingsInput = z.strictObject({
	perPage: z
		.number()
		.int()
		.max(10)
		.describe('Number of products per page. Required. Maximum: 10.'),
	page: z.number().int().describe('Page number, starting from 1. Required.'),
});
const storefrontGetProductRatingInput = z.strictObject({
	productId: segment.describe(
		"The product's ID in your store (the domain key / external product ID), not Yotpo's internal product ID. Use `yotpo_site_reviews` for site reviews.",
	),
});
const storefrontGetStarDistributionInput = z.strictObject({
	productId: segment.describe(
		"The product's ID in your store (the domain key / external product ID).",
	),
});
const storefrontGetProductDataInput = z.strictObject({
	productId: segment.describe(
		"The product's ID in your store (the `external_id` you sent in Create product).",
	),
	include: z
		.array(
			z.enum([
				'topics',
				'reviewsSummary',
				'metadata',
				'customQuestions',
				'countries',
				'productVariants',
			]),
		)
		.min(1)
		.describe(
			'Data blocks to include in the response. Required: requests without `include` return `400`.',
		),
	lang: z
		.string()
		.optional()
		.describe(
			'Language code (for example `fr`, `de` or `pt-BR`) to translate the AI-generated review content into: `topics`, `paragraphSummary`, `summaryTopics` (`displayTopic`, `summary` and, for some languages, `topic`) and `summaryHighlights[].highlight`. Leave it out for the original text.',
		),
});
const storefrontGetProductFiltersInput = z.strictObject({
	productId: segment.describe(
		"The product's ID in your store (the domain key / external product ID), not Yotpo's internal product ID.",
	),
	lang: z
		.string()
		.optional()
		.describe(
			'Language code (for example `fr`, `de` or `pt-BR`) to translate the AI-generated review content into: `topics`, `paragraphSummary`, `summaryTopics` (`displayTopic`, `summary` and, for some languages, `topic`) and `summaryHighlights[].highlight`. Leave it out for the original text.',
		),
});
const storefrontListTopicsInput = z.strictObject({
	body: z.strictObject({
		domain_key: z
			.string()
			.min(1)
			.describe('The unique product identifier (Product ID)'),
	}),
});
const storefrontListReviewMediaInput = z.strictObject({
	productId: segment.describe(
		"The product's ID in your store (the domain key / external product ID), not Yotpo's internal product ID. Use `yotpo_site_reviews` for site review media.",
	),
	page: z
		.number()
		.int()
		.optional()
		.describe('Page number, starting from 1. Default: 1.'),
	perPage: z
		.number()
		.int()
		.min(1)
		.max(150)
		.optional()
		.describe(
			'Number of results per page. Default: 5. Values above 150 are capped at 150 without an error; `pagination.perPage` in the response shows the value used.',
		),
});
const storefrontMakeRichSnippetInput = z.strictObject({
	productId: segment.describe(
		'Your product ID: the same ID your e-commerce platform sends to Yotpo.',
	),
	body: z.strictObject({
		name: z.string().min(1).describe("The product name. Can't be blank."),
		image: z.string().min(1).describe("The product image URL. Can't be blank."),
		price: z
			.number()
			.optional()
			.describe('The product price. Used only together with `currency`.'),
		currency: z
			.string()
			.max(3)
			.optional()
			.describe(
				'The ISO 4217 currency code, for example `USD`. Used only together with `price`.',
			),
	}),
});
const storefrontGetReviewMarkupInput = z.strictObject({
	product_id: segment.describe(
		'The product ID your store sends to Yotpo, for example the Shopify product ID, SKU or external ID. Use `yotpo_site_reviews` for site reviews. An unknown ID returns 200 with no reviews, not an error.',
	),
});
const storefrontListPromotedProductsInput = z.strictObject({});
const storefrontListPromotedForProductInput = z.strictObject({
	productId: segment.describe(
		"The product's ID in your store (the domain key / external product ID).",
	),
	algoType: z
		.enum(['ensemble'])
		.optional()
		.describe(
			"Set to `ensemble` to use smart recommendations instead of the merchant's manual selection. Leave it out for the manual selection.",
		),
});
const storefrontListGalleryMediaInput = z
	.strictObject({
		widgetInstanceId: segment.describe(
			"ID of the gallery widget. It's the `data-yotpo-instance-id` value in the gallery's install code in the Yotpo admin.",
		),
		source_album_id: identifier
			.optional()
			.describe(
				'Album the gallery shows (custom galleries). Required unless you send `external_product_id`.',
			),
		external_product_id: identifier
			.optional()
			.describe(
				'Product whose media the gallery shows (product galleries). Required unless you send `source_album_id`.',
			),
		size: z
			.number()
			.int()
			.min(1)
			.max(99)
			.describe('Number of items to return. Maximum 99.'),
		offset: z
			.number()
			.int()
			.min(0)
			.describe('Number of items to skip, for paging. Start at 0.'),
	})
	.refine(
		(v) =>
			(v.source_album_id === undefined) !==
			(v.external_product_id === undefined),
		{
			path: ['source_album_id'],
			message: 'Give either source_album_id or external_product_id',
		},
	);
const storefrontGetGalleryItemInput = z.strictObject({
	albumMediaId: segment.describe(
		'ID of the media item (`albumMediaId` from Retrieve gallery media).',
	),
});
const questionsListInput = z.strictObject({
	status_type: z
		.enum(['new'])
		.optional()
		.describe('Filter for new questions by adding `status_type=new`'),
});
const questionsListForProductInput = z.strictObject({
	sku: segment.describe(
		'The unique ID of the product on your site (does not have to be the SKU)',
	),
	page: z.number().int().min(1).optional(),
	count: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe('Questions on a page. The default is 5.'),
});
const questionsCountInput = z.strictObject({
	sku: segment.describe('The ID of the product on your site'),
});
const questionsListAnsweredInput = z.strictObject({
	product_id: segment.describe("The product's ID in your store (domain key)."),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('Page number, starting from 1. Default: 1.'),
	per_page: z
		.number()
		.int()
		.min(1)
		.max(150)
		.optional()
		.describe('Results per page. Values above 150 are capped at 150.'),
});
const questionsCreateInput = z.strictObject({
	body: z.strictObject({
		review_content: z
			.string()
			.min(1)
			.describe('The content of the question itself'),
		display_name: z.string().min(1).describe("The customer's name"),
		email: z.string().min(1).describe("The customer's email"),
		sku: z
			.string()
			.min(1)
			.describe(
				"The unique ID of the product on your site (doesn't have to be the SKU)",
			),
		product_title: z.string().min(1).describe('The name of the product'),
		product_url: z.string().min(1).describe('The URL of the product'),
		product_description: z
			.string()
			.optional()
			.describe('The description of the product'),
		product_image_url: z
			.string()
			.optional()
			.describe('The URL of the image of the product'),
		product_tags: z
			.string()
			.optional()
			.describe(
				"The tag you apply to a product in Custom Questions. Send one string with no commas. The tag is set only when the product doesn't exist in Yotpo yet. An array or a value with commas returns `400`. The default is 1.",
			),
	}),
});
const questionsCreateAndEmailInput = z.strictObject({
	body: z.strictObject({
		review_content: z
			.string()
			.min(1)
			.describe('The question the customer asks'),
		display_name: z.string().min(1).describe("The customer's name"),
		email: z.string().min(1).describe("The customer's email"),
		sku: z
			.string()
			.min(1)
			.describe(
				'The SKU param can be any unique stock-keeping unit. e.g. Product ID',
			),
		product_title: z.string().min(1).describe('The name of the product'),
		product_url: z.string().min(1).describe('The URL of the product'),
		product_description: z
			.string()
			.optional()
			.describe('The description of the product'),
		product_image_url: z
			.string()
			.optional()
			.describe('The URL of the image of the product'),
		product_tags: z
			.string()
			.optional()
			.describe(
				"The tag you apply to a product in Custom Questions. Send one string with no commas. The tag is set only when the product doesn't exist in Yotpo yet. An array or a value with commas is dropped: the question is still created, and the response includes a `response.product_tags` warning. The default is 1.",
			),
	}),
});
const questionsAnswerInput = z.strictObject({
	question_id: segment.describe(
		'Retrieve this parameter from Retrieve All Questions',
	),
	body: z.strictObject({
		answer: z
			.strictObject({
				content: z
					.string()
					.min(1)
					.describe(
						"The text of the answer. It can't be empty: an empty string, or one with only spaces, returns `422`, and no answer is created.",
					),
				public: z
					.boolean()
					.describe(
						'Choose whether the answer will be show on-site or only send an email to the customer. Public answer=true. Private answer=false',
					),
			})
			.describe('The contents of your answer to a question'),
	}),
});
const questionsArchiveInput = z.strictObject({
	body: z.strictObject({
		question_ids: z
			.array(identifier)
			.describe(
				'IDs of the questions to change. Every ID must belong to your store. Get them from Retrieve all questions.',
			),
		archive: z
			.boolean()
			.describe('`true` to archive the questions, `false` to unarchive them.'),
		sync: z
			.boolean()
			.optional()
			.describe(
				'`true` applies the change before the response. `false` (the default) queues it and responds right away.',
			),
	}),
});
const mediaListInput = z.strictObject({
	source: z
		.enum(['review', 'import', 'onsite_upload', 'manual_upload', 'social'])
		.describe(
			'Media source to export. One of `review`, `import`, `onsite_upload`, `manual_upload`, `social`.',
		),
	since: day
		.optional()
		.describe('`since` date must be before the `until` date'),
	until: day
		.optional()
		.describe(
			'`until` is the current date by default. Must take place after `since` date',
		),
	page: z.number().int().optional().describe('Default is 1 page'),
	per_page: z.number().int().optional().describe('Default: 10 Maximum: 100'),
	media_type: z
		.enum(['image', 'video'])
		.optional()
		.describe(
			'Possible values are `video` or `image`. Passing a blank value will return both images and video',
		),
});
const mediaListAlbumsInput = z.strictObject({});
const mediaListForAlbumInput = z.strictObject({
	album_name: z
		.string()
		.min(1)
		.describe(
			'The name of your custom album. The album name can be found by using the <a href="/reference/get-custom-albums" target="_blank">Custom albums</a> endpoint.',
		),
	page: z
		.number()
		.int()
		.optional()
		.describe(
			'The page number of a paginated response. Must be greater than zero. Default: 1',
		),
	per_page: z
		.number()
		.int()
		.optional()
		.describe('The number of results to return per page. Maximum 56 per page.'),
	favorite: z
		.boolean()
		.optional()
		.describe(
			'Set to `true` to return only starred images or `false` for only unstarred images. Omit to return both. If the album has no starred images, `true` returns `404 Album not found`.',
		),
});
const mediaListForProductInput = z.strictObject({
	product_id: segment.describe('The unique product identifier.'),
	page: z
		.number()
		.int()
		.optional()
		.describe(
			'The page number of a paginated response. Must be greater than zero. Default: 1',
		),
	per_page: z
		.number()
		.int()
		.optional()
		.describe(
			'The number of results to return per page. Maximum 100 per page. The default is 10.',
		),
	from_date: moment
		.optional()
		.describe(
			'Filter images updated on or after this date. Format: 2022-01-01 or 2022-01-01T00:00:00. Results are sorted by updated_at ascending. Can be used alone, with to_date, or omitted. Returns 400 Bad Request if date format is invalid or if from_date is after to_date.',
		),
	to_date: moment
		.optional()
		.describe(
			'Filter images updated on or before this date. Format: 2022-01-01 or 2022-01-01T00:00:00. Results are sorted by updated_at ascending. Can be used alone, with from_date, or omitted. Returns 400 Bad Request if date format is invalid or if from_date is after to_date.',
		),
	favorite: z
		.boolean()
		.optional()
		.describe(
			'Set to `true` to return only starred images or `false` for only unstarred images. Omit to return both. If the album has no starred images, `true` returns `404 Album not found`.',
		),
});
const mediaImportImagesInput = z.strictObject({
	body: z.strictObject({
		images: z
			.array(
				z.strictObject({
					user_name: z
						.string()
						.min(1)
						.describe('The name of the user who provided the image'),
					user_email: z
						.string()
						.optional()
						.describe(
							'The email address of the reviewer who provided the image',
						),
					tagged_products: z
						.array(z.string())
						.optional()
						.describe(
							'The unique product ID of the products to tag in this photo. Each image can accept a maximum of three product tags.',
						),
					image_url: z
						.string()
						.min(1)
						.describe('The URL of the image you want to create'),
					caption: z.string().optional().describe('The image caption text'),
					creation_date: day
						.optional()
						.describe(
							'The date of album creation in ISO8601 format. **This cannot be a future date**',
						),
				}),
			)
			.describe('Images to import.'),
	}),
});
const mediaImportVideosInput = z.strictObject({
	body: z.strictObject({
		videos: z
			.array(
				z.strictObject({
					source: z.string().min(1).describe('The source of the video upload.'),
					url: z.string().min(1).describe('The hosted video URL.'),
					user_name: z
						.string()
						.optional()
						.describe("The uploader's user_name."),
					user_email: z.string().optional().describe('The user email address.'),
					caption: z
						.string()
						.optional()
						.describe(
							'The textual caption that appears within the video lightbox.',
						),
					creation_date: day
						.optional()
						.describe('The video creation timestamp.'),
					album_names: z
						.array(z.string())
						.optional()
						.describe(
							'Include album names to add videos to existing Custom Albums. Entirely new Custom Albums can be created by adding new album names.',
						),
					domain_keys: z
						.array(z.string())
						.optional()
						.describe(
							'Tag products that appear in videos to automatically display them in product albums. Each video can be tagged with a maximum of 8 `domain_keys` (Product IDs).',
						),
				}),
			)
			.describe('Videos array containing video metadata.'),
	}),
});
const mediaListVideoErrorsInput = z.strictObject({
	page: z
		.number()
		.int()
		.optional()
		.describe('The page number of the paginated response.'),
	per_page: z
		.number()
		.int()
		.optional()
		.describe(
			'The number of items to return in one paginated page. Must be an integer between 1 and 1,000',
		),
	since: day
		.optional()
		.describe('`since` date must be before the `until` date'),
	until: day
		.optional()
		.describe(
			'`until` is the current date by default. `until must take place after the `since` date',
		),
});
const couponsListInput = z.strictObject({});
const couponsUploadInput = z.strictObject({
	body: z.strictObject({
		coupon_action: couponAction.describe(
			'The review-request email the codes are used in, for example `map_review`.',
		),
		codes: z.array(z.string()).describe('Array of dynamic coupon codes'),
	}),
});
const couponsDeleteAllInput = z.strictObject({
	body: z.strictObject({
		coupon_action: couponAction.describe(
			'Which review request mail to apply the coupon to.',
		),
	}),
});
const emailsUnsubscribeInput = z.strictObject({
	body: z.strictObject({
		email_list: emailTypes.describe(
			'The number of an email type, with the addresses for it. 1 is review requests and reminders after a purchase, the only one Yotpo documents. It skips a number it does not know.',
		),
		async: z
			.boolean()
			.optional()
			.describe('Perform subscription changes asynchronously.'),
		validate_data: z
			.boolean()
			.optional()
			.describe(
				'Validate the email_list. You can only use this parameter with async.',
			),
	}),
});
const emailsResubscribeInput = z.strictObject({
	body: z.strictObject({
		email_list: emailTypes.describe(
			'The number of an email type, with the addresses for it. 1 is review requests and reminders after a purchase, the only one Yotpo documents. It skips a number it does not know.',
		),
		async: z
			.boolean()
			.optional()
			.describe('Perform subscription changes asynchronously.'),
		validate_data: z
			.boolean()
			.optional()
			.describe(
				'Validate the email_list. You can only use this parameter with async.',
			),
	}),
});
const reviewPagesGetUrlInput = z.strictObject({
	product_id: segment.describe(
		'The product id you want to get the URL for (leave blank for site reviews)',
	),
});
const reviewPagesCheckSubdomainInput = z.strictObject({
	subdomain: segment.describe(
		'The subdomain to check. Letters, digits, `.`, `-` and `_` are allowed; any other character returns `404`. A trailing `.json` is treated as the response format, not part of the subdomain.',
	),
});
const syndicationListRetailersInput = z.strictObject({});
const privacyCheckInput = z.strictObject({
	email: z
		.string()
		.min(1)
		.describe(
			'Check if data exists for the user associated with this email address. URL-encode the value (for example `+` as `%2B`).',
		),
});
const privacyEmailShopperDataInput = z.strictObject({
	email: z
		.string()
		.min(1)
		.describe(
			'The email address of the user you want to retrieve data about. URL-encode the value (for example `+` as `%2B`).',
		),
});
const privacyEraseShopperInput = z.strictObject({
	body: z.strictObject({
		email: z
			.array(email)
			.min(1)
			.max(100)
			.describe(
				'The email address or addresses of the end-user(s) requesting the data deletion. Supports multiple emails, up to 100 per batch; split batches by 5 minutes.',
			),
		all_stores: z
			.boolean()
			.describe(
				'If true, user data for the given emails is deleted from all stores in the organization, including orders and reviews metadata (e.g. phone numbers, addresses).',
			),
		unpublish: z
			.boolean()
			.describe(
				'If true (default), anonymizes personal information and unpublishes the user\'s UGC entirely; UGC can be republished manually in Yotpo moderation and will display as "Anonymous". If false, anonymizes personal information but leaves UGC published, displaying reviewer name as "Anonymous".',
			),
	}),
});
const webhookTargetsListInput = z.strictObject({});
const webhookTargetsGetInput = z.strictObject({
	yotpo_target_id: segment.describe('The ID of the target to get'),
});
const webhookTargetsCreateInput = z.strictObject({
	body: z.strictObject({
		webhook_target: z
			.strictObject({
				url: target.describe('The https address that gets the events.'),
			})
			.describe('The callback URL listening to events'),
	}),
});
const webhookTargetsUpdateInput = z.strictObject({
	yotpo_target_id: segment.describe('The ID of the target to update'),
	body: z.strictObject({
		webhook_target: z
			.strictObject({
				url: target.describe('The https address that gets the events.'),
			})
			.describe('The callback URL'),
	}),
});
const webhookTargetsDeleteInput = z.strictObject({
	yotpo_target_id: segment.describe('The ID of the target to delete'),
});
const webhookFiltersListInput = z.strictObject({});
const webhookFiltersGetInput = z.strictObject({
	yotpo_filter_id: segment.describe('The ID of the filter to get'),
});
const webhookFiltersCreateInput = z.strictObject({
	body: z.strictObject({
		webhook_filter: z
			.strictObject({
				events: z
					.array(z.string())
					.describe(
						"The event topics this filter matches, for example `review_create` or `swell/points/earned`. See Webhook events for the full list. Topic names aren't validated: a misspelled topic is saved but never matches.",
					),
			})
			.describe(
				'The events to include. See Webhook events for every event name.',
			),
	}),
});
const webhookFiltersUpdateInput = z.strictObject({
	yotpo_filter_id: segment.describe('The ID of the filter to update'),
	body: z.strictObject({
		webhook_filter: z
			.strictObject({
				events: z
					.array(z.string())
					.describe(
						"The event topics this filter matches, for example `review_create` or `swell/points/earned`. See Webhook events for the full list. Topic names aren't validated: a misspelled topic is saved but never matches.",
					),
			})
			.describe('A list of events to receive'),
	}),
});
const webhookFiltersDeleteInput = z.strictObject({
	yotpo_filter_id: segment.describe('The ID of the filter to delete'),
});
const webhookSubscriptionsListInput = z.strictObject({});
const webhookSubscriptionsGetInput = z.strictObject({
	yotpo_subscription_id: segment.describe('The ID of the subscription to get'),
});
const webhookSubscriptionsCreateInput = z.strictObject({
	body: z.strictObject({
		webhook_subscription: z
			.strictObject({
				target_id: identifier.describe(
					'The Yotpo ID of the webhook target (`yotpo_id` from Create target).',
				),
				filter_id: identifier.describe(
					'The Yotpo ID of the webhook filter (`yotpo_id` from Create filter).',
				),
				active: z.boolean().describe('The status of the subscription'),
			})
			.describe(
				'The target, filter and tenant status required for the subscription',
			),
	}),
});
const webhookSubscriptionsUpdateInput = z.strictObject({
	yotpo_subscription_id: segment.describe(
		'The ID of the subscription to update',
	),
	body: z.strictObject({
		webhook_subscription: z
			.strictObject({
				target_id: identifier
					.optional()
					.describe(
						'The Yotpo ID of the webhook target (`yotpo_id` from Create target).',
					),
				filter_id: identifier
					.optional()
					.describe(
						'The Yotpo ID of the webhook filter (`yotpo_id` from Create filter).',
					),
				active: z
					.boolean()
					.optional()
					.describe('The status of the subscription'),
			})
			.describe('The target, filter and tenant that make up the subscription'),
	}),
});
const webhookSubscriptionsDeleteInput = z.strictObject({
	yotpo_subscription_id: segment.describe(
		'The ID of the subscription to delete',
	),
});
const loyaltyCustomersGetInput = z
	.strictObject({
		customer_email: z
			.string()
			.optional()
			.describe(
				"The customer's email address. Required if no `pos_account_id`, `customer_id` or `phone_number` is passed.",
			),
		customer_id: identifier
			.optional()
			.describe(
				'The identifier used to uniquely identify the customer in your system. Required if no `customer_email`, `pos_account_id` or `phone_number` is passed.',
			),
		pos_account_id: identifier
			.optional()
			.describe(
				'The identifier used to uniquely identify the customer in your POS system. Required if no `customer_email`, `customer_id` or `phone_number` is passed.',
			),
		phone_number: z
			.string()
			.optional()
			.describe(
				"The customer's phone number in E.164 format. e.g +14155552671. Must be an exact match. Required if no `customer_email`, `pos_account_id` or `customer_id` or is passed.",
			),
		country_iso_code: z
			.string()
			.optional()
			.describe(
				'Only use if unable to send `phone_number` in full E.164 format. If `phone_number` is passed in full E.164 format with `country_iso_code`, this string will be ignored. Example: "US", "GB", i.e. The default is null.',
			),
		with_referral_code: z
			.boolean()
			.optional()
			.describe(
				"Defaults to false. If you'd like information about the customers referral code you can set this to true.",
			),
		with_history: z
			.boolean()
			.optional()
			.describe(
				"Defaults to false. If you'd like information about the customers point earning and redemption history you can set this to true.",
			),
	})
	.refine(
		oneShopper([
			'customer_email',
			'customer_id',
			'pos_account_id',
			'phone_number',
		]),
		{
			path: ['customer_email'],
			message:
				'Give customer_email, customer_id, pos_account_id or phone_number',
		},
	);
const loyaltyCustomersListRecentInput = z.strictObject({
	page_info: z
		.string()
		.optional()
		.describe(
			'Used to fetch the next page (taken from the response of the previous call)',
		),
	per_page: z
		.number()
		.int()
		.optional()
		.describe(
			'The amount of customers to return per page. Maximum of 500 per page. The default is 100.',
		),
});
const loyaltyCustomersSaveInput = z.strictObject({
	body: z.strictObject({
		id: identifier
			.optional()
			.describe(
				'Your ID for the customer. Optional: customers are matched by `email`. Without it, the customer has no store account ID, so Fetch Customer Details by `customer_id` returns 404.',
			),
		email: z.string().min(1).describe("The customer's email address."),
		first_name: z.string().optional().describe("The customer's first name."),
		last_name: z.string().optional().describe("The customer's last name."),
		phone_number: z
			.string()
			.optional()
			.describe(
				"The customer's phone number in E.164 format. e.g +14155552671",
			),
		country_iso_code: z
			.string()
			.optional()
			.describe(
				'Only use if unable to send phone_number in full E.164 format. If phone_number is passed in full E.164 format with country_iso_code, this string will be ignored. Example: "US", "GB", i.e.',
			),
		has_account: z
			.boolean()
			.optional()
			.describe(
				'Whether the customer has an account with the eCommerce platform.',
			),
		platform_account_created_at: day
			.optional()
			.describe(
				'Date and time when the customer created an account with your store. The parameter can can be date only, or include the exact time as well.',
			),
		opted_in: z
			.boolean()
			.optional()
			.describe(
				'Whether the customer should be opted in to loyalty program. If null, will rely on the account settings of opt in.',
			),
		pos_account_id: identifier
			.optional()
			.describe(
				'The Point of Sale unique account identifier. This parameter is used to integrate Yotpo with a Point of Sale interface and can be retrieved using the Fetch Customer Details endpoint.',
			),
		tags: z
			.string()
			.optional()
			.describe(
				'A comma separated list of tags (or collections) this customer belongs to. Note: This will overwrite existing tags.',
			),
		opted_in_at: day
			.optional()
			.describe(
				'Date and time when the customer was opted in to the loyalty program.',
			),
	}),
});
const loyaltyCustomersSetBirthdayInput = z.strictObject({
	body: z.strictObject({
		customer_email: z
			.string()
			.min(1)
			.describe(
				"The customer's email address. Required if no customer_id is passed.",
			),
		customer_id: identifier
			.optional()
			.describe(
				'The identifier used to uniquely identify the customer in your system. Required if no customer_email is passed.',
			),
		day: z
			.number()
			.int()
			.describe(
				'The day of the month the customer was born (1-31). For example, pass a value of `9` if the customer was born on the 9th of January.',
			),
		month: z
			.number()
			.int()
			.describe(
				'The month the customer was born (1-12). For example, pass a value of `1` if the customer was born in January.',
			),
		year: z
			.number()
			.int()
			.optional()
			.describe(
				'The four-digit year the customer was born. For example, `1982`.',
			),
	}),
});
const loyaltyCustomersGetAnniversaryInput = z.strictObject({
	customer_email: z.string().min(1).describe("The customer's email address."),
	campaign_id: identifier
		.optional()
		.describe('Scope the result to a specific anniversary campaign.'),
});
const loyaltyCustomersSetAnniversaryInput = z.strictObject({
	body: z.strictObject({
		customer_email: z.string().min(1).describe("The customer's email address."),
		day: z
			.number()
			.int()
			.describe(
				'The day of the month the customer was born (1-31). For example, pass a value of `9` if the customer was born on the 9th of January.',
			),
		month: z
			.number()
			.int()
			.describe(
				'The month the customer was born (1-12). For example, pass a value of `1` if the customer was born in January.',
			),
		year: z
			.number()
			.int()
			.optional()
			.describe(
				'The four-digit year the customer was born. For example, `1982`.',
			),
	}),
});
const loyaltyCustomersDeleteAnniversaryInput = z.strictObject({
	body: z.strictObject({
		customer_email: z.string().min(1).describe("The customer's email address."),
	}),
});
const loyaltyCustomersListTagsInput = z
	.strictObject({
		customer_email: z
			.string()
			.optional()
			.describe(
				"The customer's email address. Required if no `customer_id` is passed.",
			),
		customer_id: identifier
			.optional()
			.describe(
				'The identifier used to uniquely identify the customer in your system. Required if no `customer_email` is passed.',
			),
	})
	.refine(oneShopper(['customer_email', 'customer_id']), {
		path: ['customer_email'],
		message: 'Give customer_email or customer_id',
	});
const loyaltyCustomersAddTagsInput = z.strictObject({
	body: z
		.strictObject({
			customer_email: z
				.string()
				.optional()
				.describe(
					"The customer's email address. Required if no `customer_id` is passed.",
				),
			customer_id: identifier
				.optional()
				.describe(
					'The identifier used to uniquely identify the customer in your system. Required if no `customer_email` is passed.',
				),
			tags: z
				.array(z.string())
				.describe(
					'An array of tag strings to add to the customer. Maximum 20 tags per request, each up to 64 characters.',
				),
		})
		.refine(oneShopper(['customer_email', 'customer_id']), {
			path: ['customer_email'],
			message: 'Give customer_email or customer_id',
		}),
});
const loyaltyCustomersRemoveTagsInput = z.strictObject({
	body: z
		.strictObject({
			customer_email: z
				.string()
				.optional()
				.describe(
					"The customer's email address. Required if no `customer_id` is passed.",
				),
			customer_id: identifier
				.optional()
				.describe(
					'The identifier used to uniquely identify the customer in your system. Required if no `customer_email` is passed.',
				),
			tags: z
				.array(z.string())
				.describe(
					'An array of tag strings to remove from the customer. Maximum 20 tags per request.',
				),
		})
		.refine(oneShopper(['customer_email', 'customer_id']), {
			path: ['customer_email'],
			message: 'Give customer_email or customer_id',
		}),
});
const loyaltyPointsAdjustInput = z.strictObject({
	body: z.strictObject({
		customer_email: z
			.string()
			.min(1)
			.describe(
				"The customer's email address. Required if no customer_id is passed.",
			),
		customer_id: identifier
			.optional()
			.describe(
				'The identifier used to uniquely identify the customer in your system. Required if implementing a generic e-commerce integration.',
			),
		point_adjustment_amount: z
			.number()
			.int()
			.refine((v) => v !== 0, '0 changes nothing')
			.describe('Points to add, such as 50, or to take away, such as -50.'),
		apply_adjustment_to_points_earned: z
			.boolean()
			.describe(
				"Choose if this should also apply to the customer's total points earned value. Set to `true` when rewarding a customer or removing earned points. Set to `false` when refunding points deducted by redemption/expiration, redeeming points for a discount, or expiring points.",
			),
		history_title: z
			.string()
			.optional()
			.describe(
				'Use this to override the normal description shown to the user in their history. Will default to the campaign settings otherwise.',
			),
		visible_to_customer: z
			.boolean()
			.describe(
				'Choose whether the adjustment is visible to the customer on-site. The default is true.',
			),
	}),
});
const loyaltyPointsRecordActionInput = z.strictObject({
	body: z.strictObject({
		type: z
			.enum(['CustomAction'])
			.describe(
				'The type of action. Almost always set this to `CustomAction`. The default is CustomAction.',
			),
		customer_email: z
			.string()
			.min(1)
			.describe(
				'The email address used to identify the customer who performed the action. Required if no customer_id is passed.',
			),
		customer_id: identifier
			.optional()
			.describe(
				'The unique identifier of the customer who performed the action in your system. Required if no customer_email is passed.',
			),
		action_name: z
			.string()
			.min(1)
			.describe(
				'The name of the action that was performed. This must match the name set for one of your Custom Action Campaigns.',
			),
		ip_address: z
			.string()
			.optional()
			.describe(
				'The ip address of the user when the action was performed. This is required if this action completes a referral program requirement.',
			),
		user_agent: z
			.string()
			.optional()
			.describe(
				'The browser user agent of the user when the action was performed. This is strongly recommended if this action completes a referral program requirements.',
			),
		created_at: z
			.string()
			.optional()
			.describe(
				'The time the action was performed. This will default to the current time. Use this if you need to back date an action.',
			),
		reward_points: z
			.number()
			.int()
			.optional()
			.describe(
				'Use this to override the normal amount of points awarded for performing the action. Will default to the rules of the campaign otherwise.',
			),
		history_title: z
			.string()
			.optional()
			.describe(
				'Use this to override the normal description shown to the user in their history. Will default to the campaign settings otherwise.',
			),
	}),
});
const loyaltyPointsEndActionTierInput = z.strictObject({
	body: z
		.strictObject({
			customer_email: z
				.string()
				.optional()
				.describe(
					'The email address used to identify the customer who performed the action. Required if no customer_id is passed.',
				),
			type: z
				.enum(['EnterHighestTier'])
				.describe(
					'Must be `EnterHighestTier`. Other values (for example `CustomAction`) return 422. The default is EnterHighestTier.',
				),
			customer_id: identifier
				.optional()
				.describe(
					'The unique identifier of the customer who performed the action in your system. Required if no customer_email is passed.',
				),
			campaign_id: identifier
				.optional()
				.describe(
					'The ID of the action based earning rule. You can find it in the Yotpo Loyalty & Referrals by clicking the setting of the relevant earning rule',
				),
		})
		.refine(oneShopper(['customer_email', 'customer_id']), {
			path: ['customer_email'],
			message: 'Give customer_email or customer_id',
		}),
});
const loyaltyOrdersCreateInput = z.strictObject({
	body: z
		.strictObject({
			customer_email: z
				.string()
				.min(1)
				.describe('The email address of the customer who placed the order.'),
			customer_id: identifier
				.optional()
				.describe(
					'Your ID for the customer. Optional: the customer is matched or created by `customer_email`, and points work normally. Send it if you want to look the customer up by your ID: without it, the customer has no store account ID, so Fetch Customer Details by `customer_id` returns 404.',
				),
			total_amount_cents: z
				.number()
				.int()
				.describe('The total amount the customer spent in cents.'),
			currency_code: z
				.string()
				.min(1)
				.describe("The currency used (e.g. 'USD')"),
			order_id: identifier.describe(
				"An identifier that uniquely identifies the order in your database. The string cannot exceed 255 characters. Resending an `order_id` that was already recorded for this store is safe: the order isn't counted twice, so you can retry a failed request. A resend doesn't update an order that's already processed (see `status`).",
			),
			status: z
				.string()
				.optional()
				.describe(
					"The order's status, for example `paid` or `shipped`. It's matched, case-insensitively, against the order statuses set in your Loyalty admin. If none are set, every order is processed. An order whose status doesn't match isn't processed yet: send it again with a matching status and it's processed then.",
				),
			created_at: z
				.string()
				.optional()
				.describe(
					'A timestamp describing when this order was placed. Defaults to the current time if not provided.',
				),
			coupon_code: z
				.string()
				.optional()
				.describe('A comma separated list of coupon codes used on this order.'),
			ip_address: z
				.string()
				.optional()
				.describe(
					"The shopper's IP address when they placed the order. Optional: orders earn points without it. It's used to credit referrals, so a missing value can stop a referral from being credited.",
				),
			user_agent: z
				.string()
				.optional()
				.describe(
					"The shopper's browser user agent when they placed the order. Optional: orders earn points without it. It's used to credit referrals, so a missing value can stop a referral from being credited.",
				),
			ignore_ip_ua: z
				.boolean()
				.optional()
				.describe(
					'If set to true, this will ignore the ip_address & user_agent fraud checks, allowing a referral to be completed even if no ip_address or user_agent are provided. If these params are provided while set to true, the fraud checks will be ignored. The default is false.',
				),
			discount_amount_cents: z
				.number()
				.int()
				.optional()
				.describe(
					'The total amount the customer saved using a discount in cents.',
				),
			tags: z
				.string()
				.optional()
				.describe(
					'This parameter should include a comma-separated list of order tags. The string cannot be longer than 255 characters',
				),
			clerk_employee_id: identifier
				.optional()
				.describe(
					'The employee identification number of the store clerk who processed the this transaction.',
				),
			clerk_name: z
				.string()
				.optional()
				.describe(
					'The first and last name of the store clerk who processed the this transaction.',
				),
			store_address: z
				.string()
				.optional()
				.describe(
					"The street name and number of the store's physical location e.g. 123 Main Street",
				),
			store_city: z
				.string()
				.optional()
				.describe('The city name of the store address.'),
			store_state: z
				.string()
				.optional()
				.describe('The state abbreviation of the store address. e.g. CA'),
			channel_type: z
				.string()
				.optional()
				.describe(
					'The channel through which this order was processed. Values can be `online` (off-premise) or `offline` (on-premise brick and mortar store).',
				),
			items: z
				.array(
					z.strictObject({
						id: identifier.describe(
							'An identifier that uniquely identifies this product in your database.',
						),
						name: z
							.string()
							.min(1)
							.describe('The customer facing product name.'),
						quantity: z
							.number()
							.int()
							.describe(
								'The quantity of this product purchased by the customer in this order.',
							),
						price_cents: z
							.number()
							.int()
							.describe(
								'The total price of this item (for 1 quantity) in cents.',
							),
						collections: z
							.string()
							.optional()
							.describe(
								'A comma separated list of all the collections or tags that this product belongs to.',
							),
						type: z
							.string()
							.optional()
							.describe(
								'A category or product type, can be used in filtering for eligibility.',
							),
						vendor: z
							.string()
							.optional()
							.describe('The vendor / manufacturer of the product.'),
					}),
				)
				.optional()
				.describe(
					'An array of items purchased. Required if you want to run a campaign that requires certain products or collections to be purchased.',
				),
			customer: z
				.strictObject({
					tags: z
						.string()
						.optional()
						.describe(
							'Comma-separated tags for the customer. When you send `customer`, always include `tags`: sending `customer` without it can clear the tags stored on the customer, so a campaign that excludes customers by tag would no longer exclude them.',
						),
					has_account: z
						.boolean()
						.optional()
						.describe(
							'Whether the customer has an account with the ecommerce platform. By default set to False',
						),
					opted_in: z
						.boolean()
						.optional()
						.describe(
							'Whether the customer should be opted in to loyalty program. If null, will rely on the account settings of opt in.',
						),
					opted_in_at: z
						.string()
						.regex(
							/^\d{4}-\d\d-\d\d([T ]\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:?\d\d)?)?$/,
						)
						.refine(exists, 'Use a date that exists')
						.optional()
						.describe(
							'Date and time the customer opted-in to the loyalty program (iso 8601)',
						),
				})
				.optional()
				.describe(
					"**Required** only if you're excluding or including customers through the Yotpo Loyalty admin. If you leave `customer` out, the customer's stored tags are kept.",
				),
		})
		.refine((v) => v.customer === undefined || v.customer.tags !== undefined, {
			path: ['customer', 'tags'],
			message:
				'Give the tags of the customer too, or the stored ones can be cleared',
		}),
});
const loyaltyOrdersRefundInput = z.strictObject({
	body: z.strictObject({
		id: identifier
			.optional()
			.describe(
				"Your ID for this refund. Send it on every request: refunds are deduplicated by `id` for each order, so retrying with the same `id` is safe. Without an `id`, every request creates a new refund, up to the order's remaining amount. Requests are processed asynchronously, and a `201` response acknowledges receipt.",
			),
		order_id: identifier.describe(
			'The identifier used to uniquely identify the order in your system. It must match the order_id used when the order was created initially.',
		),
		total_amount_cents: z
			.number()
			.int()
			.min(1)
			.describe('The refunded amount in cents.'),
		items: z
			.array(
				z.strictObject({
					id: identifier
						.optional()
						.describe(
							'An identifier that uniquely identifies this line item or product in your system. It must match the item.id passed in during the creation of the order.',
						),
					quantity: z
						.number()
						.int()
						.optional()
						.describe(
							'The quantity of this item refunded. This cannot exceed the quantity purchased that was set during the creation of the order.',
						),
				}),
			)
			.optional()
			.describe('An array of items refunded'),
		currency: z
			.string()
			.optional()
			.describe(
				"The currency used (e.g. 'USD') This is required if you're using multi currency. If not provided or the refund+order currency do not match, errors will be returned.",
			),
	}),
});
const loyaltyCampaignsListInput = z
	.strictObject({
		with_status: z
			.boolean()
			.optional()
			.describe(
				"Defaults to false. Enable to get a particular customer's status for each campaign. Either `customer_id` or `customer_email` are required for this to work. Requires `customer_email` or `customer_id`.",
			),
		customer_email: z
			.string()
			.optional()
			.describe(
				'The email address used to identify the customer. Required if no `customer_id` is passed.',
			),
		customer_id: identifier
			.optional()
			.describe(
				'The unique id used to identify the customer. Required if no `customer_email` is passed.',
			),
	})
	.refine(
		(v) => !v.with_status || oneShopper(['customer_email', 'customer_id'])(v),
		{
			path: ['customer_email'],
			message: 'with_status needs customer_email or customer_id',
		},
	);
const loyaltyCampaignsListLimitedInput = z.strictObject({
	page: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe(
			'Zero-based page number, for example `0` for the first page. The default is 0.',
		),
	page_size: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'Campaigns per page, from 1 to 100. Values over 100 return 400. The default is 20.',
		),
	status: z
		.array(
			z.enum([
				'DRAFT',
				'SCHEDULED',
				'PROCESSING',
				'ACTIVE',
				'EXPIRED',
				'FAILED',
				'CANCELLED',
				'DELETED',
			]),
		)
		.min(1)
		.optional()
		.describe(
			'Return only campaigns with these statuses. Repeat the parameter for several, for example `status=ACTIVE&status=SCHEDULED`. If omitted, every status except `DELETED` is returned.',
		),
	name: z
		.string()
		.max(255)
		.optional()
		.describe(
			'Case-insensitive part of the campaign name, for example `double`. Applied before paging, so `total_elements` counts only matches.',
		),
	sort: z
		.enum(['NAME', 'STATUS', 'START_AT', 'END_AT'])
		.optional()
		.describe(
			'Field to sort by. Campaigns without a value for it come last. Ties are broken by newest `id` first. The default is START_AT.',
		),
	order: z
		.enum(['ASC', 'DESC'])
		.optional()
		.describe(
			'Sort direction for `sort`: `ASC` or `DESC`. The default is DESC.',
		),
});
const loyaltyCampaignsGetLimitedInput = z.strictObject({
	campaign_id: segment.describe(
		'The campaign ID from List points campaigns, for example `1583`.',
	),
});
const loyaltyRewardsListInput = z.strictObject({
	is_offline: z
		.string()
		.optional()
		.describe(
			'By default, all redemption options will be returned. If set to `true`, only offline redemption options will be returned.',
		),
	customer_email: z
		.string()
		.optional()
		.describe(
			"The customer's email address. Use this param to fetch only the redemptions a specific customer is qualified for.",
		),
	customer_id: identifier
		.optional()
		.describe(
			'The identifier used to uniquely identify the customer in your system.',
		),
	phone_number: z
		.string()
		.optional()
		.describe(
			"The customer's phone number in E.164 format, for example `+14155552671`. Must be an exact match. Use it to fetch only the redemption options this customer qualifies for. A number that doesn't match a customer, or can't be read as a phone number, returns `404`.",
		),
	discount_type: z
		.string()
		.optional()
		.describe(
			'By default, all redemption options will be returned. If a value is passed, only redemption options of that discount type will be returned.',
		),
});
const loyaltyRewardsListIssuedInput = z
	.strictObject({
		discount_type: z
			.array(z.enum(['fixed_amount', 'percentage', 'generic_fixed_amount']))
			.min(1)
			.optional()
			.describe(
				'The coupon types to return, comma-separated. Required on the first request; omit it when you pass `page_info`. Requests without either return 400.',
			),
		expiration_days: z
			.number()
			.int()
			.optional()
			.describe(
				'Filters coupons expiring within the specified number of days. Only available for Shopify.',
			),
		used: z
			.boolean()
			.optional()
			.describe(
				'`true` returns only used coupons, `false` only unused ones. Omit it to return both. Must be `true` or `false` (`1`/`0` return 400).',
			),
		page_info: z
			.string()
			.optional()
			.describe(
				'The `pagination.next_page_info` cursor from the previous response. Send it on its own: the cursor already carries your filters, and combining it with other filters returns 400.',
			),
		per_page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe(
				'Number of records per page: a whole number of 1 or more. Defaults to 20. Values above 500 are capped at 500. A value of 0, a negative number or a non-whole number returns 400.',
			),
		customer_email: z
			.string()
			.optional()
			.describe(
				"Use to filter only for the rewards relevant for this customer's Email",
			),
	})
	.refine(
		(v) => (v.discount_type === undefined) !== (v.page_info === undefined),
		{
			path: ['discount_type'],
			message:
				'Give discount_type for the first page, or page_info for the next one',
		},
	);
const loyaltyRewardsUploadCodesInput = z.strictObject({
	body: z.strictObject({
		redemption_option_id: identifier.describe(
			'This is the `id` param returned by the Fetch Active Redemptions endpoint.',
		),
		codes: z
			.string()
			.min(1)
			.describe('Up to 10,000 comma-separated coupon codes.'),
	}),
});
const loyaltyRewardsFindCodeInput = z
	.strictObject({
		third_party_id: identifier
			.optional()
			.describe(
				"The third-party unique identifier. **Required** if you're not passing a `code`!",
			),
		code: z
			.string()
			.optional()
			.describe(
				"The discount code. **Required** if you're not passing a `third_party_id`!",
			),
	})
	.refine(oneShopper(['code', 'third_party_id']), {
		path: ['code'],
		message: 'Give code or third_party_id',
	});
const loyaltyRewardsRedeemInput = z.strictObject({
	body: z
		.strictObject({
			customer_email: z
				.string()
				.optional()
				.describe(
					'The email address of the customer redeeming points. Only required if no `phone_number` or `pos_account_id` is passed.',
				),
			pos_account_id: identifier
				.optional()
				.describe(
					'The identifier used to uniquely identify the customer in your POS system. This is only required if no `customer_email` attribute or `phone_number` attribute is passed.',
				),
			phone_number: z
				.string()
				.optional()
				.describe(
					"The customer's phone number in E.164 format. e.g +14155552671. Must be an exact match. Only required if no `customer_email` or `pos_account_id` is passed.",
				),
			customer_id: identifier
				.optional()
				.describe(
					'The identifier used to uniquely identify the customer in your system. Required if no customer_email, pos_account_id or phone_number is passed.',
				),
			redemption_option_id: identifier.describe(
				'The unique identifier of the redemption option being redeemed.',
			),
			delay_points_deduction: z
				.boolean()
				.optional()
				.describe(
					"`true` deducts the points when an order that uses the coupon code is received, instead of at redemption. The balance is checked at redemption, but the points aren't held: if the customer spends them before using the code, Yotpo tries to delete the unused coupon (on custom platforms, only if a coupon cancellation URL is set).",
				),
			currency: z
				.string()
				.optional()
				.describe(
					"The currency used (e.g. 'USD.') This is required if you're using multi currency. If nothing is passed, it will default to your base currency.",
				),
			points_to_redeem: z
				.number()
				.int()
				.optional()
				.describe(
					'Number of points to be redeemed in this transaction. This is required for generic variable redemption. If nothing is passed, error message will be returned.',
				),
		})
		.refine(
			oneShopper([
				'customer_email',
				'customer_id',
				'pos_account_id',
				'phone_number',
			]),
			{
				path: ['customer_email'],
				message:
					'Give customer_email, customer_id, pos_account_id or phone_number',
			},
		),
});
const loyaltyRewardsApproveCancellationInput = z.strictObject({
	point_redemption_id: segment.describe(
		'The ID of the redemption received via the Redemption Cancellation Request webhook.',
	),
	body: z.strictObject({
		reward_text: z
			.string()
			.min(1)
			.describe(
				'The discount code associated with the Redemption Cancellation Request webhook. This is the code that was invalidated.',
			),
	}),
});
const loyaltyRewardsMarkUsedInput = z.strictObject({
	body: z.strictObject({
		id: identifier.describe(
			"The redemption's ID: `id` from Retrieve Reward Instances.",
		),
		code: z
			.string()
			.min(1)
			.describe(
				"The redemption's coupon code: `reward_text` from Retrieve Reward Instances. Must match the redemption.",
			),
		customer_id: identifier.describe(
			"The customer's Yotpo Loyalty ID: `customer_id` from Retrieve Reward Instances. This is not the customer's ID in your ecommerce platform.",
		),
		delete_code: z
			.boolean()
			.describe(
				"`true` to also delete the coupon in your ecommerce platform, so it can't be used at checkout. The default is false.",
			),
	}),
});
const loyaltyRewardsGetProductPointsInput = z.strictObject({
	product_id: identifier.describe(
		"The product's ID in your ecommerce platform.",
	),
	price_in_cents: z
		.number()
		.int()
		.describe(
			'The price to calculate points for, in cents of the store currency.',
		),
});
const loyaltyRewardsGetVariantPointsInput = z.strictObject({
	body: z.strictObject({
		product_potential_points: z
			.strictObject({
				variants: z
					.array(
						z.strictObject({
							id: identifier.describe('Variant ID.'),
							price: z.number().int().describe('Price in cents.'),
						}),
					)
					.describe('Product variants with id and price (in cents).'),
				product_id: identifier.describe('The product ID.'),
				collection_ids: z
					.array(identifier)
					.optional()
					.describe('Collection IDs.'),
				product_tags: z.array(z.string()).optional().describe('Product tags.'),
				order_tags: z
					.array(z.string())
					.optional()
					.describe(
						'Order tags to evaluate against order-tag include/exclude rules.',
					),
				product_type: z.string().optional().describe('Product type.'),
				ignore_tags_restrictions: z
					.boolean()
					.optional()
					.describe(
						'Whether to ignore tag restrictions. The default is false.',
					),
			})
			.describe('The product to calculate points for.'),
	}),
});
const loyaltyTiersListInput = z.strictObject({});
const loyaltyTiersGetProgramInput = z.strictObject({});
const loyaltyTiersGetProgramStatusInput = z.strictObject({});
const loyaltyTiersAssignInput = z.strictObject({
	customer_id: segment.describe(
		'The Yotpo customer ID. This is not the customer ID from your store platform (e.g. Shopify). Get it from the `yotpo_customer_id` field returned by Fetch Customer Details.',
	),
	body: z.strictObject({
		tier_id: identifier.describe(
			'The ID of the tier to assign the customer to. Get tier IDs from Get VIP Tiers Program.',
		),
		planned_end_at: z
			.union([moment, z.null()])
			.describe('When it ends, or null for no end.'),
		rewards_policy: z
			.enum(['AWARD_ENTRY_REWARDS', 'IGNORE_ENTRY_REWARDS'])
			.describe(
				"Whether to grant the tier's entry rewards. `AWARD_ENTRY_REWARDS` grants them; `IGNORE_ENTRY_REWARDS` assigns the tier without granting them.",
			),
	}),
});
const referralsListProgramsInput = z.strictObject({});
const referralsGetLinkInput = z.strictObject({
	body: z.strictObject({
		email: z
			.string()
			.min(1)
			.describe(
				'The email address of the referring customer who needs the referral link.',
			),
		first_name: z
			.string()
			.optional()
			.describe(
				"Associates a first name with their Loyalty account. Important to include if you'd like to include first name in any marketing material",
			),
		last_name: z
			.string()
			.optional()
			.describe(
				"Associates a last name with their Loyalty account. Important to include if you'd like to include first name in any marketing material",
			),
	}),
});
const referralsSendInvitesInput = z.strictObject({
	body: z
		.strictObject({
			email: z
				.string()
				.optional()
				.describe(
					"The referrer's email address. Required if no `customer_id` is passed.",
				),
			customer_id: identifier
				.optional()
				.describe(
					'The identifier used to uniquely identify the referring customer in your system. Required if no customer_email is passed.',
				),
			emails: z
				.union([z.string(), z.array(z.string())])
				.describe(
					'The addresses to send the referral link to: a comma-separated string, or a JSON array of strings.',
				),
		})
		.refine(oneShopper(['email', 'customer_id']), {
			path: ['email'],
			message: 'Give email or customer_id',
		}),
});
const loyaltyPrivacyCheckInput = z.strictObject({
	email: email.describe(
		'The email address of the user you want to retrieve data about.',
	),
});
const loyaltyPrivacyEmailShopperDataInput = z.strictObject({
	email: email.describe(
		'The email address of the user you want to retrieve data about.',
	),
});
const loyaltyPrivacyAnonymizeShopperInput = z.strictObject({
	body: z.strictObject({
		email: z
			.string()
			.min(1)
			.describe(
				'The email address of the end-user requesting the data deletion.',
			),
		all_stores: z
			.boolean()
			.describe(
				"If `true`, anonymizes the customer in every store of your Yotpo organization, not only this store's group. The customer must exist in the calling store. The data is anonymized, not deleted, and this can't be undone.",
			),
	}),
});
export const yotpoEndpointInputSchemas: {
	'products.list': typeof productsListInput;
	'products.get': typeof productsGetInput;
	'products.create': typeof productsCreateInput;
	'products.update': typeof productsUpdateInput;
	'variants.list': typeof variantsListInput;
	'variants.get': typeof variantsGetInput;
	'variants.create': typeof variantsCreateInput;
	'variants.update': typeof variantsUpdateInput;
	'collections.list': typeof collectionsListInput;
	'collections.listForProduct': typeof collectionsListForProductInput;
	'collections.listProducts': typeof collectionsListProductsInput;
	'collections.create': typeof collectionsCreateInput;
	'collections.update': typeof collectionsUpdateInput;
	'collections.addProduct': typeof collectionsAddProductInput;
	'collections.removeProduct': typeof collectionsRemoveProductInput;
	'orders.list': typeof ordersListInput;
	'orders.get': typeof ordersGetInput;
	'orders.create': typeof ordersCreateInput;
	'orders.update': typeof ordersUpdateInput;
	'orders.record': typeof ordersRecordInput;
	'fulfillments.list': typeof fulfillmentsListInput;
	'fulfillments.get': typeof fulfillmentsGetInput;
	'fulfillments.create': typeof fulfillmentsCreateInput;
	'fulfillments.update': typeof fulfillmentsUpdateInput;
	'customers.list': typeof customersListInput;
	'customers.save': typeof customersSaveInput;
	'segments.list': typeof segmentsListInput;
	'segments.get': typeof segmentsGetInput;
	'reviews.list': typeof reviewsListInput;
	'reviews.get': typeof reviewsGetInput;
	'reviews.listForUser': typeof reviewsListForUserInput;
	'reviews.create': typeof reviewsCreateInput;
	'reviews.addImages': typeof reviewsAddImagesInput;
	'reviews.getMetadata': typeof reviewsGetMetadataInput;
	'reviews.addMetadata': typeof reviewsAddMetadataInput;
	'reviews.updateMetadata': typeof reviewsUpdateMetadataInput;
	'reviews.setIncentivized': typeof reviewsSetIncentivizedInput;
	'reviews.getFilterValues': typeof reviewsGetFilterValuesInput;
	'reviews.getSummary': typeof reviewsGetSummaryInput;
	'reviews.getMetrics': typeof reviewsGetMetricsInput;
	'reviews.listOpportunities': typeof reviewsListOpportunitiesInput;
	'reviews.markOpportunity': typeof reviewsMarkOpportunityInput;
	'storefront.listProductReviews': typeof storefrontListProductReviewsInput;
	'storefront.searchProductReviews': typeof storefrontSearchProductReviewsInput;
	'storefront.listStoreReviews': typeof storefrontListStoreReviewsInput;
	'storefront.searchStoreReviews': typeof storefrontSearchStoreReviewsInput;
	'storefront.listTopProductReviews': typeof storefrontListTopProductReviewsInput;
	'storefront.listTopStoreReviews': typeof storefrontListTopStoreReviewsInput;
	'storefront.listRatings': typeof storefrontListRatingsInput;
	'storefront.getProductRating': typeof storefrontGetProductRatingInput;
	'storefront.getStarDistribution': typeof storefrontGetStarDistributionInput;
	'storefront.getProductData': typeof storefrontGetProductDataInput;
	'storefront.getProductFilters': typeof storefrontGetProductFiltersInput;
	'storefront.listTopics': typeof storefrontListTopicsInput;
	'storefront.listReviewMedia': typeof storefrontListReviewMediaInput;
	'storefront.makeRichSnippet': typeof storefrontMakeRichSnippetInput;
	'storefront.getReviewMarkup': typeof storefrontGetReviewMarkupInput;
	'storefront.listPromotedProducts': typeof storefrontListPromotedProductsInput;
	'storefront.listPromotedForProduct': typeof storefrontListPromotedForProductInput;
	'storefront.listGalleryMedia': typeof storefrontListGalleryMediaInput;
	'storefront.getGalleryItem': typeof storefrontGetGalleryItemInput;
	'questions.list': typeof questionsListInput;
	'questions.listForProduct': typeof questionsListForProductInput;
	'questions.count': typeof questionsCountInput;
	'questions.listAnswered': typeof questionsListAnsweredInput;
	'questions.create': typeof questionsCreateInput;
	'questions.createAndEmail': typeof questionsCreateAndEmailInput;
	'questions.answer': typeof questionsAnswerInput;
	'questions.archive': typeof questionsArchiveInput;
	'media.list': typeof mediaListInput;
	'media.listAlbums': typeof mediaListAlbumsInput;
	'media.listForAlbum': typeof mediaListForAlbumInput;
	'media.listForProduct': typeof mediaListForProductInput;
	'media.importImages': typeof mediaImportImagesInput;
	'media.importVideos': typeof mediaImportVideosInput;
	'media.listVideoErrors': typeof mediaListVideoErrorsInput;
	'coupons.list': typeof couponsListInput;
	'coupons.upload': typeof couponsUploadInput;
	'coupons.deleteAll': typeof couponsDeleteAllInput;
	'emails.unsubscribe': typeof emailsUnsubscribeInput;
	'emails.resubscribe': typeof emailsResubscribeInput;
	'reviewPages.getUrl': typeof reviewPagesGetUrlInput;
	'reviewPages.checkSubdomain': typeof reviewPagesCheckSubdomainInput;
	'syndication.listRetailers': typeof syndicationListRetailersInput;
	'privacy.check': typeof privacyCheckInput;
	'privacy.emailShopperData': typeof privacyEmailShopperDataInput;
	'privacy.eraseShopper': typeof privacyEraseShopperInput;
	'webhookTargets.list': typeof webhookTargetsListInput;
	'webhookTargets.get': typeof webhookTargetsGetInput;
	'webhookTargets.create': typeof webhookTargetsCreateInput;
	'webhookTargets.update': typeof webhookTargetsUpdateInput;
	'webhookTargets.delete': typeof webhookTargetsDeleteInput;
	'webhookFilters.list': typeof webhookFiltersListInput;
	'webhookFilters.get': typeof webhookFiltersGetInput;
	'webhookFilters.create': typeof webhookFiltersCreateInput;
	'webhookFilters.update': typeof webhookFiltersUpdateInput;
	'webhookFilters.delete': typeof webhookFiltersDeleteInput;
	'webhookSubscriptions.list': typeof webhookSubscriptionsListInput;
	'webhookSubscriptions.get': typeof webhookSubscriptionsGetInput;
	'webhookSubscriptions.create': typeof webhookSubscriptionsCreateInput;
	'webhookSubscriptions.update': typeof webhookSubscriptionsUpdateInput;
	'webhookSubscriptions.delete': typeof webhookSubscriptionsDeleteInput;
	'loyaltyCustomers.get': typeof loyaltyCustomersGetInput;
	'loyaltyCustomers.listRecent': typeof loyaltyCustomersListRecentInput;
	'loyaltyCustomers.save': typeof loyaltyCustomersSaveInput;
	'loyaltyCustomers.setBirthday': typeof loyaltyCustomersSetBirthdayInput;
	'loyaltyCustomers.getAnniversary': typeof loyaltyCustomersGetAnniversaryInput;
	'loyaltyCustomers.setAnniversary': typeof loyaltyCustomersSetAnniversaryInput;
	'loyaltyCustomers.deleteAnniversary': typeof loyaltyCustomersDeleteAnniversaryInput;
	'loyaltyCustomers.listTags': typeof loyaltyCustomersListTagsInput;
	'loyaltyCustomers.addTags': typeof loyaltyCustomersAddTagsInput;
	'loyaltyCustomers.removeTags': typeof loyaltyCustomersRemoveTagsInput;
	'loyaltyPoints.adjust': typeof loyaltyPointsAdjustInput;
	'loyaltyPoints.recordAction': typeof loyaltyPointsRecordActionInput;
	'loyaltyPoints.endActionTier': typeof loyaltyPointsEndActionTierInput;
	'loyaltyOrders.create': typeof loyaltyOrdersCreateInput;
	'loyaltyOrders.refund': typeof loyaltyOrdersRefundInput;
	'loyaltyCampaigns.list': typeof loyaltyCampaignsListInput;
	'loyaltyCampaigns.listLimited': typeof loyaltyCampaignsListLimitedInput;
	'loyaltyCampaigns.getLimited': typeof loyaltyCampaignsGetLimitedInput;
	'loyaltyRewards.list': typeof loyaltyRewardsListInput;
	'loyaltyRewards.listIssued': typeof loyaltyRewardsListIssuedInput;
	'loyaltyRewards.uploadCodes': typeof loyaltyRewardsUploadCodesInput;
	'loyaltyRewards.findCode': typeof loyaltyRewardsFindCodeInput;
	'loyaltyRewards.redeem': typeof loyaltyRewardsRedeemInput;
	'loyaltyRewards.approveCancellation': typeof loyaltyRewardsApproveCancellationInput;
	'loyaltyRewards.markUsed': typeof loyaltyRewardsMarkUsedInput;
	'loyaltyRewards.getProductPoints': typeof loyaltyRewardsGetProductPointsInput;
	'loyaltyRewards.getVariantPoints': typeof loyaltyRewardsGetVariantPointsInput;
	'loyaltyTiers.list': typeof loyaltyTiersListInput;
	'loyaltyTiers.getProgram': typeof loyaltyTiersGetProgramInput;
	'loyaltyTiers.getProgramStatus': typeof loyaltyTiersGetProgramStatusInput;
	'loyaltyTiers.assign': typeof loyaltyTiersAssignInput;
	'referrals.listPrograms': typeof referralsListProgramsInput;
	'referrals.getLink': typeof referralsGetLinkInput;
	'referrals.sendInvites': typeof referralsSendInvitesInput;
	'loyaltyPrivacy.check': typeof loyaltyPrivacyCheckInput;
	'loyaltyPrivacy.emailShopperData': typeof loyaltyPrivacyEmailShopperDataInput;
	'loyaltyPrivacy.anonymizeShopper': typeof loyaltyPrivacyAnonymizeShopperInput;
} = {
	'products.list': productsListInput,
	'products.get': productsGetInput,
	'products.create': productsCreateInput,
	'products.update': productsUpdateInput,
	'variants.list': variantsListInput,
	'variants.get': variantsGetInput,
	'variants.create': variantsCreateInput,
	'variants.update': variantsUpdateInput,
	'collections.list': collectionsListInput,
	'collections.listForProduct': collectionsListForProductInput,
	'collections.listProducts': collectionsListProductsInput,
	'collections.create': collectionsCreateInput,
	'collections.update': collectionsUpdateInput,
	'collections.addProduct': collectionsAddProductInput,
	'collections.removeProduct': collectionsRemoveProductInput,
	'orders.list': ordersListInput,
	'orders.get': ordersGetInput,
	'orders.create': ordersCreateInput,
	'orders.update': ordersUpdateInput,
	'orders.record': ordersRecordInput,
	'fulfillments.list': fulfillmentsListInput,
	'fulfillments.get': fulfillmentsGetInput,
	'fulfillments.create': fulfillmentsCreateInput,
	'fulfillments.update': fulfillmentsUpdateInput,
	'customers.list': customersListInput,
	'customers.save': customersSaveInput,
	'segments.list': segmentsListInput,
	'segments.get': segmentsGetInput,
	'reviews.list': reviewsListInput,
	'reviews.get': reviewsGetInput,
	'reviews.listForUser': reviewsListForUserInput,
	'reviews.create': reviewsCreateInput,
	'reviews.addImages': reviewsAddImagesInput,
	'reviews.getMetadata': reviewsGetMetadataInput,
	'reviews.addMetadata': reviewsAddMetadataInput,
	'reviews.updateMetadata': reviewsUpdateMetadataInput,
	'reviews.setIncentivized': reviewsSetIncentivizedInput,
	'reviews.getFilterValues': reviewsGetFilterValuesInput,
	'reviews.getSummary': reviewsGetSummaryInput,
	'reviews.getMetrics': reviewsGetMetricsInput,
	'reviews.listOpportunities': reviewsListOpportunitiesInput,
	'reviews.markOpportunity': reviewsMarkOpportunityInput,
	'storefront.listProductReviews': storefrontListProductReviewsInput,
	'storefront.searchProductReviews': storefrontSearchProductReviewsInput,
	'storefront.listStoreReviews': storefrontListStoreReviewsInput,
	'storefront.searchStoreReviews': storefrontSearchStoreReviewsInput,
	'storefront.listTopProductReviews': storefrontListTopProductReviewsInput,
	'storefront.listTopStoreReviews': storefrontListTopStoreReviewsInput,
	'storefront.listRatings': storefrontListRatingsInput,
	'storefront.getProductRating': storefrontGetProductRatingInput,
	'storefront.getStarDistribution': storefrontGetStarDistributionInput,
	'storefront.getProductData': storefrontGetProductDataInput,
	'storefront.getProductFilters': storefrontGetProductFiltersInput,
	'storefront.listTopics': storefrontListTopicsInput,
	'storefront.listReviewMedia': storefrontListReviewMediaInput,
	'storefront.makeRichSnippet': storefrontMakeRichSnippetInput,
	'storefront.getReviewMarkup': storefrontGetReviewMarkupInput,
	'storefront.listPromotedProducts': storefrontListPromotedProductsInput,
	'storefront.listPromotedForProduct': storefrontListPromotedForProductInput,
	'storefront.listGalleryMedia': storefrontListGalleryMediaInput,
	'storefront.getGalleryItem': storefrontGetGalleryItemInput,
	'questions.list': questionsListInput,
	'questions.listForProduct': questionsListForProductInput,
	'questions.count': questionsCountInput,
	'questions.listAnswered': questionsListAnsweredInput,
	'questions.create': questionsCreateInput,
	'questions.createAndEmail': questionsCreateAndEmailInput,
	'questions.answer': questionsAnswerInput,
	'questions.archive': questionsArchiveInput,
	'media.list': mediaListInput,
	'media.listAlbums': mediaListAlbumsInput,
	'media.listForAlbum': mediaListForAlbumInput,
	'media.listForProduct': mediaListForProductInput,
	'media.importImages': mediaImportImagesInput,
	'media.importVideos': mediaImportVideosInput,
	'media.listVideoErrors': mediaListVideoErrorsInput,
	'coupons.list': couponsListInput,
	'coupons.upload': couponsUploadInput,
	'coupons.deleteAll': couponsDeleteAllInput,
	'emails.unsubscribe': emailsUnsubscribeInput,
	'emails.resubscribe': emailsResubscribeInput,
	'reviewPages.getUrl': reviewPagesGetUrlInput,
	'reviewPages.checkSubdomain': reviewPagesCheckSubdomainInput,
	'syndication.listRetailers': syndicationListRetailersInput,
	'privacy.check': privacyCheckInput,
	'privacy.emailShopperData': privacyEmailShopperDataInput,
	'privacy.eraseShopper': privacyEraseShopperInput,
	'webhookTargets.list': webhookTargetsListInput,
	'webhookTargets.get': webhookTargetsGetInput,
	'webhookTargets.create': webhookTargetsCreateInput,
	'webhookTargets.update': webhookTargetsUpdateInput,
	'webhookTargets.delete': webhookTargetsDeleteInput,
	'webhookFilters.list': webhookFiltersListInput,
	'webhookFilters.get': webhookFiltersGetInput,
	'webhookFilters.create': webhookFiltersCreateInput,
	'webhookFilters.update': webhookFiltersUpdateInput,
	'webhookFilters.delete': webhookFiltersDeleteInput,
	'webhookSubscriptions.list': webhookSubscriptionsListInput,
	'webhookSubscriptions.get': webhookSubscriptionsGetInput,
	'webhookSubscriptions.create': webhookSubscriptionsCreateInput,
	'webhookSubscriptions.update': webhookSubscriptionsUpdateInput,
	'webhookSubscriptions.delete': webhookSubscriptionsDeleteInput,
	'loyaltyCustomers.get': loyaltyCustomersGetInput,
	'loyaltyCustomers.listRecent': loyaltyCustomersListRecentInput,
	'loyaltyCustomers.save': loyaltyCustomersSaveInput,
	'loyaltyCustomers.setBirthday': loyaltyCustomersSetBirthdayInput,
	'loyaltyCustomers.getAnniversary': loyaltyCustomersGetAnniversaryInput,
	'loyaltyCustomers.setAnniversary': loyaltyCustomersSetAnniversaryInput,
	'loyaltyCustomers.deleteAnniversary': loyaltyCustomersDeleteAnniversaryInput,
	'loyaltyCustomers.listTags': loyaltyCustomersListTagsInput,
	'loyaltyCustomers.addTags': loyaltyCustomersAddTagsInput,
	'loyaltyCustomers.removeTags': loyaltyCustomersRemoveTagsInput,
	'loyaltyPoints.adjust': loyaltyPointsAdjustInput,
	'loyaltyPoints.recordAction': loyaltyPointsRecordActionInput,
	'loyaltyPoints.endActionTier': loyaltyPointsEndActionTierInput,
	'loyaltyOrders.create': loyaltyOrdersCreateInput,
	'loyaltyOrders.refund': loyaltyOrdersRefundInput,
	'loyaltyCampaigns.list': loyaltyCampaignsListInput,
	'loyaltyCampaigns.listLimited': loyaltyCampaignsListLimitedInput,
	'loyaltyCampaigns.getLimited': loyaltyCampaignsGetLimitedInput,
	'loyaltyRewards.list': loyaltyRewardsListInput,
	'loyaltyRewards.listIssued': loyaltyRewardsListIssuedInput,
	'loyaltyRewards.uploadCodes': loyaltyRewardsUploadCodesInput,
	'loyaltyRewards.findCode': loyaltyRewardsFindCodeInput,
	'loyaltyRewards.redeem': loyaltyRewardsRedeemInput,
	'loyaltyRewards.approveCancellation': loyaltyRewardsApproveCancellationInput,
	'loyaltyRewards.markUsed': loyaltyRewardsMarkUsedInput,
	'loyaltyRewards.getProductPoints': loyaltyRewardsGetProductPointsInput,
	'loyaltyRewards.getVariantPoints': loyaltyRewardsGetVariantPointsInput,
	'loyaltyTiers.list': loyaltyTiersListInput,
	'loyaltyTiers.getProgram': loyaltyTiersGetProgramInput,
	'loyaltyTiers.getProgramStatus': loyaltyTiersGetProgramStatusInput,
	'loyaltyTiers.assign': loyaltyTiersAssignInput,
	'referrals.listPrograms': referralsListProgramsInput,
	'referrals.getLink': referralsGetLinkInput,
	'referrals.sendInvites': referralsSendInvitesInput,
	'loyaltyPrivacy.check': loyaltyPrivacyCheckInput,
	'loyaltyPrivacy.emailShopperData': loyaltyPrivacyEmailShopperDataInput,
	'loyaltyPrivacy.anonymizeShopper': loyaltyPrivacyAnonymizeShopperInput,
};
const productsListOutput = z.looseObject({
	products: z.array(
		z.looseObject({
			yotpo_id: reference.nullish(),
			external_id: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			url: z.string().nullish(),
			is_valid_url_format: z.boolean().nullish(),
			image_url: z.string().nullish(),
			price: numeric.nullish(),
			compare_at_price: numeric.nullish(),
			currency: z.string().nullish(),
			inventory_quantity: numeric.nullish(),
			is_discontinued: z.boolean().nullish(),
			group_name: z.string().nullish(),
			brand: z.string().nullish(),
			sku: z.string().nullish(),
			mpn: z.string().nullish(),
			gtins: z
				.array(
					z.looseObject({
						declared_type: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			custom_properties: z
				.looseObject({
					is_blocklisted: z.boolean().nullish(),
					review_form_tag: z.string().nullish(),
				})
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			store_id: reference.nullish(),
			group_id: reference.nullish(),
			handle: z.string().nullish(),
		}),
	),
	pagination: z.looseObject({ next_page_info: z.string().nullish() }).nullish(),
});
const productsGetOutput = z.looseObject({
	product: z
		.looseObject({
			yotpo_id: reference.nullish(),
			external_id: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			url: z.string().nullish(),
			is_valid_url_format: z.boolean().nullish(),
			image_url: z.string().nullish(),
			price: numeric.nullish(),
			compare_at_price: numeric.nullish(),
			currency: z.string().nullish(),
			inventory_quantity: numeric.nullish(),
			is_discontinued: z.boolean().nullish(),
			group_name: z.string().nullish(),
			brand: z.string().nullish(),
			sku: z.string().nullish(),
			mpn: z.string().nullish(),
			gtins: z
				.array(
					z.looseObject({
						declared_type: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			custom_properties: z
				.looseObject({
					is_blocklisted: z.boolean().nullish(),
					review_form_tag: z.string().nullish(),
				})
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			store_id: reference.nullish(),
			group_id: reference.nullish(),
			handle: z.string().nullish(),
		})
		.nullish(),
});
const productsCreateOutput = z.looseObject({
	product: z.looseObject({ yotpo_id: reference.nullish() }).nullish(),
});
const productsUpdateOutput = z.null();
const variantsListOutput = z.looseObject({
	variants: z.array(
		z.looseObject({
			yotpo_id: reference.nullish(),
			external_id: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			url: z.string().nullish(),
			is_valid_url_format: z.boolean().nullish(),
			image_url: z.string().nullish(),
			price: numeric.nullish(),
			compare_at_price: numeric.nullish(),
			currency: z.string().nullish(),
			inventory_quantity: numeric.nullish(),
			is_discontinued: z.boolean().nullish(),
			sku: z.string().nullish(),
			gtins: z
				.array(
					z.looseObject({
						declared_type: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			options: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			yotpo_product_id: reference.nullish(),
		}),
	),
	pagination: z.looseObject({ next_page_info: z.string().nullish() }).nullish(),
});
const variantsGetOutput = z.looseObject({
	variant: z
		.looseObject({
			yotpo_id: reference.nullish(),
			external_id: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			url: z.string().nullish(),
			is_valid_url_format: z.boolean().nullish(),
			image_url: z.string().nullish(),
			price: numeric.nullish(),
			compare_at_price: numeric.nullish(),
			currency: z.string().nullish(),
			inventory_quantity: numeric.nullish(),
			is_discontinued: z.boolean().nullish(),
			sku: z.string().nullish(),
			gtins: z
				.array(
					z.looseObject({
						declared_type: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			options: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			yotpo_product_id: reference.nullish(),
		})
		.nullish(),
});
const variantsCreateOutput = z.looseObject({
	variant: z.looseObject({ yotpo_id: reference.nullish() }).nullish(),
});
const variantsUpdateOutput = z.null();
const collectionsListOutput = z.looseObject({
	collections: z.array(
		z.looseObject({
			yotpo_id: reference.nullish(),
			external_id: reference.nullish(),
			name: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	pagination: z.looseObject({ next_page_info: z.string().nullish() }).nullish(),
});
const collectionsListForProductOutput = z.looseObject({
	collections: z.array(
		z.looseObject({
			yotpo_id: reference.nullish(),
			external_id: reference.nullish(),
			name: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	pagination: z.looseObject({ next_page_info: z.string().nullish() }).nullish(),
});
const collectionsListProductsOutput = z.looseObject({
	products: z.array(
		z.looseObject({
			yotpo_id: reference.nullish(),
			external_id: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			status: z.string().nullish(),
			url: z.string().nullish(),
			is_valid_url_format: z.boolean().nullish(),
			image_url: z.string().nullish(),
			price: numeric.nullish(),
			compare_at_price: numeric.nullish(),
			currency: z.string().nullish(),
			inventory_quantity: numeric.nullish(),
			is_discontinued: z.boolean().nullish(),
			group_name: z.string().nullish(),
			brand: z.string().nullish(),
			sku: z.string().nullish(),
			mpn: z.string().nullish(),
			gtins: z
				.array(
					z.looseObject({
						declared_type: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			custom_properties: z
				.looseObject({
					is_blocklisted: z.boolean().nullish(),
					review_form_tag: z.string().nullish(),
				})
				.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			store_id: reference.nullish(),
			group_id: reference.nullish(),
			handle: z.string().nullish(),
		}),
	),
	pagination: z.looseObject({ next_page_info: z.string().nullish() }).nullish(),
});
const collectionsCreateOutput = z.looseObject({
	collection: z.looseObject({ yotpo_id: reference.nullish() }).nullish(),
});
const collectionsUpdateOutput = z.null();
const collectionsAddProductOutput = z.null();
const collectionsRemoveProductOutput = z.null();
const ordersListOutput = z.looseObject({
	orders: z.array(
		z.looseObject({
			yotpo_id: reference.nullish(),
			external_id: reference.nullish(),
			order_name: z.string().nullish(),
			order_date: z.string().nullish(),
			checkout_token: z.string().nullish(),
			payment_method: z.string().nullish(),
			total_price: numeric.nullish(),
			subtotal_price: numeric.nullish(),
			currency: z.string().nullish(),
			landing_site_url: z.string().nullish(),
			payment_status: z.string().nullish(),
			cancellation: z
				.looseObject({ cancellation_date: z.string().nullish() })
				.nullish(),
			customer: z
				.looseObject({
					external_id: reference.nullish(),
					email: z.string().nullish(),
					phone_number: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					accepts_sms_marketing: z.boolean().nullish(),
					accepts_email_marketing: z.boolean().nullish(),
					custom_properties: z.record(z.string(), z.string()).nullish(),
				})
				.nullish(),
			billing_address: z
				.looseObject({
					address1: z.string().nullish(),
					address2: z.string().nullish(),
					city: z.string().nullish(),
					company: z.string().nullish(),
					state: z.string().nullish(),
					zip: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
					phone_number: z.string().nullish(),
				})
				.nullish(),
			shipping_address: z
				.looseObject({
					address1: z.string().nullish(),
					address2: z.string().nullish(),
					city: z.string().nullish(),
					company: z.string().nullish(),
					state: z.string().nullish(),
					zip: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
					phone_number: z.string().nullish(),
				})
				.nullish(),
			customer_locale: z.string().nullish(),
			custom_properties: z
				.looseObject({
					suppress_review_request: z.string().nullish(),
					coupon_used: z.string().nullish(),
					delivery_type: z.string().nullish(),
					customer_state: z.string().nullish(),
					customer_country: z.string().nullish(),
					customer_address: z.string().nullish(),
					customer_phonenumber: z.string().nullish(),
					custom: z.string().nullish(),
				})
				.nullish(),
			fulfillments: z
				.array(
					z.looseObject({
						fulfillment_date: z.string().nullish(),
						status: z.string().nullish(),
						shipment_info: z
							.looseObject({
								shipment_status: z.string().nullish(),
								tracking_company: z.string().nullish(),
								tracking_url: z.string().nullish(),
								tracking_number: z.string().nullish(),
							})
							.nullish(),
						fulfilled_items: z
							.array(
								z.looseObject({
									external_product_id: reference.nullish(),
									quantity: numeric.nullish(),
								}),
							)
							.nullish(),
						external_id: reference.nullish(),
					}),
				)
				.nullish(),
			line_items: z
				.array(
					z.looseObject({
						product_id: reference.nullish(),
						external_product_id: reference.nullish(),
						quantity: numeric.nullish(),
						total_price: numeric.nullish(),
						subtotal_price: numeric.nullish(),
						coupon_code: z.string().nullish(),
						custom_properties: z
							.looseObject({
								suppress_review_request: z.string().nullish(),
								color: z.string().nullish(),
								size: z.string().nullish(),
								vendor: z.string().nullish(),
								material: z.string().nullish(),
								model: z.string().nullish(),
								coupon_used: z.string().nullish(),
								custom: z.string().nullish(),
							})
							.nullish(),
						yotpo_id: reference.nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			order_number: z.string().nullish(),
			source: z.string().nullish(),
			store_id: reference.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		}),
	),
	pagination: z.looseObject({ next_page_info: z.string().nullish() }).nullish(),
});
const ordersGetOutput = z.looseObject({
	order: z
		.looseObject({
			yotpo_id: reference.nullish(),
			external_id: reference.nullish(),
			order_name: z.string().nullish(),
			order_date: z.string().nullish(),
			checkout_token: z.string().nullish(),
			payment_method: z.string().nullish(),
			total_price: numeric.nullish(),
			subtotal_price: numeric.nullish(),
			currency: z.string().nullish(),
			landing_site_url: z.string().nullish(),
			payment_status: z.string().nullish(),
			cancellation: z
				.looseObject({ cancellation_date: z.string().nullish() })
				.nullish(),
			customer: z
				.looseObject({
					external_id: reference.nullish(),
					email: z.string().nullish(),
					phone_number: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					accepts_sms_marketing: z.boolean().nullish(),
					accepts_email_marketing: z.boolean().nullish(),
					custom_properties: z.record(z.string(), z.string()).nullish(),
				})
				.nullish(),
			billing_address: z
				.looseObject({
					address1: z.string().nullish(),
					address2: z.string().nullish(),
					city: z.string().nullish(),
					company: z.string().nullish(),
					state: z.string().nullish(),
					zip: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
					phone_number: z.string().nullish(),
				})
				.nullish(),
			shipping_address: z
				.looseObject({
					address1: z.string().nullish(),
					address2: z.string().nullish(),
					city: z.string().nullish(),
					company: z.string().nullish(),
					state: z.string().nullish(),
					zip: z.string().nullish(),
					province_code: z.string().nullish(),
					country_code: z.string().nullish(),
					phone_number: z.string().nullish(),
				})
				.nullish(),
			customer_locale: z.string().nullish(),
			custom_properties: z
				.looseObject({
					suppress_review_request: z.string().nullish(),
					coupon_used: z.string().nullish(),
					delivery_type: z.string().nullish(),
					customer_state: z.string().nullish(),
					customer_country: z.string().nullish(),
					customer_address: z.string().nullish(),
					customer_phonenumber: z.string().nullish(),
					custom: z.string().nullish(),
				})
				.nullish(),
			fulfillments: z
				.array(
					z.looseObject({
						fulfillment_date: z.string().nullish(),
						status: z.string().nullish(),
						shipment_info: z
							.looseObject({
								shipment_status: z.string().nullish(),
								tracking_company: z.string().nullish(),
								tracking_url: z.string().nullish(),
								tracking_number: z.string().nullish(),
							})
							.nullish(),
						fulfilled_items: z
							.array(
								z.looseObject({
									external_product_id: reference.nullish(),
									quantity: numeric.nullish(),
								}),
							)
							.nullish(),
						external_id: reference.nullish(),
					}),
				)
				.nullish(),
			line_items: z
				.array(
					z.looseObject({
						product_id: reference.nullish(),
						external_product_id: reference.nullish(),
						quantity: numeric.nullish(),
						total_price: numeric.nullish(),
						subtotal_price: numeric.nullish(),
						coupon_code: z.string().nullish(),
						custom_properties: z
							.looseObject({
								suppress_review_request: z.string().nullish(),
								color: z.string().nullish(),
								size: z.string().nullish(),
								vendor: z.string().nullish(),
								material: z.string().nullish(),
								model: z.string().nullish(),
								coupon_used: z.string().nullish(),
								custom: z.string().nullish(),
							})
							.nullish(),
						yotpo_id: reference.nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
					}),
				)
				.nullish(),
			order_number: z.string().nullish(),
			source: z.string().nullish(),
			store_id: reference.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
		})
		.nullish(),
});
const ordersCreateOutput = z.looseObject({
	order: z.looseObject({ yotpo_id: reference.nullish() }).nullish(),
});
const ordersUpdateOutput = z.null();
const ordersRecordOutput = z.null();
const fulfillmentsListOutput = z.looseObject({
	fulfillments: z.array(
		z.looseObject({
			id: reference.nullish(),
			external_id: reference.nullish(),
			order_id: reference.nullish(),
			fulfillment_date: z.string().nullish(),
			status: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			shipment_info: z
				.looseObject({
					shipment_status: z.string().nullish(),
					tracking_company: z.string().nullish(),
					tracking_url: z.string().nullish(),
					tracking_number: z.string().nullish(),
				})
				.nullish(),
			fulfilled_items: z
				.array(
					z.looseObject({
						external_product_id: reference.nullish(),
						quantity: numeric.nullish(),
					}),
				)
				.nullish(),
			store_id: reference.nullish(),
		}),
	),
	pagination: z.looseObject({ next_page_info: z.string().nullish() }).nullish(),
});
const fulfillmentsGetOutput = z.looseObject({
	fulfillment: z
		.looseObject({
			id: reference.nullish(),
			external_id: reference.nullish(),
			order_id: reference.nullish(),
			fulfillment_date: z.string().nullish(),
			status: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			shipment_info: z
				.looseObject({
					shipment_status: z.string().nullish(),
					tracking_company: z.string().nullish(),
					tracking_url: z.string().nullish(),
					tracking_number: z.string().nullish(),
				})
				.nullish(),
			fulfilled_items: z
				.array(
					z.looseObject({
						external_product_id: reference.nullish(),
						quantity: numeric.nullish(),
					}),
				)
				.nullish(),
			store_id: reference.nullish(),
		})
		.nullish(),
});
const fulfillmentsCreateOutput = z.looseObject({
	fulfillment: z.looseObject({ yotpo_id: reference.nullish() }).nullish(),
});
const fulfillmentsUpdateOutput = z.null();
const customersListOutput = z.looseObject({
	customers: z.array(
		z.looseObject({
			external_id: reference.nullish(),
			email: z.string().nullish(),
			phone_number: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			gender: z.string().nullish(),
			account_created_at: z.string().nullish(),
			account_updated_at: z.string().nullish(),
			yotpo_ugc: z
				.looseObject({
					total_reviews: numeric.nullish(),
					avg_product_rating: numeric.nullish(),
					avg_site_rating: numeric.nullish(),
					total_avg_rating: numeric.nullish(),
					sentiment_avg_product: numeric.nullish(),
					sentiment_avg_site: numeric.nullish(),
					total_avg_sentiment: numeric.nullish(),
					top_topics: z.array(z.string()).nullish(),
					last_star_rating: numeric.nullish(),
					last_review_date: z.string().nullish(),
					last_sentiment: numeric.nullish(),
				})
				.nullish(),
			yotpo_loyalty: z
				.looseObject({
					points_earned: numeric.nullish(),
					points_balance: numeric.nullish(),
					last_seen_at: z.string().nullish(),
					total_redemptions: numeric.nullish(),
					total_points_redeemed: numeric.nullish(),
					vip_tier_name: z.string().nullish(),
					successful_referrals: numeric.nullish(),
					referrals_made_and_clicked: numeric.nullish(),
					is_referred_by_other_customer: z.boolean().nullish(),
					points_expire_date: z.string().nullish(),
					credit_balance_amount: numeric.nullish(),
					credit_balance_customer_currency: z.string().nullish(),
					is_opt_in: z.boolean().nullish(),
					opt_in_date: z.string().nullish(),
					opt_out_date: z.string().nullish(),
					has_store_account: z.boolean().nullish(),
					referred_by_customer: z.string().nullish(),
					vip_entry_date: z.string().nullish(),
					vip_expiration_date: z.string().nullish(),
				})
				.nullish(),
		}),
	),
	pagination: z.looseObject({ next_page_info: z.string().nullish() }).nullish(),
});
const customersSaveOutput = z.null();
const segmentsListOutput = z.looseObject({
	profileGroups: z.array(
		z.looseObject({
			id: reference.nullish(),
			cdpEntityId: reference.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			definition: z.json().nullish(),
			type: z.string().nullish(),
			enabled: z.string().nullish(),
			status: z.string().nullish(),
			group: z.string().nullish(),
			dataSources: z.array(z.string()).nullish(),
			platformRelated: z.boolean().nullish(),
			apiVersion: z.string().nullish(),
			createdAt: z.string().nullish(),
			updatedAt: z.string().nullish(),
			statistics: z
				.looseObject({
					populationCount: numeric.nullish(),
					populationProcessed: numeric.nullish(),
					populationPercentage: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	populationSize: numeric.nullish(),
});
const segmentsGetOutput = z.looseObject({
	id: reference.nullish(),
	cdpEntityId: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	definition: z.json().nullish(),
	type: z.string().nullish(),
	enabled: z.string().nullish(),
	status: z.string().nullish(),
	group: z.string().nullish(),
	dataSources: z.array(z.string()).nullish(),
	platformRelated: z.boolean().nullish(),
	apiVersion: z.string().nullish(),
	createdAt: z.string().nullish(),
	updatedAt: z.string().nullish(),
	statistics: z
		.looseObject({
			populationCount: numeric.nullish(),
			populationProcessed: numeric.nullish(),
			populationPercentage: numeric.nullish(),
		})
		.nullish(),
});
const reviewsListOutput = z.looseObject({
	reviews: z.array(
		z.looseObject({
			id: reference.nullish(),
			title: z.string().nullish(),
			content: z.string().nullish(),
			score: numeric.nullish(),
			votes_up: numeric.nullish(),
			votes_down: numeric.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			sentiment: numeric.nullish(),
			sku: z.string().nullish(),
			name: z.string().nullish(),
			email: z.string().nullish(),
			reviewer_type: z.string().nullish(),
			deleted: z.boolean().nullish(),
			user_reference: z.string().nullish(),
			is_incentivized: z.boolean().nullish(),
			incentive_type: z.string().nullish(),
			archived: z.boolean().nullish(),
			escalated: z.boolean().nullish(),
			source: z.string().nullish(),
			source_review_id: reference.nullish(),
			purchase_order_id: reference.nullish(),
		}),
	),
});
const reviewsGetOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
	response: z
		.looseObject({
			review: z
				.looseObject({
					id: reference.nullish(),
					title: z.string().nullish(),
					content: z.string().nullish(),
					score: numeric.nullish(),
					sentiment: numeric.nullish(),
					user_type: z.string().nullish(),
					users: z
						.array(
							z.looseObject({
								Location_idx: z.array(numeric).nullish(),
								User: z
									.looseObject({
										id: reference.nullish(),
										display_name: z.string().nullish(),
										slug: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					votes_up: numeric.nullish(),
					votes_down: numeric.nullish(),
					user_vote: numeric.nullish(),
					created_at: z.string().nullish(),
					deleted: z.boolean().nullish(),
					new: z.boolean().nullish(),
					verified_buyer: z.boolean().nullish(),
					archived: z.boolean().nullish(),
					social_pushed: z.boolean().nullish(),
					facebook_pushed: numeric.nullish(),
					twitter_pushed: numeric.nullish(),
					products: z
						.array(
							z.looseObject({
								Location_idx: z.array(numeric).nullish(),
								Product: z
									.looseObject({
										id: reference.nullish(),
										name: z.string().nullish(),
										slug: z.string().nullish(),
										product_url: z.string().nullish(),
										shorten_url: z.string().nullish(),
										images: z
											.array(
												z.looseObject({
													id: reference.nullish(),
													image_url: z.string().nullish(),
													big_image_url: z.string().nullish(),
												}),
											)
											.nullish(),
										social_network_links: z
											.looseObject({
												facebook: z.string().nullish(),
												twitter: z.string().nullish(),
												linkedin: z.string().nullish(),
												google_oauth2: z.string().nullish(),
											})
											.nullish(),
										facebook_testemonials_page_product_url: z
											.string()
											.nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					user: z
						.looseObject({
							id: reference.nullish(),
							display_name: z.string().nullish(),
							slug: z.string().nullish(),
							social_image: z.string().nullish(),
							is_social_connected: z.boolean().nullish(),
							bio: z.string().nullish(),
							score: numeric.nullish(),
							badges: z
								.array(
									z.looseObject({
										id: reference.nullish(),
										name: z.string().nullish(),
										description: z.string().nullish(),
										image_100: z.string().nullish(),
										image_300: z.string().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
					comment: z.record(z.string(), z.json()).nullish(),
					purchase_order_id: reference.nullish(),
					public_comment: z.record(z.string(), z.json()).nullish(),
					products_apps: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								product_url: z.string().nullish(),
								domain_key: z.string().nullish(),
								product: z
									.looseObject({
										id: reference.nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
					account: z
						.looseObject({
							id: reference.nullish(),
							domain: z.string().nullish(),
							map_image: z
								.looseObject({
									id: reference.nullish(),
									url: z.string().nullish(),
									image_content_type: z.string().nullish(),
									image_width: numeric.nullish(),
									image_height: numeric.nullish(),
									kind: z.string().nullish(),
								})
								.nullish(),
							comments_avatar: z
								.looseObject({
									id: reference.nullish(),
									url: z.string().nullish(),
									image_content_type: z.string().nullish(),
									image_width: numeric.nullish(),
									image_height: numeric.nullish(),
									kind: z.string().nullish(),
								})
								.nullish(),
							comments_display_name: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const reviewsListForUserOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
	response: z
		.looseObject({
			bottomline: z
				.looseObject({
					total_reviews: numeric.nullish(),
					average_score: numeric.nullish(),
				})
				.nullish(),
			reviews: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						title: z.string().nullish(),
						content: z.string().nullish(),
						score: numeric.nullish(),
						votes_up: numeric.nullish(),
						votes_down: numeric.nullish(),
						user_type: z.string().nullish(),
						user_vote: numeric.nullish(),
						deleted: z.boolean().nullish(),
						new: z.boolean().nullish(),
						verified_buyer: z.boolean().nullish(),
						archived: z.boolean().nullish(),
						social_pushed: z.boolean().nullish(),
						facebook_pushed: numeric.nullish(),
						twitter_pushed: numeric.nullish(),
						created_at: z.string().nullish(),
						updated_at: z.string().nullish(),
						user_reference: z.string().nullish(),
						users: z.array(z.json()).nullish(),
						user: z
							.looseObject({
								id: reference.nullish(),
								display_name: z.string().nullish(),
								slug: z.string().nullish(),
								social_image: z.string().nullish(),
								is_social_connected: z.boolean().nullish(),
								bio: z.json().nullish(),
								score: numeric.nullish(),
								badges: z.array(z.json()).nullish(),
							})
							.nullish(),
						products: z
							.array(
								z.looseObject({
									Location_idx: z.array(numeric).nullish(),
									Product: z
										.looseObject({
											id: reference.nullish(),
											name: z.string().nullish(),
											slug: z.string().nullish(),
											product_url: z.string().nullish(),
											shorten_url: z.string().nullish(),
											images: z
												.array(
													z.looseObject({
														id: z.json().nullish(),
														image_url: z.json().nullish(),
														big_image_url: z.json().nullish(),
													}),
												)
												.nullish(),
											social_network_links: z
												.looseObject({
													facebook: z.string().nullish(),
													twitter: z.string().nullish(),
													linkedin: z.string().nullish(),
													google_oauth2: z.string().nullish(),
												})
												.nullish(),
											facebook_testemonials_page_product_url: z
												.string()
												.nullish(),
										})
										.nullish(),
								}),
							)
							.nullish(),
						products_apps: z
							.looseObject({
								id: reference.nullish(),
								product_url: z.string().nullish(),
								domain_key: z.string().nullish(),
								product: z
									.looseObject({
										id: reference.nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
							})
							.nullish(),
						account: z
							.looseObject({
								id: reference.nullish(),
								domain: z.string().nullish(),
								map_image: z
									.looseObject({
										id: reference.nullish(),
										image_url: z.string().nullish(),
										big_image_url: z.string().nullish(),
										image_content_type: z.string().nullish(),
										image_width: numeric.nullish(),
										image_height: numeric.nullish(),
									})
									.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const reviewsCreateOutput = z.looseObject({
	code: numeric.nullish(),
	message: z.string().nullish(),
	image_upload_token: z.string().nullish(),
	creation_request_id: reference.nullish(),
});
const reviewsAddImagesOutput = z.looseObject({
	code: numeric.nullish(),
	message: z.string().nullish(),
});
const reviewsGetMetadataOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
	response: z
		.looseObject({
			app_key: z.string().nullish(),
			payload: z
				.looseObject({
					order: z
						.looseObject({
							date: z.string().nullish(),
							external_order_id: reference.nullish(),
							delivery_type: z.string().nullish(),
						})
						.nullish(),
					customer: z
						.looseObject({
							email: z.string().nullish(),
							address: z.string().nullish(),
							phone_number: z.string().nullish(),
							state: z.string().nullish(),
							country: z.string().nullish(),
						})
						.nullish(),
					product: z
						.looseObject({
							url: z.string().nullish(),
							name: z.string().nullish(),
							description: z.string().nullish(),
							size: z.string().nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const reviewsAddMetadataOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
});
const reviewsUpdateMetadataOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
});
const reviewsSetIncentivizedOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
	errors: z
		.array(
			z.looseObject({
				error: z.string().nullish(),
				invalid_reviews_ids: z.array(reference).nullish(),
			}),
		)
		.nullish(),
});
const reviewsGetFilterValuesOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
	response: z
		.looseObject({
			orders: z
				.record(
					z.string(),
					z.record(
						z.string(),
						z.looseObject({ values: z.array(z.string()).nullish() }),
					),
				)
				.nullish(),
		})
		.nullish(),
});
const reviewsGetSummaryOutput = z.looseObject({
	summaryTopics: z
		.array(
			z.looseObject({
				displayTopic: z.string().nullish(),
				topic: z.string().nullish(),
				summary: z.string().nullish(),
				coverage: z.string().nullish(),
				avgSentiment: numeric.nullish(),
			}),
		)
		.nullish(),
	summaryHighlights: z
		.array(
			z.looseObject({
				highlight: z.string().nullish(),
				reviewId: reference.nullish(),
				reviewerName: z.string().nullish(),
			}),
		)
		.nullish(),
	paragraphSummary: z.string().nullish(),
});
const reviewsGetMetricsOutput = z.looseObject({
	global_metrics: z
		.looseObject({
			reviews_performance_score: z
				.looseObject({
					value: numeric.nullish(),
					change: numeric.nullish(),
					lower_bound: numeric.nullish(),
					upper_bound: numeric.nullish(),
					submetrics: z.record(z.string(), numeric).nullish(),
				})
				.nullish(),
			number_of_reviews: z
				.looseObject({
					value: numeric.nullish(),
					change: numeric.nullish(),
					lower_bound: numeric.nullish(),
					upper_bound: numeric.nullish(),
					submetrics: z.record(z.string(), numeric).nullish(),
				})
				.nullish(),
			average_star_rating: z
				.looseObject({
					value: numeric.nullish(),
					change: numeric.nullish(),
					lower_bound: numeric.nullish(),
					upper_bound: numeric.nullish(),
					submetrics: z.record(z.string(), numeric).nullish(),
				})
				.nullish(),
			reviews_quality_score: z
				.looseObject({
					value: numeric.nullish(),
					change: numeric.nullish(),
					lower_bound: numeric.nullish(),
					upper_bound: numeric.nullish(),
					submetrics: z.record(z.string(), numeric).nullish(),
				})
				.nullish(),
			reviews_authenticity_score: z
				.looseObject({
					value: numeric.nullish(),
					change: numeric.nullish(),
					lower_bound: numeric.nullish(),
					upper_bound: numeric.nullish(),
					submetrics: z.record(z.string(), numeric).nullish(),
				})
				.nullish(),
			reviews_recency_score: z
				.looseObject({
					value: numeric.nullish(),
					change: numeric.nullish(),
					lower_bound: numeric.nullish(),
					upper_bound: numeric.nullish(),
					submetrics: z.record(z.string(), numeric).nullish(),
				})
				.nullish(),
			brand_rank_percentage: z
				.looseObject({
					value: numeric.nullish(),
					change: numeric.nullish(),
					lower_bound: numeric.nullish(),
					upper_bound: numeric.nullish(),
					submetrics: z.record(z.string(), numeric).nullish(),
				})
				.nullish(),
		})
		.nullish(),
	timed_metrics: z
		.looseObject({
			'30d': z
				.looseObject({
					number_of_product_reviews: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					number_of_site_reviews: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					product_star_rating_average: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					site_star_rating_average: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					review_optimal_length: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z
								.looseObject({
									percentage_of_short_reviews: numeric.nullish(),
									percentage_of_long_reviews: numeric.nullish(),
								})
								.nullish(),
						})
						.nullish(),
					images_and_videos: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z
								.looseObject({
									images: numeric.nullish(),
									videos: numeric.nullish(),
								})
								.nullish(),
						})
						.nullish(),
					avg_number_of_topics_per_review: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					verified_reviews: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					non_incentivized_reviews: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					authentic_product_pages: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
				})
				.nullish(),
			'90d': z
				.looseObject({
					number_of_product_reviews: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					number_of_site_reviews: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					product_star_rating_average: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					site_star_rating_average: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					review_optimal_length: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z
								.looseObject({
									percentage_of_short_reviews: numeric.nullish(),
									percentage_of_long_reviews: numeric.nullish(),
								})
								.nullish(),
						})
						.nullish(),
					images_and_videos: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z
								.looseObject({
									images: numeric.nullish(),
									videos: numeric.nullish(),
								})
								.nullish(),
						})
						.nullish(),
					avg_number_of_topics_per_review: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					verified_reviews: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					non_incentivized_reviews: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					authentic_product_pages: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
				})
				.nullish(),
			'365d': z
				.looseObject({
					number_of_product_reviews: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					number_of_site_reviews: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					product_star_rating_average: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					site_star_rating_average: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					review_optimal_length: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z
								.looseObject({
									percentage_of_short_reviews: numeric.nullish(),
									percentage_of_long_reviews: numeric.nullish(),
								})
								.nullish(),
						})
						.nullish(),
					images_and_videos: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z
								.looseObject({
									images: numeric.nullish(),
									videos: numeric.nullish(),
								})
								.nullish(),
						})
						.nullish(),
					avg_number_of_topics_per_review: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					verified_reviews: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					non_incentivized_reviews: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					authentic_product_pages: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
				})
				.nullish(),
			all_time: z
				.looseObject({
					number_of_product_reviews: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					number_of_site_reviews: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					product_star_rating_average: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					site_star_rating_average: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					review_optimal_length: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z
								.looseObject({
									percentage_of_short_reviews: numeric.nullish(),
									percentage_of_long_reviews: numeric.nullish(),
								})
								.nullish(),
						})
						.nullish(),
					images_and_videos: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z
								.looseObject({
									images: numeric.nullish(),
									videos: numeric.nullish(),
								})
								.nullish(),
						})
						.nullish(),
					avg_number_of_topics_per_review: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					verified_reviews: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					non_incentivized_reviews: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
					authentic_product_pages: z
						.looseObject({
							value: numeric.nullish(),
							change: numeric.nullish(),
							lower_bound: numeric.nullish(),
							upper_bound: numeric.nullish(),
							submetrics: z.record(z.string(), numeric).nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
	last_updated_at: z.string().nullish(),
});
const reviewsListOpportunitiesOutput = z.looseObject({
	opportunities: z.array(
		z.looseObject({
			type: z.string().nullish(),
			category: z.string().nullish(),
			is_user_marked_done: z.boolean().nullish(),
			is_system_marked_done: z.boolean().nullish(),
		}),
	),
});
const reviewsMarkOpportunityOutput = z.null();
const storefrontListProductReviewsOutput = z.looseObject({
	pagination: z
		.looseObject({
			page: numeric.nullish(),
			perPage: numeric.nullish(),
			total: numeric.nullish(),
		})
		.nullish(),
	bottomline: z
		.looseObject({
			totalReview: numeric.nullish(),
			averageScore: numeric.nullish(),
			totalOrganicReviews: numeric.nullish(),
			organicAverageScore: numeric.nullish(),
			starDistribution: z.record(z.string(), numeric).nullish(),
			customFieldsBottomline: z.json().nullish(),
		})
		.nullish(),
	products: z.array(
		z.looseObject({
			id: reference.nullish(),
			domainKey: z.string().nullish(),
			name: z.string().nullish(),
			socialLinks: z
				.looseObject({
					linkedin: z.string().nullish(),
					facebook: z.string().nullish(),
					twitter: z.string().nullish(),
					googleOauth2: z.string().nullish(),
				})
				.nullish(),
			embeddedWidgetLink: z.string().nullish(),
			testimonialsProductLink: z.string().nullish(),
			productLink: z.string().nullish(),
			imageUrl: z.string().nullish(),
			productTags: z.json().nullish(),
		}),
	),
	reviews: z.array(
		z.looseObject({
			id: reference.nullish(),
			score: numeric.nullish(),
			votesUp: numeric.nullish(),
			votesDown: numeric.nullish(),
			content: z.string().nullish(),
			title: z.string().nullish(),
			createdAt: z.string().nullish(),
			verifiedBuyer: z.boolean().nullish(),
			sentiment: numeric.nullish(),
			isIncentivized: z.boolean().nullish(),
			incentiveType: z.string().nullish(),
			isShop: z.boolean().nullish(),
			topics: z
				.record(
					z.string(),
					z.looseObject({
						name: z.string().nullish(),
						sentence: z.string().nullish(),
					}),
				)
				.nullish(),
			fieldsHighlights: z.json().nullish(),
			customFields: z
				.record(
					z.string(),
					z.looseObject({
						title: z.string().nullish(),
						formId: reference.nullish(),
						fieldType: z.string().nullish(),
						value: numeric.nullish(),
					}),
				)
				.nullish(),
			metadata: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						fieldType: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			videosData: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						entryId: reference.nullish(),
						thumbnailUrl: z.string().nullish(),
						galleryMediaId: reference.nullish(),
						syndication: z
							.looseObject({
								partnerId: reference.nullish(),
								playerId: reference.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			imagesData: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						thumbUrl: z.string().nullish(),
						originalUrl: z.string().nullish(),
						imageWidth: numeric.nullish(),
						imageHeight: numeric.nullish(),
					}),
				)
				.nullish(),
			comment: z
				.looseObject({
					id: reference.nullish(),
					content: z.string().nullish(),
					createdAt: z.string().nullish(),
					displayName: z.string().nullish(),
					commentsAvatar: z.string().nullish(),
				})
				.nullish(),
			user: z
				.looseObject({
					userId: reference.nullish(),
					socialImage: z.string().nullish(),
					userType: z.string().nullish(),
					isSocialConnected: numeric.nullish(),
					displayName: z.string().nullish(),
				})
				.nullish(),
			sourceReviewId: z.json().nullish(),
			syndicationData: z
				.looseObject({
					productUrl: z.string().nullish(),
					productAppKey: z.string().nullish(),
					productName: z.string().nullish(),
				})
				.nullish(),
			groupingData: z
				.looseObject({
					productUrl: z.string().nullish(),
					productName: z.string().nullish(),
					imageUrl: z.string().nullish(),
				})
				.nullish(),
			bundledProductData: z
				.looseObject({
					productUrl: z.string().nullish(),
					productName: z.string().nullish(),
					productImageUrl: z.string().nullish(),
				})
				.nullish(),
			country: z
				.looseObject({
					code: z.string().nullish(),
					label: z.string().nullish(),
				})
				.nullish(),
			productVariants: z.record(z.string(), z.string()).nullish(),
			language: z.string().nullish(),
			translatedLanguage: z.string().nullish(),
		}),
	),
});
const storefrontSearchProductReviewsOutput = z.looseObject({
	foundFilteredReviews: z.boolean().nullish(),
	pagination: z
		.looseObject({
			page: numeric.nullish(),
			perPage: numeric.nullish(),
			total: numeric.nullish(),
		})
		.nullish(),
	reviews: z.array(
		z.looseObject({
			id: reference.nullish(),
			score: numeric.nullish(),
			votesUp: numeric.nullish(),
			votesDown: numeric.nullish(),
			content: z.string().nullish(),
			title: z.string().nullish(),
			createdAt: z.string().nullish(),
			verifiedBuyer: z.boolean().nullish(),
			sentiment: numeric.nullish(),
			isIncentivized: z.boolean().nullish(),
			incentiveType: z.string().nullish(),
			isShop: z.boolean().nullish(),
			topics: z
				.record(
					z.string(),
					z.looseObject({
						name: z.string().nullish(),
						sentence: z.string().nullish(),
					}),
				)
				.nullish(),
			fieldsHighlights: z
				.looseObject({ review_content: z.array(z.string()).nullish() })
				.nullish(),
			customFields: z
				.record(
					z.string(),
					z.looseObject({
						title: z.string().nullish(),
						formId: reference.nullish(),
						fieldType: z.string().nullish(),
						value: numeric.nullish(),
					}),
				)
				.nullish(),
			metadata: z
				.array(
					z.looseObject({
						title: z.string().nullish(),
						fieldType: z.string().nullish(),
						value: z.string().nullish(),
					}),
				)
				.nullish(),
			videosData: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						entryId: reference.nullish(),
						thumbnailUrl: z.string().nullish(),
						galleryMediaId: reference.nullish(),
						syndication: z
							.looseObject({
								partnerId: reference.nullish(),
								playerId: reference.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			imagesData: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						thumbUrl: z.string().nullish(),
						originalUrl: z.string().nullish(),
						imageWidth: numeric.nullish(),
						imageHeight: numeric.nullish(),
					}),
				)
				.nullish(),
			comment: z
				.looseObject({
					commentsAvatar: z.string().nullish(),
					content: z.string().nullish(),
					createdAt: z.string().nullish(),
					displayName: z.string().nullish(),
					id: reference.nullish(),
				})
				.nullish(),
			user: z
				.looseObject({
					userId: reference.nullish(),
					socialImage: z.string().nullish(),
					userType: z.string().nullish(),
					isSocialConnected: numeric.nullish(),
					displayName: z.string().nullish(),
				})
				.nullish(),
			sourceReviewId: z.json().nullish(),
			syndicationData: z
				.looseObject({
					productUrl: z.string().nullish(),
					productAppKey: z.string().nullish(),
					productName: z.string().nullish(),
				})
				.nullish(),
			groupingData: z
				.looseObject({
					productUrl: z.string().nullish(),
					productName: z.string().nullish(),
					imageUrl: z.string().nullish(),
				})
				.nullish(),
			bundledProductData: z
				.looseObject({
					productUrl: z.string().nullish(),
					productName: z.string().nullish(),
					productImageUrl: z.string().nullish(),
				})
				.nullish(),
			country: z
				.looseObject({
					code: z.string().nullish(),
					label: z.string().nullish(),
				})
				.nullish(),
			productVariants: z.record(z.string(), z.string()).nullish(),
			language: z.string().nullish(),
			translatedLanguage: z.string().nullish(),
		}),
	),
	products: z.array(
		z.looseObject({
			id: reference.nullish(),
			domainKey: z.string().nullish(),
			name: z.string().nullish(),
			socialLinks: z
				.looseObject({
					linkedin: z.string().nullish(),
					facebook: z.string().nullish(),
					twitter: z.string().nullish(),
					googleOauth2: z.string().nullish(),
				})
				.nullish(),
			embeddedWidgetLink: z.string().nullish(),
			testimonialsProductLink: z.string().nullish(),
			productLink: z.string().nullish(),
			imageUrl: z.string().nullish(),
			productTags: z.json().nullish(),
		}),
	),
	groupingData: z.json().nullish(),
	syndicationData: z.json().nullish(),
	productTags: z.json().nullish(),
});
const storefrontListStoreReviewsOutput = z.looseObject({
	pagination: z
		.looseObject({
			page: numeric.nullish(),
			perPage: numeric.nullish(),
			total: numeric.nullish(),
		})
		.nullish(),
	bottomline: z
		.looseObject({
			starDistribution: z.record(z.string(), z.json()).nullish(),
			totalReview: numeric.nullish(),
			averageScore: numeric.nullish(),
			totalOrganicReviews: numeric.nullish(),
			organicAverageScore: numeric.nullish(),
		})
		.nullish(),
	products: z.array(
		z.looseObject({
			id: reference.nullish(),
			domainKey: z.string().nullish(),
			name: z.string().nullish(),
			socialLinks: z
				.looseObject({
					linkedin: z.string().nullish(),
					facebook: z.string().nullish(),
					twitter: z.string().nullish(),
					googleOauth2: z.string().nullish(),
				})
				.nullish(),
			embeddedWidgetLink: z.string().nullish(),
			testimonialsProductLink: z.string().nullish(),
			productLink: z.string().nullish(),
			imageUrl: z.string().nullish(),
		}),
	),
	reviews: z.array(
		z.looseObject({
			id: reference.nullish(),
			score: numeric.nullish(),
			votes_up: numeric.nullish(),
			votes_down: numeric.nullish(),
			content: z.string().nullish(),
			title: z.string().nullish(),
			created_at: z.string().nullish(),
			deleted: z.boolean().nullish(),
			verified_buyer: z.boolean().nullish(),
			source_review_id: reference.nullish(),
			sentiment: numeric.nullish(),
			custom_fields: z
				.record(
					z.string(),
					z.looseObject({
						title: z.string().nullish(),
						form_id: reference.nullish(),
						field_type: z.string().nullish(),
						value: z.json().nullish(),
					}),
				)
				.nullish(),
			videos_data: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						entry_id: reference.nullish(),
						thumbnail_url: z.string().nullish(),
						gallery_media_id: reference.nullish(),
						syndication: z
							.looseObject({
								partner_id: reference.nullish(),
								player_id: reference.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
			images_data: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						thumb_url: z.string().nullish(),
						original_url: z.string().nullish(),
					}),
				)
				.nullish(),
			comment: z
				.looseObject({
					id: reference.nullish(),
					content: z.string().nullish(),
					created_at: z.string().nullish(),
					comments_avatar: z.string().nullish(),
					display_name: z.string().nullish(),
				})
				.nullish(),
			product_id: reference.nullish(),
			user: z
				.looseObject({
					user_id: reference.nullish(),
					social_image: z.string().nullish(),
					user_type: z.string().nullish(),
					is_social_connected: numeric.nullish(),
					display_name: z.string().nullish(),
				})
				.nullish(),
			is_incentivized: z.boolean().nullish(),
			incentive_type: z.string().nullish(),
			isShop: z.boolean().nullish(),
			language: z.string().nullish(),
			translatedLanguage: z.string().nullish(),
		}),
	),
});
const storefrontSearchStoreReviewsOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
	response: z
		.looseObject({
			foundFilteredReviews: z.boolean().nullish(),
			pagination: z
				.looseObject({
					page: numeric.nullish(),
					perPage: numeric.nullish(),
					total: numeric.nullish(),
				})
				.nullish(),
			reviews: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						score: numeric.nullish(),
						content: z.string().nullish(),
						title: z.string().nullish(),
						createdAt: z.string().nullish(),
						sentiment: numeric.nullish(),
						videosData: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									entryId: reference.nullish(),
									thumbnailUrl: z.string().nullish(),
									galleryMediaId: reference.nullish(),
									syndication: z
										.looseObject({
											partnerId: reference.nullish(),
											playerId: reference.nullish(),
										})
										.nullish(),
								}),
							)
							.nullish(),
						imagesData: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									thumbUrl: z.string().nullish(),
									originalUrl: z.string().nullish(),
									imageWidth: numeric.nullish(),
									imageHeight: numeric.nullish(),
								}),
							)
							.nullish(),
						comment: z.json().nullish(),
						productId: reference.nullish(),
						user: z
							.looseObject({
								userId: reference.nullish(),
								socialImage: z.json().nullish(),
								userType: z.string().nullish(),
								isSocialConnected: numeric.nullish(),
								displayName: z.string().nullish(),
							})
							.nullish(),
						isShop: z.boolean().nullish(),
						fieldsHighlights: z.json().nullish(),
						language: z.string().nullish(),
						translatedLanguage: z.json().nullish(),
					}),
				)
				.nullish(),
			products: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						domainKey: z.string().nullish(),
						name: z.string().nullish(),
						socialLinks: z
							.looseObject({
								linkedin: z.string().nullish(),
								facebook: z.string().nullish(),
								twitter: z.string().nullish(),
								googleOauth2: z.string().nullish(),
							})
							.nullish(),
						embeddedWidgetLink: z.string().nullish(),
						testimonialsProductLink: z.string().nullish(),
						productLink: z.string().nullish(),
						imageUrl: z.string().nullish(),
						productTags: z.json().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const storefrontListTopProductReviewsOutput = z.looseObject({
	bottomline: z
		.looseObject({
			totalReview: numeric.nullish(),
			averageScore: numeric.nullish(),
		})
		.nullish(),
	products: z.array(
		z.looseObject({
			id: reference.nullish(),
			domainKey: z.string().nullish(),
			name: z.string().nullish(),
			productLink: z.string().nullish(),
			imageUrl: z.string().nullish(),
		}),
	),
	reviews: z.array(
		z.looseObject({
			id: reference.nullish(),
			productId: reference.nullish(),
			score: numeric.nullish(),
			content: z.string().nullish(),
			title: z.string().nullish(),
			verifiedBuyer: z.boolean().nullish(),
			type: z.string().nullish(),
			user: z
				.looseObject({
					id: reference.nullish(),
					displayName: z.string().nullish(),
					reviewerType: z.string().nullish(),
				})
				.nullish(),
			createdAt: z.string().nullish(),
			isShop: z.boolean().nullish(),
		}),
	),
});
const storefrontListTopStoreReviewsOutput = z.looseObject({
	bottomline: z
		.looseObject({
			totalReview: numeric.nullish(),
			averageScore: numeric.nullish(),
		})
		.nullish(),
	products: z.array(
		z.looseObject({
			id: reference.nullish(),
			domainKey: z.string().nullish(),
			name: z.string().nullish(),
			productLink: z.string().nullish(),
			imageUrl: z.json().nullish(),
		}),
	),
	reviews: z.array(
		z.looseObject({
			id: reference.nullish(),
			productId: reference.nullish(),
			score: numeric.nullish(),
			content: z.string().nullish(),
			title: z.string().nullish(),
			verifiedBuyer: z.boolean().nullish(),
			type: z.string().nullish(),
			user: z
				.looseObject({
					id: reference.nullish(),
					displayName: z.string().nullish(),
					reviewerType: z.string().nullish(),
				})
				.nullish(),
			createdAt: z.string().nullish(),
			isShop: z.boolean().nullish(),
		}),
	),
});
const storefrontListRatingsOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
	response: z
		.looseObject({
			pagination: z
				.looseObject({
					page: numeric.nullish(),
					perPage: numeric.nullish(),
					total: numeric.nullish(),
				})
				.nullish(),
			bottomlines: z
				.array(
					z.looseObject({
						productId: reference.nullish(),
						totalReviews: numeric.nullish(),
						averageScore: numeric.nullish(),
						totalOrganicReviews: numeric.nullish(),
						organicAverageScore: numeric.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const storefrontGetProductRatingOutput = z.looseObject({
	bottomline: z
		.looseObject({
			totalReviews: numeric.nullish(),
			averageScore: numeric.nullish(),
			totalOrganicReviews: numeric.nullish(),
			organicAverageScore: numeric.nullish(),
		})
		.nullish(),
});
const storefrontGetStarDistributionOutput = z.looseObject({
	'1': numeric.nullish(),
	'2': numeric.nullish(),
	'3': numeric.nullish(),
	'4': numeric.nullish(),
	'5': numeric.nullish(),
});
const storefrontGetProductDataOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
	response: z
		.looseObject({
			storeId: reference.nullish(),
			productId: reference.nullish(),
			externalId: reference.nullish(),
			topics: z.array(z.string()).nullish(),
			customQuestions: z
				.array(
					z.looseObject({
						questionId: reference.nullish(),
						title: z.string().nullish(),
						question: z.string().nullish(),
						options: z.array(z.string()).nullish(),
						fieldType: z.string().nullish(),
						mandatory: z.boolean().nullish(),
					}),
				)
				.nullish(),
			syndicatedCustomQuestions: z
				.array(
					z.looseObject({
						questionId: reference.nullish(),
						title: z.string().nullish(),
						question: z.string().nullish(),
						options: z.array(z.string()).nullish(),
						fieldType: z.string().nullish(),
						mandatory: z.boolean().nullish(),
					}),
				)
				.nullish(),
			productVariants: z.json().nullish(),
			metadata: z.array(z.json()).nullish(),
			summaryTopics: z
				.array(
					z.looseObject({
						displayTopic: z.string().nullish(),
						topic: z.string().nullish(),
						summary: z.string().nullish(),
						coverage: z.string().nullish(),
						avgSentiment: numeric.nullish(),
					}),
				)
				.nullish(),
			summaryHighlights: z
				.array(
					z.looseObject({
						reviewId: reference.nullish(),
						reviewerName: z.string().nullish(),
						highlight: z.string().nullish(),
					}),
				)
				.nullish(),
			paragraphSummary: z.string().nullish(),
			countries: z
				.array(
					z.looseObject({
						code: z.string().nullish(),
						label: z.string().nullish(),
						count: numeric.nullish(),
					}),
				)
				.nullish(),
			bundledProductsData: z.json().nullish(),
		})
		.nullish(),
});
const storefrontGetProductFiltersOutput = z.looseObject({
	storeId: reference.nullish(),
	productId: reference.nullish(),
	externalId: reference.nullish(),
	topics: z.array(z.string()).nullish(),
	customQuestions: z
		.array(
			z.looseObject({
				questionId: reference.nullish(),
				title: z.string().nullish(),
				question: z.string().nullish(),
				options: z.array(z.string()).nullish(),
				fieldType: z.string().nullish(),
				mandatory: z.boolean().nullish(),
			}),
		)
		.nullish(),
	syndicatedCustomQuestions: z
		.array(
			z.looseObject({
				questionId: reference.nullish(),
				title: z.string().nullish(),
				question: z.string().nullish(),
				options: z.array(z.string()).nullish(),
				fieldType: z.string().nullish(),
				mandatory: z.boolean().nullish(),
			}),
		)
		.nullish(),
	productVariants: z.json().nullish(),
	metadata: z.array(z.json()).nullish(),
	summaryTopics: z
		.array(
			z.looseObject({
				displayTopic: z.string().nullish(),
				topic: z.string().nullish(),
				summary: z.string().nullish(),
				coverage: z.string().nullish(),
				avgSentiment: numeric.nullish(),
			}),
		)
		.nullish(),
	summaryHighlights: z
		.array(
			z.looseObject({
				reviewId: reference.nullish(),
				reviewerName: z.string().nullish(),
				highlight: z.string().nullish(),
			}),
		)
		.nullish(),
	paragraphSummary: z.string().nullish(),
	countries: z
		.array(
			z.looseObject({
				code: z.string().nullish(),
				label: z.string().nullish(),
				count: numeric.nullish(),
			}),
		)
		.nullish(),
	bundledProductsData: z.json().nullish(),
});
const storefrontListTopicsOutput = z.looseObject({
	top_topics: z
		.looseObject({
			top_mention_topics: z
				.array(z.looseObject({ name: z.string().nullish() }))
				.nullish(),
		})
		.nullish(),
});
const storefrontListReviewMediaOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
	response: z
		.looseObject({
			pagination: z
				.looseObject({
					page: numeric.nullish(),
					perPage: numeric.nullish(),
					total: numeric.nullish(),
				})
				.nullish(),
			reviewsMedia: z.array(z.json()).nullish(),
		})
		.nullish(),
});
const storefrontMakeRichSnippetOutput = z.looseObject({
	data: z
		.looseObject({
			'@context': z.string().nullish(),
			'@type': z.string().nullish(),
			aggregateRating: z
				.looseObject({
					'@type': z.string().nullish(),
					ratingValue: numeric.nullish(),
					reviewCount: numeric.nullish(),
				})
				.nullish(),
			name: z.string().nullish(),
			image: z.string().nullish(),
			offers: z
				.looseObject({
					'@type': z.string().nullish(),
					availability: z.string().nullish(),
					price: numeric.nullish(),
					priceCurrency: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	scriptType: z.string().nullish(),
});
const storefrontGetReviewMarkupOutput = z.string();
const storefrontListPromotedProductsOutput = z.looseObject({
	products: z.array(
		z.looseObject({
			position: numeric.nullish(),
			name: z.string().nullish(),
			average_score: numeric.nullish(),
			total_reviews: numeric.nullish(),
			image: z.string().nullish(),
			url: z.string().nullish(),
			full_product_url: z.string().nullish(),
			domain_key: z.string().nullish(),
			algorithm: z.string().nullish(),
		}),
	),
});
const storefrontListPromotedForProductOutput = z.looseObject({
	products: z.array(
		z.looseObject({
			position: numeric.nullish(),
			name: z.string().nullish(),
			average_score: numeric.nullish(),
			total_reviews: numeric.nullish(),
			image: z.string().nullish(),
			url: z.string().nullish(),
			full_product_url: z.string().nullish(),
			domain_key: z.string().nullish(),
			algorithm: z.string().nullish(),
		}),
	),
});
const storefrontListGalleryMediaOutput = z.looseObject({
	sortedMedia: z.array(
		z.looseObject({
			id: reference.nullish(),
			albumMediaId: reference.nullish(),
			sortingIndex: numeric.nullish(),
			type: z.string().nullish(),
			source: z.string().nullish(),
			url: z.string().nullish(),
			thumbnailUrl: z.string().nullish(),
			isEnlarged: z.string().nullish(),
		}),
	),
	pagination: z
		.looseObject({
			offset: numeric.nullish(),
			size: numeric.nullish(),
			totalItems: numeric.nullish(),
		})
		.nullish(),
});
const storefrontGetGalleryItemOutput = z.looseObject({
	id: reference.nullish(),
	sourceId: reference.nullish(),
	media: z
		.looseObject({
			id: reference.nullish(),
			source_id: reference.nullish(),
			type: z.string().nullish(),
			source: z.string().nullish(),
			url: z.string().nullish(),
			thumbnailUrl: z.string().nullish(),
			mediaContentCreatedAt: z.string().nullish(),
			userDisplayName: z.string().nullish(),
			content: z.string().nullish(),
			voteUp: numeric.nullish(),
			voteDown: numeric.nullish(),
			taggedProducts: z.array(z.record(z.string(), z.json())).nullish(),
			review: z.string().nullish(),
		})
		.nullish(),
});
const questionsListOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
	response: z
		.looseObject({
			total_questions: numeric.nullish(),
			new_questions: numeric.nullish(),
			questions: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						content: z.string().nullish(),
						asker: z
							.looseObject({
								id: reference.nullish(),
								display_name: z.string().nullish(),
								slug: z.string().nullish(),
								social_image: z.string().nullish(),
								is_social_connected: z.boolean().nullish(),
								bio: z.json().nullish(),
								score: numeric.nullish(),
								badges: z.array(z.json()).nullish(),
							})
							.nullish(),
						user_type: z.string().nullish(),
						created_at: z.string().nullish(),
						archived: z.boolean().nullish(),
						published: z.boolean().nullish(),
						allow_send: z.boolean().nullish(),
						answers: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									approved: z.boolean().nullish(),
									public: z.boolean().nullish(),
									content: z.string().nullish(),
									'is_store_owner_comment?': z.boolean().nullish(),
									answerer: z
										.looseObject({
											id: reference.nullish(),
											display_name: z.string().nullish(),
											slug: z.string().nullish(),
											social_image: z.string().nullish(),
											is_social_connected: z.boolean().nullish(),
											bio: z.json().nullish(),
											score: numeric.nullish(),
											badges: z
												.array(
													z.looseObject({
														id: z.json().nullish(),
														name: z.json().nullish(),
														description: z.json().nullish(),
														image_100: z.json().nullish(),
														image_300: z.json().nullish(),
													}),
												)
												.nullish(),
										})
										.nullish(),
									votes_up: numeric.nullish(),
									votes_down: numeric.nullish(),
									created_at: z.string().nullish(),
								}),
							)
							.nullish(),
						products_app: z
							.looseObject({
								product: z
									.looseObject({
										name: z.string().nullish(),
										images: z
											.array(z.looseObject({ image_url: z.string().nullish() }))
											.nullish(),
									})
									.nullish(),
								product_url: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const questionsListForProductOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
	response: z
		.looseObject({
			total_questions: numeric.nullish(),
			total_answers: numeric.nullish(),
			questions: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						content: z.string().nullish(),
						asker: z
							.looseObject({
								id: reference.nullish(),
								display_name: z.string().nullish(),
								slug: z.string().nullish(),
								social_image: z.string().nullish(),
								is_social_connected: z.boolean().nullish(),
								bio: z.string().nullish(),
								score: numeric.nullish(),
								badges: z.array(z.json()).nullish(),
							})
							.nullish(),
						user_type: z.string().nullish(),
						created_at: z.string().nullish(),
						sorted_public_answers: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									content: z.string().nullish(),
									answerer: z
										.looseObject({
											id: reference.nullish(),
											display_name: z.string().nullish(),
											slug: z.string().nullish(),
											social_image: z.string().nullish(),
											is_social_connected: z.boolean().nullish(),
											bio: z.string().nullish(),
											score: numeric.nullish(),
											badges: z
												.array(
													z.looseObject({
														id: z.json().nullish(),
														name: z.json().nullish(),
														description: z.json().nullish(),
														image_100: z.json().nullish(),
														image_300: z.json().nullish(),
													}),
												)
												.nullish(),
										})
										.nullish(),
									votes_up: numeric.nullish(),
									votes_down: numeric.nullish(),
									created_at: z.string().nullish(),
									'is_store_owner_comment?': z.boolean().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			page: numeric.nullish(),
			per_page: numeric.nullish(),
		})
		.nullish(),
});
const questionsCountOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
	response: z
		.looseObject({
			total_questions: numeric.nullish(),
			total_answers: numeric.nullish(),
		})
		.nullish(),
});
const questionsListAnsweredOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
	response: z
		.looseObject({
			pagination: z
				.looseObject({
					page: numeric.nullish(),
					per_page: numeric.nullish(),
					total: z
						.looseObject({
							questions: numeric.nullish(),
							answers: numeric.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			questions: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						content: z.string().nullish(),
						created_at: z.string().nullish(),
						asker: z
							.looseObject({
								id: reference.nullish(),
								social_image: z.string().nullish(),
								is_social_connected: z.boolean().nullish(),
								display_name: z.string().nullish(),
							})
							.nullish(),
						answers: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									created_at: z.string().nullish(),
									votes_up: numeric.nullish(),
									votes_down: numeric.nullish(),
									store_owner_comment: z.boolean().nullish(),
									content: z.string().nullish(),
									answerer: z
										.looseObject({
											id: reference.nullish(),
											is_social_connected: z.boolean().nullish(),
											social_image: z.string().nullish(),
											display_name: z.string().nullish(),
										})
										.nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const questionsCreateOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
	question: z
		.looseObject({
			'': z
				.looseObject({
					account_id: reference.nullish(),
					allow_send: z.boolean().nullish(),
					archived: z.boolean().nullish(),
					content: z.string().nullish(),
					created_at: z.string().nullish(),
					id: reference.nullish(),
					products_app_id: reference.nullish(),
					updated_at: z.string().nullish(),
					user_id: reference.nullish(),
					user_type: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const questionsCreateAndEmailOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
	response: z.looseObject({ product_tags: z.string().nullish() }).nullish(),
});
const questionsAnswerOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
	response: z
		.looseObject({
			comment: z
				.looseObject({
					id: reference.nullish(),
					commentable_id: reference.nullish(),
					commentable_type: z.string().nullish(),
					content: z.string().nullish(),
					votes_up: numeric.nullish(),
					votes_down: numeric.nullish(),
					public: z.boolean().nullish(),
					approved: z.boolean().nullish(),
					created_at: z.string().nullish(),
					store_owner_comment: z.boolean().nullish(),
					answerer: z
						.looseObject({
							id: reference.nullish(),
							display_name: z.string().nullish(),
							slug: z.string().nullish(),
							social_image: z.json().nullish(),
							is_social_connected: z.boolean().nullish(),
							bio: z.json().nullish(),
							score: numeric.nullish(),
							badges: z.array(z.json()).nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const questionsArchiveOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
});
const mediaListOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
	response: z
		.looseObject({
			pagination: z
				.looseObject({
					page: numeric.nullish(),
					per_page: numeric.nullish(),
					total: numeric.nullish(),
				})
				.nullish(),
			images: z
				.array(
					z.looseObject({
						source: z.string().nullish(),
						media_type: z.string().nullish(),
						tagged_products: z.json().nullish(),
						post: z
							.looseObject({
								content: z.string().nullish(),
								user_name: z.string().nullish(),
								user_email: z.string().nullish(),
							})
							.nullish(),
						albums: z
							.array(
								z.looseObject({
									type: z.string().nullish(),
									name: z.string().nullish(),
									id: reference.nullish(),
								}),
							)
							.nullish(),
						original_video_url: z.string().nullish(),
						video_id: reference.nullish(),
						video_url: z.string().nullish(),
						video_duration: numeric.nullish(),
						thumbnail: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const mediaListAlbumsOutput = z.looseObject({
	albums: z.array(
		z.looseObject({ id: reference.nullish(), name: z.string().nullish() }),
	),
});
const mediaListForAlbumOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
	response: z
		.looseObject({
			pagination: z
				.looseObject({
					page: numeric.nullish(),
					per_page: numeric.nullish(),
					total: numeric.nullish(),
				})
				.nullish(),
			images: z
				.array(
					z.looseObject({
						source: z.string().nullish(),
						image_id: reference.nullish(),
						media_id: reference.nullish(),
						low_resolution_image_url: z.string().nullish(),
						original_image_url: z.string().nullish(),
						image_url: z.string().nullish(),
						medium_image_url: z.string().nullish(),
						external_media_id: reference.nullish(),
						tagged_products: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									name: z.string().nullish(),
									domain_key: z.string().nullish(),
									product_link: z.string().nullish(),
									product_url: z.string().nullish(),
									image_url: z.string().nullish(),
									score: numeric.nullish(),
									reviews_count: numeric.nullish(),
								}),
							)
							.nullish(),
						media_type: z.string().nullish(),
						permission_request_status: z.string().nullish(),
						post: z
							.looseObject({
								profile_picture: z.string().nullish(),
								username: z.string().nullish(),
								location_name: z.string().nullish(),
								created_time: z.string().nullish(),
								hashtags: z.array(z.string()).nullish(),
								content: z.string().nullish(),
								votes_up: numeric.nullish(),
								votes_down: numeric.nullish(),
								post_id: reference.nullish(),
								post_link: z.string().nullish(),
							})
							.nullish(),
						review_id: reference.nullish(),
						review: z.record(z.string(), z.json()).nullish(),
						product: z.record(z.string(), z.json()).nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const mediaListForProductOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
	response: z
		.looseObject({
			pagination: z
				.looseObject({
					page: numeric.nullish(),
					per_page: numeric.nullish(),
					total: numeric.nullish(),
				})
				.nullish(),
			images: z
				.array(
					z.looseObject({
						source: z.string().nullish(),
						image_id: reference.nullish(),
						media_id: reference.nullish(),
						low_resolution_image_url: z.string().nullish(),
						original_image_url: z.string().nullish(),
						image_url: z.string().nullish(),
						medium_image_url: z.string().nullish(),
						external_media_id: reference.nullish(),
						tagged_products: z
							.array(
								z.looseObject({
									id: reference.nullish(),
									name: z.string().nullish(),
									domain_key: z.string().nullish(),
									product_link: z.string().nullish(),
									product_url: z.string().nullish(),
									image_url: z.string().nullish(),
									score: numeric.nullish(),
									reviews_count: numeric.nullish(),
									social_links: z.json().nullish(),
								}),
							)
							.nullish(),
						media_type: z.string().nullish(),
						permission_request_status: z.string().nullish(),
						post: z
							.looseObject({
								profile_picture: z.string().nullish(),
								username: z.string().nullish(),
								location_name: z.string().nullish(),
								created_time: z.string().nullish(),
								hashtags: z.array(z.string()).nullish(),
								content: z.string().nullish(),
								votes_up: numeric.nullish(),
								votes_down: numeric.nullish(),
								post_id: reference.nullish(),
								post_link: z.string().nullish(),
								hashtag_name: z.string().nullish(),
							})
							.nullish(),
						review_id: reference.nullish(),
						review: z.record(z.string(), z.json()).nullish(),
						product: z.record(z.string(), z.json()).nullish(),
						updated_at: z.string().nullish(),
						thumbnail_url: z.string().nullish(),
						standard_resolution_url: z.string().nullish(),
						entry_id: reference.nullish(),
						ref_id: reference.nullish(),
						syndication: z
							.looseObject({
								partner_id: reference.nullish(),
								player_id: reference.nullish(),
							})
							.nullish(),
						product_info: z.json().nullish(),
					}),
				)
				.nullish(),
			shop_owner: z.json().nullish(),
		})
		.nullish(),
});
const mediaImportImagesOutput = z.null();
const mediaImportVideosOutput = z.looseObject({
	message: z.string().nullish(),
	log_file: z.string().nullish(),
});
const mediaListVideoErrorsOutput = z.array(
	z.looseObject({
		error: z.string().nullish(),
		user_name: z.string().nullish(),
		user_email: z.string().nullish(),
		file_name: z.string().nullish(),
		created_time: z.string().nullish(),
		source: z.string().nullish(),
	}),
);
const couponsListOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
	response: z
		.looseObject({
			coupons: z.array(z.looseObject({ code: z.string().nullish() })).nullish(),
		})
		.nullish(),
});
const couponsUploadOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
	response: z
		.looseObject({
			total_codes: numeric.nullish(),
			errors: z
				.looseObject({
					empty_cell: z
						.looseObject({
							error_text: z.string().nullish(),
							error_count: numeric.nullish(),
						})
						.nullish(),
					code_length: z
						.looseObject({
							error_text: z.string().nullish(),
							error_count: numeric.nullish(),
						})
						.nullish(),
					duplicate_code: z
						.looseObject({
							error_text: z.string().nullish(),
							error_count: numeric.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			new_codes: numeric.nullish(),
		})
		.nullish(),
});
const couponsDeleteAllOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
});
const emailsUnsubscribeOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
	response: z
		.looseObject({
			unsubscribers: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						user_email: z.string().nullish(),
						email_type_id: reference.nullish(),
						unsubscribed_by_name: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const emailsResubscribeOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
	response: z
		.looseObject({
			unsubscribers: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						user_email: z.string().nullish(),
						email_type_id: reference.nullish(),
						unsubscribed_by_name: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const reviewPagesGetUrlOutput = z.looseObject({
	code: numeric.nullish(),
	message: z.string().nullish(),
	response: z.looseObject({ reviews_me_url: z.string().nullish() }).nullish(),
});
const reviewPagesCheckSubdomainOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
	response: z
		.looseObject({
			subdomain: z
				.looseObject({
					available: z.string().nullish(),
					subdomain: z.string().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const syndicationListRetailersOutput = z.looseObject({
	SyndicatedAccounts: z.array(
		z.looseObject({
			retailerId: reference.nullish(),
			retailerName: z.string().nullish(),
			accountStatus: z.string().nullish(),
			shopDomain: z.string().nullish(),
			integrationStartDate: z.string().nullish(),
			retailerAttributes: z.record(z.string(), z.string()).nullish(),
		}),
	),
});
const privacyCheckOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
	response: z.looseObject({ has_data: z.boolean().nullish() }).nullish(),
});
const privacyEmailShopperDataOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
});
const privacyEraseShopperOutput = z.looseObject({
	status: z
		.looseObject({ code: numeric.nullish(), message: z.string().nullish() })
		.nullish(),
});
const webhookTargetsListOutput = z.looseObject({
	webhook_targets: z.array(
		z.looseObject({
			yotpo_id: reference.nullish(),
			url: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			source: z.string().nullish(),
		}),
	),
});
const webhookTargetsGetOutput = z.looseObject({
	webhook_target: z
		.looseObject({
			yotpo_id: reference.nullish(),
			url: z.string().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			source: z.string().nullish(),
		})
		.nullish(),
});
const webhookTargetsCreateOutput = z.looseObject({
	webhook_target: z.looseObject({ yotpo_id: reference.nullish() }).nullish(),
});
const webhookTargetsUpdateOutput = z.null();
const webhookTargetsDeleteOutput = z.null();
const webhookFiltersListOutput = z.looseObject({
	webhook_filters: z.array(
		z.looseObject({
			yotpo_id: reference.nullish(),
			events: z.array(z.string()).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			source: z.string().nullish(),
		}),
	),
});
const webhookFiltersGetOutput = z.looseObject({
	webhook_filter: z
		.looseObject({
			yotpo_id: reference.nullish(),
			events: z.array(z.string()).nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			source: z.string().nullish(),
		})
		.nullish(),
});
const webhookFiltersCreateOutput = z.looseObject({
	webhook_filter: z.looseObject({ yotpo_id: reference.nullish() }).nullish(),
});
const webhookFiltersUpdateOutput = z.null();
const webhookFiltersDeleteOutput = z.null();
const webhookSubscriptionsListOutput = z.looseObject({
	webhook_subscriptions: z.array(
		z.looseObject({
			yotpo_id: reference.nullish(),
			target_id: reference.nullish(),
			filter_id: reference.nullish(),
			active: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			source: z.string().nullish(),
		}),
	),
});
const webhookSubscriptionsGetOutput = z.looseObject({
	webhook_subscription: z
		.looseObject({
			yotpo_id: reference.nullish(),
			target_id: reference.nullish(),
			filter_id: reference.nullish(),
			active: z.boolean().nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			source: z.string().nullish(),
		})
		.nullish(),
});
const webhookSubscriptionsCreateOutput = z.looseObject({
	webhook_subscription: z
		.looseObject({ yotpo_id: reference.nullish() })
		.nullish(),
});
const webhookSubscriptionsUpdateOutput = z.null();
const webhookSubscriptionsDeleteOutput = z.null();
const loyaltyCustomersGetOutput = z.looseObject({
	yotpo_customer_id: reference.nullish(),
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	phone_number: z.string().nullish(),
	third_party_id: reference.nullish(),
	thirty_party_id: reference.nullish(),
	pos_account_id: reference.nullish(),
	has_store_account: z.boolean().nullish(),
	opt_in: z.boolean().nullish(),
	opted_in_at: z.string().nullish(),
	total_spend_cents: numeric.nullish(),
	total_purchases: numeric.nullish(),
	last_purchase_at: z.string().nullish(),
	last_seen_at: z.string().nullish(),
	perks_redeemed: numeric.nullish(),
	points_balance: numeric.nullish(),
	points_earned: numeric.nullish(),
	points_expire_at: z.string().nullish(),
	next_points_expire_on: z.string().nullish(),
	next_points_expire_amount: numeric.nullish(),
	credit_balance: z.string().nullish(),
	credit_balance_in_customer_currency: z.string().nullish(),
	birthday_month: numeric.nullish(),
	birth_day: numeric.nullish(),
	birthday_year: numeric.nullish(),
	anniversary_month: numeric.nullish(),
	anniversary_day: numeric.nullish(),
	anniversary_year: numeric.nullish(),
	vip_tier_name: z.string().nullish(),
	vip_tier_entry_date: z.string().nullish(),
	vip_tier_expiration: z.string().nullish(),
	vip_tier_actions_completed: z
		.looseObject({
			points_earned: numeric.nullish(),
			amount_spent_cents: numeric.nullish(),
			amount_spent_cents_in_customer_currency: numeric.nullish(),
			purchases_made: numeric.nullish(),
			referrals_completed: numeric.nullish(),
			campaigns_completed: z.array(numeric).nullish(),
		})
		.nullish(),
	vip_tier_maintenance_requirements: z
		.looseObject({
			points_needed: numeric.nullish(),
			amount_cents_needed: numeric.nullish(),
			amount_cents_needed_in_customer_currency: numeric.nullish(),
			purchases_needed: numeric.nullish(),
			referrals_needed: numeric.nullish(),
			campaigns_needed: z.array(numeric).nullish(),
		})
		.nullish(),
	vip_tier_upgrade_requirements: z
		.looseObject({
			points_needed: numeric.nullish(),
			amount_cents_needed: numeric.nullish(),
			amount_cents_needed_in_customer_currency: numeric.nullish(),
			purchases_needed: numeric.nullish(),
			referrals_needed: numeric.nullish(),
			campaigns_needed: z.array(numeric).nullish(),
		})
		.nullish(),
	history_items: z
		.array(
			z.looseObject({
				created_at: z.string().nullish(),
				date: z.string().nullish(),
				completed_at: z.string().nullish(),
				action: z.string().nullish(),
				redemption_option_id: reference.nullish(),
				points: numeric.nullish(),
				status: z.string().nullish(),
				action_name: z.string().nullish(),
				order_ids: z.array(reference).nullish(),
			}),
		)
		.nullish(),
	referral_code: z
		.looseObject({
			code: z.string().nullish(),
			email: z.string().nullish(),
			shares: numeric.nullish(),
			facebook_shares: numeric.nullish(),
			twitter_shares: numeric.nullish(),
			email_shares: numeric.nullish(),
			emails_sent: numeric.nullish(),
			emails_viewed: numeric.nullish(),
			links_clicked_from_email: numeric.nullish(),
			links_clicked_from_twitter: numeric.nullish(),
			links_clicked_from_facebook: numeric.nullish(),
			unique_clicks: numeric.nullish(),
			total_clicks: numeric.nullish(),
			orders: numeric.nullish(),
			amount_cents: numeric.nullish(),
			average_amount_cents: numeric.nullish(),
			expires_at: z.string().nullish(),
			expired: z.boolean().nullish(),
			completed_referral_customers: z
				.array(z.record(z.string(), z.json()))
				.nullish(),
		})
		.nullish(),
});
const loyaltyCustomersListRecentOutput = z.looseObject({
	metadata: z.looseObject({ next_page_info: z.string().nullish() }).nullish(),
	customers: z.array(
		z.looseObject({
			yotpo_customer_id: reference.nullish(),
			email: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			phone_number: z.string().nullish(),
			third_party_id: reference.nullish(),
			thirty_party_id: reference.nullish(),
			pos_account_id: reference.nullish(),
			has_store_account: z.boolean().nullish(),
			opt_in: z.boolean().nullish(),
			opted_in_at: z.string().nullish(),
			total_spend_cents: numeric.nullish(),
			total_purchases: numeric.nullish(),
			last_purchase_at: z.string().nullish(),
			last_seen_at: z.string().nullish(),
			perks_redeemed: numeric.nullish(),
			points_balance: numeric.nullish(),
			points_earned: numeric.nullish(),
			points_expire_at: z.string().nullish(),
			next_points_expire_on: z.string().nullish(),
			next_points_expire_amount: numeric.nullish(),
			credit_balance: z.string().nullish(),
			credit_balance_in_customer_currency: z.string().nullish(),
			birthday_month: numeric.nullish(),
			birth_day: numeric.nullish(),
			birthday_year: numeric.nullish(),
			anniversary_month: numeric.nullish(),
			anniversary_day: numeric.nullish(),
			anniversary_year: numeric.nullish(),
			vip_tier_name: z.string().nullish(),
			vip_tier_entry_date: z.string().nullish(),
			vip_tier_expiration: z.string().nullish(),
			vip_tier_actions_completed: z
				.looseObject({
					points_earned: numeric.nullish(),
					amount_spent_cents: numeric.nullish(),
					amount_spent_cents_in_customer_currency: numeric.nullish(),
					purchases_made: numeric.nullish(),
					referrals_completed: numeric.nullish(),
					campaigns_completed: z.array(numeric).nullish(),
				})
				.nullish(),
			vip_tier_maintenance_requirements: z
				.looseObject({
					points_needed: numeric.nullish(),
					amount_cents_needed: numeric.nullish(),
					amount_cents_needed_in_customer_currency: numeric.nullish(),
					purchases_needed: numeric.nullish(),
					referrals_needed: numeric.nullish(),
					campaigns_needed: z.array(numeric).nullish(),
				})
				.nullish(),
			vip_tier_upgrade_requirements: z
				.looseObject({
					points_needed: numeric.nullish(),
					amount_cents_needed: numeric.nullish(),
					amount_cents_needed_in_customer_currency: numeric.nullish(),
					purchases_needed: numeric.nullish(),
					referrals_needed: numeric.nullish(),
					campaigns_needed: z.array(numeric).nullish(),
				})
				.nullish(),
			history_items: z
				.array(
					z.looseObject({
						created_at: z.string().nullish(),
						date: z.string().nullish(),
						completed_at: z.string().nullish(),
						action: z.string().nullish(),
						redemption_option_id: reference.nullish(),
						points: numeric.nullish(),
						status: z.string().nullish(),
						action_name: z.string().nullish(),
						order_ids: z.array(reference).nullish(),
					}),
				)
				.nullish(),
			referral_code: z
				.looseObject({
					code: z.string().nullish(),
					email: z.string().nullish(),
					shares: numeric.nullish(),
					facebook_shares: numeric.nullish(),
					twitter_shares: numeric.nullish(),
					email_shares: numeric.nullish(),
					emails_sent: numeric.nullish(),
					emails_viewed: numeric.nullish(),
					links_clicked_from_email: numeric.nullish(),
					links_clicked_from_twitter: numeric.nullish(),
					links_clicked_from_facebook: numeric.nullish(),
					unique_clicks: numeric.nullish(),
					total_clicks: numeric.nullish(),
					orders: numeric.nullish(),
					amount_cents: numeric.nullish(),
					average_amount_cents: numeric.nullish(),
					expires_at: z.string().nullish(),
					expired: z.boolean().nullish(),
					completed_referral_customers: z
						.array(z.record(z.string(), z.json()))
						.nullish(),
				})
				.nullish(),
		}),
	),
});
const loyaltyCustomersSaveOutput = z.null();
const loyaltyCustomersSetBirthdayOutput = z.null();
const loyaltyCustomersGetAnniversaryOutput = z.looseObject({
	customer_anniversary: z
		.looseObject({
			day: numeric.nullish(),
			month: numeric.nullish(),
			year: numeric.nullish(),
		})
		.nullish(),
});
const loyaltyCustomersSetAnniversaryOutput = z.null();
const loyaltyCustomersDeleteAnniversaryOutput = z.null();
const loyaltyCustomersListTagsOutput = z.looseObject({
	tags: z.array(z.string()),
});
const loyaltyCustomersAddTagsOutput = z.looseObject({
	added_tags: z.array(z.string()).nullish(),
});
const loyaltyCustomersRemoveTagsOutput = z.looseObject({
	removed_tags: z.array(z.string()).nullish(),
});
const loyaltyPointsAdjustOutput = z.looseObject({
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	merchant_id: reference.nullish(),
	customer_id: reference.nullish(),
	type: z.string().nullish(),
	referral_id: reference.nullish(),
	ip_address: z.string().nullish(),
	user_agent_id: reference.nullish(),
	parent_perk_id: reference.nullish(),
	name: z.string().nullish(),
});
const loyaltyPointsRecordActionOutput = z.looseObject({
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	merchant_id: reference.nullish(),
	customer_id: reference.nullish(),
	type: z.string().nullish(),
	ip_address: z.string().nullish(),
	referral_id: reference.nullish(),
	user_agent_id: reference.nullish(),
	parent_perk_id: reference.nullish(),
	name: z.string().nullish(),
});
const loyaltyPointsEndActionTierOutput = z.null();
const loyaltyOrdersCreateOutput = z.null();
const loyaltyOrdersRefundOutput = z.null();
const loyaltyCampaignsListOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		type: z.string().nullish(),
		title: z.string().nullish(),
		details: z.string().nullish(),
		title_with_multi_currency_template: z.string().nullish(),
		details_with_multi_currency_template: z.string().nullish(),
		unrendered_title: z.string().nullish(),
		unrendered_details: z.string().nullish(),
		admin_display_name: z.string().nullish(),
		reward_text: z.string().nullish(),
		cta_text: z.string().nullish(),
		icon: z.string().nullish(),
		display_order: numeric.nullish(),
		action_name: z.string().nullish(),
		min_actions_required: numeric.nullish(),
		max_completions_per_user: numeric.nullish(),
		share_text: z.string().nullish(),
		url: z.string().nullish(),
		username: z.string().nullish(),
		entity_id: reference.nullish(),
		hashtags: z.string().nullish(),
		question: z.string().nullish(),
		default_email_body: z.string().nullish(),
		ask_year: z.boolean().nullish(),
		extra_copy1: z.string().nullish(),
		extra_copy2: z.string().nullish(),
		include_audience_ids: reference.nullish(),
		exclude_audience_ids: reference.nullish(),
		include_audience_names: z.string().nullish(),
		exclude_audience_names: z.string().nullish(),
		created_at: z.string().nullish(),
		updated_at: z.string().nullish(),
		expires_at: z.string().nullish(),
		ends_at: z.string().nullish(),
		product_restrictions: z
			.looseObject({
				points_calculated_on: z.string().nullish(),
				required_product_ids: z.array(reference).nullish(),
				required_product_tags: z.array(z.string()).nullish(),
				required_product_types: z.array(z.string()).nullish(),
				excluded_product_types: z.array(z.string()).nullish(),
			})
			.nullish(),
		status: z
			.looseObject({
				global_completions_left: numeric.nullish(),
				customer_actions_completed: numeric.nullish(),
				customer_times_completed: numeric.nullish(),
				customer_minutes_until_next_action: numeric.nullish(),
				customer_minutes_until_next_completion: numeric.nullish(),
			})
			.nullish(),
	}),
);
const loyaltyCampaignsListLimitedOutput = z.looseObject({
	campaigns: z.array(
		z.looseObject({
			id: reference.nullish(),
			created_at: z.string().nullish(),
			updated_at: z.string().nullish(),
			name: z.string().nullish(),
			displayed_text: z.string().nullish(),
			status: z.string().nullish(),
			config: z
				.looseObject({
					type: z.string().nullish(),
					points: numeric.nullish(),
					earning_rule_id: reference.nullish(),
					multiplier: numeric.nullish(),
					include_audience_ids: z.array(reference).nullish(),
					exclude_audience_ids: z.array(reference).nullish(),
					require_product_by_ids: z.array(reference).nullish(),
					require_product_by_tags: z.array(z.string()).nullish(),
				})
				.nullish(),
			start_at: z.string().nullish(),
			end_at: z.string().nullish(),
			audience: z
				.looseObject({
					type: z.string().nullish(),
					status: z.string().nullish(),
					config: z.record(z.string(), z.json()).nullish(),
				})
				.nullish(),
			audience_details: z
				.looseObject({
					uploaded_at: z.string().nullish(),
					scheduled_at: z.string().nullish(),
					import_finished_at: z.string().nullish(),
					validated_at: z.string().nullish(),
					stats: z
						.looseObject({
							initial_count: numeric.nullish(),
							accepted_count: numeric.nullish(),
							rejected_count: numeric.nullish(),
							processed_count: numeric.nullish(),
							failed_count: numeric.nullish(),
						})
						.nullish(),
					available_reports: z.array(z.string()).nullish(),
				})
				.nullish(),
			failure_info: z
				.looseObject({
					code: z.string().nullish(),
					message: z.string().nullish(),
					failed_at: z.string().nullish(),
				})
				.nullish(),
			campaign_owner_email: z.string().nullish(),
			campaign_timezone: z.string().nullish(),
		}),
	),
	pagination: z
		.looseObject({
			page: numeric.nullish(),
			page_size: numeric.nullish(),
			total_elements: numeric.nullish(),
			total_pages: numeric.nullish(),
		})
		.nullish(),
});
const loyaltyCampaignsGetLimitedOutput = z.looseObject({
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	name: z.string().nullish(),
	displayed_text: z.string().nullish(),
	status: z.string().nullish(),
	config: z
		.looseObject({
			type: z.string().nullish(),
			points: numeric.nullish(),
			earning_rule_id: reference.nullish(),
			multiplier: numeric.nullish(),
			include_audience_ids: z.array(reference).nullish(),
			exclude_audience_ids: z.array(reference).nullish(),
			require_product_by_ids: z.array(reference).nullish(),
			require_product_by_tags: z.array(z.string()).nullish(),
		})
		.nullish(),
	start_at: z.string().nullish(),
	end_at: z.string().nullish(),
	audience: z
		.looseObject({
			type: z.string().nullish(),
			status: z.string().nullish(),
			config: z.record(z.string(), z.json()).nullish(),
		})
		.nullish(),
	audience_details: z
		.looseObject({
			uploaded_at: z.string().nullish(),
			scheduled_at: z.string().nullish(),
			import_finished_at: z.string().nullish(),
			validated_at: z.string().nullish(),
			stats: z
				.looseObject({
					initial_count: numeric.nullish(),
					accepted_count: numeric.nullish(),
					rejected_count: numeric.nullish(),
					processed_count: numeric.nullish(),
					failed_count: numeric.nullish(),
				})
				.nullish(),
			available_reports: z.array(z.string()).nullish(),
		})
		.nullish(),
	failure_info: z
		.looseObject({
			code: z.string().nullish(),
			message: z.string().nullish(),
			failed_at: z.string().nullish(),
		})
		.nullish(),
	campaign_owner_email: z.string().nullish(),
	campaign_timezone: z.string().nullish(),
});
const loyaltyRewardsListOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		unrendered_name: z.string().nullish(),
		unrendered_description: z.string().nullish(),
		icon: z.string().nullish(),
		cost_text: z.string().nullish(),
		amount: numeric.nullish(),
		type: z.string().nullish(),
		discount_type: z.string().nullish(),
		discount_amount_cents: numeric.nullish(),
		discount_rate_cents: numeric.nullish(),
		discount_percentage: numeric.nullish(),
		discount_value_cents: numeric.nullish(),
		applies_to_product_type: z.string().nullish(),
		duration: z.string().nullish(),
		cart_greater_than: z.string().nullish(),
		discount_with_currency: z.string().nullish(),
	}),
);
const loyaltyRewardsListIssuedOutput = z.looseObject({
	reward_instances: z.array(
		z.looseObject({
			id: reference.nullish(),
			reward_option_id: reference.nullish(),
			reward_text: z.string().nullish(),
			discount_type: z.string().nullish(),
			used: z.boolean().nullish(),
			created_at: z.string().nullish(),
			expiration_date: z.string().nullish(),
			customer_id: reference.nullish(),
			customer_store_account_id: reference.nullish(),
			customer_email: z.string().nullish(),
			custom_fields: z
				.looseObject({
					discount_amount_cents: numeric.nullish(),
					discount_percentage: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	pagination: z.looseObject({ next_page_info: z.string().nullish() }).nullish(),
});
const loyaltyRewardsUploadCodesOutput = z.looseObject({
	id: reference.nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	unrendered_name: z.string().nullish(),
	unrendered_description: z.string().nullish(),
	icon: z.string().nullish(),
	cost_text: z.string().nullish(),
	amount: numeric.nullish(),
	type: z.string().nullish(),
	discount_type: z.string().nullish(),
	discount_amount_cents: numeric.nullish(),
	discount_rate_cents: numeric.nullish(),
	discount_percentage: numeric.nullish(),
	discount_value_cents: numeric.nullish(),
	applies_to_product_type: z.string().nullish(),
	duration: z.string().nullish(),
	cart_greater_than: z.string().nullish(),
	discount_with_currency: z.string().nullish(),
});
const loyaltyRewardsFindCodeOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		code: z.string().nullish(),
		third_party_id: reference.nullish(),
		point_redemption_id: reference.nullish(),
		email: z.string().nullish(),
	}),
);
const loyaltyRewardsRedeemOutput = z.looseObject({
	id: reference.nullish(),
	created_at: z.string().nullish(),
	updated_at: z.string().nullish(),
	reward_text: z.string().nullish(),
	approved: z.boolean().nullish(),
	approved_at: z.string().nullish(),
	is_admin: z.boolean().nullish(),
	is_pos: z.boolean().nullish(),
	at_checkout: z.boolean().nullish(),
	amount: numeric.nullish(),
	token: z.string().nullish(),
	third_party_id: reference.nullish(),
	third_party_rule_id: reference.nullish(),
	code: z.string().nullish(),
});
const loyaltyRewardsApproveCancellationOutput = z.null();
const loyaltyRewardsMarkUsedOutput = z.null();
const loyaltyRewardsGetProductPointsOutput = z.looseObject({
	product_potential_earnings: z
		.looseObject({ points: numeric.nullish() })
		.nullish(),
});
const loyaltyRewardsGetVariantPointsOutput = z.looseObject({
	product_potential_points: z
		.looseObject({
			variants_with_points: z
				.array(
					z.looseObject({
						id: reference.nullish(),
						price: numeric.nullish(),
						points: numeric.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const loyaltyTiersListOutput = z.array(
	z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		description: z.string().nullish(),
		type: z.string().nullish(),
		points_multiplier: z.string().nullish(),
		points_reward: numeric.nullish(),
		coupon_reward: z.string().nullish(),
		entry_threshold: z
			.looseObject({
				points_earned: numeric.nullish(),
				amount_spent_cents: numeric.nullish(),
				purchases_made: numeric.nullish(),
				referrals_completed: numeric.nullish(),
				requirements_needed: z.string().nullish(),
			})
			.nullish(),
		retain_threshold: z
			.looseObject({
				points_earned: numeric.nullish(),
				amount_spent_cents: numeric.nullish(),
				purchases_made: numeric.nullish(),
				referrals_completed: numeric.nullish(),
			})
			.nullish(),
		regain_threshold: z
			.looseObject({
				points_earned: numeric.nullish(),
				amount_spent_cents: numeric.nullish(),
				purchases_made: numeric.nullish(),
				referrals_completed: numeric.nullish(),
			})
			.nullish(),
	}),
);
const loyaltyTiersGetProgramOutput = z.looseObject({
	tier_placement_start_date: z.string().nullish(),
	purchase_effectiveness_delay_in_days: numeric.nullish(),
	ignore_pre_opt_in_actions: z.boolean().nullish(),
	program_eligibility: z.looseObject({ type: z.string().nullish() }).nullish(),
	tier_term: z.looseObject({ type: z.string().nullish() }).nullish(),
	rewards_and_benefits_general_settings: z
		.looseObject({ skip_intermediate_rewards: z.boolean().nullish() })
		.nullish(),
	tiers: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				name: z.string().nullish(),
				rank: numeric.nullish(),
				customer_tag: z.string().nullish(),
				criteria: z
					.looseObject({
						type: z.string().nullish(),
						points: numeric.nullish(),
					})
					.nullish(),
				rewards_and_benefits: z
					.looseObject({
						action_text: z.string().nullish(),
						reward_blueprints: z
							.array(z.record(z.string(), z.json()))
							.nullish(),
						benefits: z
							.looseObject({
								points_multiplier: z
									.looseObject({
										multiplier: numeric.nullish(),
										apply_to_earning_rules: z.array(numeric).nullish(),
										apply_multiplier_to_future_campaigns: z.boolean().nullish(),
									})
									.nullish(),
								birthday_earning_rule_id: reference.nullish(),
								anniversary_earning_rule_id: reference.nullish(),
								free_shipping_rule_id: reference.nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		)
		.nullish(),
});
const loyaltyTiersGetProgramStatusOutput = z.looseObject({
	status: z.string().nullish(),
	substatus: z.string().nullish(),
});
const loyaltyTiersAssignOutput = z.looseObject({
	status: z.string().nullish(),
});
const referralsListProgramsOutput = z.looseObject({
	programs: z.array(
		z.looseObject({
			external_id: reference.nullish(),
			active: z.boolean().nullish(),
			verification_method: z.string().nullish(),
			landing_page_url: z.string().nullish(),
			store_signup_url: z.string().nullish(),
			show_rewards_button: z.boolean().nullish(),
			friend_reward: z
				.looseObject({
					reward_type: z.string().nullish(),
					reward_option_id: reference.nullish(),
					action_text: z.string().nullish(),
				})
				.nullish(),
			advocate_reward: z
				.looseObject({
					reward_type: z.string().nullish(),
					reward_option_id: reference.nullish(),
					action_text: z.string().nullish(),
				})
				.nullish(),
			auto_apply_friend_coupon: z.boolean().nullish(),
			hide_friend_coupon: z.boolean().nullish(),
			advocate_logged_in_requirement: z.boolean().nullish(),
			validation_rules: z
				.looseObject({ min_spent: numeric.nullish() })
				.nullish(),
			referral_link_host: z.string().nullish(),
		}),
	),
});
const referralsGetLinkOutput = z.looseObject({
	id: reference.nullish(),
	merchant_id: reference.nullish(),
	email: z.string().nullish(),
	referral_receipts: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				referral_code_id: reference.nullish(),
				customer_id: reference.nullish(),
				signed_up_at: z.string().nullish(),
				completed_at: z.string().nullish(),
				email: z.string().nullish(),
				merchant_id: reference.nullish(),
				source: z.string().nullish(),
				source_host: z.json().nullish(),
				reminder_job_id: z.json().nullish(),
			}),
		)
		.nullish(),
	referral_link: z.string().nullish(),
	referral_discount_code: z.string().nullish(),
	referral_discount_code_id: reference.nullish(),
});
const referralsSendInvitesOutput = z.null();
const loyaltyPrivacyCheckOutput = z.looseObject({
	response: z.looseObject({ has_data: z.boolean().nullish() }).nullish(),
});
const loyaltyPrivacyEmailShopperDataOutput = z.null();
const loyaltyPrivacyAnonymizeShopperOutput = z.null();
export const yotpoEndpointOutputSchemas: {
	'products.list': typeof productsListOutput;
	'products.get': typeof productsGetOutput;
	'products.create': typeof productsCreateOutput;
	'products.update': typeof productsUpdateOutput;
	'variants.list': typeof variantsListOutput;
	'variants.get': typeof variantsGetOutput;
	'variants.create': typeof variantsCreateOutput;
	'variants.update': typeof variantsUpdateOutput;
	'collections.list': typeof collectionsListOutput;
	'collections.listForProduct': typeof collectionsListForProductOutput;
	'collections.listProducts': typeof collectionsListProductsOutput;
	'collections.create': typeof collectionsCreateOutput;
	'collections.update': typeof collectionsUpdateOutput;
	'collections.addProduct': typeof collectionsAddProductOutput;
	'collections.removeProduct': typeof collectionsRemoveProductOutput;
	'orders.list': typeof ordersListOutput;
	'orders.get': typeof ordersGetOutput;
	'orders.create': typeof ordersCreateOutput;
	'orders.update': typeof ordersUpdateOutput;
	'orders.record': typeof ordersRecordOutput;
	'fulfillments.list': typeof fulfillmentsListOutput;
	'fulfillments.get': typeof fulfillmentsGetOutput;
	'fulfillments.create': typeof fulfillmentsCreateOutput;
	'fulfillments.update': typeof fulfillmentsUpdateOutput;
	'customers.list': typeof customersListOutput;
	'customers.save': typeof customersSaveOutput;
	'segments.list': typeof segmentsListOutput;
	'segments.get': typeof segmentsGetOutput;
	'reviews.list': typeof reviewsListOutput;
	'reviews.get': typeof reviewsGetOutput;
	'reviews.listForUser': typeof reviewsListForUserOutput;
	'reviews.create': typeof reviewsCreateOutput;
	'reviews.addImages': typeof reviewsAddImagesOutput;
	'reviews.getMetadata': typeof reviewsGetMetadataOutput;
	'reviews.addMetadata': typeof reviewsAddMetadataOutput;
	'reviews.updateMetadata': typeof reviewsUpdateMetadataOutput;
	'reviews.setIncentivized': typeof reviewsSetIncentivizedOutput;
	'reviews.getFilterValues': typeof reviewsGetFilterValuesOutput;
	'reviews.getSummary': typeof reviewsGetSummaryOutput;
	'reviews.getMetrics': typeof reviewsGetMetricsOutput;
	'reviews.listOpportunities': typeof reviewsListOpportunitiesOutput;
	'reviews.markOpportunity': typeof reviewsMarkOpportunityOutput;
	'storefront.listProductReviews': typeof storefrontListProductReviewsOutput;
	'storefront.searchProductReviews': typeof storefrontSearchProductReviewsOutput;
	'storefront.listStoreReviews': typeof storefrontListStoreReviewsOutput;
	'storefront.searchStoreReviews': typeof storefrontSearchStoreReviewsOutput;
	'storefront.listTopProductReviews': typeof storefrontListTopProductReviewsOutput;
	'storefront.listTopStoreReviews': typeof storefrontListTopStoreReviewsOutput;
	'storefront.listRatings': typeof storefrontListRatingsOutput;
	'storefront.getProductRating': typeof storefrontGetProductRatingOutput;
	'storefront.getStarDistribution': typeof storefrontGetStarDistributionOutput;
	'storefront.getProductData': typeof storefrontGetProductDataOutput;
	'storefront.getProductFilters': typeof storefrontGetProductFiltersOutput;
	'storefront.listTopics': typeof storefrontListTopicsOutput;
	'storefront.listReviewMedia': typeof storefrontListReviewMediaOutput;
	'storefront.makeRichSnippet': typeof storefrontMakeRichSnippetOutput;
	'storefront.getReviewMarkup': typeof storefrontGetReviewMarkupOutput;
	'storefront.listPromotedProducts': typeof storefrontListPromotedProductsOutput;
	'storefront.listPromotedForProduct': typeof storefrontListPromotedForProductOutput;
	'storefront.listGalleryMedia': typeof storefrontListGalleryMediaOutput;
	'storefront.getGalleryItem': typeof storefrontGetGalleryItemOutput;
	'questions.list': typeof questionsListOutput;
	'questions.listForProduct': typeof questionsListForProductOutput;
	'questions.count': typeof questionsCountOutput;
	'questions.listAnswered': typeof questionsListAnsweredOutput;
	'questions.create': typeof questionsCreateOutput;
	'questions.createAndEmail': typeof questionsCreateAndEmailOutput;
	'questions.answer': typeof questionsAnswerOutput;
	'questions.archive': typeof questionsArchiveOutput;
	'media.list': typeof mediaListOutput;
	'media.listAlbums': typeof mediaListAlbumsOutput;
	'media.listForAlbum': typeof mediaListForAlbumOutput;
	'media.listForProduct': typeof mediaListForProductOutput;
	'media.importImages': typeof mediaImportImagesOutput;
	'media.importVideos': typeof mediaImportVideosOutput;
	'media.listVideoErrors': typeof mediaListVideoErrorsOutput;
	'coupons.list': typeof couponsListOutput;
	'coupons.upload': typeof couponsUploadOutput;
	'coupons.deleteAll': typeof couponsDeleteAllOutput;
	'emails.unsubscribe': typeof emailsUnsubscribeOutput;
	'emails.resubscribe': typeof emailsResubscribeOutput;
	'reviewPages.getUrl': typeof reviewPagesGetUrlOutput;
	'reviewPages.checkSubdomain': typeof reviewPagesCheckSubdomainOutput;
	'syndication.listRetailers': typeof syndicationListRetailersOutput;
	'privacy.check': typeof privacyCheckOutput;
	'privacy.emailShopperData': typeof privacyEmailShopperDataOutput;
	'privacy.eraseShopper': typeof privacyEraseShopperOutput;
	'webhookTargets.list': typeof webhookTargetsListOutput;
	'webhookTargets.get': typeof webhookTargetsGetOutput;
	'webhookTargets.create': typeof webhookTargetsCreateOutput;
	'webhookTargets.update': typeof webhookTargetsUpdateOutput;
	'webhookTargets.delete': typeof webhookTargetsDeleteOutput;
	'webhookFilters.list': typeof webhookFiltersListOutput;
	'webhookFilters.get': typeof webhookFiltersGetOutput;
	'webhookFilters.create': typeof webhookFiltersCreateOutput;
	'webhookFilters.update': typeof webhookFiltersUpdateOutput;
	'webhookFilters.delete': typeof webhookFiltersDeleteOutput;
	'webhookSubscriptions.list': typeof webhookSubscriptionsListOutput;
	'webhookSubscriptions.get': typeof webhookSubscriptionsGetOutput;
	'webhookSubscriptions.create': typeof webhookSubscriptionsCreateOutput;
	'webhookSubscriptions.update': typeof webhookSubscriptionsUpdateOutput;
	'webhookSubscriptions.delete': typeof webhookSubscriptionsDeleteOutput;
	'loyaltyCustomers.get': typeof loyaltyCustomersGetOutput;
	'loyaltyCustomers.listRecent': typeof loyaltyCustomersListRecentOutput;
	'loyaltyCustomers.save': typeof loyaltyCustomersSaveOutput;
	'loyaltyCustomers.setBirthday': typeof loyaltyCustomersSetBirthdayOutput;
	'loyaltyCustomers.getAnniversary': typeof loyaltyCustomersGetAnniversaryOutput;
	'loyaltyCustomers.setAnniversary': typeof loyaltyCustomersSetAnniversaryOutput;
	'loyaltyCustomers.deleteAnniversary': typeof loyaltyCustomersDeleteAnniversaryOutput;
	'loyaltyCustomers.listTags': typeof loyaltyCustomersListTagsOutput;
	'loyaltyCustomers.addTags': typeof loyaltyCustomersAddTagsOutput;
	'loyaltyCustomers.removeTags': typeof loyaltyCustomersRemoveTagsOutput;
	'loyaltyPoints.adjust': typeof loyaltyPointsAdjustOutput;
	'loyaltyPoints.recordAction': typeof loyaltyPointsRecordActionOutput;
	'loyaltyPoints.endActionTier': typeof loyaltyPointsEndActionTierOutput;
	'loyaltyOrders.create': typeof loyaltyOrdersCreateOutput;
	'loyaltyOrders.refund': typeof loyaltyOrdersRefundOutput;
	'loyaltyCampaigns.list': typeof loyaltyCampaignsListOutput;
	'loyaltyCampaigns.listLimited': typeof loyaltyCampaignsListLimitedOutput;
	'loyaltyCampaigns.getLimited': typeof loyaltyCampaignsGetLimitedOutput;
	'loyaltyRewards.list': typeof loyaltyRewardsListOutput;
	'loyaltyRewards.listIssued': typeof loyaltyRewardsListIssuedOutput;
	'loyaltyRewards.uploadCodes': typeof loyaltyRewardsUploadCodesOutput;
	'loyaltyRewards.findCode': typeof loyaltyRewardsFindCodeOutput;
	'loyaltyRewards.redeem': typeof loyaltyRewardsRedeemOutput;
	'loyaltyRewards.approveCancellation': typeof loyaltyRewardsApproveCancellationOutput;
	'loyaltyRewards.markUsed': typeof loyaltyRewardsMarkUsedOutput;
	'loyaltyRewards.getProductPoints': typeof loyaltyRewardsGetProductPointsOutput;
	'loyaltyRewards.getVariantPoints': typeof loyaltyRewardsGetVariantPointsOutput;
	'loyaltyTiers.list': typeof loyaltyTiersListOutput;
	'loyaltyTiers.getProgram': typeof loyaltyTiersGetProgramOutput;
	'loyaltyTiers.getProgramStatus': typeof loyaltyTiersGetProgramStatusOutput;
	'loyaltyTiers.assign': typeof loyaltyTiersAssignOutput;
	'referrals.listPrograms': typeof referralsListProgramsOutput;
	'referrals.getLink': typeof referralsGetLinkOutput;
	'referrals.sendInvites': typeof referralsSendInvitesOutput;
	'loyaltyPrivacy.check': typeof loyaltyPrivacyCheckOutput;
	'loyaltyPrivacy.emailShopperData': typeof loyaltyPrivacyEmailShopperDataOutput;
	'loyaltyPrivacy.anonymizeShopper': typeof loyaltyPrivacyAnonymizeShopperOutput;
} = {
	'products.list': productsListOutput,
	'products.get': productsGetOutput,
	'products.create': productsCreateOutput,
	'products.update': productsUpdateOutput,
	'variants.list': variantsListOutput,
	'variants.get': variantsGetOutput,
	'variants.create': variantsCreateOutput,
	'variants.update': variantsUpdateOutput,
	'collections.list': collectionsListOutput,
	'collections.listForProduct': collectionsListForProductOutput,
	'collections.listProducts': collectionsListProductsOutput,
	'collections.create': collectionsCreateOutput,
	'collections.update': collectionsUpdateOutput,
	'collections.addProduct': collectionsAddProductOutput,
	'collections.removeProduct': collectionsRemoveProductOutput,
	'orders.list': ordersListOutput,
	'orders.get': ordersGetOutput,
	'orders.create': ordersCreateOutput,
	'orders.update': ordersUpdateOutput,
	'orders.record': ordersRecordOutput,
	'fulfillments.list': fulfillmentsListOutput,
	'fulfillments.get': fulfillmentsGetOutput,
	'fulfillments.create': fulfillmentsCreateOutput,
	'fulfillments.update': fulfillmentsUpdateOutput,
	'customers.list': customersListOutput,
	'customers.save': customersSaveOutput,
	'segments.list': segmentsListOutput,
	'segments.get': segmentsGetOutput,
	'reviews.list': reviewsListOutput,
	'reviews.get': reviewsGetOutput,
	'reviews.listForUser': reviewsListForUserOutput,
	'reviews.create': reviewsCreateOutput,
	'reviews.addImages': reviewsAddImagesOutput,
	'reviews.getMetadata': reviewsGetMetadataOutput,
	'reviews.addMetadata': reviewsAddMetadataOutput,
	'reviews.updateMetadata': reviewsUpdateMetadataOutput,
	'reviews.setIncentivized': reviewsSetIncentivizedOutput,
	'reviews.getFilterValues': reviewsGetFilterValuesOutput,
	'reviews.getSummary': reviewsGetSummaryOutput,
	'reviews.getMetrics': reviewsGetMetricsOutput,
	'reviews.listOpportunities': reviewsListOpportunitiesOutput,
	'reviews.markOpportunity': reviewsMarkOpportunityOutput,
	'storefront.listProductReviews': storefrontListProductReviewsOutput,
	'storefront.searchProductReviews': storefrontSearchProductReviewsOutput,
	'storefront.listStoreReviews': storefrontListStoreReviewsOutput,
	'storefront.searchStoreReviews': storefrontSearchStoreReviewsOutput,
	'storefront.listTopProductReviews': storefrontListTopProductReviewsOutput,
	'storefront.listTopStoreReviews': storefrontListTopStoreReviewsOutput,
	'storefront.listRatings': storefrontListRatingsOutput,
	'storefront.getProductRating': storefrontGetProductRatingOutput,
	'storefront.getStarDistribution': storefrontGetStarDistributionOutput,
	'storefront.getProductData': storefrontGetProductDataOutput,
	'storefront.getProductFilters': storefrontGetProductFiltersOutput,
	'storefront.listTopics': storefrontListTopicsOutput,
	'storefront.listReviewMedia': storefrontListReviewMediaOutput,
	'storefront.makeRichSnippet': storefrontMakeRichSnippetOutput,
	'storefront.getReviewMarkup': storefrontGetReviewMarkupOutput,
	'storefront.listPromotedProducts': storefrontListPromotedProductsOutput,
	'storefront.listPromotedForProduct': storefrontListPromotedForProductOutput,
	'storefront.listGalleryMedia': storefrontListGalleryMediaOutput,
	'storefront.getGalleryItem': storefrontGetGalleryItemOutput,
	'questions.list': questionsListOutput,
	'questions.listForProduct': questionsListForProductOutput,
	'questions.count': questionsCountOutput,
	'questions.listAnswered': questionsListAnsweredOutput,
	'questions.create': questionsCreateOutput,
	'questions.createAndEmail': questionsCreateAndEmailOutput,
	'questions.answer': questionsAnswerOutput,
	'questions.archive': questionsArchiveOutput,
	'media.list': mediaListOutput,
	'media.listAlbums': mediaListAlbumsOutput,
	'media.listForAlbum': mediaListForAlbumOutput,
	'media.listForProduct': mediaListForProductOutput,
	'media.importImages': mediaImportImagesOutput,
	'media.importVideos': mediaImportVideosOutput,
	'media.listVideoErrors': mediaListVideoErrorsOutput,
	'coupons.list': couponsListOutput,
	'coupons.upload': couponsUploadOutput,
	'coupons.deleteAll': couponsDeleteAllOutput,
	'emails.unsubscribe': emailsUnsubscribeOutput,
	'emails.resubscribe': emailsResubscribeOutput,
	'reviewPages.getUrl': reviewPagesGetUrlOutput,
	'reviewPages.checkSubdomain': reviewPagesCheckSubdomainOutput,
	'syndication.listRetailers': syndicationListRetailersOutput,
	'privacy.check': privacyCheckOutput,
	'privacy.emailShopperData': privacyEmailShopperDataOutput,
	'privacy.eraseShopper': privacyEraseShopperOutput,
	'webhookTargets.list': webhookTargetsListOutput,
	'webhookTargets.get': webhookTargetsGetOutput,
	'webhookTargets.create': webhookTargetsCreateOutput,
	'webhookTargets.update': webhookTargetsUpdateOutput,
	'webhookTargets.delete': webhookTargetsDeleteOutput,
	'webhookFilters.list': webhookFiltersListOutput,
	'webhookFilters.get': webhookFiltersGetOutput,
	'webhookFilters.create': webhookFiltersCreateOutput,
	'webhookFilters.update': webhookFiltersUpdateOutput,
	'webhookFilters.delete': webhookFiltersDeleteOutput,
	'webhookSubscriptions.list': webhookSubscriptionsListOutput,
	'webhookSubscriptions.get': webhookSubscriptionsGetOutput,
	'webhookSubscriptions.create': webhookSubscriptionsCreateOutput,
	'webhookSubscriptions.update': webhookSubscriptionsUpdateOutput,
	'webhookSubscriptions.delete': webhookSubscriptionsDeleteOutput,
	'loyaltyCustomers.get': loyaltyCustomersGetOutput,
	'loyaltyCustomers.listRecent': loyaltyCustomersListRecentOutput,
	'loyaltyCustomers.save': loyaltyCustomersSaveOutput,
	'loyaltyCustomers.setBirthday': loyaltyCustomersSetBirthdayOutput,
	'loyaltyCustomers.getAnniversary': loyaltyCustomersGetAnniversaryOutput,
	'loyaltyCustomers.setAnniversary': loyaltyCustomersSetAnniversaryOutput,
	'loyaltyCustomers.deleteAnniversary': loyaltyCustomersDeleteAnniversaryOutput,
	'loyaltyCustomers.listTags': loyaltyCustomersListTagsOutput,
	'loyaltyCustomers.addTags': loyaltyCustomersAddTagsOutput,
	'loyaltyCustomers.removeTags': loyaltyCustomersRemoveTagsOutput,
	'loyaltyPoints.adjust': loyaltyPointsAdjustOutput,
	'loyaltyPoints.recordAction': loyaltyPointsRecordActionOutput,
	'loyaltyPoints.endActionTier': loyaltyPointsEndActionTierOutput,
	'loyaltyOrders.create': loyaltyOrdersCreateOutput,
	'loyaltyOrders.refund': loyaltyOrdersRefundOutput,
	'loyaltyCampaigns.list': loyaltyCampaignsListOutput,
	'loyaltyCampaigns.listLimited': loyaltyCampaignsListLimitedOutput,
	'loyaltyCampaigns.getLimited': loyaltyCampaignsGetLimitedOutput,
	'loyaltyRewards.list': loyaltyRewardsListOutput,
	'loyaltyRewards.listIssued': loyaltyRewardsListIssuedOutput,
	'loyaltyRewards.uploadCodes': loyaltyRewardsUploadCodesOutput,
	'loyaltyRewards.findCode': loyaltyRewardsFindCodeOutput,
	'loyaltyRewards.redeem': loyaltyRewardsRedeemOutput,
	'loyaltyRewards.approveCancellation': loyaltyRewardsApproveCancellationOutput,
	'loyaltyRewards.markUsed': loyaltyRewardsMarkUsedOutput,
	'loyaltyRewards.getProductPoints': loyaltyRewardsGetProductPointsOutput,
	'loyaltyRewards.getVariantPoints': loyaltyRewardsGetVariantPointsOutput,
	'loyaltyTiers.list': loyaltyTiersListOutput,
	'loyaltyTiers.getProgram': loyaltyTiersGetProgramOutput,
	'loyaltyTiers.getProgramStatus': loyaltyTiersGetProgramStatusOutput,
	'loyaltyTiers.assign': loyaltyTiersAssignOutput,
	'referrals.listPrograms': referralsListProgramsOutput,
	'referrals.getLink': referralsGetLinkOutput,
	'referrals.sendInvites': referralsSendInvitesOutput,
	'loyaltyPrivacy.check': loyaltyPrivacyCheckOutput,
	'loyaltyPrivacy.emailShopperData': loyaltyPrivacyEmailShopperDataOutput,
	'loyaltyPrivacy.anonymizeShopper': loyaltyPrivacyAnonymizeShopperOutput,
};
