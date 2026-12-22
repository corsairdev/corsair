// Contracts from https://developer.dromo.io/api-reference/authentication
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

import { FileInputSchema } from 'corsair/http';

const identifier = z.string().uuid();
// Dromo accepts field-specific parameters and application-defined metadata.
// Vendor-defined values are validated at the endpoint boundary. Open maps keep customer-defined fields.
const openMap = z.record(z.string(), z.unknown());
const field = z.looseObject({
	key: z.string().min(1),
	label: z.string().min(1),
	type: z.union([
		z.string().min(1),
		z.tuple([z.string().min(1)]).rest(z.unknown()),
	]),
	validators: z.array(openMap).optional(),
	alternateMatches: z.array(z.string()).optional(),
	requireMapping: z.boolean().optional(),
});
const callback = z
	.url()
	.refine((value) => URL.parse(value)?.password !== '***', {
		message: 'Supply the real webhook password',
	});
const settings = z.looseObject({
	importIdentifier: z.string().optional(),
	title: z.string().optional(),
	invalidDataBehavior: z.string().optional(),
	developmentMode: z.boolean().optional(),
	webhookUrl: callback.nullish(),
	needsReviewWebhookUrl: callback.nullish(),
});
const schemaFields = {
	name: z.string().min(1),
	fields: z.array(field).min(1),
	settings,
	hooks: openMap.optional(),
};
const saved = z.looseObject({
	id: z.string().min(1),
	name: z.string(),
	fields: z.array(field),
	settings: openMap.nullish(),
	hooks: openMap.nullish(),
});
const headless = z
	.strictObject({
		schema_id: identifier.optional(),
		fields: z.array(field).min(1).optional(),
		settings: settings.optional(),
		hooks: openMap.optional(),
		original_filename: z
			.string()
			.min(1)
			.regex(/^[^/\\]+$/)
			.nullish(),
		initial_data: z.array(openMap).min(1).nullish(),
		import_metadata: openMap.optional(),
	})
	.refine((v) => Boolean(v.schema_id) !== Boolean(v.fields), {
		path: ['schema_id'],
		message: 'Choose a saved schema or inline fields',
	})
	.refine((v) => Boolean(v.original_filename) !== Boolean(v.initial_data), {
		path: ['initial_data'],
		message: 'Choose a file or inline data',
	})
	.refine(
		(v) =>
			!v.initial_data ||
			Buffer.byteLength(JSON.stringify(v.initial_data)) <= 15_000_000,
		{ path: ['initial_data'], message: 'Initial data exceeds 15 MB' },
	);
const job = z.looseObject({
	id: z.string().min(1),
	status: z.string().nullish(),
	upload: z.string().nullish(),
	review_url: z.string().nullish(),
	result_metadata: openMap.nullish(),
	import_errors: z.array(openMap).nullish(),
});
const paging = {
	count: numeric.nullish(),
	previous: z.string().nullish(),
	next: z.string().nullish(),
};
const credential = z.looseObject({
	id: z.string().min(1),
	hostname: z.string().nullish(),
	port: numeric.nullish(),
	user: z.string().nullish(),
	auth_type: z.string().nullish(),
});
const server = {
	hostname: z.string().min(1),
	port: z.number().int().min(1).max(65535),
	user: z.string().min(1),
	auth_type: z.enum(['KEY', 'PASSWORD']),
	password: z.string().optional(),
	private_key: z.string().optional(),
};
const connector = z.looseObject({
	id: z.string().min(1),
	credentials: z.string().nullish(),
	schema: z.string().nullish(),
});
const connectorInput = z.strictObject({
	credentials: identifier,
	schema: identifier,
	directory: z.string(),
	file_regex: z.string().nullish(),
	schedule: z.discriminatedUnion('type', [
		z.object({
			type: z.literal('every_n_minutes'),
			minutes: z.number().int().min(5),
		}),
		z.object({
			type: z.literal('daily_at_time'),
			time_utc: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
		}),
	]),
});

