import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

const scalar = z.union([z.string(), z.number(), z.boolean()]);
const xmlFields = z
	.record(
		z
			.string()
			.regex(/^[A-Za-z_][A-Za-z0-9_]*$/)
			.refine(
				(k) => !['id', '__proto__', 'constructor', 'prototype'].includes(k),
			),
		z.union([scalar, z.record(z.string().regex(/^[1-9]\d*$/), scalar)]),
	)
	.refine((x) => Object.keys(x).length > 0);
function hasSensitiveSetting(value: unknown, names: RegExp): boolean {
	if (!value || typeof value !== 'object') return false;
	return Object.entries(value).some(
		([k, v]) =>
			v !== undefined && (names.test(k) || hasSensitiveSetting(v, names)),
	);
}
export const prestashopEndpointInputSchemas = {
	'products.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use products.createWithStatus for live settings.',
		),
	'products.replace': z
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use products.replaceWithStatus for live settings.',
		),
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use products.updateWithStatus for live settings.',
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
	'addresses.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'addresses.create': z.strictObject({ body: xmlFields }),
	'addresses.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'addresses.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'addresses.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'carriers.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'carriers.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'cartRules.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'cartRules.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'carts.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'carts.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'categories.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'categories.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'combinations.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'combinations.create': z.strictObject({ body: xmlFields }),
	'combinations.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'combinations.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'combinations.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'contacts.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'contacts.create': z.strictObject({ body: xmlFields }),
	'contacts.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'contacts.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'contacts.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'contentManagementSystem.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use contentManagementSystem.createWithStatus for live settings.',
		),
	'contentManagementSystem.replace': z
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use contentManagementSystem.replaceWithStatus for live settings.',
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use contentManagementSystem.updateWithStatus for live settings.',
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
	'countries.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use countries.createWithStatus for live settings.',
		),
	'countries.replace': z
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use countries.replaceWithStatus for live settings.',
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use countries.updateWithStatus for live settings.',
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
	'currencies.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'currencies.create': z
		.strictObject({ body: xmlFields })
		.refine(
			(v) =>
				!hasSensitiveSetting(
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use currencies.createWithStatus for live settings.',
		),
	'currencies.replace': z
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use currencies.replaceWithStatus for live settings.',
		),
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use currencies.updateWithStatus for live settings.',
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
	'customerMessages.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'customerMessages.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'customerThreads.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'customerThreads.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'customers.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'customers.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'customizations.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'customizations.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'customizations.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'customizations.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'deliveries.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'deliveries.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'groups.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'groups.create': z.strictObject({ body: xmlFields }),
	'groups.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'groups.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'groups.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'guests.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'guests.create': z.strictObject({ body: xmlFields }),
	'guests.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'guests.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'guests.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'imageTypes.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'imageTypes.create': z.strictObject({ body: xmlFields }),
	'imageTypes.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'imageTypes.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'imageTypes.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'languages.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use languages.createWithStatus for live settings.',
		),
	'languages.replace': z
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use languages.replaceWithStatus for live settings.',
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use languages.updateWithStatus for live settings.',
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
	'manufacturers.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use manufacturers.createWithStatus for live settings.',
		),
	'manufacturers.replace': z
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use manufacturers.replaceWithStatus for live settings.',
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use manufacturers.updateWithStatus for live settings.',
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
	'messages.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'messages.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'orderCarriers.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'orderCarriers.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'orderCartRules.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'orderCartRules.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'orderDetails.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'orderDetails.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'orderHistories.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'orderHistories.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'orderInvoices.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'orderInvoices.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'orderReturns.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'orderReturns.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'orderSlip.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'orderSlip.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'orderStates.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'orderStates.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'orders.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'orders.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'priceRanges.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'priceRanges.create': z.strictObject({ body: xmlFields }),
	'priceRanges.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'priceRanges.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'priceRanges.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'productCustomizationFields.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'productCustomizationFields.create': z.strictObject({ body: xmlFields }),
	'productCustomizationFields.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'productCustomizationFields.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'productCustomizationFields.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'productFeatureValues.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'productFeatureValues.create': z.strictObject({ body: xmlFields }),
	'productFeatureValues.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'productFeatureValues.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'productFeatureValues.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'productFeatures.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'productFeatures.create': z.strictObject({ body: xmlFields }),
	'productFeatures.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'productFeatures.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'productFeatures.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'productOptionValues.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'productOptionValues.create': z.strictObject({ body: xmlFields }),
	'productOptionValues.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'productOptionValues.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'productOptionValues.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'productOptions.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'productOptions.create': z.strictObject({ body: xmlFields }),
	'productOptions.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'productOptions.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'productOptions.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'productSuppliers.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'productSuppliers.create': z.strictObject({ body: xmlFields }),
	'productSuppliers.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'productSuppliers.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'productSuppliers.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'shopGroups.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'shopGroups.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'shopUrls.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'shopUrls.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'shops.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'shops.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'specificPriceRules.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'specificPriceRules.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'specificPrices.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'specificPrices.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'states.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use states.createWithStatus for live settings.',
		),
	'states.replace': z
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use states.replaceWithStatus for live settings.',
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use states.updateWithStatus for live settings.',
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
	'stockAvailables.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'stockAvailables.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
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
	'stockMovementReasons.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'stockMovementReasons.create': z.strictObject({ body: xmlFields }),
	'stockMovementReasons.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'stockMovementReasons.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'stockMovementReasons.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'stockMovements.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'stocks.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'stores.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'stores.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use stores.updateWithStatus for live settings.',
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
	'suppliers.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use suppliers.createWithStatus for live settings.',
		),
	'suppliers.replace': z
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use suppliers.replaceWithStatus for live settings.',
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use suppliers.updateWithStatus for live settings.',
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
	'tags.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'tags.create': z.strictObject({ body: xmlFields }),
	'tags.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'tags.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'tags.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'taxRuleGroups.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'taxRuleGroups.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'taxRules.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'taxRules.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'taxes.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'taxes.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'warehouses.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'warehouses.create': z.strictObject({ body: xmlFields }),
	'warehouses.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'warehouses.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'weightRanges.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
	'weightRanges.create': z.strictObject({ body: xmlFields }),
	'weightRanges.replace': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'weightRanges.update': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
	'weightRanges.remove': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
	}),
	'zones.list': z.strictObject({
		limit: z
			.string()
			.regex(/^(?:\d+,)?[1-9]\d*$/)
			.optional(),
		display: z.literal('full').optional(),
		sort: z.string().min(1).optional(),
		'filter[id]': z.string().min(1).optional(),
		language: z.number().int().positive().optional(),
		id_shop: z.number().int().positive().optional(),
	}),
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use zones.createWithStatus for live settings.',
		),
	'zones.replace': z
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use zones.replaceWithStatus for live settings.',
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
					v,
					/^(active|visibility|available_for_order|show_price|on_sale|send_email|enabled|id_shop|is_guest)$/i,
				),
			'Use zones.updateWithStatus for live settings.',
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
	'products.replaceWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'contentManagementSystem.replaceWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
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
	'countries.replaceWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'currencies.createWithStatus': z.strictObject({ body: xmlFields }),
	'currencies.replaceWithStatus': z.strictObject({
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
	'languages.replaceWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'manufacturers.replaceWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'states.replaceWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'suppliers.replaceWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
	'zones.replaceWithStatus': z.strictObject({
		id: z.union([
			z.number().int().positive(),
			z
				.string()
				.regex(/^[1-9][0-9]*$/)
				.transform(Number),
		]),
		body: xmlFields,
	}),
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
};
export const prestashopEndpointOutputSchemas = {
	'products.list': z.union([
		z.looseObject({
			products: z.array(
				z.looseObject({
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
			),
		}),
		z.tuple([]),
	]),
	'products.get': z.looseObject({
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
	}),
	'products.create': z.looseObject({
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
	}),
	'products.replace': z.looseObject({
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
	}),
	'products.update': z.looseObject({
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
	}),
	'products.remove': z.null(),
	'addresses.list': z.union([
		z.looseObject({
			addresses: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'addresses.get': z.looseObject({
		address: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'addresses.create': z.looseObject({
		address: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'addresses.replace': z.looseObject({
		address: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'addresses.update': z.looseObject({
		address: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'addresses.remove': z.null(),
	'carriers.list': z.union([
		z.looseObject({
			carriers: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'carriers.get': z.looseObject({
		carrier: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'carriers.create': z.looseObject({
		carrier: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'carriers.replace': z.looseObject({
		carrier: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'carriers.update': z.looseObject({
		carrier: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'carriers.remove': z.null(),
	'cartRules.list': z.union([
		z.looseObject({
			cart_rules: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'cartRules.get': z.looseObject({
		cart_rule: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'cartRules.create': z.looseObject({
		cart_rule: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'cartRules.replace': z.looseObject({
		cart_rule: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'cartRules.update': z.looseObject({
		cart_rule: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'cartRules.remove': z.null(),
	'carts.list': z.union([
		z.looseObject({
			carts: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'carts.get': z.looseObject({
		cart: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'carts.create': z.looseObject({
		cart: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'carts.replace': z.looseObject({
		cart: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'carts.update': z.looseObject({
		cart: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'carts.remove': z.null(),
	'categories.list': z.union([
		z.looseObject({
			categories: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'categories.get': z.looseObject({
		category: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'categories.create': z.looseObject({
		category: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'categories.replace': z.looseObject({
		category: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'categories.update': z.looseObject({
		category: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'categories.remove': z.null(),
	'combinations.list': z.union([
		z.looseObject({
			combinations: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'combinations.get': z.looseObject({
		combination: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'combinations.create': z.looseObject({
		combination: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'combinations.replace': z.looseObject({
		combination: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'combinations.update': z.looseObject({
		combination: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'combinations.remove': z.null(),
	'contacts.list': z.union([
		z.looseObject({
			contacts: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'contacts.get': z.looseObject({
		contact: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'contacts.create': z.looseObject({
		contact: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'contacts.replace': z.looseObject({
		contact: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'contacts.update': z.looseObject({
		contact: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'contacts.remove': z.null(),
	'contentManagementSystem.list': z.union([
		z.looseObject({
			content_management_system: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'contentManagementSystem.get': z.looseObject({
		content: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'contentManagementSystem.create': z.looseObject({
		content: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'contentManagementSystem.replace': z.looseObject({
		content: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'contentManagementSystem.update': z.looseObject({
		content: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'contentManagementSystem.remove': z.null(),
	'countries.list': z.union([
		z.looseObject({
			countries: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'countries.get': z.looseObject({
		country: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'countries.create': z.looseObject({
		country: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'countries.replace': z.looseObject({
		country: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'countries.update': z.looseObject({
		country: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'countries.remove': z.null(),
	'currencies.list': z.union([
		z.looseObject({
			currencies: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'currencies.get': z.looseObject({
		currency: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'currencies.create': z.looseObject({
		currency: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'currencies.replace': z.looseObject({
		currency: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'currencies.update': z.looseObject({
		currency: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'currencies.remove': z.null(),
	'customerMessages.list': z.union([
		z.looseObject({
			customer_messages: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'customerMessages.get': z.looseObject({
		customer_message: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'customerMessages.create': z.looseObject({
		customer_message: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'customerMessages.replace': z.looseObject({
		customer_message: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'customerMessages.update': z.looseObject({
		customer_message: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'customerMessages.remove': z.null(),
	'customerThreads.list': z.union([
		z.looseObject({
			customer_threads: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'customerThreads.get': z.looseObject({
		customer_thread: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'customerThreads.create': z.looseObject({
		customer_thread: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'customerThreads.replace': z.looseObject({
		customer_thread: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'customerThreads.update': z.looseObject({
		customer_thread: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'customerThreads.remove': z.null(),
	'customers.list': z.union([
		z.looseObject({
			customers: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'customers.get': z.looseObject({
		customer: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'customers.create': z.looseObject({
		customer: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'customers.replace': z.looseObject({
		customer: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'customers.update': z.looseObject({
		customer: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'customers.remove': z.null(),
	'customizations.list': z.union([
		z.looseObject({
			customizations: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'customizations.get': z.looseObject({
		customization: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'customizations.create': z.looseObject({
		customization: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'customizations.replace': z.looseObject({
		customization: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'customizations.update': z.looseObject({
		customization: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'customizations.remove': z.null(),
	'deliveries.list': z.union([
		z.looseObject({
			deliveries: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'deliveries.get': z.looseObject({
		delivery: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'deliveries.create': z.looseObject({
		delivery: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'deliveries.replace': z.looseObject({
		delivery: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'deliveries.update': z.looseObject({
		delivery: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'deliveries.remove': z.null(),
	'groups.list': z.union([
		z.looseObject({
			groups: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'groups.get': z.looseObject({
		group: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'groups.create': z.looseObject({
		group: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'groups.replace': z.looseObject({
		group: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'groups.update': z.looseObject({
		group: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'groups.remove': z.null(),
	'guests.list': z.union([
		z.looseObject({
			guests: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'guests.get': z.looseObject({
		guest: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'guests.create': z.looseObject({
		guest: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'guests.replace': z.looseObject({
		guest: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'guests.update': z.looseObject({
		guest: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'guests.remove': z.null(),
	'imageTypes.list': z.union([
		z.looseObject({
			image_types: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'imageTypes.get': z.looseObject({
		image_type: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'imageTypes.create': z.looseObject({
		image_type: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'imageTypes.replace': z.looseObject({
		image_type: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'imageTypes.update': z.looseObject({
		image_type: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'imageTypes.remove': z.null(),
	'languages.list': z.union([
		z.looseObject({
			languages: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'languages.get': z.looseObject({
		language: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'languages.create': z.looseObject({
		language: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'languages.replace': z.looseObject({
		language: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'languages.update': z.looseObject({
		language: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'languages.remove': z.null(),
	'manufacturers.list': z.union([
		z.looseObject({
			manufacturers: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'manufacturers.get': z.looseObject({
		manufacturer: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'manufacturers.create': z.looseObject({
		manufacturer: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'manufacturers.replace': z.looseObject({
		manufacturer: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'manufacturers.update': z.looseObject({
		manufacturer: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'manufacturers.remove': z.null(),
	'messages.list': z.union([
		z.looseObject({
			messages: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'messages.get': z.looseObject({
		message: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'messages.create': z.looseObject({
		message: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'messages.replace': z.looseObject({
		message: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'messages.update': z.looseObject({
		message: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'messages.remove': z.null(),
	'orderCarriers.list': z.union([
		z.looseObject({
			order_carriers: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'orderCarriers.get': z.looseObject({
		order_carrier: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderCarriers.create': z.looseObject({
		order_carrier: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderCarriers.replace': z.looseObject({
		order_carrier: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderCarriers.update': z.looseObject({
		order_carrier: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderCarriers.remove': z.null(),
	'orderCartRules.list': z.union([
		z.looseObject({
			order_cart_rules: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'orderCartRules.get': z.looseObject({
		order_cart_rule: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderCartRules.create': z.looseObject({
		order_cart_rule: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderCartRules.replace': z.looseObject({
		order_cart_rule: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderCartRules.update': z.looseObject({
		order_cart_rule: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderCartRules.remove': z.null(),
	'orderDetails.list': z.union([
		z.looseObject({
			order_details: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'orderDetails.get': z.looseObject({
		order_detail: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderDetails.create': z.looseObject({
		order_detail: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderDetails.replace': z.looseObject({
		order_detail: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderDetails.update': z.looseObject({
		order_detail: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderDetails.remove': z.null(),
	'orderHistories.list': z.union([
		z.looseObject({
			order_histories: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'orderHistories.get': z.looseObject({
		order_history: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderHistories.create': z.looseObject({
		order_history: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderHistories.replace': z.looseObject({
		order_history: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderHistories.update': z.looseObject({
		order_history: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderHistories.remove': z.null(),
	'orderInvoices.list': z.union([
		z.looseObject({
			order_invoices: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'orderInvoices.get': z.looseObject({
		order_invoice: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderInvoices.create': z.looseObject({
		order_invoice: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderInvoices.replace': z.looseObject({
		order_invoice: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderInvoices.update': z.looseObject({
		order_invoice: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderInvoices.remove': z.null(),
	'orderReturns.list': z.union([
		z.looseObject({
			order_returns: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'orderReturns.get': z.looseObject({
		order_return: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderReturns.create': z.looseObject({
		order_return: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderReturns.replace': z.looseObject({
		order_return: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderReturns.update': z.looseObject({
		order_return: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderReturns.remove': z.null(),
	'orderSlip.list': z.union([
		z.looseObject({
			order_slip: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'orderSlip.get': z.looseObject({
		order_slip: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderSlip.create': z.looseObject({
		order_slip: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderSlip.replace': z.looseObject({
		order_slip: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderSlip.update': z.looseObject({
		order_slip: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderSlip.remove': z.null(),
	'orderStates.list': z.union([
		z.looseObject({
			order_states: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'orderStates.get': z.looseObject({
		order_state: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderStates.create': z.looseObject({
		order_state: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderStates.replace': z.looseObject({
		order_state: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderStates.update': z.looseObject({
		order_state: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'orderStates.remove': z.null(),
	'orders.list': z.union([
		z.looseObject({
			orders: z.array(
				z.looseObject({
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
			),
		}),
		z.tuple([]),
	]),
	'orders.get': z.looseObject({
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
	}),
	'orders.create': z.looseObject({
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
	}),
	'orders.replace': z.looseObject({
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
	}),
	'orders.update': z.looseObject({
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
	}),
	'orders.remove': z.null(),
	'priceRanges.list': z.union([
		z.looseObject({
			price_ranges: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'priceRanges.get': z.looseObject({
		price_range: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'priceRanges.create': z.looseObject({
		price_range: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'priceRanges.replace': z.looseObject({
		price_range: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'priceRanges.update': z.looseObject({
		price_range: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'priceRanges.remove': z.null(),
	'productCustomizationFields.list': z.union([
		z.looseObject({
			product_customization_fields: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'productCustomizationFields.get': z.looseObject({
		customization_field: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'productCustomizationFields.create': z.looseObject({
		customization_field: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'productCustomizationFields.replace': z.looseObject({
		customization_field: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'productCustomizationFields.update': z.looseObject({
		customization_field: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'productCustomizationFields.remove': z.null(),
	'productFeatureValues.list': z.union([
		z.looseObject({
			product_feature_values: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'productFeatureValues.get': z.looseObject({
		product_feature_value: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'productFeatureValues.create': z.looseObject({
		product_feature_value: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'productFeatureValues.replace': z.looseObject({
		product_feature_value: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'productFeatureValues.update': z.looseObject({
		product_feature_value: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'productFeatureValues.remove': z.null(),
	'productFeatures.list': z.union([
		z.looseObject({
			product_features: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'productFeatures.get': z.looseObject({
		product_feature: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'productFeatures.create': z.looseObject({
		product_feature: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'productFeatures.replace': z.looseObject({
		product_feature: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'productFeatures.update': z.looseObject({
		product_feature: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'productFeatures.remove': z.null(),
	'productOptionValues.list': z.union([
		z.looseObject({
			product_option_values: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'productOptionValues.get': z.looseObject({
		product_option_value: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'productOptionValues.create': z.looseObject({
		product_option_value: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'productOptionValues.replace': z.looseObject({
		product_option_value: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'productOptionValues.update': z.looseObject({
		product_option_value: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'productOptionValues.remove': z.null(),
	'productOptions.list': z.union([
		z.looseObject({
			product_options: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'productOptions.get': z.looseObject({
		product_option: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'productOptions.create': z.looseObject({
		product_option: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'productOptions.replace': z.looseObject({
		product_option: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'productOptions.update': z.looseObject({
		product_option: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'productOptions.remove': z.null(),
	'productSuppliers.list': z.union([
		z.looseObject({
			product_suppliers: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'productSuppliers.get': z.looseObject({
		product_suppliers: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'productSuppliers.create': z.looseObject({
		product_suppliers: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'productSuppliers.replace': z.looseObject({
		product_suppliers: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'productSuppliers.update': z.looseObject({
		product_suppliers: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'productSuppliers.remove': z.null(),
	'shopGroups.list': z.union([
		z.looseObject({
			shop_groups: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'shopGroups.get': z.looseObject({
		shop_group: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'shopGroups.create': z.looseObject({
		shop_group: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'shopGroups.replace': z.looseObject({
		shop_group: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'shopGroups.update': z.looseObject({
		shop_group: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'shopGroups.remove': z.null(),
	'shopUrls.list': z.union([
		z.looseObject({
			shop_urls: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'shopUrls.get': z.looseObject({
		shop_url: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'shopUrls.create': z.looseObject({
		shop_url: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'shopUrls.replace': z.looseObject({
		shop_url: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'shopUrls.update': z.looseObject({
		shop_url: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'shopUrls.remove': z.null(),
	'shops.list': z.union([
		z.looseObject({
			shops: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'shops.get': z.looseObject({
		shop: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'shops.create': z.looseObject({
		shop: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'shops.replace': z.looseObject({
		shop: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'shops.update': z.looseObject({
		shop: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'shops.remove': z.null(),
	'specificPriceRules.list': z.union([
		z.looseObject({
			specific_price_rules: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'specificPriceRules.get': z.looseObject({
		specific_price_rule: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'specificPriceRules.create': z.looseObject({
		specific_price_rule: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'specificPriceRules.replace': z.looseObject({
		specific_price_rule: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'specificPriceRules.update': z.looseObject({
		specific_price_rule: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'specificPriceRules.remove': z.null(),
	'specificPrices.list': z.union([
		z.looseObject({
			specific_prices: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'specificPrices.get': z.looseObject({
		specific_price: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'specificPrices.create': z.looseObject({
		specific_price: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'specificPrices.replace': z.looseObject({
		specific_price: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'specificPrices.update': z.looseObject({
		specific_price: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'specificPrices.remove': z.null(),
	'states.list': z.union([
		z.looseObject({
			states: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'states.get': z.looseObject({
		state: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'states.create': z.looseObject({
		state: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'states.replace': z.looseObject({
		state: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'states.update': z.looseObject({
		state: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'states.remove': z.null(),
	'stockAvailables.list': z.union([
		z.looseObject({
			stock_availables: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'stockAvailables.get': z.looseObject({
		stock_available: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'stockAvailables.replace': z.looseObject({
		stock_available: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'stockAvailables.update': z.looseObject({
		stock_available: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'stockMovementReasons.list': z.union([
		z.looseObject({
			stock_movement_reasons: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'stockMovementReasons.get': z.looseObject({
		stock_movement_reason: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'stockMovementReasons.create': z.looseObject({
		stock_movement_reason: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'stockMovementReasons.replace': z.looseObject({
		stock_movement_reason: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'stockMovementReasons.update': z.looseObject({
		stock_movement_reason: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'stockMovementReasons.remove': z.null(),
	'stockMovements.list': z.union([
		z.looseObject({
			stock_movements: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'stockMovements.get': z.looseObject({
		stock_mvt: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'stocks.list': z.union([
		z.looseObject({
			stocks: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'stocks.get': z.looseObject({
		stock: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'stores.list': z.union([
		z.looseObject({
			stores: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'stores.get': z.looseObject({
		store: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'stores.create': z.looseObject({
		store: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'stores.replace': z.looseObject({
		store: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'stores.update': z.looseObject({
		store: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'stores.remove': z.null(),
	'suppliers.list': z.union([
		z.looseObject({
			suppliers: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'suppliers.get': z.looseObject({
		supplier: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'suppliers.create': z.looseObject({
		supplier: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'suppliers.replace': z.looseObject({
		supplier: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'suppliers.update': z.looseObject({
		supplier: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'suppliers.remove': z.null(),
	'tags.list': z.union([
		z.looseObject({
			tags: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'tags.get': z.looseObject({
		tag: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'tags.create': z.looseObject({
		tag: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'tags.replace': z.looseObject({
		tag: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'tags.update': z.looseObject({
		tag: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'tags.remove': z.null(),
	'taxRuleGroups.list': z.union([
		z.looseObject({
			tax_rule_groups: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'taxRuleGroups.get': z.looseObject({
		tax_rule_group: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'taxRuleGroups.create': z.looseObject({
		tax_rule_group: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'taxRuleGroups.replace': z.looseObject({
		tax_rule_group: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'taxRuleGroups.update': z.looseObject({
		tax_rule_group: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'taxRuleGroups.remove': z.null(),
	'taxRules.list': z.union([
		z.looseObject({
			tax_rules: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'taxRules.get': z.looseObject({
		tax_rule: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'taxRules.create': z.looseObject({
		tax_rule: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'taxRules.replace': z.looseObject({
		tax_rule: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'taxRules.update': z.looseObject({
		tax_rule: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'taxRules.remove': z.null(),
	'taxes.list': z.union([
		z.looseObject({
			taxes: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'taxes.get': z.looseObject({
		tax: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'taxes.create': z.looseObject({
		tax: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'taxes.replace': z.looseObject({
		tax: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'taxes.update': z.looseObject({
		tax: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'taxes.remove': z.null(),
	'warehouses.list': z.union([
		z.looseObject({
			warehouses: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'warehouses.get': z.looseObject({
		warehouse: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'warehouses.create': z.looseObject({
		warehouse: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'warehouses.replace': z.looseObject({
		warehouse: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'warehouses.update': z.looseObject({
		warehouse: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'weightRanges.list': z.union([
		z.looseObject({
			weight_ranges: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'weightRanges.get': z.looseObject({
		weight_range: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'weightRanges.create': z.looseObject({
		weight_range: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'weightRanges.replace': z.looseObject({
		weight_range: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'weightRanges.update': z.looseObject({
		weight_range: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'weightRanges.remove': z.null(),
	'zones.list': z.union([
		z.looseObject({
			zones: z.array(
				z.looseObject({
					id: z.union([z.number(), z.string()]),
					name: z
						.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
						.nullish(),
					date_add: z.string().nullish(),
					date_upd: z.string().nullish(),
					active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
				}),
			),
		}),
		z.tuple([]),
	]),
	'zones.get': z.looseObject({
		zone: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'zones.create': z.looseObject({
		zone: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'zones.replace': z.looseObject({
		zone: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'zones.update': z.looseObject({
		zone: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'zones.remove': z.null(),
	'products.createWithStatus': z.looseObject({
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
	}),
	'products.replaceWithStatus': z.looseObject({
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
	}),
	'products.updateWithStatus': z.looseObject({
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
	}),
	'contentManagementSystem.createWithStatus': z.looseObject({
		content: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'contentManagementSystem.replaceWithStatus': z.looseObject({
		content: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'contentManagementSystem.updateWithStatus': z.looseObject({
		content: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'countries.createWithStatus': z.looseObject({
		country: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'countries.replaceWithStatus': z.looseObject({
		country: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'countries.updateWithStatus': z.looseObject({
		country: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'currencies.createWithStatus': z.looseObject({
		currency: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'currencies.replaceWithStatus': z.looseObject({
		currency: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'currencies.updateWithStatus': z.looseObject({
		currency: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'languages.createWithStatus': z.looseObject({
		language: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'languages.replaceWithStatus': z.looseObject({
		language: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'languages.updateWithStatus': z.looseObject({
		language: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'manufacturers.createWithStatus': z.looseObject({
		manufacturer: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'manufacturers.replaceWithStatus': z.looseObject({
		manufacturer: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'manufacturers.updateWithStatus': z.looseObject({
		manufacturer: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'states.createWithStatus': z.looseObject({
		state: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'states.replaceWithStatus': z.looseObject({
		state: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'states.updateWithStatus': z.looseObject({
		state: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'stores.updateWithStatus': z.looseObject({
		store: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'suppliers.createWithStatus': z.looseObject({
		supplier: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'suppliers.replaceWithStatus': z.looseObject({
		supplier: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'suppliers.updateWithStatus': z.looseObject({
		supplier: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'zones.createWithStatus': z.looseObject({
		zone: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'zones.replaceWithStatus': z.looseObject({
		zone: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'zones.updateWithStatus': z.looseObject({
		zone: z.looseObject({
			id: z.union([z.number(), z.string()]),
			name: z
				.union([z.string(), z.array(z.looseObject({ value: z.string() }))])
				.nullish(),
			date_add: z.string().nullish(),
			date_upd: z.string().nullish(),
			active: z.union([z.boolean(), z.number(), z.string()]).nullish(),
		}),
	}),
	'images.getProductImage': FileOutputSchema,
	'images.addProductImage': z.union([
		z.looseObject({
			image: z.looseObject({ id: z.union([z.number(), z.string()]) }),
		}),
		z.looseObject({ id: z.union([z.number(), z.string()]) }),
	]),
};
