// Contracts from https://sidetracker.io/api-quick-start/
import { z } from 'zod';

const pathId = z
	.string()
	.trim()
	.min(1)
	.max(512)
	.refine(
		(s) => s !== '.' && s !== '..' && !/[\\/\u0000-\u001f\u007f]/.test(s),
	);
const numeric = z.union([
	z.number(),
	z.string().regex(/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i),
]);

// The OpenAPI document describes most successful replies without a data schema.
// Preserve both record and array responses, including pagination metadata.
// Vendor-defined values are validated at the endpoint boundary. Open maps keep customer-defined fields.
const record = z.record(z.string(), z.unknown());
const reply = z.union([record, z.array(z.unknown())]);
// An absent list envelope must not be interpreted as an empty result.
const collection = z.union([
	record.refine((v) => Object.keys(v).length > 0),
	z.array(z.unknown()),
]);
const page = z.number().int().positive();
const identifier = z.union([pathId, z.number().int().nonnegative()]);
const filter = z.union([z.string().min(1), z.array(z.string().min(1)).min(1)]);

import { FileOutputSchema } from 'corsair/http';

export const sidetrackerEndpointInputSchemas = {
	'lists.list': z.strictObject({
		page: page.optional(),
		page_size: page.optional(),
	}),
	'qrcodes.create': z.strictObject({
		body: record.refine((data) => Object.keys(data).length > 0).optional(),
	}),
	'lists.get': z.strictObject({ unique_id: identifier }),
	'rows.add': z.strictObject({
		unique_id: identifier,
		body: record.refine((data) => Object.keys(data).length > 0),
	}),
	'lists.delete': z.strictObject({ unique_id: identifier }),
	'rows.delete': z.strictObject({ row_id: identifier, unique_id: identifier }),
	'rows.deleteBySession': z.strictObject({
		session_id: identifier,
		unique_id: identifier,
	}),
	'rows.get': z.strictObject({ row_id: identifier, unique_id: identifier }),
	'rows.update': z.strictObject({
		row_id: identifier,
		unique_id: identifier,
		body: record.refine((data) => Object.keys(data).length > 0),
	}),
	'lists.create': z
		.strictObject({
			preset: z.enum(['tracking', 'checks']),
			body: z.strictObject({
				name: z.string().min(1),
				description: z.string().min(1).optional(),
				preset: z.enum(['tracking', 'checks']),
				columns: z.array(z.string().min(1)).min(1),
			}),
		})
		.refine((v) => v.preset === v.body.preset, {
			path: ['preset'],
			message: 'Use the same preset in the query and body',
		}),
	'sessions.listConversions': z.strictObject({
		attribution: z.enum(['0', '1']).optional(),
		converted: z.enum(['yes', 'no']).optional(),
		daterange: z.string().min(1).optional(),
		domain_id: z.string().min(1).optional(),
		include_hidden: z.literal('1').optional(),
		label: filter.optional(),
		lookback: z.enum(['30', '60', '90', 'all']).optional(),
		model: z
			.enum([
				'last_click',
				'first_click',
				'linear',
				'position_based',
				'time_decay',
			])
			.optional(),
		order: z.enum(['converted_at', 'id']).optional(),
		page: page.optional(),
		page_size: page.optional(),
		sales_status: filter.optional(),
		search: z.string().min(1).optional(),
		tab: z.enum(['all', 'inbox', 'archived']).optional(),
		tag: filter.optional(),
		updated_since: z.string().min(1).optional(),
	}),
	'sessions.delete': z.strictObject({ session_id: identifier }),
	'sessions.get': z.strictObject({ session_id: identifier }),
	'notes.delete': z.strictObject({
		note_id: identifier,
		session_id: identifier,
	}),
	'notes.get': z.strictObject({ note_id: identifier, session_id: identifier }),
	'notes.add': z.strictObject({
		session_id: identifier,
		body: record.refine((data) => Object.keys(data).length > 0),
	}),
	'notes.list': z.strictObject({ session_id: identifier }),
	'sessions.update': z.strictObject({
		session_id: identifier,
		body: record.refine((data) => Object.keys(data).length > 0),
	}),
	'visits.delete': z.strictObject({
		session_id: identifier,
		unique_id: identifier,
	}),
	'visits.get': z.strictObject({
		session_id: identifier,
		unique_id: identifier,
	}),
	'visits.list': z.strictObject({
		page: page.optional(),
		page_size: page.optional(),
		session_id: identifier,
	}),
	'sessions.list': z.strictObject({
		domain_id: identifier,
		page: page.optional(),
		page_size: page.optional(),
	}),
	'triggers.execute': z.strictObject({
		session_id: identifier,
		unique_id: identifier,
	}),
};
export const sidetrackerEndpointOutputSchemas = {
	'lists.list': collection,
	'qrcodes.create': z.union([FileOutputSchema, reply]).nullable(),
	'lists.get': reply,
	'rows.add': reply.nullable(),
	'lists.delete': z.null(),
	'rows.delete': z.null(),
	'rows.deleteBySession': z.null(),
	'rows.get': reply,
	'rows.update': reply.nullable(),
	'lists.create': z
		.looseObject({
			name: z.string().nullish(),
			description: z.string().nullish(),
			preset: z.string().nullish(),
		})
		.nullable(),
	'sessions.listConversions': collection,
	'sessions.delete': z.null(),
	'sessions.get': reply,
	'notes.delete': z.null(),
	'notes.get': reply,
	'notes.add': reply.nullable(),
	'notes.list': collection,
	'sessions.update': reply.nullable(),
	'visits.delete': z.null(),
	'visits.get': reply,
	'visits.list': collection,
	'sessions.list': collection,
	'triggers.execute': reply.nullable(),
};

export {
	sidetrackerEndpointInputSchemas as EndpointInputSchemas,
	sidetrackerEndpointOutputSchemas as EndpointOutputSchemas,
};
