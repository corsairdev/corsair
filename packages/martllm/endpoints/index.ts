// Contracts from https://martllm.com/openapi.json and https://martllm.com/docs
import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Call } from '../client';
import { idempotencyKey, jobIdIn, resendHint, send } from '../client';
import type { MartLLMContext } from '../index';

type Risk = 'read' | 'write' | 'destructive';

function operation<
	// unknown: each operation keeps its own input schema; the transport only needs named fields.
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	input: I,
	output: O,
	call: (args: z.output<I>) => Call,
	description: string,
	riskLevel: Risk,
) {
	const endpoint: CorsairEndpoint<
		MartLLMContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path.join('.') || 'input';
			const message = `${field}: ${issue?.message ?? 'invalid value'}`;
			// A 400 tells core that nothing was sent to MartLLM.
			throw new ApiError(
				{ method: 'POST', url: id },
				{
					url: id,
					ok: false,
					status: 400,
					statusText: 'invalid_input',
					body: { error: { code: 'invalid_input', message } },
				},
				`Invalid MartLLM ${id} ${message}. Nothing was sent.`,
			);
		}
		const request = call(parsed.data);
		const response = await send(ctx.key, request);
		const result = output.safeParse(response);
		if (!result.success)
			throw new Error(
				`Invalid MartLLM ${id} response.${resendHint(request, jobIdIn(response))}`,
			);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}

// ---- shared shapes -------------------------------------------------------------

const modelId = z
	.string()
	.trim()
	.min(1)
	.max(200)
	.regex(/^[A-Za-z0-9._:/+-]+$/, 'not a MartLLM model id')
	.refine(
		(id) =>
			id.split('/').every((part) => part && part !== '.' && part !== '..'),
		'not a MartLLM model id',
	);
const jobId = z.uuid();
const usd = z.number().positive().max(100_000);
const https = z.url({ protocol: /^https$/ });
const media = z.string().trim().min(1).max(60_000_000); // a link, a data: URI, base64 or a /v1/files id
const kinds = [
	'chat',
	'image',
	'video',
	'music',
	'speech',
	'transcription',
	'audio',
	'3d',
	'answer',
	'all',
] as const;
const modelType = z
	.string()
	.regex(
		new RegExp(`^(?:${kinds.join('|')})(?:,(?:${kinds.join('|')}))*$`),
		`one of ${kinds.join(', ')}, or several joined with commas`,
	);
// unknown: the customer's own keys and values, sent and returned as they are.
const metadata = z.record(z.string(), z.unknown());

/** Fields every paid request takes. The model's own settings pass through as written. */
const paid = {
	model: modelId,
	max_cost: usd.describe(
		'Required: the most this request may cost, in US dollars. quotes.create gives it as max_cost_usd. A request that could cost more is refused before any charge (400 max_cost_too_low).',
	),
	quote_id: z
		.string()
		.min(1)
		.max(200)
		.optional()
		.describe(
			'A quote from quotes.create (valid 15 minutes). Send its max_cost_usd as max_cost: a request is never billed above the max_cost it was sent with.',
		),
	provider: z
		.strictObject({
			max_price: usd.optional(),
			sort: z.string().min(1).max(40).optional(),
			zdr: z.boolean().optional(),
			only: z.array(z.string().min(1).max(40)).max(10).optional(),
		})
		.optional(),
	models: z.array(modelId).max(4).optional(),
	metadata: metadata.optional(),
	// The price check is its own operation (quotes.create), so a create call never answers with a quote instead of a job.
	validate: z.never().optional(),
};
/** Video, music and 3D jobs: a resent request with the same key answers the first job. */
const idem = {
	idempotency_key: z
		.string()
		.min(1)
		.max(255)
		.regex(/^[\x21-\x7e]+$/, 'letters, digits and signs only, without spaces')
		.optional()
		.describe(
			'Send the same value within 24 hours to resend a request safely: MartLLM answers with the first job instead of making a second one. A fresh one is made when left out.',
		),
};
const callback = {
	callback_url: https
		.optional()
		.describe(
			'A public https:// link. When the job ends, MartLLM POSTs the job to it, signed with the webhook secret (webhooks jobs.*).',
		),
};
/** Pictures: MartLLM keeps no Idempotency-Key for them, so none is taken. */
const noIdem = {
	idempotency_key: z
		.never()
		.optional()
		.describe(
			'Not taken: pictures have no idempotency key. A picture request that got no answer may have been made and billed, so check the account before sending it again, or use callback_url to get the job at once.',
		),
};
const upload = {
	output_upload_url: https.optional(),
	output_upload_urls: z.array(https).max(4).optional(),
};

