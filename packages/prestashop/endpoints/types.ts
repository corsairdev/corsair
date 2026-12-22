import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

const scalar = z.union([z.string(), z.number(), z.boolean()]);
const xmlTag = z
	.string()
	.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)
	.refine((k) => !['__proto__', 'constructor', 'prototype'].includes(k));
const associationNames = {
	cart_rows: 'cart_row',
	product_option_values: 'product_option_value',
	categories: 'category',
	products: 'product',
	images: 'image',
	combinations: 'combination',
	product_features: 'product_feature',
	tags: 'tag',
	accessories: 'product',
	groups: 'group',
	attachments: 'attachment',
} as const;
const links = z.partialRecord(
	z.enum(Object.keys(associationNames) as (keyof typeof associationNames)[]),
	z.array(z.record(xmlTag, scalar)),
);
const xmlFields = z
	.record(
		xmlTag.refine((k) => k !== 'id'),
		z.union([scalar, z.record(z.string().regex(/^[1-9]\d*$/), scalar), links]),
	)
	.refine(
		(v) =>
			Object.keys(v).length > 0 &&
			Object.entries(v).every(([k, x]) =>
				k === 'associations'
					? links.safeParse(x).success
					: typeof x !== 'object' ||
						Object.keys(x).every((key) => /^\d+$/.test(key)),
			),
	)
	.describe(
		'Use language IDs for translated text. A plain string replaces every language. Use associations with arrays such as cart_rows, categories or product_option_values.',
	);
function hasSensitiveSetting(value: unknown, names: RegExp): boolean {
	if (!value || typeof value !== 'object') return false;
	return Object.entries(value).some(
		([k, v]) =>
			v !== undefined &&
			![
				'meta',
				'metadata',
				'variables',
				'data',
				'properties',
				'customData',
			].includes(k) &&
			(names.test(k) || hasSensitiveSetting(v, names)),
	);
}
// An absent response payload is different from a collection with zero entries.
function hasPayload(value: unknown) {
	return (
		value === null ||
		typeof value !== 'object' ||
		Array.isArray(value) ||
		Object.keys(value).length > 0
	);
}

