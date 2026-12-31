import { z } from 'zod';

const ChatCompletionsInputSchema = z
	.object({
		model: z.string(),
		messages: z.array(
			z.object({
				role: z.enum(['system', 'user', 'assistant']),
				content: z.string(),
			}),
		),
		max_tokens: z
			.int()
			.min(16)
			.optional()
			.describe('Longest answer, in tokens. Perplexity refuses less than 16.'),
		temperature: z.number().optional(),
		top_p: z.number().optional(),
		top_k: z.number().optional(),
		return_citations: z.boolean().optional(),
		return_images: z.boolean().optional(),
		stream: z.boolean().optional(),
		presence_penalty: z.number().optional(),
		frequency_penalty: z.number().optional(),
	})
	.refine(
		(data) => {
			if (
				data.presence_penalty !== undefined &&
				data.frequency_penalty !== undefined
			) {
				return false;
			}
			return true;
		},
		{
			message: 'presence_penalty and frequency_penalty are mutually exclusive',
			path: ['presence_penalty'],
		},
	);

export type ChatCompletionsInput = z.infer<typeof ChatCompletionsInputSchema>;

const ChatCompletionsResponseSchema = z.object({
	id: z.string(),
	model: z.string(),
	object: z.string().optional(),
	created: z.number().optional(),
	choices: z.array(
		z.object({
			index: z.number(),
			finish_reason: z.string().nullable().optional(),
			message: z
				.object({
					role: z.string(),
					content: z.string(),
				})
				.optional(),
			delta: z
				.object({
					role: z.string().optional(),
					content: z.string().optional(),
				})
				.optional(),
		}),
	),
	usage: z
		.object({
			prompt_tokens: z.number(),
			completion_tokens: z.number(),
			total_tokens: z.number(),
			search_context_size: z.string().nullable().optional(),
			citation_tokens: z.number().nullable().optional(),
			num_search_queries: z.number().nullable().optional(),
			reasoning_tokens: z.number().nullable().optional(),
			/**
			 * What the call cost, in US dollars. `total_cost` is what Corsair's
			 * managed pricing meters.
			 */
			cost: z
				.object({
					input_tokens_cost: z.number().optional(),
					output_tokens_cost: z.number().optional(),
					reasoning_tokens_cost: z.number().nullable().optional(),
					request_cost: z.number().nullable().optional(),
					citation_tokens_cost: z.number().nullable().optional(),
					search_queries_cost: z.number().nullable().optional(),
					total_cost: z.number(),
				})
				.optional(),
		})
		.optional(),
	citations: z.array(z.string()).optional(),
	images: z.array(z.string()).optional(),
});

export type ChatCompletionsResponse = z.infer<
	typeof ChatCompletionsResponseSchema
>;

export type PerplexityAiEndpointInputs = {
	chatCompletions: ChatCompletionsInput;
};

export type PerplexityAiEndpointOutputs = {
	chatCompletions: ChatCompletionsResponse;
};

export const PerplexityAiEndpointInputSchemas = {
	chatCompletions: ChatCompletionsInputSchema,
} as const;

export const PerplexityAiEndpointOutputSchemas = {
	chatCompletions: ChatCompletionsResponseSchema,
} as const;
