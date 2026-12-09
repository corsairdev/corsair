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

const identifiers = {
	'people.get': ['profile_url', 'twitter_profile_url', 'facebook_profile_url'],
	'companies.resolve': ['company_domain', 'company_name'],
	'emails.findPersonal': [
		'profile_url',
		'twitter_profile_url',
		'facebook_profile_url',
	],
	'phones.findPersonal': [
		'profile_url',
		'twitter_profile_url',
		'facebook_profile_url',
	],
	'emails.findCandidates': ['full_name', 'first_name', 'last_name'],
} as const;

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
		const choices = identifiers[id as keyof typeof identifiers];
		if (choices && !choices.some((field) => values[field])) {
			throw new Error(
				`Provide one of ${choices.join(', ')} for Enrich Layer ${id}`,
			);
		}
		if (id === 'emails.findCandidates' && !values.domain) {
			throw new Error(
				'Provide a company domain for Enrich Layer email candidate lookup',
			);
		}
		if (
			(values.enrich_profiles === 'enrich' ||
				values.use_cache === 'if-recent') &&
			Number(values.page_size) > 10
		) {
			throw new Error(
				'Enrich Layer page_size must be 10 or fewer when requesting enriched or recently cached profiles',
			);
		}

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