export const prestashopEndpointInputSchemas = {
	'products.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'products.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'products.create': z
		.strictObject({ body: xmlFields })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use products.createWithStatus for price, availability or association changes.',
		)
		.transform((v) => ({ ...v, body: { ...v.body, active: 0 } })),
	'products.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use products.updateWithStatus for price, availability or association changes.',
		),
	'products.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'addresses.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'addresses.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'addresses.create': z
		.strictObject({ body: xmlFields })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use addresses.createWithStatus for price, availability or association changes.',
		),
	'addresses.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use addresses.updateWithStatus for price, availability or association changes.',
		),
	'addresses.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'carriers.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'carriers.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'carriers.create': z.strictObject({ body: xmlFields }),
	'carriers.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'carriers.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'cartRules.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'cartRules.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'cartRules.create': z.strictObject({ body: xmlFields }),
	'cartRules.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'cartRules.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'carts.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'carts.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'carts.create': z.strictObject({ body: xmlFields }),
	'carts.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'carts.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'categories.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'categories.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'categories.create': z.strictObject({ body: xmlFields }),
	'categories.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'categories.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'combinations.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'combinations.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'combinations.create': z
		.strictObject({ body: xmlFields })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use combinations.createWithStatus for price, availability or association changes.',
		),
	'combinations.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use combinations.updateWithStatus for price, availability or association changes.',
		),
	'combinations.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'contacts.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'contacts.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'contacts.create': z
		.strictObject({ body: xmlFields })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use contacts.createWithStatus for price, availability or association changes.',
		),
	'contacts.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use contacts.updateWithStatus for price, availability or association changes.',
		),
	'contacts.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'contentManagementSystem.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'contentManagementSystem.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'contentManagementSystem.create': z
		.strictObject({ body: xmlFields })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use contentManagementSystem.createWithStatus for price, availability or association changes.',
		),
	'contentManagementSystem.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use contentManagementSystem.updateWithStatus for price, availability or association changes.',
		),
	'contentManagementSystem.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'countries.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'countries.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'countries.create': z
		.strictObject({ body: xmlFields })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use countries.createWithStatus for price, availability or association changes.',
		),
	'countries.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use countries.updateWithStatus for price, availability or association changes.',
		),
	'countries.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'currencies.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'currencies.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'currencies.create': z.strictObject({ body: xmlFields }),
	'currencies.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use currencies.updateWithStatus for price, availability or association changes.',
		),
	'currencies.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'customerMessages.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'customerMessages.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'customerMessages.create': z.strictObject({ body: xmlFields }),
	'customerMessages.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'customerMessages.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'customerThreads.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'customerThreads.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'customerThreads.create': z.strictObject({ body: xmlFields }),
	'customerThreads.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'customerThreads.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'customers.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'customers.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'customers.create': z.strictObject({ body: xmlFields }),
	'customers.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'customers.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'customizations.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'customizations.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'customizations.create': z.strictObject({ body: xmlFields }),
	'customizations.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use customizations.updateWithStatus for price, availability or association changes.',
		),
	'customizations.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'deliveries.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'deliveries.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'deliveries.create': z.strictObject({ body: xmlFields }),
	'deliveries.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'deliveries.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'groups.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'groups.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'groups.create': z
		.strictObject({ body: xmlFields })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use groups.createWithStatus for price, availability or association changes.',
		),
	'groups.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use groups.updateWithStatus for price, availability or association changes.',
		),
	'groups.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'guests.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'guests.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'guests.create': z
		.strictObject({ body: xmlFields })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use guests.createWithStatus for price, availability or association changes.',
		),
	'guests.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use guests.updateWithStatus for price, availability or association changes.',
		),
	'guests.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'imageTypes.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'imageTypes.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'imageTypes.create': z
		.strictObject({ body: xmlFields })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use imageTypes.createWithStatus for price, availability or association changes.',
		),
	'imageTypes.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use imageTypes.updateWithStatus for price, availability or association changes.',
		),
	'imageTypes.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'languages.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'languages.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'languages.create': z
		.strictObject({ body: xmlFields })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use languages.createWithStatus for price, availability or association changes.',
		),
	'languages.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use languages.updateWithStatus for price, availability or association changes.',
		),
	'languages.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'manufacturers.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'manufacturers.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'manufacturers.create': z
		.strictObject({ body: xmlFields })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use manufacturers.createWithStatus for price, availability or association changes.',
		),
	'manufacturers.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use manufacturers.updateWithStatus for price, availability or association changes.',
		),
	'manufacturers.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'messages.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'messages.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'messages.create': z.strictObject({ body: xmlFields }),
	'messages.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'messages.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'orderCarriers.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'orderCarriers.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'orderCarriers.create': z.strictObject({ body: xmlFields }),
	'orderCarriers.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'orderCarriers.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'orderCartRules.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'orderCartRules.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'orderCartRules.create': z.strictObject({ body: xmlFields }),
	'orderCartRules.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'orderCartRules.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'orderDetails.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'orderDetails.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'orderDetails.create': z.strictObject({ body: xmlFields }),
	'orderDetails.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'orderDetails.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'orderHistories.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'orderHistories.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'orderHistories.create': z.strictObject({ body: xmlFields }),
	'orderHistories.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'orderHistories.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'orderInvoices.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'orderInvoices.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'orderInvoices.create': z.strictObject({ body: xmlFields }),
	'orderInvoices.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'orderInvoices.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'orderReturns.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'orderReturns.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'orderReturns.create': z.strictObject({ body: xmlFields }),
	'orderReturns.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'orderReturns.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'orderSlip.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'orderSlip.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'orderSlip.create': z.strictObject({ body: xmlFields }),
	'orderSlip.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'orderSlip.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'orderStates.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'orderStates.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'orderStates.create': z.strictObject({ body: xmlFields }),
	'orderStates.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'orderStates.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'orders.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'orders.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'orders.create': z.strictObject({ body: xmlFields }),
	'orders.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'orders.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'priceRanges.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'priceRanges.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'priceRanges.create': z
		.strictObject({ body: xmlFields })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use priceRanges.createWithStatus for price, availability or association changes.',
		),
	'priceRanges.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use priceRanges.updateWithStatus for price, availability or association changes.',
		),
	'priceRanges.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'productCustomizationFields.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'productCustomizationFields.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'productCustomizationFields.create': z
		.strictObject({ body: xmlFields })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use productCustomizationFields.createWithStatus for price, availability or association changes.',
		),
	'productCustomizationFields.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use productCustomizationFields.updateWithStatus for price, availability or association changes.',
		),
	'productCustomizationFields.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'productFeatureValues.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'productFeatureValues.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'productFeatureValues.create': z
		.strictObject({ body: xmlFields })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use productFeatureValues.createWithStatus for price, availability or association changes.',
		),
	'productFeatureValues.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use productFeatureValues.updateWithStatus for price, availability or association changes.',
		),
	'productFeatureValues.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'productFeatures.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'productFeatures.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'productFeatures.create': z
		.strictObject({ body: xmlFields })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use productFeatures.createWithStatus for price, availability or association changes.',
		),
	'productFeatures.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use productFeatures.updateWithStatus for price, availability or association changes.',
		),
	'productFeatures.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'productOptionValues.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'productOptionValues.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'productOptionValues.create': z
		.strictObject({ body: xmlFields })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use productOptionValues.createWithStatus for price, availability or association changes.',
		),
	'productOptionValues.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use productOptionValues.updateWithStatus for price, availability or association changes.',
		),
	'productOptionValues.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'productOptions.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'productOptions.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'productOptions.create': z
		.strictObject({ body: xmlFields })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use productOptions.createWithStatus for price, availability or association changes.',
		),
	'productOptions.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use productOptions.updateWithStatus for price, availability or association changes.',
		),
	'productOptions.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'productSuppliers.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'productSuppliers.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'productSuppliers.create': z
		.strictObject({ body: xmlFields })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use productSuppliers.createWithStatus for price, availability or association changes.',
		),
	'productSuppliers.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use productSuppliers.updateWithStatus for price, availability or association changes.',
		),
	'productSuppliers.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'shopGroups.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'shopGroups.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'shopGroups.create': z.strictObject({ body: xmlFields }),
	'shopGroups.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'shopGroups.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'shopUrls.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'shopUrls.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'shopUrls.create': z.strictObject({ body: xmlFields }),
	'shopUrls.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'shopUrls.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'shops.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'shops.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'shops.create': z.strictObject({ body: xmlFields }),
	'shops.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'shops.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'specificPriceRules.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'specificPriceRules.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'specificPriceRules.create': z.strictObject({ body: xmlFields }),
	'specificPriceRules.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'specificPriceRules.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'specificPrices.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'specificPrices.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'specificPrices.create': z.strictObject({ body: xmlFields }),
	'specificPrices.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'specificPrices.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'states.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'states.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'states.create': z
		.strictObject({ body: xmlFields })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use states.createWithStatus for price, availability or association changes.',
		),
	'states.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use states.updateWithStatus for price, availability or association changes.',
		),
	'states.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'stockAvailables.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'stockAvailables.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'stockAvailables.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'stockMovementReasons.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'stockMovementReasons.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'stockMovementReasons.create': z
		.strictObject({ body: xmlFields })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use stockMovementReasons.createWithStatus for price, availability or association changes.',
		),
	'stockMovementReasons.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use stockMovementReasons.updateWithStatus for price, availability or association changes.',
		),
	'stockMovementReasons.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'stockMovements.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'stockMovements.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'stocks.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'stocks.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'stores.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'stores.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'stores.create': z.strictObject({ body: xmlFields }),
	'stores.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use stores.updateWithStatus for price, availability or association changes.',
		),
	'stores.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'suppliers.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'suppliers.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'suppliers.create': z
		.strictObject({ body: xmlFields })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use suppliers.createWithStatus for price, availability or association changes.',
		),
	'suppliers.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use suppliers.updateWithStatus for price, availability or association changes.',
		),
	'suppliers.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'tags.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'tags.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'tags.create': z
		.strictObject({ body: xmlFields })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use tags.createWithStatus for price, availability or association changes.',
		),
	'tags.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use tags.updateWithStatus for price, availability or association changes.',
		),
	'tags.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'taxRuleGroups.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'taxRuleGroups.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'taxRuleGroups.create': z.strictObject({ body: xmlFields }),
	'taxRuleGroups.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'taxRuleGroups.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'taxRules.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'taxRules.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'taxRules.create': z.strictObject({ body: xmlFields }),
	'taxRules.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'taxRules.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'taxes.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'taxes.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'taxes.create': z.strictObject({ body: xmlFields }),
	'taxes.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'taxes.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'warehouses.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'warehouses.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'warehouses.create': z
		.strictObject({ body: xmlFields })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use warehouses.createWithStatus for price, availability or association changes.',
		),
	'warehouses.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use warehouses.updateWithStatus for price, availability or association changes.',
		),
	'weightRanges.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'weightRanges.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'weightRanges.create': z
		.strictObject({ body: xmlFields })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use weightRanges.createWithStatus for price, availability or association changes.',
		),
	'weightRanges.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use weightRanges.updateWithStatus for price, availability or association changes.',
		),
	'weightRanges.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'zones.list': z
		.strictObject({
			date: z.literal(1).optional(),
			limit: z
				.string()
				.regex(/^(?:\d+,)?[1-9]\d*$/)
				.optional(),
			display: z
				.string()
				.regex(/^(?:full|\[[a-zA-Z0-9_]+(?:,[a-zA-Z0-9_]+)*\])$/)
				.optional(),
			sort: z.string().min(1).optional(),
			'filter[id]': z.string().min(1).optional(),
			language: z.number().int().positive().optional(),
			id_shop: z.number().int().positive().optional(),
		})
		.catchall(z.union([z.string(), z.number()]))
		.refine((v) =>
			Object.keys(v).every((k) =>
				/^(?:limit|display|date|sort|language|id_shop|filter\[[a-zA-Z0-9_]+\])$/.test(
					k,
				),
			),
		),
	'zones.get': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
	'zones.create': z
		.strictObject({ body: xmlFields })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use zones.createWithStatus for price, availability or association changes.',
		),
	'zones.update': z
		.strictObject({
			id: z.union([
				z.number().int().positive(),
				z
					.string()
					.regex(/^[1-9][0-9]*$/)
					.transform(Number),
			]),
			body: xmlFields,
		})
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v.body,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest|associations|conversion_rate|price|unit_price|unit_price_ratio|wholesale_price|price_display_method|reduction|show_prices|additional_shipping_cost|ecotax|quantity|out_of_stock|id_category_default|id_tax_rules_group|credit_limit|id_default_group|deleted|group_reduction|id_parent)$/i,
				),
			'Use zones.updateWithStatus for price, availability or association changes.',
		),
	'zones.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'products.createWithStatus': z.strictObject({ body: xmlFields }),
	'products.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'contentManagementSystem.createWithStatus': z.strictObject({
		body: xmlFields,
	}),
	'contentManagementSystem.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'countries.createWithStatus': z.strictObject({ body: xmlFields }),
	'countries.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'currencies.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'languages.createWithStatus': z.strictObject({ body: xmlFields }),
	'languages.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'manufacturers.createWithStatus': z.strictObject({ body: xmlFields }),
	'manufacturers.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'states.createWithStatus': z.strictObject({ body: xmlFields }),
	'states.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'stores.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'suppliers.createWithStatus': z.strictObject({ body: xmlFields }),
	'suppliers.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'zones.createWithStatus': z.strictObject({ body: xmlFields }),
	'zones.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'images.getProductImage': z.strictObject({
		productId: z.number().int().positive(),
		imageId: z.number().int().positive(),
	}),
	'images.addProductImage': z.strictObject({
		productId: z.number().int().positive(),
		body: FileInputSchema,
	}),
	'addresses.createWithStatus': z.strictObject({ body: xmlFields }),
	'addresses.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'combinations.createWithStatus': z.strictObject({ body: xmlFields }),
	'combinations.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'contacts.createWithStatus': z.strictObject({ body: xmlFields }),
	'contacts.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'customizations.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'groups.createWithStatus': z.strictObject({ body: xmlFields }),
	'groups.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'guests.createWithStatus': z.strictObject({ body: xmlFields }),
	'guests.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'imageTypes.createWithStatus': z.strictObject({ body: xmlFields }),
	'imageTypes.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'priceRanges.createWithStatus': z.strictObject({ body: xmlFields }),
	'priceRanges.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'productCustomizationFields.createWithStatus': z.strictObject({
		body: xmlFields,
	}),
	'productCustomizationFields.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'productFeatureValues.createWithStatus': z.strictObject({ body: xmlFields }),
	'productFeatureValues.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'productFeatures.createWithStatus': z.strictObject({ body: xmlFields }),
	'productFeatures.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'productOptionValues.createWithStatus': z.strictObject({ body: xmlFields }),
	'productOptionValues.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'productOptions.createWithStatus': z.strictObject({ body: xmlFields }),
	'productOptions.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'productSuppliers.createWithStatus': z.strictObject({ body: xmlFields }),
	'productSuppliers.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'stockMovementReasons.createWithStatus': z.strictObject({ body: xmlFields }),
	'stockMovementReasons.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'tags.createWithStatus': z.strictObject({ body: xmlFields }),
	'tags.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'warehouses.createWithStatus': z.strictObject({ body: xmlFields }),
	'warehouses.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'weightRanges.createWithStatus': z.strictObject({ body: xmlFields }),
	'weightRanges.updateWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
};
export const prestashopEndpointOutputSchemas = {
	'products.list': z
		.union([
			z.looseObject({
				products: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
						reference: z.string().nullish(),
						price: z.union([z.number(), z.string()]).nullish(),
						quantity: z.union([z.number(), z.string()]).nullish(),
						id_category_default: z.union([z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'products.get': z
		.looseObject({
			product: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				reference: z.string().nullish(),
				price: z.union([z.number(), z.string()]).nullish(),
				quantity: z.union([z.number(), z.string()]).nullish(),
				id_category_default: z.union([z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'products.create': z
		.looseObject({
			product: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				reference: z.string().nullish(),
				price: z.union([z.number(), z.string()]).nullish(),
				quantity: z.union([z.number(), z.string()]).nullish(),
				id_category_default: z.union([z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'products.update': z
		.looseObject({
			product: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				reference: z.string().nullish(),
				price: z.union([z.number(), z.string()]).nullish(),
				quantity: z.union([z.number(), z.string()]).nullish(),
				id_category_default: z.union([z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'products.remove': z.null(),
	'addresses.list': z
		.union([
			z.looseObject({
				addresses: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'addresses.get': z
		.looseObject({
			address: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'addresses.create': z
		.looseObject({
			address: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'addresses.update': z
		.looseObject({
			address: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'addresses.remove': z.null(),
	'carriers.list': z
		.union([
			z.looseObject({
				carriers: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'carriers.get': z
		.looseObject({
			carrier: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'carriers.create': z
		.looseObject({
			carrier: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'carriers.update': z
		.looseObject({
			carrier: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'carriers.remove': z.null(),
	'cartRules.list': z
		.union([
			z.looseObject({
				cart_rules: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'cartRules.get': z
		.looseObject({
			cart_rule: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'cartRules.create': z
		.looseObject({
			cart_rule: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'cartRules.update': z
		.looseObject({
			cart_rule: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'cartRules.remove': z.null(),
	'carts.list': z
		.union([
			z.looseObject({
				carts: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'carts.get': z
		.looseObject({
			cart: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'carts.create': z
		.looseObject({
			cart: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'carts.update': z
		.looseObject({
			cart: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'carts.remove': z.null(),
	'categories.list': z
		.union([
			z.looseObject({
				categories: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'categories.get': z
		.looseObject({
			category: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'categories.create': z
		.looseObject({
			category: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'categories.update': z
		.looseObject({
			category: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'categories.remove': z.null(),
	'combinations.list': z
		.union([
			z.looseObject({
				combinations: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'combinations.get': z
		.looseObject({
			combination: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'combinations.create': z
		.looseObject({
			combination: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'combinations.update': z
		.looseObject({
			combination: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'combinations.remove': z.null(),
	'contacts.list': z
		.union([
			z.looseObject({
				contacts: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'contacts.get': z
		.looseObject({
			contact: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'contacts.create': z
		.looseObject({
			contact: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'contacts.update': z
		.looseObject({
			contact: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'contacts.remove': z.null(),
	'contentManagementSystem.list': z
		.union([
			z.looseObject({
				content_management_system: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'contentManagementSystem.get': z
		.looseObject({
			content: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'contentManagementSystem.create': z
		.looseObject({
			content: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'contentManagementSystem.update': z
		.looseObject({
			content: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'contentManagementSystem.remove': z.null(),
	'countries.list': z
		.union([
			z.looseObject({
				countries: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'countries.get': z
		.looseObject({
			country: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'countries.create': z
		.looseObject({
			country: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'countries.update': z
		.looseObject({
			country: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'countries.remove': z.null(),
	'currencies.list': z
		.union([
			z.looseObject({
				currencies: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'currencies.get': z
		.looseObject({
			currency: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'currencies.create': z
		.looseObject({
			currency: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'currencies.update': z
		.looseObject({
			currency: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'currencies.remove': z.null(),
	'customerMessages.list': z
		.union([
			z.looseObject({
				customer_messages: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'customerMessages.get': z
		.looseObject({
			customer_message: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'customerMessages.create': z
		.looseObject({
			customer_message: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'customerMessages.update': z
		.looseObject({
			customer_message: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'customerMessages.remove': z.null(),
	'customerThreads.list': z
		.union([
			z.looseObject({
				customer_threads: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'customerThreads.get': z
		.looseObject({
			customer_thread: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'customerThreads.create': z
		.looseObject({
			customer_thread: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'customerThreads.update': z
		.looseObject({
			customer_thread: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'customerThreads.remove': z.null(),
	'customers.list': z
		.union([
			z.looseObject({
				customers: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'customers.get': z
		.looseObject({
			customer: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'customers.create': z
		.looseObject({
			customer: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'customers.update': z
		.looseObject({
			customer: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'customers.remove': z.null(),
	'customizations.list': z
		.union([
			z.looseObject({
				customizations: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'customizations.get': z
		.looseObject({
			customization: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'customizations.create': z
		.looseObject({
			customization: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'customizations.update': z
		.looseObject({
			customization: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'customizations.remove': z.null(),
	'deliveries.list': z
		.union([
			z.looseObject({
				deliveries: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'deliveries.get': z
		.looseObject({
			delivery: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'deliveries.create': z
		.looseObject({
			delivery: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'deliveries.update': z
		.looseObject({
			delivery: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'deliveries.remove': z.null(),
	'groups.list': z
		.union([
			z.looseObject({
				groups: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'groups.get': z
		.looseObject({
			group: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'groups.create': z
		.looseObject({
			group: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'groups.update': z
		.looseObject({
			group: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'groups.remove': z.null(),
	'guests.list': z
		.union([
			z.looseObject({
				guests: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'guests.get': z
		.looseObject({
			guest: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'guests.create': z
		.looseObject({
			guest: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'guests.update': z
		.looseObject({
			guest: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'guests.remove': z.null(),
	'imageTypes.list': z
		.union([
			z.looseObject({
				image_types: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'imageTypes.get': z
		.looseObject({
			image_type: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'imageTypes.create': z
		.looseObject({
			image_type: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'imageTypes.update': z
		.looseObject({
			image_type: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'imageTypes.remove': z.null(),
	'languages.list': z
		.union([
			z.looseObject({
				languages: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'languages.get': z
		.looseObject({
			language: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'languages.create': z
		.looseObject({
			language: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'languages.update': z
		.looseObject({
			language: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'languages.remove': z.null(),
	'manufacturers.list': z
		.union([
			z.looseObject({
				manufacturers: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'manufacturers.get': z
		.looseObject({
			manufacturer: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'manufacturers.create': z
		.looseObject({
			manufacturer: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'manufacturers.update': z
		.looseObject({
			manufacturer: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'manufacturers.remove': z.null(),
	'messages.list': z
		.union([
			z.looseObject({
				messages: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'messages.get': z
		.looseObject({
			message: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'messages.create': z
		.looseObject({
			message: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'messages.update': z
		.looseObject({
			message: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'messages.remove': z.null(),
	'orderCarriers.list': z
		.union([
			z.looseObject({
				order_carriers: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'orderCarriers.get': z
		.looseObject({
			order_carrier: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orderCarriers.create': z
		.looseObject({
			order_carrier: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orderCarriers.update': z
		.looseObject({
			order_carrier: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orderCarriers.remove': z.null(),
	'orderCartRules.list': z
		.union([
			z.looseObject({
				order_cart_rules: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'orderCartRules.get': z
		.looseObject({
			order_cart_rule: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orderCartRules.create': z
		.looseObject({
			order_cart_rule: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orderCartRules.update': z
		.looseObject({
			order_cart_rule: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orderCartRules.remove': z.null(),
	'orderDetails.list': z
		.union([
			z.looseObject({
				order_details: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'orderDetails.get': z
		.looseObject({
			order_detail: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orderDetails.create': z
		.looseObject({
			order_detail: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orderDetails.update': z
		.looseObject({
			order_detail: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orderDetails.remove': z.null(),
	'orderHistories.list': z
		.union([
			z.looseObject({
				order_histories: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'orderHistories.get': z
		.looseObject({
			order_history: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orderHistories.create': z
		.looseObject({
			order_history: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orderHistories.update': z
		.looseObject({
			order_history: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orderHistories.remove': z.null(),
	'orderInvoices.list': z
		.union([
			z.looseObject({
				order_invoices: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'orderInvoices.get': z
		.looseObject({
			order_invoice: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orderInvoices.create': z
		.looseObject({
			order_invoice: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orderInvoices.update': z
		.looseObject({
			order_invoice: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orderInvoices.remove': z.null(),
	'orderReturns.list': z
		.union([
			z.looseObject({
				order_returns: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'orderReturns.get': z
		.looseObject({
			order_return: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orderReturns.create': z
		.looseObject({
			order_return: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orderReturns.update': z
		.looseObject({
			order_return: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orderReturns.remove': z.null(),
	'orderSlip.list': z
		.union([
			z.looseObject({
				order_slips: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'orderSlip.get': z
		.looseObject({
			order_slip: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orderSlip.create': z
		.looseObject({
			order_slip: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orderSlip.update': z
		.looseObject({
			order_slip: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orderSlip.remove': z.null(),
	'orderStates.list': z
		.union([
			z.looseObject({
				order_states: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'orderStates.get': z
		.looseObject({
			order_state: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orderStates.create': z
		.looseObject({
			order_state: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orderStates.update': z
		.looseObject({
			order_state: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orderStates.remove': z.null(),
	'orders.list': z
		.union([
			z.looseObject({
				orders: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
						reference: z.string().nullish(),
						total_paid: z.union([z.number(), z.string()]).nullish(),
						id_customer: z.union([z.number(), z.string()]).nullish(),
						current_state: z.union([z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'orders.get': z
		.looseObject({
			order: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				reference: z.string().nullish(),
				total_paid: z.union([z.number(), z.string()]).nullish(),
				id_customer: z.union([z.number(), z.string()]).nullish(),
				current_state: z.union([z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orders.create': z
		.looseObject({
			order: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				reference: z.string().nullish(),
				total_paid: z.union([z.number(), z.string()]).nullish(),
				id_customer: z.union([z.number(), z.string()]).nullish(),
				current_state: z.union([z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orders.update': z
		.looseObject({
			order: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				reference: z.string().nullish(),
				total_paid: z.union([z.number(), z.string()]).nullish(),
				id_customer: z.union([z.number(), z.string()]).nullish(),
				current_state: z.union([z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'orders.remove': z.null(),
	'priceRanges.list': z
		.union([
			z.looseObject({
				price_ranges: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'priceRanges.get': z
		.looseObject({
			price_range: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'priceRanges.create': z
		.looseObject({
			price_range: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'priceRanges.update': z
		.looseObject({
			price_range: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'priceRanges.remove': z.null(),
	'productCustomizationFields.list': z
		.union([
			z.looseObject({
				customization_fields: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'productCustomizationFields.get': z
		.looseObject({
			customization_field: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productCustomizationFields.create': z
		.looseObject({
			customization_field: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productCustomizationFields.update': z
		.looseObject({
			customization_field: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productCustomizationFields.remove': z.null(),
	'productFeatureValues.list': z
		.union([
			z.looseObject({
				product_feature_values: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'productFeatureValues.get': z
		.looseObject({
			product_feature_value: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productFeatureValues.create': z
		.looseObject({
			product_feature_value: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productFeatureValues.update': z
		.looseObject({
			product_feature_value: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productFeatureValues.remove': z.null(),
	'productFeatures.list': z
		.union([
			z.looseObject({
				product_features: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'productFeatures.get': z
		.looseObject({
			product_feature: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productFeatures.create': z
		.looseObject({
			product_feature: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productFeatures.update': z
		.looseObject({
			product_feature: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productFeatures.remove': z.null(),
	'productOptionValues.list': z
		.union([
			z.looseObject({
				product_option_values: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'productOptionValues.get': z
		.looseObject({
			product_option_value: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productOptionValues.create': z
		.looseObject({
			product_option_value: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productOptionValues.update': z
		.looseObject({
			product_option_value: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productOptionValues.remove': z.null(),
	'productOptions.list': z
		.union([
			z.looseObject({
				product_options: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'productOptions.get': z
		.looseObject({
			product_option: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productOptions.create': z
		.looseObject({
			product_option: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productOptions.update': z
		.looseObject({
			product_option: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productOptions.remove': z.null(),
	'productSuppliers.list': z
		.union([
			z.looseObject({
				product_suppliers: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'productSuppliers.get': z
		.looseObject({
			product_supplier: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productSuppliers.create': z
		.looseObject({
			product_supplier: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productSuppliers.update': z
		.looseObject({
			product_supplier: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productSuppliers.remove': z.null(),
	'shopGroups.list': z
		.union([
			z.looseObject({
				shop_groups: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'shopGroups.get': z
		.looseObject({
			shop_group: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'shopGroups.create': z
		.looseObject({
			shop_group: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'shopGroups.update': z
		.looseObject({
			shop_group: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'shopGroups.remove': z.null(),
	'shopUrls.list': z
		.union([
			z.looseObject({
				shop_urls: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'shopUrls.get': z
		.looseObject({
			shop_url: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'shopUrls.create': z
		.looseObject({
			shop_url: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'shopUrls.update': z
		.looseObject({
			shop_url: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'shopUrls.remove': z.null(),
	'shops.list': z
		.union([
			z.looseObject({
				shops: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'shops.get': z
		.looseObject({
			shop: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'shops.create': z
		.looseObject({
			shop: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'shops.update': z
		.looseObject({
			shop: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'shops.remove': z.null(),
	'specificPriceRules.list': z
		.union([
			z.looseObject({
				specific_price_rules: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'specificPriceRules.get': z
		.looseObject({
			specific_price_rule: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'specificPriceRules.create': z
		.looseObject({
			specific_price_rule: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'specificPriceRules.update': z
		.looseObject({
			specific_price_rule: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'specificPriceRules.remove': z.null(),
	'specificPrices.list': z
		.union([
			z.looseObject({
				specific_prices: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'specificPrices.get': z
		.looseObject({
			specific_price: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'specificPrices.create': z
		.looseObject({
			specific_price: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'specificPrices.update': z
		.looseObject({
			specific_price: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'specificPrices.remove': z.null(),
	'states.list': z
		.union([
			z.looseObject({
				states: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'states.get': z
		.looseObject({
			state: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'states.create': z
		.looseObject({
			state: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'states.update': z
		.looseObject({
			state: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'states.remove': z.null(),
	'stockAvailables.list': z
		.union([
			z.looseObject({
				stock_availables: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'stockAvailables.get': z
		.looseObject({
			stock_available: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'stockAvailables.update': z
		.looseObject({
			stock_available: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'stockMovementReasons.list': z
		.union([
			z.looseObject({
				stock_movement_reasons: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'stockMovementReasons.get': z
		.looseObject({
			stock_movement_reason: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'stockMovementReasons.create': z
		.looseObject({
			stock_movement_reason: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'stockMovementReasons.update': z
		.looseObject({
			stock_movement_reason: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'stockMovementReasons.remove': z.null(),
	'stockMovements.list': z
		.union([
			z.looseObject({
				stock_mvts: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'stockMovements.get': z
		.looseObject({
			stock_mvt: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'stocks.list': z
		.union([
			z.looseObject({
				stocks: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'stocks.get': z
		.looseObject({
			stock: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'stores.list': z
		.union([
			z.looseObject({
				stores: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'stores.get': z
		.looseObject({
			store: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'stores.create': z
		.looseObject({
			store: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'stores.update': z
		.looseObject({
			store: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'stores.remove': z.null(),
	'suppliers.list': z
		.union([
			z.looseObject({
				suppliers: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'suppliers.get': z
		.looseObject({
			supplier: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'suppliers.create': z
		.looseObject({
			supplier: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'suppliers.update': z
		.looseObject({
			supplier: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'suppliers.remove': z.null(),
	'tags.list': z
		.union([
			z.looseObject({
				tags: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'tags.get': z
		.looseObject({
			tag: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'tags.create': z
		.looseObject({
			tag: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'tags.update': z
		.looseObject({
			tag: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'tags.remove': z.null(),
	'taxRuleGroups.list': z
		.union([
			z.looseObject({
				tax_rule_groups: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'taxRuleGroups.get': z
		.looseObject({
			tax_rule_group: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'taxRuleGroups.create': z
		.looseObject({
			tax_rule_group: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'taxRuleGroups.update': z
		.looseObject({
			tax_rule_group: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'taxRuleGroups.remove': z.null(),
	'taxRules.list': z
		.union([
			z.looseObject({
				tax_rules: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'taxRules.get': z
		.looseObject({
			tax_rule: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'taxRules.create': z
		.looseObject({
			tax_rule: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'taxRules.update': z
		.looseObject({
			tax_rule: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'taxRules.remove': z.null(),
	'taxes.list': z
		.union([
			z.looseObject({
				taxes: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'taxes.get': z
		.looseObject({
			tax: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'taxes.create': z
		.looseObject({
			tax: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'taxes.update': z
		.looseObject({
			tax: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'taxes.remove': z.null(),
	'warehouses.list': z
		.union([
			z.looseObject({
				warehouses: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'warehouses.get': z
		.looseObject({
			warehouse: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'warehouses.create': z
		.looseObject({
			warehouse: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'warehouses.update': z
		.looseObject({
			warehouse: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'weightRanges.list': z
		.union([
			z.looseObject({
				weight_ranges: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'weightRanges.get': z
		.looseObject({
			weight_range: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'weightRanges.create': z
		.looseObject({
			weight_range: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'weightRanges.update': z
		.looseObject({
			weight_range: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'weightRanges.remove': z.null(),
	'zones.list': z
		.union([
			z.looseObject({
				zones: z.array(
					z.looseObject({
						id: z.union([z.number(), z.string()]).optional(),
						name: z
							.union([
								z.string(),
								z.array(z.looseObject({ value: z.string() })),
							])
							.nullish(),
						date_add: z.string().nullish(),
						date_upd: z.string().nullish(),
						active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		])
		.refine(hasPayload),
	'zones.get': z
		.looseObject({
			zone: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'zones.create': z
		.looseObject({
			zone: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'zones.update': z
		.looseObject({
			zone: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'zones.remove': z.null(),
	'products.createWithStatus': z
		.looseObject({
			product: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				reference: z.string().nullish(),
				price: z.union([z.number(), z.string()]).nullish(),
				quantity: z.union([z.number(), z.string()]).nullish(),
				id_category_default: z.union([z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'products.updateWithStatus': z
		.looseObject({
			product: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				reference: z.string().nullish(),
				price: z.union([z.number(), z.string()]).nullish(),
				quantity: z.union([z.number(), z.string()]).nullish(),
				id_category_default: z.union([z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'contentManagementSystem.createWithStatus': z
		.looseObject({
			content: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'contentManagementSystem.updateWithStatus': z
		.looseObject({
			content: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'countries.createWithStatus': z
		.looseObject({
			country: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'countries.updateWithStatus': z
		.looseObject({
			country: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'currencies.updateWithStatus': z
		.looseObject({
			currency: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'languages.createWithStatus': z
		.looseObject({
			language: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'languages.updateWithStatus': z
		.looseObject({
			language: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'manufacturers.createWithStatus': z
		.looseObject({
			manufacturer: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'manufacturers.updateWithStatus': z
		.looseObject({
			manufacturer: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'states.createWithStatus': z
		.looseObject({
			state: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'states.updateWithStatus': z
		.looseObject({
			state: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'stores.updateWithStatus': z
		.looseObject({
			store: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'suppliers.createWithStatus': z
		.looseObject({
			supplier: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'suppliers.updateWithStatus': z
		.looseObject({
			supplier: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'zones.createWithStatus': z
		.looseObject({
			zone: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'zones.updateWithStatus': z
		.looseObject({
			zone: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'images.getProductImage': FileOutputSchema,
	'images.addProductImage': z
		.union([
			z.looseObject({
				image: z.looseObject({ id: z.union([z.number(), z.string()]) }),
			}),
			z.looseObject({ id: z.union([z.number(), z.string()]) }),
		])
		.refine(hasPayload),
	'addresses.createWithStatus': z
		.looseObject({
			address: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'addresses.updateWithStatus': z
		.looseObject({
			address: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'combinations.createWithStatus': z
		.looseObject({
			combination: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'combinations.updateWithStatus': z
		.looseObject({
			combination: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'contacts.createWithStatus': z
		.looseObject({
			contact: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'contacts.updateWithStatus': z
		.looseObject({
			contact: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'customizations.updateWithStatus': z
		.looseObject({
			customization: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'groups.createWithStatus': z
		.looseObject({
			group: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'groups.updateWithStatus': z
		.looseObject({
			group: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'guests.createWithStatus': z
		.looseObject({
			guest: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'guests.updateWithStatus': z
		.looseObject({
			guest: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'imageTypes.createWithStatus': z
		.looseObject({
			image_type: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'imageTypes.updateWithStatus': z
		.looseObject({
			image_type: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'priceRanges.createWithStatus': z
		.looseObject({
			price_range: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'priceRanges.updateWithStatus': z
		.looseObject({
			price_range: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productCustomizationFields.createWithStatus': z
		.looseObject({
			customization_field: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productCustomizationFields.updateWithStatus': z
		.looseObject({
			customization_field: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productFeatureValues.createWithStatus': z
		.looseObject({
			product_feature_value: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productFeatureValues.updateWithStatus': z
		.looseObject({
			product_feature_value: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productFeatures.createWithStatus': z
		.looseObject({
			product_feature: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productFeatures.updateWithStatus': z
		.looseObject({
			product_feature: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productOptionValues.createWithStatus': z
		.looseObject({
			product_option_value: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productOptionValues.updateWithStatus': z
		.looseObject({
			product_option_value: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productOptions.createWithStatus': z
		.looseObject({
			product_option: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productOptions.updateWithStatus': z
		.looseObject({
			product_option: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productSuppliers.createWithStatus': z
		.looseObject({
			product_supplier: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'productSuppliers.updateWithStatus': z
		.looseObject({
			product_supplier: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'stockMovementReasons.createWithStatus': z
		.looseObject({
			stock_movement_reason: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'stockMovementReasons.updateWithStatus': z
		.looseObject({
			stock_movement_reason: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'tags.createWithStatus': z
		.looseObject({
			tag: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'tags.updateWithStatus': z
		.looseObject({
			tag: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'warehouses.createWithStatus': z
		.looseObject({
			warehouse: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'warehouses.updateWithStatus': z
		.looseObject({
			warehouse: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'weightRanges.createWithStatus': z
		.looseObject({
			weight_range: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
	'weightRanges.updateWithStatus': z
		.looseObject({
			weight_range: z.looseObject({
				id: z.union([z.number(), z.string()]),
				name: z
					.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
					.nullish(),
				date_add: z.string().nullish(),
				date_upd: z.string().nullish(),
				active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
			}),
		})
		.refine(hasPayload),
};
