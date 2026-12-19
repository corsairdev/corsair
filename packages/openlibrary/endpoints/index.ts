import type { CorsairEndpoint } from 'corsair/core';
import { get } from '../client';
import type { OpenLibraryContext } from '../index';
import type {
	OpenLibraryEndpointInputs,
	OpenLibraryEndpointOutputs,
	OpenLibraryOperation,
} from './types';
import {
	OpenLibraryEndpointInputSchemas,
	OpenLibraryEndpointOutputSchemas,
} from './types';

type Endpoint<K extends OpenLibraryOperation> = CorsairEndpoint<
	OpenLibraryContext,
	OpenLibraryEndpointInputs[K],
	OpenLibraryEndpointOutputs[K]
>;
function operation<K extends OpenLibraryOperation>(
	id: K,
	run: (args: OpenLibraryEndpointInputs[K]) => Promise<unknown>,
): Endpoint<K> {
	return async (_ctx, args) => {
		const input = OpenLibraryEndpointInputSchemas[id].safeParse(args);
		if (!input.success) throw new Error('Invalid input for OpenLibrary ' + id);
		// Parsing through an indexed union loses the relationship to the operation ID.
		const data = await run(input.data as OpenLibraryEndpointInputs[K]);
		const output = OpenLibraryEndpointOutputSchemas[id].safeParse(data);
		if (!output.success)
			throw new Error('Unexpected response for OpenLibrary ' + id);
		return output.data as OpenLibraryEndpointOutputs[K];
	};
}

export const openlibraryEndpoints = {
	works: {
		get: operation('works.get', (a) => get('/works/' + a.workId + '.json')),
		search: operation('works.search', (a) =>
			get('/search.json', {
				q: a.query,
				title: a.title,
				author: a.author,
				lang: a.lang,
				sort: a.sort,
				fields: a.fields ? ['key', 'title', ...a.fields].join(',') : undefined,
				limit: a.limit,
				offset: a.offset,
			}),
		),
		editions: operation('works.editions', (a) =>
			get('/works/' + a.workId + '/editions.json', {
				limit: a.limit,
				offset: a.offset,
			}),
		),
		ratings: operation('works.ratings', (a) =>
			get('/works/' + a.workId + '/ratings.json'),
		),
		bookshelves: operation('works.bookshelves', (a) =>
			get('/works/' + a.workId + '/bookshelves.json'),
		),
	},
	editions: {
		get: operation('editions.get', (a) =>
			get('/books/' + a.editionId + '.json'),
		),
		byIsbn: operation('editions.byIsbn', (a) =>
			get('/isbn/' + a.isbn.replace(/[ -]/g, '').toUpperCase() + '.json'),
		),
	},
	authors: {
		search: operation('authors.search', (a) =>
			get('/search/authors.json', {
				q: a.query,
				limit: a.limit,
				offset: a.offset,
			}),
		),
		get: operation('authors.get', (a) =>
			get('/authors/' + a.authorId + '.json'),
		),
		works: operation('authors.works', (a) =>
			get('/authors/' + a.authorId + '/works.json', {
				limit: a.limit,
				offset: a.offset,
			}),
		),
	},
	subjects: {
		get: operation('subjects.get', (a) =>
			get(
				'/subjects/' +
					encodeURIComponent(a.subject.toLowerCase().replace(/ +/g, '_')) +
					'.json',
				{
					details: a.details,
					ebooks: a.ebooks,
					published_in: a.publishedIn,
					limit: a.limit,
					offset: a.offset,
				},
			),
		),
	},
} as const;
