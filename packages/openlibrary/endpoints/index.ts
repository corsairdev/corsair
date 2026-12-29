import type { CorsairEndpoint } from 'corsair/core';
import { changeList, checkAccount, get } from '../client';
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
	run: (
		args: OpenLibraryEndpointInputs[K],
		ctx: OpenLibraryContext,
		// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	) => Promise<unknown>,
): Endpoint<K> {
	return async (ctx, args) => {
		const input = OpenLibraryEndpointInputSchemas[id].safeParse(args);
		if (!input.success) throw new Error('Invalid input for OpenLibrary ' + id);
		// Parsing through an indexed union loses the relationship to the operation ID.
		const data = await run(input.data as OpenLibraryEndpointInputs[K], ctx);
		const output = OpenLibraryEndpointOutputSchemas[id].safeParse(data);
		if (!output.success)
			throw new Error('Unexpected response for OpenLibrary ' + id);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as OpenLibraryEndpointOutputs[K];
	};
}

const listPath = (a: OpenLibraryEndpointInputs['lists.get']) =>
	(a.username ? '/people/' + a.username : '') + '/lists/' + a.listId;
export const openlibraryEndpoints = {
	works: {
		get: operation('works.get', (a) => get('/works/' + a.workId + '.json')),
		search: operation('works.search', (a) =>
			get('/search.json', {
				q: a.query,
				title: a.title,
				author: a.author,
				isbn: a.isbn?.replace(/[ -]/g, '').toUpperCase(),
				oclc: a.oclc,
				lccn: a.lccn,
				subject: a.subject,
				publisher: a.publisher,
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
		trending: operation('works.trending', ({ period, ...q }) =>
			get('/trending/' + period + '.json', q),
		),
	},
	editions: {
		search: operation('editions.search', (a) =>
			get('/search/editions.json', {
				q: a.query,
				work_key: a.workId,
				language: a.language,
				limit: a.limit,
				offset: a.offset,
			}),
		),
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
		search: operation('subjects.search', (a) =>
			get('/search/subjects.json', {
				q: a.query,
				limit: a.limit,
				offset: a.offset,
			}),
		),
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
	lists: {
		search: operation('lists.search', (a) =>
			get('/search/lists.json', {
				q: a.query,
				limit: a.limit,
				offset: a.offset,
			}),
		),
		byUser: operation('lists.byUser', ({ username, ...q }) =>
			get('/people/' + username + '/lists.json', q),
		),
		containing: operation('lists.containing', ({ seed, ...q }) =>
			get(seed.replace(/ /g, '_') + '/lists.json', q),
		),
		get: operation('lists.get', (a) => get(listPath(a) + '.json')),
		seeds: operation('lists.seeds', (a) => get(listPath(a) + '/seeds.json')),
		editions: operation('lists.editions', (a) =>
			get(listPath(a) + '/editions.json', { limit: a.limit, offset: a.offset }),
		),
		subjects: operation('lists.subjects', (a) =>
			get(listPath(a) + '/subjects.json', { limit: a.limit }),
		),
		create: operation('lists.create', ({ username, ...payload }, ctx) =>
			changeList(ctx.key, username, '', payload),
		),
		updateSeeds: operation(
			'lists.updateSeeds',
			({ username, listId, ...payload }, ctx) =>
				changeList(ctx.key, username, '/' + listId + '/seeds', payload),
		),
		delete: operation('lists.delete', (a, ctx) =>
			changeList(ctx.key, a.username, '/' + a.listId + '/delete', {}),
		),
	},
	readingLog: {
		get: operation('readingLog.get', (a) =>
			get('/people/' + a.username + '/books/' + a.shelf + '.json', {
				q: a.query,
				limit: a.limit,
				page: a.page,
			}),
		),
	},
	changes: {
		recent: operation('changes.recent', ({ date, kind, ...q }) =>
			get(
				'/recentchanges' +
					(date ? '/' + date.replaceAll('-', '/') : '') +
					(kind ? '/' + kind : '') +
					'.json',
				q,
			),
		),
	},
	account: {
		check: operation('account.check', (_, ctx) => checkAccount(ctx.key)),
	},
} as const;
