import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { JinaContext } from '..';
import {
	JINA_API_BASE,
	JINA_READER_BASE,
	JINA_SEARCH_BASE,
	jinaRequest,
	modelPath,
	projectEmbeddings,
	projectModel,
	projectModels,
	projectReader,
	projectRerank,
	projectSearch,
} from '../client';
import {
	EmbeddingsInput,
	EmbeddingsOutput,
	ModelsGetInput,
	ModelsGetOutput,
	ModelsListInput,
	ModelsListOutput,
	ReaderInput,
	ReaderOutput,
	RerankInput,
	RerankOutput,
	SearchInput,
	SearchOutput,
} from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	JinaContext,
	z.input<I>,
	z.output<O>
>;

// `unknown` because each endpoint's validated input has its own value types.
function defined(input: Record<string, unknown>): Record<string, unknown> {
	return Object.fromEntries(
		Object.entries(input).filter(([, value]) => value !== undefined),
	);
}

const read: Endpoint<typeof ReaderInput, typeof ReaderOutput> = async (
	ctx,
	raw,
) => {
	const parsed = ReaderInput.parse(raw);
	// `unknown` until projectReader checks the reply against Jina's documented shape.
	const body = await jinaRequest<unknown>(
		JINA_READER_BASE,
		'POST',
		'/',
		ctx.key,
		defined(parsed),
	);
	return ReaderOutput.parse(projectReader(body));
};

const search: Endpoint<typeof SearchInput, typeof SearchOutput> = async (
	ctx,
	raw,
) => {
	const { content, ...query } = SearchInput.parse(raw);
	// `unknown` until projectSearch checks the reply against Jina's documented shape.
	const body = await jinaRequest<unknown>(
		JINA_SEARCH_BASE,
		'POST',
		'/search',
		ctx.key,
		defined(query),
		// Jina bills search by the page text it returns; without it, a search
		// costs its flat minimum.
		content === false ? { 'X-Respond-With': 'no-content' } : {},
	);
	return SearchOutput.parse(projectSearch(body));
};

const embeddings: Endpoint<
	typeof EmbeddingsInput,
	typeof EmbeddingsOutput
> = async (ctx, raw) => {
	const parsed = EmbeddingsInput.parse(raw);
	// `unknown` until the projector checks the reply against Jina's documented shape.
	const body = await jinaRequest<unknown>(
		JINA_API_BASE,
		'POST',
		'/v1/embeddings',
		ctx.key,
		defined(parsed),
	);
	return EmbeddingsOutput.parse(projectEmbeddings(body));
};

const rerank: Endpoint<typeof RerankInput, typeof RerankOutput> = async (
	ctx,
	raw,
) => {
	const parsed = RerankInput.parse(raw);
	// `unknown` until the projector checks the reply against Jina's documented shape.
	const body = await jinaRequest<unknown>(
		JINA_API_BASE,
		'POST',
		'/v1/rerank',
		ctx.key,
		defined(parsed),
	);
	return RerankOutput.parse(projectRerank(body));
};

const listModels: Endpoint<
	typeof ModelsListInput,
	typeof ModelsListOutput
> = async (ctx, raw) => {
	ModelsListInput.parse(raw);
	// `unknown` until the projector checks the reply against Jina's documented shape.
	const body = await jinaRequest<unknown>(
		JINA_API_BASE,
		'GET',
		'/v1/models',
		ctx.key,
	);
	return ModelsListOutput.parse(projectModels(body));
};

const getModel: Endpoint<
	typeof ModelsGetInput,
	typeof ModelsGetOutput
> = async (ctx, raw) => {
	const parsed = ModelsGetInput.parse(raw);
	// `unknown` until the projector checks the reply against Jina's documented shape.
	const body = await jinaRequest<unknown>(
		JINA_API_BASE,
		'GET',
		modelPath(parsed.model_id),
		ctx.key,
	);
	return ModelsGetOutput.parse(projectModel(body));
};

export const jinaEndpointsNested = {
	reader: { read },
	search: { search },
	embeddings: { create: embeddings },
	rerank: { create: rerank },
	models: { list: listModels, get: getModel },
} as const;
