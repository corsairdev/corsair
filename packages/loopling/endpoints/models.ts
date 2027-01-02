import { logEventFromContext } from 'corsair/core';
import { z } from 'zod';
import { makeLooplingRequest, readInput } from '../client';
import type { LooplingEndpoints } from '../index';
import { LooplingEndpointInputSchemas, VideoModelSchema } from './types';

const CatalogSchema = z.object({
	data: z.array(
		z
			.object({
				type: z.string(),
				available: z.boolean().optional(),
				availability: z
					.object({ resolutions: z.record(z.string(), z.boolean()).optional() })
					.optional(),
			})
			.passthrough(),
	),
});

/** The video models on sale, each with only the resolutions it can be ordered at. */
export async function readModels(apiKey: string) {
	const catalog = CatalogSchema.parse(
		await makeLooplingRequest('/models', apiKey),
	);

	return catalog.data
		.filter((row) => row.type === 'video' && row.available !== false)
		.map((row) => {
			const { pricing, constraints, ...model } = VideoModelSchema.parse(row);
			const isOpen = (resolution: string) =>
				row.availability?.resolutions?.[resolution] !== false;
			return {
				...model,
				pricing: {
					usd_payg_per_second: Object.fromEntries(
						Object.entries(pricing.usd_payg_per_second).filter(([name]) =>
							isOpen(name),
						),
					),
				},
				constraints: {
					...constraints,
					resolutions: constraints.resolutions.filter(isOpen),
				},
			};
		})
		.filter((model) => model.constraints.resolutions.length > 0);
}

export const list: LooplingEndpoints['modelsList'] = async (ctx, rawInput) => {
	readInput(LooplingEndpointInputSchemas.modelsList, rawInput);
	const data = await readModels(ctx.key);
	await logEventFromContext(
		ctx,
		'loopling.models.list',
		{ count: data.length },
		'completed',
	);
	return { data };
};