export const dromoEndpointInputSchemas = {
	'schemas.list': z.strictObject({}),
	'schemas.get': z.strictObject({ id: identifier }),
	'schemas.create': z.strictObject(schemaFields),
	'schemas.update': z.strictObject({ id: identifier, ...schemaFields }),
	'schemas.delete': z.strictObject({ id: identifier }),
	'uploads.list': z.strictObject({
		start: z.number().nonnegative().optional(),
		end: z.number().nonnegative().optional(),
	}),
	'uploads.get': z.strictObject({ id: identifier }),
	'uploads.delete': z.strictObject({ id: identifier }),
	'uploads.getDownloadUrl': z.strictObject({ id: identifier }),
	'imports.getDownloadUrl': z.strictObject({ id: identifier }),
	'imports.list': z.strictObject({
		offset: z.number().int().nonnegative().optional(),
		limit: z.number().int().positive().optional(),
	}),
	'imports.get': z.strictObject({ id: identifier }),
	'imports.create': headless,
	'imports.createBatch': z.strictObject({
		body: z.strictObject({ imports: z.array(headless).min(1).max(10) }),
	}),
	'imports.delete': z.strictObject({ id: identifier }),
	'imports.upload': z
		.strictObject({
			upload_url: z.url(),
			file: FileInputSchema.optional(),
			content_base64: z.string().min(1).base64().optional(),
		})
		.refine((v) => Boolean(v.file) !== Boolean(v.content_base64)),
	'sftpCredentials.list': z.strictObject({}),
	'sftpCredentials.get': z.strictObject({ id: identifier }),
	'sftpCredentials.create': z.strictObject({
		body: z
			.strictObject(server)
			.refine((v) => (v.auth_type === 'KEY' ? !!v.private_key : !!v.password)),
	}),
	'sftpCredentials.update': z.strictObject({
		id: identifier,
		body: z.strictObject(server),
	}),
	'sftpCredentials.delete': z.strictObject({ id: identifier }),
	'sftpConnectors.list': z.strictObject({}),
	'sftpConnectors.get': z.strictObject({ id: identifier }),
	'sftpConnectors.create': z.strictObject({ body: connectorInput }),
	'sftpConnectors.update': z.strictObject({
		id: identifier,
		body: connectorInput,
	}),
	'sftpConnectors.delete': z.strictObject({ id: identifier }),
	'sftpCredentials.test': z.strictObject({ id: identifier }),
	'sessions.create': z.strictObject({
		body: z
			.strictObject({
				import_identifier: z.string().optional(),
				expires_in: z.number().int().positive().optional(),
			})
			.optional(),
	}),
	'sessions.delete': z.strictObject({ sessionId: identifier }),
};
export const dromoEndpointOutputSchemas = {
	'schemas.list': z.object({ schemas: z.array(saved) }),
	'schemas.get': saved,
	'schemas.create': saved,
	'schemas.update': saved,
	'schemas.delete': z.null(),
	'uploads.list': z.looseObject({
		uploads: z.array(
			z.looseObject({
				id: z.string(),
				created_date: z.string().nullish(),
				import_identifier: z.string().nullish(),
				import_metadata: openMap.nullish(),
				raw_upload: openMap.nullish(),
				user: openMap.nullish(),
				total_num_rows: numeric.nullish(),
				errors: z.array(openMap).nullish(),
				invalid_row_indexes: z.array(numeric).nullish(),
				upload_status: z.string().nullish(),
				filename: z.string().nullish(),
				status: z.string().nullish(),
			}),
		),
		start: numeric.nullish(),
		end: numeric.nullish(),
		total_num_uploads: numeric.nullish(),
	}),
	'uploads.get': z.looseObject({
		id: z.string(),
		raw_upload: openMap.nullish(),
	}),
	'uploads.delete': z.union([openMap, z.null()]),
	'uploads.getDownloadUrl': z.looseObject({ presigned_url: z.string() }),
	'imports.getDownloadUrl': z.looseObject({ presigned_url: z.string() }),
	'imports.list': z.looseObject({ ...paging, results: z.array(job) }),
	'imports.get': job,
	'imports.create': job,
	'imports.createBatch': z.looseObject({ imports: z.array(job) }),
	'imports.delete': z.null(),
	'imports.upload': z.object({ ok: z.literal(true) }),
	'sftpCredentials.list': z.looseObject({
		...paging,
		results: z.array(credential),
	}),
	'sftpCredentials.get': credential,
	'sftpCredentials.create': credential,
	'sftpCredentials.update': credential,
	'sftpCredentials.delete': z.null(),
	'sftpConnectors.list': z.looseObject({
		...paging,
		results: z.array(connector),
	}),
	'sftpConnectors.get': connector,
	'sftpConnectors.create': connector,
	'sftpConnectors.update': connector,
	'sftpConnectors.delete': z.null(),
	'sftpCredentials.test': z.looseObject({
		success: z.boolean(),
		error: z.string().nullish(),
	}),
	'sessions.create': z.looseObject({
		sessionId: z.string(),
		hydrationId: z.string().optional(),
		expiresAt: z.string().optional(),
	}),
	'sessions.delete': z.union([openMap, z.null()]),
};

export {
	dromoEndpointInputSchemas as EndpointInputSchemas,
	dromoEndpointOutputSchemas as EndpointOutputSchemas,
};
