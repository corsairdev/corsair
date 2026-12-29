import { z } from 'zod';

const text = z.string().min(1);
export const identifier = text.regex(/^(?!\.{1,2}$)[a-zA-Z0-9_.-]+$/);
const uuid = z.guid();
const page = {
	page_size: z.int().min(1).max(1000).optional(),
	page_token: text.optional(),
};
const scope = { project_id: uuid.optional(), organization_id: uuid.optional() };
export const orgs = z.strictObject({ ...page, name: text.optional() });
export const org = z.strictObject({ organization_id: uuid });
export const projects = z.strictObject({
	...page,
	organization_id: uuid.optional(),
	name: text.optional(),
	external_id: text.optional(),
});
export const projectId = z.strictObject({ ...scope, project_id: uuid });
export const files = z.strictObject({
	...scope,
	...page,
	file_ids: z.array(uuid).nonempty().optional(),
	file_name: text.optional(),
	external_file_id: text.optional(),
});
export const fileId = z.strictObject({ ...scope, file_id: uuid });
export const upload = z.strictObject({
	...scope,
	filename: text.regex(/^[^/\\\x00-\x1f]+$/),
	base64: z.base64().min(4),
	purpose: z.enum([
		'user_data',
		'parse',
		'extract',
		'split',
		'classify',
		'sheet',
		'agent_app',
	]),
	external_file_id: text.optional(),
});
export const directories = z.strictObject({
	...scope,
	...page,
	name: text.optional(),
	type: z.enum(['user', 'index', 'ephemeral']).optional(),
	include_deleted: z.boolean().optional(),
});
export const directoryId = z.strictObject({
	...scope,
	directory_id: identifier,
});
export const newDirectory = z.strictObject({
	...scope,
	name: text,
	description: z.string().optional(),
	type: z.enum(['user', 'ephemeral']).optional(),
});
export const rename = directoryId.extend({
	name: text,
	description: z.string().optional(),
});
export const contents = directoryId.extend({
	...page,
	display_name_contains: text.optional(),
	unique_id: text.optional(),
	include_deleted: z.boolean().optional(),
});
export const entry = directoryId.extend({ directory_file_id: identifier });
const date = z.iso.datetime({ offset: true });
const status = z.enum([
	'PENDING',
	'RUNNING',
	'COMPLETED',
	'FAILED',
	'CANCELLED',
]);
const filter = {
	...scope,
	...page,
	status: status.optional(),
	created_at_on_or_after: date.optional(),
	created_at_on_or_before: date.optional(),
};
export const jobs = z.strictObject({
	...filter,
	job_ids: z.array(identifier).nonempty().optional(),
});
export const classify = jobs.extend({
	page_size: z.int().min(1).max(100).optional(),
	configuration_id: identifier.optional(),
});
export const extract = jobs.extend({
	status: status.or(z.literal('THROTTLED')).optional(),
	configuration_id: identifier.optional(),
	review_status: z.enum(['pending', 'approved', 'rejected', 'none']).optional(),
});
export const batches = z.strictObject({
	...filter,
	status: status.or(z.literal('THROTTLED')).optional(),
	source_directory_id: identifier.optional(),
});
export const jobId = z.strictObject({ ...scope, job_id: identifier });
export const parseGet = jobId.extend({
	expand: z
		.array(z.enum(['markdown', 'text']))
		.nonempty()
		.optional(),
});
export const batchId = z.strictObject({ ...scope, batch_id: identifier });
export const batchGet = batchId.extend({
	expand: z.array(z.literal('results')).optional(),
});
const configs = {
	webhook_configuration_ids: z.array(identifier).nonempty().optional(),
};
export const parseCreate = z.strictObject({
	...scope,
	...configs,
	file_id: uuid,
	tier: z.enum(['fast', 'cost_effective', 'agentic', 'agentic_plus']),
	version: text,
});
export const configured = z.strictObject({
	...scope,
	...configs,
	file_input: identifier,
	configuration_id: identifier,
});
const tenant = {
	tenant_type: z.enum(['project', 'project_default']).optional(),
};
export const webhookList = z.strictObject({
	...scope,
	...page,
	...tenant,
	include_total: z.boolean().optional(),
});
export const configId = z.strictObject({
	...scope,
	...tenant,
	config_id: identifier,
});
const timestamps = { created_at: text.nullish(), updated_at: text.nullish() };
const base = { id: text, ...timestamps };
const owned = { ...base, project_id: text };
const count = z.union([z.int().nonnegative(), z.string().regex(/^\d+$/)]);
export function list<T extends z.ZodType>(item: T) {
	return z.object({
		items: z.array(item),
		next_page_token: z.string().nullish(),
		total_size: count.nullish(),
	});
}
export const organization = z.object({ ...base, name: text });
export const project = z.object({
	...base,
	name: text,
	organization_id: text,
	external_id: z.string().nullish(),
	is_default: z.boolean().optional(),
});
export const file = z.object({
	id: text,
	project_id: text,
	name: text,
	external_file_id: z.string().nullish(),
	file_size: count.nullish(),
	file_type: text.nullish(),
	last_modified_at: text.nullish(),
	expires_at: text.nullish(),
	purpose: text.nullish(),
});
export const directory = z.object({
	...owned,
	name: text,
	description: z.string().nullish(),
	type: text.nullish(),
	expires_at: text.nullish(),
	deleted_at: text.nullish(),
});
export const directoryFile = z.object({
	...owned,
	directory_id: text,
	unique_id: text,
	display_name: text,
	file_id: text.nullish(),
	deleted_at: text.nullish(),
});
const common = { ...owned, status: text };
export const parseJob = z.object({
	...common,
	tier: text.nullish(),
	name: z.string().nullish(),
	error_code: text.nullish(),
});
const pageNumber = { page_number: z.int() };
const markdownPage = z.union([
	z.object({ ...pageNumber, markdown: z.string(), success: z.literal(true) }),
	z.object({ ...pageNumber, success: z.literal(false) }),
]);
export const parseResult = z.object({
	job: parseJob,
	text: z
		.object({ pages: z.array(z.object({ ...pageNumber, text: z.string() })) })
		.nullish(),
	markdown: z.object({ pages: z.array(markdownPage) }).nullish(),
});
export const deleted = z.object({ id: text, project_id: text });
export const classifyJob = z.object({
	...common,
	configuration_id: text.nullish(),
	parse_job_id: text.nullish(),
	result: z
		.object({
			type: z.string().nullable(),
			confidence: z.number().min(0).max(1),
			reasoning: z.string().optional(),
			truncated: z.boolean().nullish(),
		})
		.nullish(),
});
const object = z.record(z.string(), z.json());
export const extractJob = z.object({
	...common,
	configuration_id: text.nullish(),
	extract_result: z.union([object, z.array(object)]).nullish(),
});
export const batch = z.object({
	...common,
	source_directory_id: text,
	results: z
		.array(
			z.object({
				source_directory_file_id: text,
				job_reference: z.object({ id: text, type: text }).nullish(),
			}),
		)
		.nullish(),
});
// Do not expose webhook secrets, custom headers or receiver URLs.
export const webhook = z.object({
	...base,
	tenant_type: z.enum(['project', 'project_default']),
	tenant_id: text,
	has_secret: z.boolean(),
	webhook_events: z.array(text).nullish(),
	webhook_output_format: text.nullish(),
});
