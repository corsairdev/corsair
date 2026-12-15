import { z } from 'zod';

const schemaId = z
	.string()
	.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i);
const name = z.string().trim().min(1).max(80);
const field = z.object({
	key: z.string().regex(/^[A-Za-z][A-Za-z0-9_]{0,63}$/),
	type: z.string().regex(/^[a-z][a-z0-9_]{0,31}$/),
	label: z.string().trim().min(1).max(80),
});
const fields = z.array(field).min(1).max(40);
const filename = z.string().regex(/^[A-Za-z0-9][A-Za-z0-9._ -]{0,179}$/);
const schemaRow = z.object({
	id: z.string(),
	name: z.string(),
	fields: z.array(field),
});

export const EndpointInputSchemas = {
	'schemas.list': z.object({}),
	'schemas.get': z.object({ schema_id: schemaId }),
	'schemas.create': z.object({ name, fields }),
	'schemas.update': z.object({ schema_id: schemaId, name, fields }),
	'schemas.delete': z.object({ schema_id: schemaId }),
	'uploads.list': z.object({}),
	'imports.create': z.object({ schema_id: schemaId, filename }),
	'imports.upload': z.object({
		import_id: schemaId,
		file_base64: z.string().min(4).max(2_800_000),
	}),
} as const;

export const EndpointOutputSchemas = {
	'schemas.list': z.object({
		schemas: z.array(
			z.object({ id: z.string(), name: z.string(), fields: z.number() }),
		),
	}),
	'schemas.get': schemaRow,
	'schemas.create': schemaRow,
	'schemas.update': schemaRow,
	'schemas.delete': z.object({ ok: z.literal(true) }),
	'uploads.list': z.object({
		uploads: z.array(
			z.object({
				id: z.string(),
				filename: z.string(),
				status: z.string(),
				rows: z.number(),
			}),
		),
	}),
	'imports.create': z.object({
		id: z.string(),
		status: z.string(),
		filename: z.string(),
	}),
	'imports.upload': z.object({ ok: z.literal(true) }),
} as const;
