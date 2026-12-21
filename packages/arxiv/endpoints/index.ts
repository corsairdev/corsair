import type { CorsairEndpoint } from 'corsair/core';
import { get } from '../client';
import type { ArxivContext } from '../index';
import type {
	ArxivEndpointInputs,
	ArxivEndpointOutputs,
	ArxivOperation,
} from './types';
import {
	ArxivEndpointInputSchemas,
	ArxivEndpointOutputSchemas,
	results,
} from './types';

type Endpoint<K extends ArxivOperation> = CorsairEndpoint<
	ArxivContext,
	ArxivEndpointInputs[K],
	ArxivEndpointOutputs[K]
>;
function operation<K extends ArxivOperation>(
	id: K,
	// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	run: (args: ArxivEndpointInputs[K]) => Promise<unknown>,
): Endpoint<K> {
	return async (_ctx, args) => {
		const input = ArxivEndpointInputSchemas[id].safeParse(args);
		if (!input.success) throw new Error('Invalid input for Arxiv ' + id);
		// Parsing through an indexed union loses the relationship to the operation ID.
		const data = await run(input.data as ArxivEndpointInputs[K]);
		const output = ArxivEndpointOutputSchemas[id].safeParse(data);
		if (!output.success) throw new Error('Unexpected response for Arxiv ' + id);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as ArxivEndpointOutputs[K];
	};
}

async function article(id: string) {
	const parsed = results.safeParse(await get('/api/query', { id_list: id }));
	if (!parsed.success) throw new Error('Unexpected arXiv query response');
	const entry = parsed.data.entries[0];
	if (!entry) throw new Error('Paper not found on arXiv');
	const returned = entry.id.split('/abs/')[1];
	if (returned !== id && returned?.replace(/v\d+$/, '') !== id)
		throw new Error('Unexpected arXiv paper ID');
	return entry;
}
function search(a: ArxivEndpointInputs['papers.search']) {
	return get('/api/query', {
		search_query: a.query,
		id_list: a.ids?.join(','),
		start: a.start,
		max_results: a.limit,
		sortBy: a.sortBy,
		sortOrder: a.sortOrder,
	});
}
function find(a: ArxivEndpointInputs['papers.find']) {
	const terms = [];
	for (const [field, value] of Object.entries({
		ti: a.title,
		au: a.author,
		abs: a.abstract,
		jr: a.journal,
	})) {
		if (value) terms.push(field + ':"' + value + '"');
	}
	if (a.category) terms.push('cat:' + a.category);
	if (a.submittedFrom && a.submittedUntil) {
		terms.push(
			'submittedDate:[' +
				a.submittedFrom.replaceAll('-', '') +
				'0000 TO ' +
				a.submittedUntil.replaceAll('-', '') +
				'2359]',
		);
	}
	return search({ ...a, query: terms.join(' AND ') });
}

export const arxivEndpoints = {
	papers: {
		get: operation('papers.get', (a) => article(a.id)),
		batch: operation('papers.batch', (a) =>
			get('/api/query', {
				id_list: a.ids.join(','),
				max_results: a.ids.length,
			}),
		),
		search: operation('papers.search', (a) => search(a)),
		find: operation('papers.find', (a) => find(a)),
	},
	feeds: {
		announcements: operation('feeds.announcements', (a) =>
			get('/atom/' + a.categories.join('+')),
		),
	},
} as const;
