import type { CorsairEndpoint } from 'corsair/core';
import { get } from '../client';
import type { CrossrefContext } from '../index';
import type {
	CrossrefEndpointInputs,
	CrossrefEndpointOutputs,
	CrossrefOperation,
} from './types';
import {
	CrossrefEndpointInputSchemas,
	CrossrefEndpointOutputSchemas,
} from './types';

type Endpoint<K extends CrossrefOperation> = CorsairEndpoint<
	CrossrefContext,
	CrossrefEndpointInputs[K],
	CrossrefEndpointOutputs[K]
>;
function operation<K extends CrossrefOperation>(
	id: K,
	// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	run: (args: CrossrefEndpointInputs[K]) => Promise<unknown>,
): Endpoint<K> {
	return async (_ctx, args) => {
		const input = CrossrefEndpointInputSchemas[id].safeParse(args);
		if (!input.success) throw new Error('Invalid input for Crossref ' + id);
		// Parsing through an indexed union loses the relationship to the operation ID.
		const data = await run(input.data as CrossrefEndpointInputs[K]);
		const output = CrossrefEndpointOutputSchemas[id].safeParse(data);
		if (!output.success)
			throw new Error('Unexpected response for Crossref ' + id);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as CrossrefEndpointOutputs[K];
	};
}

const encodeDoi = (doi: string) =>
	doi.split('/').map(encodeURIComponent).join('/');
function search(
	path: string,
	{
		rows,
		offset,
		query,
		cursor,
		filter,
		author,
		title,
		bibliographic,
		affiliation,
		containerTitle,
		sort,
		order,
		facet,
	}: CrossrefEndpointInputs['works.search'],
) {
	return get(path, {
		rows,
		offset,
		query,
		cursor,
		filter,
		'query.author': author,
		'query.title': title,
		'query.bibliographic': bibliographic,
		'query.affiliation': affiliation,
		'query.container-title': containerTitle,
		sort,
		order,
		facet,
	});
}

export const crossrefEndpoints = {
	works: {
		get: operation('works.get', (a) => get('/works/' + encodeDoi(a.doi))),
		agency: operation('works.agency', (a) =>
			get('/works/' + encodeDoi(a.doi) + '/agency'),
		),
		search: operation('works.search', (a) => search('/works', a)),
	},
	journals: {
		get: operation('journals.get', (a) => get('/journals/' + a.issn)),
		works: operation('journals.works', (a) =>
			search('/journals/' + a.issn + '/works', a),
		),
		search: operation('journals.search', (a) => get('/journals', a)),
	},
	members: {
		get: operation('members.get', (a) => get('/members/' + a.memberId)),
		works: operation('members.works', (a) =>
			search('/members/' + a.memberId + '/works', a),
		),
		search: operation('members.search', (a) => get('/members', a)),
	},
	funders: {
		get: operation('funders.get', (a) => get('/funders/' + a.funderId)),
		works: operation('funders.works', (a) =>
			search('/funders/' + a.funderId + '/works', a),
		),
		search: operation('funders.search', (a) => get('/funders', a)),
	},
	prefixes: {
		get: operation('prefixes.get', (a) => get('/prefixes/' + a.prefix)),
		works: operation('prefixes.works', (a) =>
			search('/prefixes/' + a.prefix + '/works', a),
		),
	},
	types: {
		get: operation('types.get', (a) => get('/types/' + a.typeId)),
		works: operation('types.works', (a) =>
			search('/types/' + a.typeId + '/works', a),
		),
		list: operation('types.list', (a) => get('/types', a)),
	},
	licenses: {
		list: operation('licenses.list', (a) => get('/licenses', a)),
	},
} as const;
