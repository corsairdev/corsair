import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { VoyageContext } from '..';
import { projectEmbed, projectRerank, voyageRequest } from '../client';
import { EmbedInput, EmbedOutput, RerankInput, RerankOutput } from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	VoyageContext,
	z.input<I>,
	z.output<O>
>;

// `unknown` because each endpoint's validated input has its own value types.
function defined(input: Record<string, unknown>): Record<string, unknown> {
	return Object.fromEntries(
		Object.entries(input).filter(([, value]) => value !== undefined),
	);
}

const embed: Endpoint<typeof EmbedInput, typeof EmbedOutput> = async (
	ctx,
	raw,
) => {
	const parsed = EmbedInput.parse(raw);
	// `unknown` until projectEmbed checks the reply against Voyage's documented shape.
	const body = await voyageRequest<unknown>(
		'/v1/embeddings',
		ctx.key,
		defined(parsed),
	);
	return EmbedOutput.parse(projectEmbed(body));
};

const rerank: Endpoint<typeof RerankInput, typeof RerankOutput> = async (
	ctx,
	raw,
) => {
	const parsed = RerankInput.parse(raw);
	// `unknown` until projectRerank checks the reply against Voyage's documented shape.
	const body = await voyageRequest<unknown>(
		'/v1/rerank',
		ctx.key,
		defined(parsed),
	);
	return RerankOutput.parse(projectRerank(body));
};

export const voyageEndpointsNested = {
	embed: { create: embed },
	rerank: { create: rerank },
} as const;
