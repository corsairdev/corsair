import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { GradiumContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		GradiumContext,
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
				`Invalid Gradium ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Gradium ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}
const identifier = z.string().regex(/^[A-Za-z0-9_-]+$/);

const schemaCreditsSummary = z.object({
	remaining_credits: z.int(),
	allocated_credits: z.int(),
	billing_period: z.string(),
	next_rollover_date: z.string().nullable().nullish(),
	plan_name: z.string().nullish(),
});

const schemaExportedTag = z.object({
	category: z.string().nullable().nullish(),
	value: z.string(),
});

const schemaAPIVoiceResponse = z.object({
	uid: z.string(),
	name: z.string(),
	description: z.string().nullable().nullish(),
	start_s: z.number().nullable().nullish(),
	is_catalog: z.boolean(),
	is_pro_clone: z.boolean(),
	language: z.string().nullable().nullish(),
	rank: z.number().nullable().nullish(),
	tags: z.array(schemaExportedTag).nullish(),
});

const schemaVoiceMatch = z.object({
	voice: schemaAPIVoiceResponse,
	similarity: z.number(),
});

const schemaMatchResponse = z.object({ matches: z.array(schemaVoiceMatch) });

const schemaPronunciationRuleResponse = z.object({
	original: z.string(),
	rewrite: z.string(),
	case_sensitive: z.boolean().nullish(),
	id: z.int(),
});

const schemaPronunciationDictionaryResponse = z.object({
	name: z.string(),
	description: z.string().nullable().nullish(),
	language: z.string(),
	uid: z.string(),
	org_uid: z.string(),
	created_at: z.string(),
	rules: z.array(schemaPronunciationRuleResponse).nullish(),
});

const schemaPronunciationDictionaryListResponse = z.object({
	dictionaries: z.array(schemaPronunciationDictionaryResponse),
	total: z.int(),
});

const schemaAvailableAccentsResponse = z.object({
	languages: z.record(z.string(), z.array(z.string())),
});

const schemaGenerateConfig = z.object({
	prompt: z.string(),
	language: z.string(),
});

const schemaLocalizeConfig = z.object({
	src_voice: z.string(),
	src_language: z.string(),
	target_language: z.string(),
	accent: z.string(),
});

const schemaEnhanceConfig = z.object({
	src_voice: z.string(),
	src_language: z.string(),
});

const schemaVoiceEmbeddingResponse = z.object({
	embedding_id: z.string(),
	ready: z.boolean(),
	prompt: z.string().nullable().nullish(),
	language: z.string().nullable().nullish(),
	created_at: z.string().nullish(),
	expires_at: z.string().nullish(),
	kind: z.string().nullish(),
	generate_config: schemaGenerateConfig.nullable().nullish(),
	edit_language_config: schemaLocalizeConfig.nullable().nullish(),
	enhance_config: schemaEnhanceConfig.nullable().nullish(),
});

const schemaVoiceEmbeddingListResponse = z.object({
	embeddings: z.array(schemaVoiceEmbeddingResponse),
});

const operations = {
	'usage.credits': operation(
		'usage.credits',
		'GET',
		'/api/usages/credits',
		z.strictObject({}),
		schemaCreditsSummary,
		'Check the current billing period and available credits.',
	),
	'voices.list': operation(
		'voices.list',
		'GET',
		'/api/voices/',
		z.strictObject({
			skip: z.int().min(0).optional(),
			limit: z.int().min(0).optional(),
			include_catalog: z.boolean().optional(),
			language: z.string().trim().min(1).optional(),
			locale: z.string().trim().min(1).optional(),
			gender: z.string().trim().min(1).optional(),
			use_case: z.string().trim().min(1).optional(),
			channel: z.string().trim().min(1).optional(),
		}),
		z.array(schemaAPIVoiceResponse),
		'Filter and page through saved or catalog voices.',
	),
	'voices.get': operation(
		'voices.get',
		'GET',
		'/api/voices/{voice_uid}',
		z.strictObject({ voice_uid: identifier }),
		schemaAPIVoiceResponse,
		'Read voice metadata and tags by ID.',
	),
	'voices.similar': operation(
		'voices.similar',
		'GET',
		'/api/voices/{voice_uid}/similar',
		z.strictObject({
			voice_uid: identifier,
			language: z.enum([
				'en',
				'fr',
				'de',
				'es',
				'pt',
				'ar',
				'hi',
				'ko',
				'ja',
				'pl',
				'sv',
				'fi',
				'no',
				'it',
				'nl',
			]),
			top_k: z.int().min(1).max(20).optional(),
		}),
		schemaMatchResponse,
		'Find similar voices in the requested language.',
	),
	'dictionaries.get': operation(
		'dictionaries.get',
		'GET',
		'/api/pronunciations/{uid}',
		z.strictObject({ uid: identifier }),
		schemaPronunciationDictionaryResponse,
		'Read pronunciation rules for one dictionary.',
	),
	'dictionaries.list': operation(
		'dictionaries.list',
		'GET',
		'/api/pronunciations/',
		z.strictObject({
			limit: z.int().min(0).max(1000).optional(),
			offset: z.int().min(0).optional(),
			language: z.string().trim().min(1).optional(),
		}),
		schemaPronunciationDictionaryListResponse,
		'List dictionaries by language and offset.',
	),
	'voices.accents': operation(
		'voices.accents',
		'GET',
		'/api/voice-generator/available-accents',
		z.strictObject({}),
		schemaAvailableAccentsResponse,
		'List supported accents by language.',
	),
	'voices.candidates': operation(
		'voices.candidates',
		'GET',
		'/api/voice-generator/embeddings',
		z.strictObject({
			embedding_id: z.string().trim().min(1).optional(),
			skip: z.int().min(0).optional(),
			limit: z.int().min(1).max(1000).optional(),
		}),
		schemaVoiceEmbeddingListResponse,
		'Check previously generated candidate status with optional ID filtering.',
	),
};
export const gradiumEndpoints = {
	usage: { credits: operations['usage.credits'].endpoint },
	voices: {
		list: operations['voices.list'].endpoint,
		get: operations['voices.get'].endpoint,
		similar: operations['voices.similar'].endpoint,
		accents: operations['voices.accents'].endpoint,
		candidates: operations['voices.candidates'].endpoint,
	},
	dictionaries: {
		get: operations['dictionaries.get'].endpoint,
		list: operations['dictionaries.list'].endpoint,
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
export const gradiumEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const gradiumEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const gradiumEndpointInputSchemas = project('input');
export const gradiumEndpointOutputSchemas = project('output');
