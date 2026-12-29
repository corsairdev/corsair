import { z } from 'zod';

export const EmbedInput = z.object({
	model: z.string().min(1).describe('Embedding model id'),
	input: z.string().min(1).describe('Text to embed'),
	input_type: z.enum(['query', 'document']).optional(),
	output_dimension: z.number().int().positive().optional(),
});

export const EmbedOutput = z.object({
	model: z.string().optional(),
	tokens: z.number().optional().describe('Tokens this call used'),
	embeddings: z.array(z.array(z.number())),
});

export const RerankInput = z.object({
	model: z.string().min(1).describe('Rerank model id'),
	query: z.string().min(1),
	documents: z.array(z.string().min(1)).min(1).max(1000),
	top_k: z.number().int().positive().optional(),
});

export const RerankOutput = z.object({
	model: z.string().optional(),
	tokens: z.number().optional(),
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