const pricing = z.looseObject({
	unit: z.string().nullish(),
	usd: z.number().nullish(),
	list_usd: z.number().nullish(),
	input_usd: z.number().nullish(),
	output_usd: z.number().nullish(),
	list_input_usd: z.number().nullish(),
	list_output_usd: z.number().nullish(),
	note: z.string().nullish(),
});
const model = z.looseObject({
	id: z.string(),
	object: z.string().nullish(),
	type: z.string().nullish(),
	display_name: z.string().nullish(),
	owned_by: z.string().nullish(),
	created: z.number().nullish(),
	available: z.boolean().nullish(),
	nsfw: z.boolean().nullish(),
	endpoints: z.array(z.string()).nullish(),
	input_modalities: z.array(z.string()).nullish(),
	output_modalities: z.array(z.string()).nullish(),
	pricing: pricing.nullish(),
	// unknown: the JSON Schema of this model's request. Every model has another one.
	parameters: z.record(z.string(), z.unknown()).nullish(),
	alias: z.string().nullish(),
});
const quote = z.looseObject({
	object: z.literal('quote'),
	id: z.string().nullish(),
	quote_id: z.string().nullish(),
	model: z.string(),
	kind: z.string(),
	valid: z.boolean().nullish(),
	cost_usd: z.number(),
	max_cost_usd: z.number(),
	unit: z.string().nullish(),
	units: z.number().nullish(),
	duration_seconds: z.number().nullish(),
	// unknown, in these three: request settings, which differ from model to model.
	defaults_applied: z.record(z.string(), z.unknown()).nullish(),
	corrected: z.array(z.record(z.string(), z.unknown())).nullish(),
	corrected_request: z.record(z.string(), z.unknown()).nullish(),
	size_note: z.string().nullish(),
	within_max_cost: z.boolean().nullish(),
	expires_at: z.number().nullish(),
	note: z.string().nullish(),
});
export const jobStatus = z.enum([
	'queued',
	'running',
	'succeeded',
	'failed',
	'canceled',
	'expired',
]);
export const job = z.looseObject({
	id: z.string(),
	object: z.string().nullish(),
	kind: z.string(),
	model: z.string(),
	status: jobStatus,
	created: z.number().nullish(),
	expires_at: z.number().nullish(),
	progress: z.number().min(0).max(1).nullish(),
	poll_url: z.string().nullish(),
	cancel_url: z.string().nullish(),
	estimated_cost_usd: z.number().nullish(),
	max_cost_usd: z.number().nullish(),
	quote_id: z.string().nullish(),
	metadata: metadata.nullish(),
	results: z
		.array(
			z.looseObject({
				artifact_index: z.number().nullish(),
				url: z.string().nullish(),
				content_type: z.string().nullish(),
				duration_seconds: z.number().nullish(),
				width: z.number().nullish(),
				height: z.number().nullish(),
				bytes: z.number().nullish(),
			}),
		)
		.nullish(),
	usage: z
		.looseObject({
			cost_usd: z.number().nullable().optional(),
			cost_pending: z.boolean().nullish(),
			cost_note: z.string().nullish(),
		})
		.nullish(),
	error: z
		.looseObject({
			type: z.string().nullish(),
			code: z.string().nullish(),
			message: z.string().nullish(),
			retryable: z.boolean().nullish(),
		})
		.nullish(),
	// unknown, in both: delivery details the API reference leaves open.
	callback: z.record(z.string(), z.unknown()).nullish(),
	output_upload: z.record(z.string(), z.unknown()).nullish(),
});
const pictures = z.looseObject({
	created: z.number(),
	model: z.string().nullish(),
	data: z.array(
		z.looseObject({
			url: z.string().nullish(),
			b64_json: z.string().nullish(),
			revised_prompt: z.string().nullish(),
		}),
	),
	usage: z
		.looseObject({
			cost_usd: z.number().nullable().optional(),
			max_cost_usd: z.number().nullish(),
		})
		.nullish(),
});

/**
 * Splits the transport fields from the request body.
 * unknown, here and in the helpers below: the input schema has checked the fields.
 */
function body(args: Record<string, unknown>, keyed: boolean) {
	const { idempotency_key, validate: _validate, ...rest } = args;
	return {
		body: rest,
		idempotencyKey: keyed
			? idempotencyKey(idempotency_key as string | undefined)
			: undefined,
	};
}
/** A picture: answered in the reply, no Idempotency-Key (the API keeps none for pictures). */
const make = (path: string) => (args: Record<string, unknown>) =>
	({ method: 'POST', path, ...body(args, false) }) satisfies Call;
/** A job (video, music, 3D): sent with an Idempotency-Key. */
const start = (path: string) => (args: Record<string, unknown>) =>
	({ method: 'POST', path, ...body(args, true) }) satisfies Call;
const read = (path: string) => (args: { job_id: string }) =>
	({ method: 'GET', path, params: { job_id: args.job_id } }) satisfies Call;
