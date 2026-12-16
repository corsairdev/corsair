import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { SpeechmaticsContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		SpeechmaticsContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				'Invalid Speechmatics input at ' +
					String(issue?.path[0] ?? 'root') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Speechmatics response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}

const id = z.string().regex(/^[a-zA-Z0-9_-]+$/);
const text = z.string().trim().min(1);
const job = z.object({
	id,
	created_at: text,
	duration: z.number().nullish(),
	status: z.enum(['running', 'done', 'rejected', 'deleted', 'expired']),
	lang: text.nullish(),
});
const config = z.strictObject({
	language: text,
	model: text.optional(),
	domain: text.optional(),
	output_locale: text.optional(),
	diarization: z.enum(['none', 'speaker', 'channel']).optional(),
	enable_entities: z.boolean().optional(),
	additional_vocab: z
		.array(
			z.strictObject({ content: text, sounds_like: z.array(text).optional() }),
		)
		.optional(),
});
const alternative = z.object({
	content: z.string(),
	confidence: z.number(),
	language: text,
	speaker: text.optional(),
	display: z.object({ direction: z.enum(['ltr', 'rtl']) }).optional(),
	tags: z.array(z.string()).optional(),
});
const timedWord = z.object({
	type: z.literal('word'),
	start_time: z.number(),
	end_time: z.number(),
	alternatives: z.array(alternative),
});
const spokenToken = timedWord.extend({ type: z.enum(['word', 'punctuation']) });
const transcript = z.object({
	format: text,
	job: z.object({ id, duration: z.number(), created_at: text }),
	results: z.array(
		z.object({
			type: text,
			start_time: z.number(),
			end_time: z.number(),
			channel: text.optional(),
			is_eos: z.boolean().optional(),
			alternatives: z.array(alternative).optional(),
			entity_class: text.optional(),
			spoken_form: z.array(spokenToken).optional(),
			written_form: z.array(timedWord).optional(),
		}),
	),
});
function upload(a: {
	url?: string;
	audioBase64?: string;
	filename?: string;
	transcription_config: z.output<typeof config>;
}) {
	const form = new FormData();
	if (a.audioBase64)
		form.append(
			'data_file',
			new Blob([new Uint8Array(Buffer.from(a.audioBase64, 'base64'))]),
			a.filename,
		);
	form.append(
		'config',
		JSON.stringify({
			type: 'transcription',
			transcription_config: a.transcription_config,
			...(a.url ? { fetch_data: { url: a.url } } : {}),
		}),
	);
	return form;
}

const operations = {
	'jobs.list': operation(
		'List batch jobs by creation time.',
		'read',
		z.strictObject({
			created_before: z.iso.datetime({ offset: true }).optional(),
			limit: z.int().min(1).max(100).optional(),
			include_deleted: z.boolean().optional(),
		}),
		z.object({ jobs: z.array(job) }),
		(a) => ({ path: '/v2/jobs', query: a }),
	),
	'jobs.get': operation(
		'Poll the current batch status.',
		'read',
		z.strictObject({ id }),
		z.object({ job }),
		(a) => ({ path: '/v2/jobs/' + a.id }),
	),
	'transcripts.get': operation(
		'Read timed JSON v2 results for a completed job.',
		'read',
		z.strictObject({ id }),
		transcript,
		(a) => ({
			path: '/v2/jobs/' + a.id + '/transcript',
			query: { format: 'json-v2', wait: 0 },
		}),
	),
	'jobs.delete': operation(
		'Permanently delete a job. Force also cancels running work.',
		'destructive',
		z.strictObject({ id, force: z.boolean().optional() }),
		z.object({ job }),
		(a) => ({
			path: '/v2/jobs/' + a.id,
			method: 'DELETE',
			query: { force: a.force },
		}),
	),
	'jobs.submit': operation(
		'Spend credits to transcribe a URL or base64 audio file.',
		'destructive',
		z.union([
			z.strictObject({
				url: z.url({ protocol: /^https$/ }),
				transcription_config: config,
			}),
			z.strictObject({
				audioBase64: z.string().min(4).max(20971520).pipe(z.base64()),
				filename: z.string().regex(/^[A-Za-z0-9_-]+[.][A-Za-z0-9]+$/),
				transcription_config: config,
			}),
		]),
		z.object({
			id,
			status: z.enum(['created', 'done', 'rejected', 'deleted']).optional(),
		}),
		(a) => ({ path: '/v2/jobs', method: 'POST', body: upload(a) }),
	),
};
export const speechmaticsEndpoints = {
	jobs: {
		list: operations['jobs.list'].endpoint,
		get: operations['jobs.get'].endpoint,
		delete: operations['jobs.delete'].endpoint,
		submit: operations['jobs.submit'].endpoint,
	},
	transcripts: { get: operations['transcripts.get'].endpoint },
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses literal keys. Each projection below keeps the original
// operation name paired with fields taken only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const speechmaticsEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const speechmaticsEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const speechmaticsEndpointInputSchemas = project('input');
export const speechmaticsEndpointOutputSchemas = project('output');
