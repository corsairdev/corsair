import { z } from 'zod';

export const ReaderInput = z.object({
	url: z.string().url().describe('Page to read'),
});

export const ReaderOutput = z.object({
	title: z.string().optional(),
	url: z.string().optional(),
	content: z.string(),
	tokens: z.number().optional().describe('Tokens Jina billed for this read'),
});

export const SearchInput = z.object({
	q: z.string().min(1).describe('Search query'),
	gl: z.string().min(1).optional().describe('Country code'),
	hl: z.string().min(1).optional().describe('Language code'),
	num: z.number().int().positive().max(20).optional(),
	page: z.number().int().positive().optional(),
	content: z
		.boolean()
		.optional()
		.describe(
			'false returns titles, links and descriptions only: no page text, and far fewer tokens billed',
		),
});

export const SearchHit = z.object({
	title: z.string().optional(),
	url: z.string().optional(),
	description: z.string().optional(),
	date: z.string().optional(),
	content: z.string().optional(),
});

export const SearchOutput = z.object({
	results: z.array(SearchHit),
	tokens: z.number().optional().describe('Tokens Jina billed for this search'),
});

export const EmbeddingsInput = z.object({
	model: z.string().min(1).describe('Embedding model id'),
	input: z.string().min(1).describe('Text to embed'),
	task: z.string().min(1).optional().describe('Task, such as retrieval.query'),
	dimensions: z
		.number()
		.int()
		.positive()
		.max(2048)
		.optional()
		.describe('Output size; up to 1024 for v3, 2048 for v4'),
});

export const EmbeddingsOutput = z.object({
	model: z.string().optional(),
	tokens: z.number().optional().describe('Tokens this call used'),
	embeddings: z.array(z.array(z.number())),
});

export const RerankInput = z.object({
	model: z.string().min(1).describe('Reranker model id'),
	query: z.string().min(1),
	documents: z.array(z.string().min(1)).min(1).max(100),
	top_n: z.number().int().positive().optional(),
});

export const RerankOutput = z.object({
	tokens: z.number().optional(),
	results: z.array(z.object({ index: z.number(), score: z.number() })),
});

export const ModelsListInput = z.object({});

export const ModelsListOutput = z.object({
	models: z.array(z.object({ id: z.string() })),
});

export const ModelsGetInput = z.object({
	model_id: z.string().min(1).describe('Model id, short or jina-ai/name'),
});

export const ModelsGetOutput = z.object({
	id: z.string(),
});

export const EndpointInputSchemas = {
	'reader.read': ReaderInput,
	'search.search': SearchInput,
	'embeddings.create': EmbeddingsInput,
	'rerank.create': RerankInput,
	'models.list': ModelsListInput,
	'models.get': ModelsGetInput,
};

export const EndpointOutputSchemas = {
	'reader.read': ReaderOutput,
	'search.search': SearchOutput,
	'embeddings.create': EmbeddingsOutput,
	'rerank.create': RerankOutput,
	'models.list': ModelsListOutput,
	'models.get': ModelsGetOutput,
};