const cancel = (path: string) => (args: { job_id: string }) =>
	({ method: 'DELETE', path, params: { job_id: args.job_id } }) satisfies Call;
const byId = z.strictObject({ job_id: jobId });

const editSource = (v: Record<string, unknown>) =>
	Boolean(v.image || v.image_url || v.input_images || v.images);

// ---- operations ----------------------------------------------------------------

const operations = {
	'models.list': operation(
		'models.list',
		z.strictObject({
			type: modelType
				.optional()
				.describe('Model kind. Without it the list is chat models only.'),
		}),
		z.looseObject({ object: z.string().nullish(), data: z.array(model) }),
		(args) => ({
			method: 'GET',
			path: '/v1/models',
			query: { type: args.type },
		}),
		'List the models a request can go to now, with live prices (usd per unit, list_usd = the maker’s own price).',
		'read',
	),
	'models.get': operation(
		'models.get',
		z.strictObject({ model_id: modelId }),
		model,
		(args) => ({
			method: 'GET',
			path: '/v1/models/{model_id}',
			params: { model_id: args.model_id },
		}),
		'Read one model: its price and, in parameters, the JSON Schema of the request it takes (lengths, sizes, shapes, source pictures).',
		'read',
	),
	'account.balance': operation(
		'account.balance',
		z.strictObject({}),
		z.looseObject({
			object: z.string().nullish(),
			balance_usd: z.number(),
			held_usd: z.number(),
			available_usd: z.number(),
		}),
		() => ({ method: 'GET', path: '/v1/balance' }),
		'Read the prepaid balance: what new requests can use and what is held for running ones.',
		'read',
	),
	'quotes.create': operation(
		'quotes.create',
		// The model's own settings pass through; the common fields are named for the docs.
		z.looseObject({
			model: modelId,
			idempotency_key: z.never().optional(),
			max_cost: usd.optional(),
			prompt: z.string().min(1).optional(),
			duration_seconds: z.number().positive().max(600).optional(),
			size: z.string().min(1).max(40).optional(),
			resolution: z.string().min(1).max(20).optional(),
			aspect_ratio: z.string().min(1).max(20).optional(),
			n: z.int().min(1).max(10).optional(),
			image: media.optional(),
			image_url: media.optional(),
			end_image_url: media.optional(),
			input_images: z
				.array(z.union([media, z.looseObject({ url: media })]))
				.max(8)
				.optional(),
			images: z
				.array(z.union([media, z.looseObject({ image_url: media })]))
				.max(8)
				.optional(),
			video_url: media.optional(),
			audio_url: media.optional(),
		}),
		quote,
		(args) => ({ method: 'POST', path: '/v1/quote', body: args }),
		'Price a picture, video, music, speech or 3D request before it runs: send the same body the request will have. Nothing is made, held or charged; the quote_id holds the price 15 minutes.',
		'read',
	),
	'images.generate': operation(
		'images.generate',
		z.looseObject({
			...paid,
			...noIdem,
			...callback,
			prompt: z.string().min(1),
			n: z.int().min(1).max(10).optional(),
			size: z.string().min(1).max(40).optional(),
			response_format: z.enum(['url', 'b64_json']).optional(),
		}),
		z.union([pictures, job]),
		make('/v1/images/generations'),
		'Make pictures from words. Paid: answers with the pictures, or with the job at once when callback_url is set.',
		'destructive',
	),
	'images.edit': operation(
		'images.edit',
		z
			.looseObject({
				...paid,
				...noIdem,
				...callback,
				prompt: z.string().min(1),
				image: media.optional(),
				image_url: media.optional(),
				input_images: z
					.array(
						z.union([
							media,
							z.looseObject({ url: media, role: z.string().optional() }),
						]),
					)
					.min(1)
					.max(8)
					.optional(),
				images: z
					.array(z.looseObject({ image_url: media }))
					.min(1)
					.optional(),
				n: z.int().min(1).max(10).optional(),
				size: z.string().min(1).max(40).optional(),
				response_format: z.enum(['url', 'b64_json']).optional(),
			})
			.refine(editSource, {
				path: ['image'],
				message:
					'send the picture to edit in image, image_url, input_images or images',
			}),
		z.union([pictures, job]),
		make('/v1/images/edits'),
		'Edit a picture from words (an https link, a data: URI, base64 or a /v1/files id). Paid.',
		'destructive',
	),
	'images.get': operation(
		'images.get',
		byId,
		job,
		read('/v1/images/generations/{job_id}'),
		'Read a picture job started with callback_url.',
		'read',
	),
	'videos.create': operation(
		'videos.create',
		z.looseObject({
			...paid,
			...idem,
			...callback,
			...upload,
			prompt: z.string().min(1).optional(),
			duration_seconds: z.number().positive().max(600).optional(),
			resolution: z.string().min(1).max(20).optional(),
			aspect_ratio: z.string().min(1).max(20).optional(),
			audio: z.boolean().optional(),
			image_url: media.optional(),
			end_image_url: media.optional(),
			input_images: z
				.array(
					z.union([
						media,
						z.looseObject({ url: media, role: z.string().optional() }),
					]),
				)
				.max(8)
				.optional(),
			video_url: media.optional(),
			audio_url: media.optional(),
		}),
		job,
		start('/v1/video/generations'),
		'Start a video job (from words, a first frame, reference pictures, a video to change or a voice recording). Paid when it succeeds; a failed job costs nothing.',
		'destructive',
	),
	'videos.get': operation(
		'videos.get',
		byId,
		job,
		read('/v1/video/generations/{job_id}'),
		'Read a video job: status, progress, cost and, once it succeeded, results[].url. Those links need the MartLLM key (Authorization: Bearer); without it they answer 401.',
		'read',
	),
	'videos.cancel': operation(
		'videos.cancel',
		byId,
		job,
		cancel('/v1/video/generations/{job_id}'),
		'Ask to stop a video job. A job the provider finishes anyway ends succeeded and is billed; one it stops ends canceled and costs nothing.',
		'destructive',
	),
	'music.create': operation(
		'music.create',
		z.looseObject({
			...paid,
			...idem,
			...callback,
			...upload,
			prompt: z.string().min(1),
		}),
		job,
		start('/v1/music/generations'),
		'Start a song job from words (lyrics, style and the model’s own settings in its parameters). Paid when it succeeds.',
		'destructive',
	),
	'music.get': operation(
		'music.get',
		byId,
		job,
		read('/v1/music/generations/{job_id}'),
		'Read a music job: status, cost and, once it succeeded, results[].url. Those links need the MartLLM key (Authorization: Bearer); without it they answer 401.',
		'read',
	),
	'music.cancel': operation(
		'music.cancel',
		byId,
		job,
		cancel('/v1/music/generations/{job_id}'),
		'Ask to stop a music job. One the provider stops ends canceled and costs nothing.',
		'destructive',
	),
	'models3d.create': operation(
		'models3d.create',
		z
			.looseObject({
				...paid,
				...idem,
				...callback,
				prompt: z.string().min(1).optional(),
				image_url: media.optional(),
				images: z.array(media).min(1).max(8).optional(),
				model_url: media.optional(),
			})
			.refine(
				(v) => Boolean(v.prompt || v.image_url || v.images || v.model_url),
				{
					path: ['prompt'],
					message: 'send prompt, image_url, images or model_url',
				},
			),
		job,
		start('/v1/3d/generations'),
		'Start a 3D model job from words, one or more pictures of an object, or a model to retexture, remesh, rig or convert. Paid when it succeeds.',
		'destructive',
	),
	'models3d.cancel': operation(
		'models3d.cancel',
		byId,
		job,
		cancel('/v1/3d/generations/{job_id}'),
		'Ask to stop a 3D job. One the provider stops ends canceled and costs nothing.',
		'destructive',
	),
	'models3d.get': operation(
		'models3d.get',
		byId,
		job,
		read('/v1/3d/generations/{job_id}'),
		'Read a 3D job: status, cost and, once it succeeded, results[].url (GLB, glTF, OBJ, STL, USDZ, FBX, PLY or ZIP). Those links need the MartLLM key (Authorization: Bearer); without it they answer 401.',
		'read',
	),
};

export const martllmEndpoints = {
	models: {
		list: operations['models.list'].endpoint,
		get: operations['models.get'].endpoint,
	},
	account: { balance: operations['account.balance'].endpoint },
	quotes: { create: operations['quotes.create'].endpoint },
	images: {
		generate: operations['images.generate'].endpoint,
		edit: operations['images.edit'].endpoint,
		get: operations['images.get'].endpoint,
	},
	videos: {
		create: operations['videos.create'].endpoint,
		get: operations['videos.get'].endpoint,
		cancel: operations['videos.cancel'].endpoint,
	},
	music: {
		create: operations['music.create'].endpoint,
		get: operations['music.get'].endpoint,
		cancel: operations['music.cancel'].endpoint,
	},
	models3d: {
		create: operations['models3d.create'].endpoint,
		get: operations['models3d.get'].endpoint,
		cancel: operations['models3d.cancel'].endpoint,
	},
};

type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the link between an operation id and its value;
// each projection keeps every id and only that operation's own fields.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as { [Id in OperationId]: Operations[Id][K] };
}
export const martllmEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const martllmEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const martllmEndpointInputSchemas = project('input');
export const martllmEndpointOutputSchemas = project('output');
