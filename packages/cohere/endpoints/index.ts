import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { CohereContext } from '..';
import { cohereRequest, projectEmbed, projectRerank } from '../client';
import { EmbedInput, EmbedOutput, RerankInput, RerankOutput } from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	CohereContext,
	z.input<I>,
	z.output<O>
>;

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
	const body = await cohereRequest<unknown>(
		'/v2/embed',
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
	const body = await cohereRequest<unknown>(
		'/v2/rerank',
		ctx.key,
		defined(parsed),
	);
	return RerankOutput.parse(projectRerank(body));
};

export const cohereEndpointsNested = {
	embed: { create: embed },
	rerank: { create: rerank },
} as const;
