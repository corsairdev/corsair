import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { CartesiaContext } from '../index';

function operation<
	I extends z.ZodType,
	O extends z.ZodType,
	R extends 'read' | 'destructive' | 'write',
>(
	description: string,
	riskLevel: R,
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		CartesiaContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				'Invalid Cartesia input at ' +
					String(issue?.path[0] ?? 'root') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Cartesia response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}

const text = z.string().trim().min(1);
const id = z.string().regex(/^[a-zA-Z0-9_-]+$/);
const cursor = {
	limit: z.int().min(1).max(100).optional(),
	starting_after: id.optional(),
	ending_before: id.optional(),
};
const voice = z.object({
	id,
	name: text,
	language: text,
	description: z.string().optional(),
	gender: z.string().nullish(),
	accent: z.string().nullish(),
	is_owner: z.boolean().optional(),
	status: text.optional(),
	access: text.optional(),
	tagline: z.string().optional(),
});
const dictionary = z.object({
	id,
	name: text,
	items: z.array(
		// The 2026-08-14 REST reference uses pronunciation. The v6.1 SDK calls it alias.
		z
			.object({
				text: z.string(),
				pronunciation: z.string().optional(),
				alias: z.string().optional(),
				case_sensitive: z.boolean().optional(),
			})
			.refine(
				(item) => item.pronunciation !== undefined || item.alias !== undefined,
			),
	),
	pinned: z.boolean().optional(),
});
const capability = z.enum(['tts', 'stt']);
const rates = z.literal([8000, 16000, 22050, 24000, 44100, 48000]);
const speech = z.strictObject({
	model_id: text,
	transcript: z
		.string()
		.min(1)
		.max(5000)
		.refine((s) => !!s.trim()),
	voice: z.union([
		id,
		z.strictObject({ mode: z.literal('id').optional(), id }),
	]),
	language: text.optional(),
	locale: text.optional(),
	pronunciation_dict_id: id.optional(),
	save: z.boolean().optional(),
	normalization: text.optional(),
	generation_config: z
		.strictObject({
			emotion: text.optional(),
			speed: z.number().min(0.6).max(1.5).optional(),
			volume: z.number().min(0.5).max(2).optional(),
		})
		.optional(),
	output_format: z.discriminatedUnion('container', [
		z.strictObject({
			container: z.literal('mp3'),
			sample_rate: rates,
			bit_rate: z.literal([32000, 64000, 96000, 128000, 192000]),
		}),
		z.strictObject({
			container: z.literal('wav'),
			sample_rate: rates,
			encoding: z.enum(['pcm_s16le', 'pcm_f32le', 'pcm_mulaw', 'pcm_alaw']),
		}),
	]),
});

const operations = {
	'models.list': operation(
		'List available models by capability.',
		'read',
		z.strictObject({ capability: capability.optional() }),
		z.object({
			data: z.array(
				z.object({
					id: text,
					capability,
					modes: z.array(text).optional(),
					supported_languages: z.array(text).optional(),
				}),
			),
		}),
		(a) => ({ path: '/models', query: a }),
	),
	'voices.list': operation(
		'Search voices with cursor pagination.',
		'read',
		z
			.strictObject({
				...cursor,
				gender: z.enum(['masculine', 'feminine', 'gender_neutral']).optional(),
				is_owner: z.boolean().optional(),
				include_archived: z.boolean().optional(),
				q: text.optional(),
			})
			.refine((a) => !(a.starting_after && a.ending_before)),
		z.object({ data: z.array(voice), has_more: z.boolean() }),
		(a) => ({ path: '/voices', query: a }),
	),
	'voices.get': operation(
		'Get a voice by ID.',
		'read',
		z.strictObject({ id }),
		voice,
		(a) => ({ path: '/voices/' + a.id }),
	),
	'accents.list': operation(
		'List voice accents and locales.',
		'read',
		z.strictObject({}),
		z.object({
			accents: z.array(
				z.object({
					id: text,
					language: text,
					locale: text,
					name: text,
					is_localizable: z.boolean(),
					is_locale_default: z.boolean(),
				}),
			),
		}),
		(a) => ({ path: '/accents' }),
	),
	'dictionaries.list': operation(
		'List pronunciation dictionaries.',
		'read',
		z
			.strictObject(cursor)
			.refine((a) => !(a.starting_after && a.ending_before)),
		z.object({ data: z.array(dictionary), has_more: z.boolean() }),
		(a) => ({ path: '/pronunciation-dicts/', query: a }),
	),
	'dictionaries.get': operation(
		'Get pronunciation rules by dictionary ID.',
		'read',
		z.strictObject({ id }),
		dictionary,
		(a) => ({ path: '/pronunciation-dicts/' + a.id }),
	),
	'speech.generate': operation(
		'Spend credits to synthesize up to 5,000 characters as MP3 or WAV.',
		'destructive',
		speech,
		z.object({ audioBase64: z.base64().min(1) }),
		(a) => ({ path: '/tts/bytes', method: 'POST', body: a, binary: true }),
	),
};
export const cartesiaEndpoints = {
	models: { list: operations['models.list'].endpoint },
	voices: {
		list: operations['voices.list'].endpoint,
		get: operations['voices.get'].endpoint,
	},
	accents: { list: operations['accents.list'].endpoint },
	dictionaries: {
		list: operations['dictionaries.list'].endpoint,
		get: operations['dictionaries.get'].endpoint,
	},
	speech: { generate: operations['speech.generate'].endpoint },
};
type Operations = typeof operations;
type OperationId = keyof Operations;
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const cartesiaEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const cartesiaEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const cartesiaEndpointInputSchemas = project('input');
export const cartesiaEndpointOutputSchemas = project('output');
