import { z } from 'zod';

export const id = z
	.string()
	.min(1)
	.regex(/^[A-Za-z0-9_-]+$/);
const modelId = z.string().min(1).max(256);
const jsonObject = z.record(z.string(), z.json());
const cacheControl = z.strictObject({
	type: z.literal('ephemeral'),
	ttl: z.enum(['5m', '1h']).optional(),
});
const text = z.strictObject({
	type: z.literal('text'),
	text: z.string(),
	citations: z.array(z.json()).nullish(),
	cache_control: cacheControl.nullish(),
});
const fileSource = z.strictObject({ type: z.literal('file'), file_id: id });
const urlSource = z.strictObject({
	type: z.literal('url'),
	url: z.url({ protocol: /^https?$/ }),
});
const image = z.strictObject({
	type: z.literal('image'),
	source: z.discriminatedUnion('type', [
		z.strictObject({
			type: z.literal('base64'),
			media_type: z.enum([
				'image/jpeg',
				'image/png',
				'image/gif',
				'image/webp',
			]),
			data: z.base64(),
		}),
		fileSource,
		urlSource,
	]),
	cache_control: cacheControl.nullish(),
});
const document = z.strictObject({
	type: z.literal('document'),
	source: z.discriminatedUnion('type', [
		z.strictObject({
			type: z.literal('base64'),
			media_type: z.literal('application/pdf'),
			data: z.base64(),
		}),
		z.strictObject({
			type: z.literal('text'),
			media_type: z.literal('text/plain'),
			data: z.string(),
		}),
		fileSource,
		urlSource,
	]),
	title: z.string().nullish(),
	context: z.string().nullish(),
	citations: z.strictObject({ enabled: z.boolean().optional() }).nullish(),
	cache_control: cacheControl.nullish(),
});
const toolName = z.string().regex(/^[A-Za-z0-9_-]{1,64}$/);
const content = z.discriminatedUnion('type', [
	text,
	image,
	document,
	z.strictObject({
		type: z.literal('tool_use'),
		id,
		name: toolName,
		input: jsonObject,
		caller: z.json().optional(),
		toolset_name: z.string().nullish(),
		cache_control: cacheControl.nullish(),
	}),
	z.strictObject({
		type: z.literal('tool_result'),
		tool_use_id: id,
		content: z
			.union([
				z.string(),
				z.array(z.discriminatedUnion('type', [text, image, document])),
			])
			.optional(),
		is_error: z.boolean().optional(),
		cache_control: cacheControl.nullish(),
	}),
	z.strictObject({
		type: z.literal('thinking'),
		thinking: z.string(),
		signature: z.string(),
	}),
	z.strictObject({ type: z.literal('redacted_thinking'), data: z.string() }),
]);
const tool = z.strictObject({
	name: toolName,
	type: z.literal('custom').nullish(),
	description: z.string().optional(),
	input_schema: z.object({ type: z.literal('object') }).catchall(z.json()),
	cache_control: cacheControl.nullish(),
	defer_loading: z.boolean().optional(),
	strict: z.boolean().optional(),
	input_examples: z.array(jsonObject).optional(),
});
const disableParallel = z.boolean().optional();
const toolChoice = z.discriminatedUnion('type', [
	z.strictObject({
		type: z.literal('auto'),
		disable_parallel_tool_use: disableParallel,
	}),
	z.strictObject({
		type: z.literal('any'),
		disable_parallel_tool_use: disableParallel,
	}),
	z.strictObject({ type: z.literal('none') }),
	z.strictObject({
		type: z.literal('tool'),
		name: toolName,
		disable_parallel_tool_use: disableParallel,
	}),
]);
const profile = { user_profile_id: id.optional() };
const prompt = {
	model: modelId,
	messages: z
		.array(
			z.strictObject({
				role: z.enum(['user', 'assistant']),
				content: z.union([z.string(), z.array(content)]),
			}),
		)
		.min(1),
	system: z.union([z.string(), z.array(text)]).optional(),
	cache_control: cacheControl.nullish(),
	tools: z.array(tool).optional(),
	tool_choice: toolChoice.optional(),
	speed: z.enum(['standard', 'fast']).nullish(),
	thinking: z
		.discriminatedUnion('type', [
			z.strictObject({
				type: z.literal('enabled'),
				budget_tokens: z.int().min(1024),
			}),
			z.strictObject({ type: z.literal('disabled') }),
			z.strictObject({ type: z.literal('adaptive') }),
		])
		.optional(),
	output_config: z
		.strictObject({
			effort: z.enum(['low', 'medium', 'high', 'xhigh', 'max']).nullish(),
			format: z
				.strictObject({ type: z.literal('json_schema'), schema: jsonObject })
				.nullish(),
		})
		.optional(),
};

