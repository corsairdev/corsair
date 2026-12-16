import { logEventFromContext } from 'corsair/core';
import type { PerplexityAiEndpoints } from '..';
import { makePerplexityAiRequest } from '../client';
import type { PerplexityAiEndpointOutputs } from './types';

/**
 * Models Corsair's key (managed_pricing) runs. Each answer carries
 * `usage.cost.total_cost` in dollars, which Hub charges for.
 * `sonar-deep-research` is left out: one call runs for minutes and can cost
 * dollars, more than a single synchronous call should hold on a shared key.
 */
export const MANAGED_MODELS = [
	'sonar',
	'sonar-pro',
	'sonar-reasoning-pro',
] as const;

const MANAGED_MODEL_SET: ReadonlySet<string> = new Set(MANAGED_MODELS);

/** Why a call can't run on Corsair's key, or undefined when it can. */
export function managedRefusal(input: {
	model: string;
	stream?: boolean;
}): string | undefined {
	if (!MANAGED_MODEL_SET.has(input.model)) {
		return `perplexityai: model '${input.model.slice(0, 60)}' isn't available on authType 'managed_pricing'. Use one of ${MANAGED_MODELS.join(', ')}, or authType 'api_key' with your own Perplexity key.`;
	}
	if (input.stream) {
		return "perplexityai: `stream` isn't available on authType 'managed_pricing': a streamed answer has no cost for Corsair to charge. Leave `stream` out, or use authType 'api_key' with your own Perplexity key.";
	}
	return undefined;
}

export const completions: PerplexityAiEndpoints['chatCompletions'] = async (
	ctx,
	input,
) => {
	if (ctx.options?.authType === 'managed_pricing') {
		const refusal = managedRefusal(input);
		if (refusal) throw new Error(refusal);
	}
	const response = await makePerplexityAiRequest<
		PerplexityAiEndpointOutputs['chatCompletions']
	>(`/chat/completions`, ctx.key, { method: 'POST', body: input });

	await logEventFromContext(
		ctx,
		'perplexityai.chat.completions',
		{ ...input },
		'completed',
	);
	return response;
};
