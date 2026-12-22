import { logEventFromContext } from 'corsair/core';
import type { CloroContext, CloroEndpoints } from '..';
import { sendCloroRequest } from '../client';
import type { CloroSnapshot } from '../schema';
import { CloroEndpointInputSchemas, CloroEndpointOutputSchemas } from './types';

type Engine = CloroSnapshot['engine'];

/**
 * The monitor answer with `creditsCharged` from cloro's X-Credits-Charged
 * header, so the result says what the call cost (Hub meters managed-pricing
 * calls by it). The schema then parses the whole answer.
 */
export async function runMonitor(path: string, key: string, body: object) {
	const answer = await sendCloroRequest(path, key, { method: 'POST', body });
	const parsed = answer.body;
	if (
		answer.creditsCharged === undefined ||
		typeof parsed !== 'object' ||
		parsed === null ||
		Array.isArray(parsed)
	)
		return parsed;
	return { ...parsed, creditsCharged: answer.creditsCharged };
}

type Snapshot = Pick<CloroSnapshot, 'text' | 'model' | 'sourceUrls'>;

type Linked = { url?: string | null; link?: string | null };

function urls(items: readonly Linked[] | null | undefined) {
	return (items ?? []).flatMap((item) => {
		const url = item.url ?? item.link;
		return url ? [url] : [];
	});
}

async function saveSnapshot(
	ctx: CloroContext,
	engine: Engine,
	prompt: string,
	geo: { country?: string; area?: string },
	snapshot: Snapshot,
) {
	if (!ctx.db.snapshots) return;
	const country = geo.country?.toUpperCase();
	const id = [engine, country ?? 'any', geo.area ?? 'any', prompt].join(':');
	try {
		await ctx.db.snapshots.upsertByEntityId(id, {
			id,
			engine,
			prompt,
			country,
			area: geo.area,
			...snapshot,
			checkedAt: new Date(),
		});
	} catch (error) {
		console.warn('Failed to save cloro snapshot to database:', error);
	}
}

async function logRun(ctx: CloroContext, engine: Engine, snapshot: Snapshot) {
	await logEventFromContext(
		ctx,
		`cloro.monitor.${engine}`,
		{ sourceCount: snapshot.sourceUrls.length },
		'completed',
	);
}

export const chatgpt: CloroEndpoints['monitorChatgpt'] = async (ctx, input) => {
	const parsed = CloroEndpointInputSchemas.monitorChatgpt.parse(input);
	const response = CloroEndpointOutputSchemas.monitorChatgpt.parse(
		await runMonitor('v1/monitor/chatgpt', ctx.key, parsed),
	);

	// A multi-turn request answers each prompt in order; the last one is the
	// answer to monitor.
	const answers = Array.isArray(response.result)
		? response.result
		: [response.result];
	const last = answers[answers.length - 1];
	const prompts = Array.isArray(parsed.prompt)
		? parsed.prompt
		: [parsed.prompt];
	const snapshot = {
		text: last?.text ?? undefined,
		model: last?.model ?? undefined,
		sourceUrls: urls(last?.sources),
	};
	await saveSnapshot(
		ctx,
		'chatgpt',
		prompts.join('\n'),
		{ country: parsed.country, area: parsed.state },
		snapshot,
	);
	await logRun(ctx, 'chatgpt', snapshot);
	return response;
};

export const gemini: CloroEndpoints['monitorGemini'] = async (ctx, input) => {
	const parsed = CloroEndpointInputSchemas.monitorGemini.parse(input);
	const response = CloroEndpointOutputSchemas.monitorGemini.parse(
		await runMonitor('v1/monitor/gemini', ctx.key, parsed),
	);

	const snapshot = {
		text: response.result.text ?? undefined,
		sourceUrls: urls(response.result.sources),
	};
	await saveSnapshot(
		ctx,
		'gemini',
		parsed.prompt,
		{ country: parsed.country, area: parsed.state },
		snapshot,
	);
	await logRun(ctx, 'gemini', snapshot);
	return response;
};

export const googleAiMode: CloroEndpoints['monitorGoogleAiMode'] = async (
	ctx,
	input,
) => {
	const parsed = CloroEndpointInputSchemas.monitorGoogleAiMode.parse(input);
	const response = CloroEndpointOutputSchemas.monitorGoogleAiMode.parse(
		await runMonitor('v1/monitor/aimode', ctx.key, parsed),
	);

	const snapshot = {
		text: response.result.text ?? undefined,
		sourceUrls: urls(response.result.sources),
	};
	await saveSnapshot(
		ctx,
		'aimode',
		parsed.prompt,
		{
			country: parsed.country ?? parsed.gl,
			area: parsed.location ?? parsed.uule,
		},
		snapshot,
	);
	await logRun(ctx, 'aimode', snapshot);
	return response;
};

