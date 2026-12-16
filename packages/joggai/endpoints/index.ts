import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { JoggAIContext } from '../index';

function operation<
	// Operations have different nested inputs. I retains each concrete schema while the transport needs named fields.
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: 'GET' | 'POST',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		JoggAIContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys'
					? 'unknown fields'
					: 'invalid value';
			throw new Error(
				`Invalid JoggAI ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid JoggAI ${id} response`);
		return result.data;
	};
	return {
		endpoint,
		input,
		output,
		description,
		riskLevel: ['videos.create', 'translations.create'].includes(id)
			? ('destructive' as const)
			: ('read' as const),
	};
}
const identifier = z.string().regex(/^[A-Za-z0-9_-]+$/);

const text = z.string().trim().min(1);
const https = z.url({ protocol: /^https$/ });
const page = {
	page: z.int().positive().optional(),
	page_size: z.int().min(1).max(100).optional(),
};
const ratio = z.enum(['portrait', 'landscape', 'square']);
const gender = z.enum(['male', 'female']);
const status = z.enum(['pending', 'processing', 'completed', 'failed']);
const success = <T extends z.ZodType>(data: T) =>
	z.object({ code: z.literal(0), data });

const operations = {
	'account.quota': operation(
		'account.quota',
		'GET',
		'/v2/user/remaining_quota',
		z.strictObject({}),
		success(z.object({ remaining_quota: z.number() })),
		'Read the current API quota.',
	),
	'avatars.list': operation(
		'avatars.list',
		'GET',
		'/v2/avatars/public',
		z.strictObject({
			...page,
			aspect_ratio: ratio.optional(),
			style: z.enum(['professional', 'social']).optional(),
			gender: gender.optional(),
			age: z.enum(['adult', 'senior', 'young_adult']).optional(),
			scene: z
				.enum([
					'lifestyle',
					'outdoors',
					'business',
					'studio',
					'health_fitness',
					'education',
					'news',
				])
				.optional(),
		}),
		success(
			z.object({
				avatars: z.array(
					z.object({
						id: z.int(),
						name: text,
						aspect_ratio: z.int().nullish(),
						style: z.string().nullish(),
						video_url: https.nullish(),
						cover_url: https.nullish(),
					}),
				),
			}),
		),
		'Find public avatars by aspect ratio, style or scene.',
	),
	'voices.list': operation(
		'voices.list',
		'GET',
		'/v2/voices',
		z.strictObject({
			...page,
			language: text.optional(),
			gender: gender.optional(),
			age: z.enum(['young', 'middle_aged', 'old']).optional(),
			use_case: text.optional(),
		}),
		success(
			z.object({
				voices: z.array(
					z.object({
						voice_id: text,
						name: text,
						language: z.string().nullish(),
						accent: z.string().nullish(),
						audio_url: https.nullish(),
						use_case: z.string().nullish(),
					}),
				),
				has_more: z.boolean().optional(),
			}),
		),
		'Find a voice ID by language and use case.',
	),
	'videos.create': operation(
		'videos.create',
		'POST',
		'/v2/create_video_from_avatar',
		z.strictObject({
			avatar: z.strictObject({
				avatar_type: z.literal(0),
				avatar_id: z.int().positive(),
			}),
			voice: z.strictObject({
				type: z.literal('script'),
				voice_id: text,
				script: text,
			}),
			aspect_ratio: ratio,
			screen_style: z.union([z.literal(1), z.literal(2), z.literal(3)]),
			caption: z.boolean().optional(),
			video_name: text.optional(),
		}),
		success(z.object({ video_id: identifier })),
		'Spend credits to create a video from a public avatar and a script.',
	),
	'videos.get': operation(
		'videos.get',
		'GET',
		'/v2/avatar_video/{id}',
		z.strictObject({ id: identifier }),
		success(
			z.object({
				video_id: identifier,
				status,
				video_url: z.union([https, z.literal('')]).nullish(),
				cover_url: z.string().nullish(),
				created_at: z.int().nullish(),
			}),
		),
		'Check an avatar video and retrieve its output URL.',
	),
	'translations.languages': operation(
		'translations.languages',
		'GET',
		'/v2/video_translate/target_languages',
		z.strictObject({}),
		success(z.object({ languages: z.array(text) })),
		'List target languages for video translation.',
	),
	'translations.create': operation(
		'translations.create',
		'POST',
		'/v2/video_translate/',
		z.strictObject({
			video_url: https,
			output_language: text,
			title: text.optional(),
			translate_audio_only: z.boolean().optional(),
			output_voice: text.optional(),
			add_subtitles: z.boolean().optional(),
			enable_dynamic_duration: z.boolean().optional(),
		}),
		success(z.object({ video_translate_id: identifier })),
		'Spend credits to translate an authorized video into a target language.',
	),
	'translations.get': operation(
		'translations.get',
		'GET',
		'/v2/video_translate/{video_translate_id}',
		z.strictObject({ video_translate_id: identifier }),
		success(
			z.object({
				video_translate_id: identifier,
				status,
				title: z.string().nullish(),
				url: z.union([https, z.literal('')]).nullish(),
				subtitle_url: z.union([https, z.literal('')]).nullish(),
			}),
		),
		'Poll translation status and obtain video and subtitle URLs.',
	),
};
export const joggaiEndpoints = {
	account: { quota: operations['account.quota'].endpoint },
	avatars: { list: operations['avatars.list'].endpoint },
	voices: { list: operations['voices.list'].endpoint },
	videos: {
		create: operations['videos.create'].endpoint,
		get: operations['videos.get'].endpoint,
	},
	translations: {
		languages: operations['translations.languages'].endpoint,
		create: operations['translations.create'].endpoint,
		get: operations['translations.get'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the link between an operation ID and its value.
// Each projection below keeps every ID and selects only fields from that same operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const joggaiEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const joggaiEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const joggaiEndpointInputSchemas = project('input');
export const joggaiEndpointOutputSchemas = project('output');
