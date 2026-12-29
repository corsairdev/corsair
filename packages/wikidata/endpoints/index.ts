import type { CorsairEndpoint } from 'corsair/core';
import { edit, entityRevision, me, request } from '../client';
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
	// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	run: (input: Inputs[K], key: string) => Promise<unknown>,
): Endpoint<K> {
	return async (ctx, args) => {
		const parsed = inputs[id].safeParse(args);
		if (!parsed.success) throw new Error('Invalid Wikidata input for ' + id);
		// Indexing by a generic ID widens the parsed value to the union of
		// inputs. Validation above selected this operation's input schema.
		const response = await run(parsed.data as Inputs[K], ctx.key);
		const result = outputs[id].safeParse(response);
		if (!result.success)
			throw new Error('Unexpected Wikidata response for ' + id);
		// The output union loses the same correlation even though the
		// successful parse used outputs[id] for this exact operation.
		// The schema selected by this ID validated the result, but indexing widened the union.
		return result.data as Outputs[K];
	};
}

export const wikidataEndpoints = {
	entities: {
		revision: operation('entities.revision', (a) => entityRevision(a.id)),
	},
	account: {
		me: operation('account.me', (_, k) => me(k)),
	},
	items: {
		create: operation('items.create', (a, k) =>
			edit(k, 'entities/items', 'POST', a),
		),
		setLabel: operation('items.setLabel', (a, k) =>
			edit(
				k,
				'entities/items/' +
					a.id +
					'/labels' +
					'/' +
					encodeURIComponent(a.language),
				'PUT',
				{ comment: a.comment, label: a.label },
				a.revision,
			),
		),
		removeLabel: operation('items.removeLabel', (a, k) =>
			edit(
				k,
				'entities/items/' +
					a.id +
					'/labels' +
					'/' +
					encodeURIComponent(a.language),
				'DELETE',
				{ comment: a.comment },
				a.revision,
			),
		),
		patchLabels: operation('items.patchLabels', (a, k) =>
			edit(
				k,
				'entities/items/' + a.id + '/labels',
				'PATCH',
				{ comment: a.comment, patch: a.patch },
				a.revision,
			),
		),
		setDescription: operation('items.setDescription', (a, k) =>
			edit(
				k,
				'entities/items/' +
					a.id +
					'/descriptions' +
					'/' +
					encodeURIComponent(a.language),
				'PUT',
				{ comment: a.comment, description: a.description },
				a.revision,
			),
		),
		removeDescription: operation('items.removeDescription', (a, k) =>
			edit(
				k,
				'entities/items/' +
					a.id +
					'/descriptions' +
					'/' +
					encodeURIComponent(a.language),
				'DELETE',
				{ comment: a.comment },
				a.revision,
			),
		),
		patchDescriptions: operation('items.patchDescriptions', (a, k) =>
			edit(
				k,
				'entities/items/' + a.id + '/descriptions',
				'PATCH',
				{ comment: a.comment, patch: a.patch },
				a.revision,
			),
		),
		addAliases: operation('items.addAliases', (a, k) =>
			edit(
				k,
				'entities/items/' +
					a.id +
					'/aliases' +
					'/' +
					encodeURIComponent(a.language),
				'POST',
				{ comment: a.comment, aliases: a.aliases },
				a.revision,
			),
		),
		patchAliases: operation('items.patchAliases', (a, k) =>
			edit(
				k,
				'entities/items/' + a.id + '/aliases',
				'PATCH',
				{ comment: a.comment, patch: a.patch },
				a.revision,
			),
		),
		addStatement: operation('items.addStatement', (a, k) =>
			edit(
				k,
				'entities/items/' + a.id + '/statements',
				'POST',
				{ comment: a.comment, statement: a.statement },
				a.revision,
			),
		),
		replaceStatement: operation('items.replaceStatement', (a, k) =>
			edit(
				k,
				'entities/items/' +
					a.id +
					'/statements' +
					'/' +
					encodeURIComponent(a.statementId),
				'PUT',
				{ comment: a.comment, statement: a.statement },
				a.revision,
			),
		),
		patchStatement: operation('items.patchStatement', (a, k) =>
			edit(
				k,
				'entities/items/' +
					a.id +
					'/statements' +
					'/' +
					encodeURIComponent(a.statementId),
				'PATCH',
				{ comment: a.comment, patch: a.patch },
				a.revision,
			),
		),
		removeStatement: operation('items.removeStatement', (a, k) =>
			edit(
				k,
				'entities/items/' +
					a.id +
					'/statements' +
					'/' +
					encodeURIComponent(a.statementId),
				'DELETE',
				{ comment: a.comment },
				a.revision,
			),
		),
		setSitelink: operation('items.setSitelink', (a, k) =>
			edit(
				k,
				'entities/items/' +
					a.id +
					'/sitelinks' +
					'/' +
					encodeURIComponent(a.site),
				'PUT',
				{ comment: a.comment, sitelink: a.sitelink },
				a.revision,
			),
		),
		removeSitelink: operation('items.removeSitelink', (a, k) =>
			edit(
				k,
				'entities/items/' +
					a.id +
					'/sitelinks' +
					'/' +
					encodeURIComponent(a.site),
				'DELETE',
				{ comment: a.comment },
				a.revision,
			),
		),
		patchSitelinks: operation('items.patchSitelinks', (a, k) =>
			edit(
				k,
				'entities/items/' + a.id + '/sitelinks',
				'PATCH',
				{ comment: a.comment, patch: a.patch },
				a.revision,
			),
		),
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
		setLabel: operation('properties.setLabel', (a, k) =>
			edit(
				k,
				'entities/properties/' +
					a.id +
					'/labels' +
					'/' +
					encodeURIComponent(a.language),
				'PUT',
				{ comment: a.comment, label: a.label },
				a.revision,
			),
		),
		removeLabel: operation('properties.removeLabel', (a, k) =>
			edit(
				k,
				'entities/properties/' +
					a.id +
					'/labels' +
					'/' +
					encodeURIComponent(a.language),
				'DELETE',
				{ comment: a.comment },
				a.revision,
			),
		),
		patchLabels: operation('properties.patchLabels', (a, k) =>
			edit(
				k,
				'entities/properties/' + a.id + '/labels',
				'PATCH',
				{ comment: a.comment, patch: a.patch },
				a.revision,
			),
		),
		setDescription: operation('properties.setDescription', (a, k) =>
			edit(
				k,
				'entities/properties/' +
					a.id +
					'/descriptions' +
					'/' +
					encodeURIComponent(a.language),
				'PUT',
				{ comment: a.comment, description: a.description },
				a.revision,
			),
		),
		removeDescription: operation('properties.removeDescription', (a, k) =>
			edit(
				k,
				'entities/properties/' +
					a.id +
					'/descriptions' +
					'/' +
					encodeURIComponent(a.language),
				'DELETE',
				{ comment: a.comment },
				a.revision,
			),
		),
		patchDescriptions: operation('properties.patchDescriptions', (a, k) =>
			edit(
				k,
				'entities/properties/' + a.id + '/descriptions',
				'PATCH',
				{ comment: a.comment, patch: a.patch },
				a.revision,
			),
		),
		addAliases: operation('properties.addAliases', (a, k) =>
			edit(
				k,
				'entities/properties/' +
					a.id +
					'/aliases' +
					'/' +
					encodeURIComponent(a.language),
				'POST',
				{ comment: a.comment, aliases: a.aliases },
				a.revision,
			),
		),
		patchAliases: operation('properties.patchAliases', (a, k) =>
			edit(
				k,
				'entities/properties/' + a.id + '/aliases',
				'PATCH',
				{ comment: a.comment, patch: a.patch },
				a.revision,
			),
		),
		addStatement: operation('properties.addStatement', (a, k) =>
			edit(
				k,
				'entities/properties/' + a.id + '/statements',
				'POST',
				{ comment: a.comment, statement: a.statement },
				a.revision,
			),
		),
		replaceStatement: operation('properties.replaceStatement', (a, k) =>
			edit(
				k,
				'entities/properties/' +
					a.id +
					'/statements' +
					'/' +
					encodeURIComponent(a.statementId),
				'PUT',
				{ comment: a.comment, statement: a.statement },
				a.revision,
			),
		),
		patchStatement: operation('properties.patchStatement', (a, k) =>
			edit(
				k,
				'entities/properties/' +
					a.id +
					'/statements' +
					'/' +
					encodeURIComponent(a.statementId),
				'PATCH',
				{ comment: a.comment, patch: a.patch },
				a.revision,
			),
		),
		removeStatement: operation('properties.removeStatement', (a, k) =>
			edit(
				k,
				'entities/properties/' +
					a.id +
					'/statements' +
					'/' +
					encodeURIComponent(a.statementId),
				'DELETE',
				{ comment: a.comment },
				a.revision,
			),
		),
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
