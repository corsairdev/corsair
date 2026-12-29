import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { TypecastContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		TypecastContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.message;
			throw new Error(
				`Invalid Typecast ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Typecast ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}
const identifier = z.string().regex(/^[A-Za-z0-9_-]+$/);

const schemaPlanTier = z.string();

const schemaLimits = z.object({
	concurrency_limit: z.int(),
	custom_voice_slot: z.int().nullish(),
});

const schemaCredits = z.object({
	plan_credits: z.int(),
	used_credits: z.int(),
});

const schemaProfessionalCloneGenerations = z.object({
	plan_generations: z.int().nullish(),
	used_generations: z.int().nullish(),
});

const schemaSubscriptionResponse = z.object({
	plan: schemaPlanTier,
	limits: schemaLimits,
	credits: schemaCredits,
	professional_clone_generations: schemaProfessionalCloneGenerations,
});

const schemaAgeEnum = z.string();

const schemaGenderEnum = z.string();

const schemaTTSModel = z.string();

const schemaModelInfo = z.object({
	version: schemaTTSModel,
	emotions: z.array(z.string()),
});

const schemaVoiceName = z.object({ eng: z.string(), kor: z.string() });

const schemaVoiceType = z.string();

const schemaVoiceV3 = z.object({
	age: schemaAgeEnum.nullable().nullish(),
	gender: schemaGenderEnum.nullable().nullish(),
	models: z.array(schemaModelInfo),
	voice_id: z.string(),
	use_cases: z.array(z.string()).nullish(),
	voice_name: schemaVoiceName,
	voice_type: schemaVoiceType,
	preview_url: z.string().nullable().nullish(),
});

const schemaRecommendedVoice = z.object({
	score: z.number(),
	voice_id: z.string(),
	voice_name: z.string(),
});

const schemaCustomVoiceStatus = z.string();

const schemaCustomVoiceItem = z.object({
	name: z.string(),
	error: z.string().nullable().nullish(),
	model: z.string(),
	source: z.string(),
	status: schemaCustomVoiceStatus,
	voice_id: z.string(),
	created_at: z.string(),
});

const operations = {
	'account.subscription': operation(
		'account.subscription',
		'GET',
		'/v1/users/me/subscription',
		z.strictObject({}),
		schemaSubscriptionResponse,
		'Read plan credits, concurrency limits and generation usage.',
	),
	'voices.list': operation(
		'voices.list',
		'GET',
		'/v3/voices',
		z.strictObject({
			model: z.enum(['ssfm-v31', 'ssfm-v30', 'ssfm-v21']).optional(),
			gender: z.enum(['male', 'female']).optional(),
			age: z
				.enum(['child', 'teenager', 'young_adult', 'middle_age', 'elder'])
				.optional(),
			use_cases: z.string().trim().min(1).optional(),
			voice_type: z.enum(['original', 'custom']).optional(),
		}),
		z.array(schemaVoiceV3),
		'Filter the voice catalog by model, use case, age, gender or type.',
	),
	'voices.get': operation(
		'voices.get',
		'GET',
		'/v3/voices/{voice_id}',
		z.strictObject({ voice_id: identifier }),
		schemaVoiceV3,
		'Inspect localized names and model capabilities.',
	),
	'voices.recommend': operation(
		'voices.recommend',
		'GET',
		'/v1/voices/recommendations',
		z.strictObject({
			query: z.string().trim().min(1).max(500),
			count: z.int().min(1).max(10).optional(),
		}),
		z.array(schemaRecommendedVoice),
		'Rank voices for a short style description.',
	),
	'customVoices.list': operation(
		'customVoices.list',
		'GET',
		'/v1/custom-voices',
		z.strictObject({}),
		z.array(schemaCustomVoiceItem),
		'List existing custom voices and their status.',
	),
	'customVoices.get': operation(
		'customVoices.get',
		'GET',
		'/v1/custom-voices/{voice_id}',
		z.strictObject({ voice_id: identifier }),
		schemaCustomVoiceItem,
		'Check one custom voice by ID.',
	),
};
export const typecastEndpoints = {
	account: { subscription: operations['account.subscription'].endpoint },
	voices: {
		list: operations['voices.list'].endpoint,
		get: operations['voices.get'].endpoint,
		recommend: operations['voices.recommend'].endpoint,
	},
	customVoices: {
		list: operations['customVoices.list'].endpoint,
		get: operations['customVoices.get'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const typecastEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const typecastEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const typecastEndpointInputSchemas = project('input');
export const typecastEndpointOutputSchemas = project('output');
