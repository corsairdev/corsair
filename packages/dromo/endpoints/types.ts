import { z } from 'zod';

const id = z.string().regex(/^[0-9a-fA-F-]{36}$/);
const label = z.string().trim().min(1).max(80);
const field = z.object({
	key: z.string().regex(/^[A-Za-z0-9_]{1,80}$/),
	type: z.string().trim().min(1).max(40),
	label,
});
const settings = z.object({
	importIdentifier: label.optional(),
	invalidDataBehavior: z
		.string()
		.regex(
			/^(BLOCK_SUBMIT|INCLUDE_INVALID_ROWS|REMOVE_INVALID_ROWS|INCLUDE_INVALID_ROWS_AND_VALUES)$/,
		)
		.optional(),
});
const schemaBody = {
	name: label,
	fields: z.array(field).min(1).max(50),
	settings,
};
const schemaOut = z.object({
	id: z.string().min(1),
	name: z.string(),
	fields: z.array(
		z.object({
			key: z.string(),
			type: z.string(),
			label: z.string(),
		}),
	),
});
const importOut = z.object({
	id: z.string().min(1),
	status: z.string().optional(),
	upload: z.string().optional(),
});

export const EndpointInputSchemas = {
	'schemas.list': z.object({}),
	'schemas.get': z.object({ id }),
	'schemas.create': z.object(schemaBody),
	'schemas.update': z.object({ id, ...schemaBody }),
	'schemas.delete': z.object({ id }),
	'uploads.list': z.object({
		start: z.number().int().min(0).optional(),
		end: z.number().int().min(0).optional(),
	}),
	'imports.create': z
		.object({
			schema_id: id,
			original_filename: z
				.string()
				.regex(/^[^/\\]{1,200}$/)
				.optional(),
			initial_data: z
				.array(z.record(z.string(), z.unknown()))
				.max(100)
				.optional(),
		})
		.refine((value) => value.original_filename || value.initial_data, {
			message: 'original_filename or initial_data is required',
		}),
	'imports.upload': z.object({
		upload_url: z.string().url().max(4000),
		content_base64: z.string().min(1).max(21_000_000),
	}),
};

export const EndpointOutputSchemas = {
	'schemas.list': z.object({ schemas: z.array(schemaOut) }),
	'schemas.get': schemaOut,
	'schemas.create': schemaOut,
	'schemas.update': schemaOut,
	'schemas.delete': z.object({ ok: z.literal(true) }),
	'uploads.list': z.object({
		uploads: z.array(
			z.object({
				id: z.string().min(1),
				filename: z.string().optional(),
				status: z.string().optional(),
			}),
		),
	}),
	'imports.create': importOut,
	'imports.upload': z.object({ ok: z.literal(true) }),
};