const messageFields = {
	...prompt,
	max_tokens: z.int().positive(),
	stop_sequences: z.array(z.string()).optional(),
	service_tier: z.enum(['auto', 'standard_only']).optional(),
	inference_geo: z.string().nullish(),
	metadata: z
		.strictObject({ user_id: z.string().max(256).nullish() })
		.optional(),
	stream: z.literal(false).optional(),
};
export const createMessage = z.strictObject({
	...messageFields,
	...profile,
	max_tokens: z.int().nonnegative(),
});
export const countTokens = z.strictObject({ ...prompt, ...profile });
export const createBatch = z.strictObject({
	requests: z
		.array(
			z.strictObject({
				custom_id: z.string().regex(/^[A-Za-z0-9_-]{1,64}$/),
				params: z.strictObject(messageFields),
			}),
		)
		.min(1)
		.max(100_000),
	...profile,
});

const listLimit = z.int().min(1).max(1000).optional();
export const page = z.strictObject({
	limit: listLimit,
	before_id: id.optional(),
	after_id: id.optional(),
});
export const filePage = z
	.strictObject({
		page: z.string().min(1).nullish(),
		limit: listLimit,
		ids: z.array(id).min(1).max(100).nullish(),
	})
	.refine(
		({ ids, limit, page }) => !ids || (limit === undefined && !page),
		'ids cannot be combined with page or limit',
	);

const datetime = z.string();
export const model = z.looseObject({
	id: z.string(),
	type: z.literal('model').optional(),
	display_name: z.string().nullish(),
	created_at: datetime.nullish(),
	capabilities: jsonObject.nullish(),
});
export const message = z.looseObject({
	id: z.string(),
	type: z.literal('message').optional(),
	role: z.literal('assistant').optional(),
	model: z.string().optional(),
	content: z.array(z.looseObject({ type: z.string() })),
	stop_reason: z.string().nullish(),
	stop_sequence: z.string().nullish(),
	usage: z
		.looseObject({ input_tokens: z.number(), output_tokens: z.number() })
		.nullish(),
});
export const tokenCount = z.object({ input_tokens: z.int().nonnegative() });
export const batch = z.object({
	id: z.string(),
	type: z.literal('message_batch').optional(),
	processing_status: z.enum(['in_progress', 'canceling', 'ended']),
	request_counts: z
		.object({
			processing: z.number(),
			succeeded: z.number(),
			errored: z.number(),
			canceled: z.number(),
			expired: z.number(),
		})
		.nullish(),
	created_at: datetime.nullish(),
	ended_at: datetime.nullish(),
	expires_at: datetime.nullish(),
	archived_at: datetime.nullish(),
	cancel_initiated_at: datetime.nullish(),
});
export const resultLines = z.object({
	results: z.array(
		z.object({
			custom_id: z.string(),
			result: z.discriminatedUnion('type', [
				z.object({ type: z.literal('succeeded'), message }),
				z.object({
					type: z.literal('errored'),
					error: z.looseObject({ type: z.string() }),
				}),
				z.object({ type: z.literal('canceled') }),
				z.object({ type: z.literal('expired') }),
			]),
		}),
	),
});
export const file = z.object({
	id: z.string(),
	type: z.literal('file').optional(),
	created_at: datetime.nullish(),
	expires_at: datetime.nullish(),
	filename: z.string().nullish(),
	mime_type: z.string().nullish(),
	size_bytes: z.number().nullish(),
	downloadable: z.boolean().nullish(),
});
export const files = z.object({
	data: z.array(file),
	next_page: z.string().nullable(),
});
export const pages = <T extends z.ZodType>(item: T) =>
	z.object({
		data: z.array(item),
		first_id: z.string().nullable(),
		last_id: z.string().nullable(),
		has_more: z.boolean(),
	});
export const deletedFile = z.object({
	id: z.string(),
	type: z.literal('file_deleted').optional(),
});
export const deletedBatch = z.object({
	id: z.string(),
	type: z.literal('message_batch_deleted').optional(),
});
