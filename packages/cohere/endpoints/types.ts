import { z } from 'zod';

export const EmbedInput = z.object({
	model: z.string().min(1).describe('Embedding model id'),
	input_type: z
		.enum(['search_document', 'search_query', 'classification', 'clustering'])
		.describe('How the text will be used'),
	texts: z.array(z.string().min(1)).min(1).max(96).describe('Texts to embed'),
	output_dimension: z.number().int().positive().optional(),
});

export const EmbedOutput = z.object({
	id: z.string().optional(),
	tokens: z.number().optional().describe('Input tokens Cohere billed'),
	embeddings: z.array(z.array(z.number())),
});

export const RerankInput = z.object({
	model: z.string().min(1).describe('Rerank model id'),
	query: z.string().min(1),
	documents: z.array(z.string().min(1)).min(1).max(1000),
	top_n: z.number().int().positive().optional(),
});

export const RerankOutput = z.object({
	id: z.string().optional(),
	search_units: z
		.number()
		.optional()
		.describe(
			'Search units Cohere billed (one query with up to 100 documents)',
		),
	results: z.array(z.object({ index: z.number(), score: z.number() })),
});

export const EndpointInputSchemas = {
	'embed.create': EmbedInput,
	'rerank.create': RerankInput,
};

export const EndpointOutputSchemas = {
	'embed.create': EmbedOutput,
	'rerank.create': RerankOutput,
};
