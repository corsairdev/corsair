import type { CorsairEndpoint } from 'corsair/core';
import { get } from '../client';
import type { DataCiteContext } from '../index';
import type {
	DataCiteEndpointInputs,
	DataCiteEndpointOutputs,
	DataCiteOperation,
} from './types';
import {
	DataCiteEndpointInputSchemas,
	DataCiteEndpointOutputSchemas,
} from './types';

type Endpoint<K extends DataCiteOperation> = CorsairEndpoint<
	DataCiteContext,
	DataCiteEndpointInputs[K],
	DataCiteEndpointOutputs[K]
>;
function operation<K extends DataCiteOperation>(
	id: K,
	run: (args: DataCiteEndpointInputs[K]) => Promise<unknown>,
): Endpoint<K> {
	return async (_ctx, args) => {
		const input = DataCiteEndpointInputSchemas[id].safeParse(args);
		if (!input.success) throw new Error('Invalid input for DataCite ' + id);
		// Parsing through an indexed union loses the relationship to the operation ID.
		const data = await run(input.data as DataCiteEndpointInputs[K]);
		const output = DataCiteEndpointOutputSchemas[id].safeParse(data);
		if (!output.success)
			throw new Error('Unexpected response for DataCite ' + id);
		return output.data as DataCiteEndpointOutputs[K];
	};
}

function paging({ page, size }: { page?: number; size?: number }) {
	return { 'page[number]': page, 'page[size]': size };
}
function search(a: DataCiteEndpointInputs['dois.search']) {
	return get('/dois', {
		...paging(a),
		'page[cursor]': a.cursor,
		query: a.query,
		sort: a.sort,
		'provider-id': a.providerId,
		'client-id': a.clientId,
		prefix: a.prefix,
		published: a.published,
		created: a.created,
		'resource-type-id': a.resourceTypeId,
		'resource-type': a.resourceType,
		subject: a.subject,
		'funder-id': a.funderId,
		'affiliation-id': a.affiliationId,
		'user-id': a.userId,
		'has-citations': a.minCitations,
		'has-references': a.minReferences,
		'has-views': a.minViews,
		'has-downloads': a.minDownloads,
		publisher: a.publisher,
		affiliation: a.affiliation,
		enriched: a.enriched,
	});
}

export const dataciteEndpoints = {
	dois: {
		get: operation('dois.get', (a) =>
			get('/dois/' + a.doi.split('/').map(encodeURIComponent).join('/'), {
				publisher: a.publisher,
				affiliation: a.affiliation,
				enriched: a.enriched,
			}),
		),
		search: operation('dois.search', (a) => search(a)),
	},
	clients: {
		get: operation('clients.get', (a) => get('/clients/' + a.clientId)),
		search: operation('clients.search', (a) =>
			get('/clients', {
				...paging(a),
				query: a.query,
				year: a.year,
				sort: a.sort,
				'provider-id': a.providerId,
				software: a.software,
			}),
		),
	},
	prefixes: {
		clients: operation('prefixes.clients', (a) =>
			get('/client-prefixes', {
				...paging(a),
				'client-id': a.clientId,
				'prefix-id': a.prefix,
			}),
		),
		providers: operation('prefixes.providers', (a) =>
			get('/provider-prefixes', {
				...paging(a),
				'provider-id': a.providerId,
				'prefix-id': a.prefix,
			}),
		),
		get: operation('prefixes.get', (a) => get('/prefixes/' + a.prefix)),
		list: operation('prefixes.list', (a) =>
			get('/prefixes', { ...paging(a), year: a.year, state: a.state }),
		),
	},
	providers: {
		get: operation('providers.get', (a) => get('/providers/' + a.providerId)),
		search: operation('providers.search', (a) =>
			get('/providers', {
				...paging(a),
				query: a.query,
				year: a.year,
				sort: a.sort,
				'consortium-id': a.consortiumId,
			}),
		),
	},
} as const;
