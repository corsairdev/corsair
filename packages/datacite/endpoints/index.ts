import type { CorsairEndpoint } from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { get, write } from '../client';
import type { DataCiteContext } from '../index';
import type {
	DataCiteEndpointInputs,
	DataCiteEndpointOutputs,
	DataCiteOperation,
} from './types';
import {
	DataCiteEndpointInputSchemas,
	DataCiteEndpointOutputSchemas,
	memberInputs,
} from './types';

type Endpoint<K extends DataCiteOperation> = CorsairEndpoint<
	DataCiteContext,
	DataCiteEndpointInputs[K],
	DataCiteEndpointOutputs[K]
>;
function operation<K extends DataCiteOperation>(
	id: K,
	// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	run: (args: DataCiteEndpointInputs[K], key: string) => Promise<unknown>,
): Endpoint<K> {
	return async (ctx, args) => {
		const input = DataCiteEndpointInputSchemas[id].safeParse(args);
		if (!input.success) throw new Error('Invalid input for DataCite ' + id);
		const member = Object.hasOwn(memberInputs, id);
		if (member && !ctx.key) throw new AuthMissingError('datacite', 'api_key');
		// Parsing through an indexed union loses the relationship to the operation ID.
		const data = await run(
			input.data as DataCiteEndpointInputs[K],
			member ? ctx.key! : '',
		);
		const output = DataCiteEndpointOutputSchemas[id].safeParse(data);
		if (!output.success)
			throw new Error('Unexpected response for DataCite ' + id);
		if (member && 'data' in output.data && !Array.isArray(output.data.data)) {
			const item = output.data.data;
			if (
				item.type === 'dois' &&
				(('doi' in input.data &&
					input.data.doi &&
					input.data.doi.toLowerCase() !== item.id.toLowerCase()) ||
					('prefix' in input.data &&
						input.data.prefix &&
						!item.id.startsWith(input.data.prefix + '/')) ||
					('event' in input.data &&
						item.attributes.state !==
							(input.data.event === 'publish' ? 'findable' : 'registered')))
			)
				throw new Error('Unexpected response for DataCite ' + id);
		}
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as DataCiteEndpointOutputs[K];
	};
}

function paging({ page, size }: { page?: number; size?: number }) {
	return { 'page[number]': page, 'page[size]': size };
}
function path(doi: string) {
	return '/dois/' + doi.split('/').map(encodeURIComponent).join('/');
}
function search(a: DataCiteEndpointInputs['dois.searchMember'], key?: string) {
	return get(
		'/dois',
		{
			...paging(a),
			'page[cursor]': a.cursor,
			query: a.query,
			sort: a.sort,
			'provider-id': a.providerId,
			'client-id': a.clientId,
			prefix: a.prefix,
			published: a.published,
			registered: a.registered,
			state: a.state,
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
		},
		key,
	);
}

export const dataciteEndpoints = {
	account: {
		check: operation('account.check', (_, key) => get('/doi', {}, key)),
	},
	dois: {
		get: operation('dois.get', ({ doi, ...expand }) => get(path(doi), expand)),
		getMember: operation('dois.getMember', ({ doi, ...expand }, key) =>
			get(path(doi), expand, key),
		),
		searchMember: operation('dois.searchMember', (a, key) => search(a, key)),
		activities: operation('dois.activities', (a) =>
			get(path(a.doi) + '/activities', paging(a)),
		),
		createDraft: operation(
			'dois.createDraft',
			({ metadata, ...identifier }, key) =>
				write(key, 'POST', '/dois', { ...identifier, ...metadata }),
		),
		create: operation('dois.create', ({ metadata, ...target }, key) =>
			write(key, 'POST', '/dois', { ...target, ...metadata }),
		),
		update: operation('dois.update', ({ doi, metadata }, key) =>
			write(key, 'PUT', path(doi), metadata),
		),
		register: operation('dois.register', ({ doi, metadata }, key) =>
			write(key, 'PUT', path(doi), { ...metadata, event: 'register' }),
		),
		publish: operation('dois.publish', ({ doi, metadata }, key) =>
			write(key, 'PUT', path(doi), { ...metadata, event: 'publish' }),
		),
		hide: operation('dois.hide', ({ doi }, key) =>
			write(key, 'PUT', path(doi), { event: 'hide' }),
		),
		deleteDraft: operation('dois.deleteDraft', ({ doi }, key) =>
			write(key, 'DELETE', path(doi)),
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