export const googleSearch: CloroEndpoints['monitorGoogleSearch'] = async (
	ctx,
	input,
) => {
	const parsed = CloroEndpointInputSchemas.monitorGoogleSearch.parse(input);
	const response = CloroEndpointOutputSchemas.monitorGoogleSearch.parse(
		await runMonitor('v1/monitor/google', ctx.key, parsed),
	);

	const snapshot = {
		text: response.result.aioverview?.text ?? undefined,
		sourceUrls: urls(response.result.organicResults),
	};
	await saveSnapshot(
		ctx,
		'google',
		parsed.query ?? parsed.url ?? '',
		{
			country: parsed.country ?? parsed.gl,
			area: parsed.location ?? parsed.uule,
		},
		snapshot,
	);
	await logRun(ctx, 'google', snapshot);
	return response;
};

export const googleNews: CloroEndpoints['monitorGoogleNews'] = async (
	ctx,
	input,
) => {
	const parsed = CloroEndpointInputSchemas.monitorGoogleNews.parse(input);
	const response = CloroEndpointOutputSchemas.monitorGoogleNews.parse(
		await runMonitor('v1/monitor/google/news', ctx.key, parsed),
	);

	const snapshot = { sourceUrls: urls(response.result.newsResults) };
	await saveSnapshot(
		ctx,
		'googleNews',
		parsed.query,
		{ country: parsed.country ?? parsed.gl },
		snapshot,
	);
	await logRun(ctx, 'googleNews', snapshot);
	return response;
};

export const googleProduct: CloroEndpoints['monitorGoogleProduct'] = async (
	ctx,
	input,
) => {
	const parsed = CloroEndpointInputSchemas.monitorGoogleProduct.parse(input);
	const response = CloroEndpointOutputSchemas.monitorGoogleProduct.parse(
		await runMonitor('v1/monitor/google/product', ctx.key, parsed),
	);
	// No snapshot: the token doesn't say which search it came from.
	await logEventFromContext(
		ctx,
		'cloro.monitor.googleProduct',
		{ count: response.result.productResults?.length ?? 0 },
		'completed',
	);
	return response;
};

export const bingSearch: CloroEndpoints['monitorBingSearch'] = async (
	ctx,
	input,
) => {
	const parsed = CloroEndpointInputSchemas.monitorBingSearch.parse(input);
	const response = CloroEndpointOutputSchemas.monitorBingSearch.parse(
		await runMonitor('v1/monitor/bing', ctx.key, parsed),
	);

	const snapshot = {
		text: response.result.aioverview?.text ?? undefined,
		sourceUrls: urls(response.result.organicResults),
	};
	await saveSnapshot(
		ctx,
		'bing',
		parsed.query,
		{ country: parsed.country },
		snapshot,
	);
	await logRun(ctx, 'bing', snapshot);
	return response;
};

export const bingAiMode: CloroEndpoints['monitorBingAiMode'] = async (
	ctx,
	input,
) => {
	const parsed = CloroEndpointInputSchemas.monitorBingAiMode.parse(input);
	const response = CloroEndpointOutputSchemas.monitorBingAiMode.parse(
		await runMonitor('v1/monitor/bing/aimode', ctx.key, parsed),
	);

	const snapshot = {
		text: response.result.text ?? undefined,
		sourceUrls: urls(response.result.sources),
	};
	await saveSnapshot(
		ctx,
		'bingAimode',
		parsed.prompt,
		{ country: parsed.country, area: parsed.state },
		snapshot,
	);
	await logRun(ctx, 'bingAimode', snapshot);
	return response;
};

export const metaAi: CloroEndpoints['monitorMetaAi'] = async (ctx, input) => {
	const parsed = CloroEndpointInputSchemas.monitorMetaAi.parse(input);
	const response = CloroEndpointOutputSchemas.monitorMetaAi.parse(
		await runMonitor('v1/monitor/meta-ai', ctx.key, parsed),
	);

	const snapshot = {
		text: response.result.text ?? undefined,
		sourceUrls: urls(response.result.sources),
	};
	await saveSnapshot(
		ctx,
		'metaAi',
		parsed.prompt,
		{ country: parsed.country, area: parsed.state },
		snapshot,
	);
	await logRun(ctx, 'metaAi', snapshot);
	return response;
};
