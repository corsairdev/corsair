import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { getEnrichLayer } from '../client';
import type { EnrichLayerContext } from '../index';
import {
	enrichlayerInputFields,
	enrichlayerOperationFor,
	getEnrichLayerInputSchema,
	getEnrichLayerOutputSchema,
	maskedIssuePath,
} from './openapi-schema';
import type {
	EnrichLayerOperationId,
	EnrichLayerOperationInputs,
	EnrichLayerOperationOutputs,
} from './operation-types';

export function createEnrichLayerOperation<Id extends EnrichLayerOperationId>(
	id: Id,
): CorsairEndpoint<
	EnrichLayerContext,
	EnrichLayerOperationInputs[Id],
	EnrichLayerOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = enrichlayerOperationFor(id);
		const result = getEnrichLayerInputSchema(id).safeParse(input ?? {});
		if (!result.success) {
			throw new Error(
				`Invalid input for Enrich Layer ${id}: ${result.error.issues.map((issue) => maskedIssuePath(id, issue.path, 'input') || 'request input').join(', ')}`,
			);
		}
		const values = result.data;
		const query = new URLSearchParams();
		for (const field of enrichlayerInputFields(id)) {
			const value = values[field.name];
			if (value === undefined || value === null) continue;
			query.append(field.wire, String(value));
		}
		const output = await getEnrichLayer(ctx.key, operation.path, query, values);
		const parsed = getEnrichLayerOutputSchema(id).safeParse(output);
		if (!parsed.success) {
			throw new Error(
				`Invalid response for Enrich Layer ${id}: ${parsed.error.issues.map((issue) => maskedIssuePath(id, issue.path, 'output') || 'response body').join(', ')}`,
			);
		}
		await logEventFromContext(
			ctx,
			'enrichlayer.operation',
			{ operationId: id },
			'completed',
		);
		return parsed.data as EnrichLayerOperationOutputs[Id];
	};
}
