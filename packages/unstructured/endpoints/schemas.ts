import { z } from 'zod';

const nonempty = z.string().min(1);
const identifier = nonempty.regex(/^(?!\.{1,2}$)[^/\\?#%\x00-\x1f]+$/);
const profile = z.enum(['balanced', 'best']);
const status = z.enum([
	'queued',
	'processing',
	'failed',
	'completed',
	'completed_with_warnings',
	'cancelled',
]);
const operation = z.enum(['parse', 'extract']);
const projection = {
	output: z.enum(['markdown', 'elements']).optional(),
	include: z
		.array(z.enum(['coordinates', 'table_html']))
		.min(1)
		.optional(),
};
function validProjection(value: { output?: string; include?: string[] }) {
	return !value.include || value.output === 'elements';
}
const prompt = nonempty
	.refine((v) => Buffer.byteLength(v) <= 1048576)
	.optional();
const schema = z
	.record(z.string(), z.json())
	.refine(
		(v) => Object.keys(v).length > 0 && JSON.stringify(v).length <= 1048576,
	);
const waitSeconds = z.int().min(0).max(900).optional();
const document = {
	file_id: identifier,
	filename: nonempty.optional(),
	profile: profile.optional(),
	waitSeconds,
};
export const parse = z
	.strictObject({
		...document,
		...projection,
		advanced_options: z
			.strictObject({
				enrichments: z.strictObject({ image_description: z.boolean() }),
			})
			.optional(),
	})
	.refine(validProjection);
const extraction = {
	schema,
	prompt,
	advanced_options: z
		.strictObject({ extract_confidence: z.boolean() })
		.optional(),
};
export const extract = z.strictObject({ ...document, ...extraction });
export const fromParse = z.strictObject({
	parse_id: identifier,
	...extraction,
	waitSeconds,
});
export const upload = z.strictObject({
	filename: nonempty.regex(/^[^/\\\x00-\x1f]+$/),
	base64: z.base64().min(4),
});
export const fileId = z.strictObject({ fileId: identifier });
export const list = z.strictObject({
	cursor: nonempty.optional(),
	limit: z.int().min(1).max(100).optional(),
	status: status.optional(),
	operation: operation.optional(),
});
export const jobId = z.strictObject({ jobId: identifier });
export const get = jobId.extend(projection).refine(validProjection);
export const uploaded = z.looseObject({
	file_id: nonempty,
	mimetype: z.string(),
	expires_at: z.string().nullable(),
});
// Transform keeps a source record even when the original upload is unavailable.
const source = z.looseObject({
	file_id: z.string().nullable(),
	filename: z.string().nullable(),
	mimetype: z.string().nullable(),
	expires_at: z.string().nullable(),
});
const element = z.looseObject({
	element_id: nonempty,
	type: z.string(),
	text: z.string().nullable(),
	metadata: z.looseObject({
		page_number: z.int().nullish(),
		text_as_html: z.string().nullish(),
		parse_confidence: z.number().nullish(),
	}),
});
const result = z.looseObject({
	id: nonempty,
	status: z.enum(['processing', 'completed', 'completed_with_warnings']),
	profile: profile.nullish(),
	markdown: z.string().nullable(),
	format_version: z.string(),
	metadata: z
		.looseObject({ page_count: z.int().nonnegative().nullable() })
		.nullable(),
	elements: z.array(element).nullable(),
	extracted_data: z
		.array(
			z.looseObject({
				data: z.json(),
				field_metadata: z.record(z.string(), z.json()).nullish(),
			}),
		)
		.nullable(),
	warnings: z
		.array(z.looseObject({ code: z.string(), message: z.string() }))
		.nullish(),
	source: source.nullish(),
});
const queued = z.looseObject({
	id: nonempty,
	status: z.literal('queued'),
	poll_url: z.string().nullish(),
	profile: profile.nullish(),
	source: source.nullish(),
});
export const submission = z.union([result, queued]);
const fields = {
	id: nonempty,
	status,
	file_id: z.string().nullish(),
	source: source.nullish(),
	request_source: z.string().nullish(),
	parse_id: z.string().nullish(),
	page_count: z.int().nullish(),
};
export const job = z.looseObject({
	...fields,
	result: result.nullish(),
	cancellation_requested: z.boolean().nullish(),
	error: z.looseObject({ code: z.string(), message: z.string() }).nullish(),
});
export const page = z.looseObject({
	jobs: z.array(
		z.looseObject({
			...fields,
			operation,
			created_at: z.string(),
			updated_at: z.string(),
			completed_at: z.string().nullish(),
			result_state: z.enum(['not_ready', 'available', 'unavailable']),
			result_expires_at: z.string().nullish(),
		}),
	),
	next_cursor: z.string().nullable(),
	total_count: z.int().nonnegative().nullish(),
});
export const download = z.object({
	base64: z.string(),
	contentType: z.string().nullable(),
});
