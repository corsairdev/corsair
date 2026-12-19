import type { CorsairEndpoint } from 'corsair/core';
import { request } from '../client';
import type { WikidataContext } from '../index';
import type {
	WikidataEndpointInputs as Inputs,
	WikidataEndpointOutputs as Outputs,
	WikidataOperation,
} from './types';
import {
	WikidataEndpointInputSchemas as inputs,
	WikidataEndpointOutputSchemas as outputs,
} from './types';

type Endpoint<K extends WikidataOperation> = CorsairEndpoint<
	WikidataContext,
	Inputs[K],
	Outputs[K]
>;
function operation<K extends WikidataOperation>(
	id: K,
	run: (input: Inputs[K]) => Promise<unknown>,
): Endpoint<K> {
	return async (_ctx, args) => {
		const parsed = inputs[id].safeParse(args);
		if (!parsed.success) throw new Error('Invalid Wikidata input for ' + id);
		const response = await run(parsed.data as Inputs[K]);
		const result = outputs[id].safeParse(response);
		if (!result.success)
			throw new Error('Unexpected Wikidata response for ' + id);
		return result.data as Outputs[K];
	};
}

export const wikidataEndpoints = {
	items: {
		search: operation('items.search', (a) =>
			request('wikibase/v1/search/items', a),
		),
		suggest: operation('items.suggest', (a) =>
			request('wikibase/v1/suggest/items', a),
		),
		get: operation('items.get', (a) =>
			request('wikibase/v1/entities/items/' + a.id),
		),
		labels: operation('items.labels', (a) =>
			request('wikibase/v1/entities/items/' + a.id + '/labels'),
		),
		labelInLanguage: operation('items.labelInLanguage', (a) =>
			request('wikibase/v1/entities/items/' + a.id + '/labels/' + a.language),
		),
		labelWithFallback: operation('items.labelWithFallback', (a) =>
			request(
				'wikibase/v1/entities/items/' +
					a.id +
					'/labels_with_language_fallback/' +
					a.language,
			),
		),
		descriptions: operation('items.descriptions', (a) =>
			request('wikibase/v1/entities/items/' + a.id + '/descriptions'),
		),
		descriptionInLanguage: operation('items.descriptionInLanguage', (a) =>
			request(
				'wikibase/v1/entities/items/' + a.id + '/descriptions/' + a.language,
			),
		),
		descriptionWithFallback: operation('items.descriptionWithFallback', (a) =>
			request(
				'wikibase/v1/entities/items/' +
					a.id +
					'/descriptions_with_language_fallback/' +
					a.language,
			),
		),
		aliases: operation('items.aliases', (a) =>
			request('wikibase/v1/entities/items/' + a.id + '/aliases'),
		),
		aliasesInLanguage: operation('items.aliasesInLanguage', (a) =>
			request('wikibase/v1/entities/items/' + a.id + '/aliases/' + a.language),
		),
		statements: operation('items.statements', (a) =>
			request('wikibase/v1/entities/items/' + a.id + '/statements', {
				property: a.property,
			}),
		),
		statement: operation('items.statement', (a) =>
			request(
				'wikibase/v1/entities/items/' +
					a.id +
					'/statements/' +
					encodeURIComponent(a.statementId),
			),
		),
		sitelinks: operation('items.sitelinks', (a) =>
			request('wikibase/v1/entities/items/' + a.id + '/sitelinks'),
		),
		sitelink: operation('items.sitelink', (a) =>
			request('wikibase/v1/entities/items/' + a.id + '/sitelinks/' + a.site),
		),
	},
	properties: {
		search: operation('properties.search', (a) =>
			request('wikibase/v1/search/properties', a),
		),
		suggest: operation('properties.suggest', (a) =>
			request('wikibase/v1/suggest/properties', a),
		),
		get: operation('properties.get', (a) =>
			request('wikibase/v1/entities/properties/' + a.id),
		),
		labels: operation('properties.labels', (a) =>
			request('wikibase/v1/entities/properties/' + a.id + '/labels'),
		),
		labelInLanguage: operation('properties.labelInLanguage', (a) =>
			request(
				'wikibase/v1/entities/properties/' + a.id + '/labels/' + a.language,
			),
		),
		labelWithFallback: operation('properties.labelWithFallback', (a) =>
			request(
				'wikibase/v1/entities/properties/' +
					a.id +
					'/labels_with_language_fallback/' +
					a.language,
			),
		),
		descriptions: operation('properties.descriptions', (a) =>
			request('wikibase/v1/entities/properties/' + a.id + '/descriptions'),
		),
		descriptionInLanguage: operation('properties.descriptionInLanguage', (a) =>
			request(
				'wikibase/v1/entities/properties/' +
					a.id +
					'/descriptions/' +
					a.language,
			),
		),
		descriptionWithFallback: operation(
			'properties.descriptionWithFallback',
			(a) =>
				request(
					'wikibase/v1/entities/properties/' +
						a.id +
						'/descriptions_with_language_fallback/' +
						a.language,
				),
		),
		aliases: operation('properties.aliases', (a) =>
			request('wikibase/v1/entities/properties/' + a.id + '/aliases'),
		),
		aliasesInLanguage: operation('properties.aliasesInLanguage', (a) =>
			request(
				'wikibase/v1/entities/properties/' + a.id + '/aliases/' + a.language,
			),
		),
		statements: operation('properties.statements', (a) =>
			request('wikibase/v1/entities/properties/' + a.id + '/statements', {
				property: a.property,
			}),
		),
		statement: operation('properties.statement', (a) =>
			request(
				'wikibase/v1/entities/properties/' +
					a.id +
					'/statements/' +
					encodeURIComponent(a.statementId),
			),
		),
		dataTypes: operation('properties.dataTypes', () =>
			request('wikibase/v1/property-data-types'),
		),
	},
	statements: {
		get: operation('statements.get', (a) =>
			request('wikibase/v1/statements/' + encodeURIComponent(a.statementId)),
		),
	},
	lexemes: {
		get: operation('lexemes.get', (a) =>
			request('wikibaselexeme/v0/entities/lexemes/' + a.id),
		),
	},
};
