import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { OpenLibraryOperation } from './index';
import { openlibrary, openlibraryEndpointSchemas } from './index';

const plugin = openlibrary();
const {
	openlibrary: { api },
} = createCorsair({ plugins: [plugin] });

jest.mock('./pace', () => ({
	scheduled: (run: () => Promise<unknown>) => run(),
	defer: jest.fn(),
}));

// Projected records from Open Library's Books, Authors, Search and Subjects examples.
const work = {
	key: '/works/OL45804W',
	title: 'Fantastic Mr. Fox',
	authors: [{ author: { key: '/authors/OL34184A' } }],
	description: { type: '/type/text', value: 'A story about a fox.' },
};
const edition = {
	key: '/books/OL7353617M',
	title: 'Fantastic Mr. Fox',
	isbn_13: ['9780140328721'],
	works: [{ key: work.key }],
};
const author = {
	key: '/authors/OL23919A',
	name: 'J. K. Rowling',
	birth_date: '31 July 1965',
};
const authorHits = {
	numFound: 1,
	start: 0,
	numFoundExact: true,
	docs: [{ key: 'OL23919A', name: author.name, work_count: 162 }],
};
const results = {
	numFound: 1,
	num_found: 1,
	start: 0,
	docs: [
		{
			key: work.key,
			title: work.title,
			author_name: ['Roald Dahl'],
			first_publish_year: 1970,
		},
	],
};
const editions = { size: 1, entries: [edition] };
const works = {
	size: 1,
	entries: [
		{
			key: '/works/OL82563W',
			title: "Harry Potter and the Philosopher's Stone",
		},
	],
};
const subject = {
	key: '/subjects/love',
	name: 'love',
	work_count: 4918,
	works: [
		{
			key: '/works/OL66534W',
			title: 'Pride and Prejudice',
			edition_count: 752,
			authors: [{ name: 'Jane Austen', key: '/authors/OL21594A' }],
		},
	],
};
const rating = {
	summary: { average: null, count: 0, sortable: 0 },
	counts: { '1': 0, '2': 0, '3': 0, '4': 0, '5': 0 },
};
const shelves = {
	counts: { want_to_read: 4, currently_reading: 1, already_read: 3 },
};

const cases: {
	id: OpenLibraryOperation;
	args: object;
	path: string;
	reply: object | string | null;
	result: object;
}[] = [
	{
		id: 'works.get',
		args: { workId: 'OL45804W' },
		path: '/works/OL45804W.json',
		reply: work,
		result: work,
	},
	{
		id: 'works.search',
		args: {
			title: 'Fantastic Mr Fox',
			fields: ['author_name', 'first_publish_year'],
			limit: 1,
		},
		path: '/search.json?title=Fantastic+Mr+Fox&fields=key%2Ctitle%2Cauthor_name%2Cfirst_publish_year&limit=1',
		reply: results,
		result: results,
	},
	{
		id: 'works.editions',
		args: { workId: 'OL45804W', limit: 1, offset: 0 },
		path: '/works/OL45804W/editions.json?limit=1&offset=0',
		reply: editions,
		result: editions,
	},
	{
		id: 'works.ratings',
		args: { workId: 'OL18020194W' },
		path: '/works/OL18020194W/ratings.json',
		reply: rating,
		result: rating,
	},
	{
		id: 'works.bookshelves',
		args: { workId: 'OL18020194W' },
		path: '/works/OL18020194W/bookshelves.json',
		reply: shelves,
		result: shelves,
	},
	{
		id: 'editions.get',
		args: { editionId: 'OL7353617M' },
		path: '/books/OL7353617M.json',
		reply: edition,
		result: edition,
	},
	{
		id: 'editions.byIsbn',
		args: { isbn: '978-0-14-032872-1' },
		path: '/isbn/9780140328721.json',
		reply: edition,
		result: edition,
	},
	{
		id: 'authors.search',
		args: { query: 'j k rowling', limit: 1 },
		path: '/search/authors.json?q=j+k+rowling&limit=1',
		reply: authorHits,
		result: authorHits,
	},
	{
		id: 'authors.get',
		args: { authorId: 'OL23919A' },
		path: '/authors/OL23919A.json',
		reply: author,
		result: author,
	},
	{
		id: 'authors.works',
		args: { authorId: 'OL23919A', limit: 1 },
		path: '/authors/OL23919A/works.json?limit=1',
		reply: works,
		result: works,
	},
	{
		id: 'subjects.get',
		args: { subject: 'love', limit: 1 },
		path: '/subjects/love.json?limit=1',
		reply: subject,
		result: subject,
	},
];
function request(id: OpenLibraryOperation, input: object) {
	const [group, method] = id.split('.');
	const methods = api as unknown as Record<
		string,
		Record<string, (input: object) => Promise<unknown>>
	>;
	return methods[group!]![method!]!(input);
}
function mock() {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected request'));
}
afterEach(() => jest.restoreAllMocks());

it('exercises every operation, accepts every documented example and exposes no provider credentials', () => {
	const names = Object.keys(openlibraryEndpointSchemas).sort();
	expect(cases.map((c) => c.id).sort()).toEqual(names);
	expect(plugin.authConfig).toBeUndefined();
	expect(plugin.keyBuilder).toBeUndefined();
	const docs = require('./plugin-docs.yaml') as {
		apiExamples: Record<OpenLibraryOperation, { args: object }>;
	};
	expect(Object.keys(docs.apiExamples).sort()).toEqual(names);
	for (const id of names as OpenLibraryOperation[])
		expect(
			openlibraryEndpointSchemas[id].input.safeParse(docs.apiExamples[id].args)
				.success,
		).toBe(true);
});

it.each(cases)(
	'$id sends the expected public request and validates the reply',
	async (c) => {
		const response =
			typeof c.reply === 'string'
				? new Response(c.reply)
				: Response.json(c.reply);
		const fetcher = mock().mockResolvedValueOnce(response);
		await expect(request(c.id, c.args)).resolves.toEqual(c.result);
		expect(fetcher).toHaveBeenCalledTimes(1);
		const [url, init] = fetcher.mock.calls[0]!;
		expect(url).toBe('https://openlibrary.org' + c.path);
		expect(init).toMatchObject({
			method: 'GET',
			credentials: 'omit',
			redirect: 'manual',
		});
		expect(init?.body).toBeUndefined();
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBeNull();
		expect(headers.get('User-Agent')).toContain('Corsair-OpenLibrary');

		expect(headers.get('User-Agent')).toContain('mailto:team@corsair.dev');
		expect(plugin.endpointMeta?.[c.id]?.riskLevel).toBe('read');
	},
);
it.each(cases)('$id rejects a malformed success envelope', async (c) => {
	mock().mockResolvedValueOnce(Response.json({ errors: ['private data'] }));
	await expect(request(c.id, c.args)).rejects.toThrow(/Unexpected|Invalid/);
});
it.each([
	['works.get', { workId: 'OL35M' }],
	['works.search', {}],
	['authors.get', { authorId: '../authors' }],
	['authors.search', { query: '  ' }],
	['authors.works', { authorId: 'OL23919A', offset: -1 }],
	['subjects.get', { subject: '..' }],
	['editions.byIsbn', { isbn: '9780140328722' }],
	['editions.byIsbn', { isbn: '0140328720' }],
] as const)('rejects invalid %s input before transport', async (id, args) => {
	const fetcher = mock();
	await expect(request(id, args)).rejects.toThrow();
	expect(fetcher).not.toHaveBeenCalled();
});
it.each([302, 404, 429, 503])(
	'preserves %i and retry information and hides raw response text',
	async (status) => {
		const fetcher = mock().mockResolvedValueOnce(
			new Response('secret response', {
				status,
				statusText: 'secret',
				headers: { 'Retry-After': '4', location: 'https://example.org' },
			}),
		);
		const error = await request(cases[0]!.id, cases[0]!.args).catch(
			(e: unknown) => e,
		);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 4000 });
		expect(JSON.stringify(error) + String(error)).not.toMatch(
			/secret|OL45804W/,
		);
		expect(fetcher).toHaveBeenCalledTimes(1);
	},
);

it('hides contents of network errors and invalid responses', async () => {
	const first = () => request(cases[0]!.id, cases[0]!.args);
	mock()
		.mockRejectedValueOnce(new Error('private input'))
		.mockResolvedValueOnce(new Response('private body'))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(first()).rejects.toThrow('Could not reach');
	await expect(first()).rejects.toThrow('Invalid');
	await expect(first()).rejects.toThrow('Missing');
});

it('resolves a valid ISBN-10 to a single canonical edition path', async () => {
	const fetcher = mock()
		.mockResolvedValueOnce(
			new Response(null, {
				status: 302,
				headers: { location: '/books/OL7353617M.json' },
			}),
		)
		.mockResolvedValueOnce(Response.json(edition));
	await expect(api.editions.byIsbn({ isbn: '0-14-032872-6' })).resolves.toEqual(
		edition,
	);
	expect(fetcher.mock.calls.map(([url]) => url)).toEqual([
		'https://openlibrary.org/isbn/0140328726.json',
		'https://openlibrary.org/books/OL7353617M.json',
	]);
});
it.each([
	'https://example.org/books/OL7353617M.json',
	'http://openlibrary.org/books/OL7353617M.json',
	'/books/OL7353617M.json?x=1',
	'/authors/OL23919A.json',
	'//attacker.example/books/OL7353617M.json',
])('blocks an ISBN redirect to %s', async (location) => {
	const fetcher = mock().mockResolvedValueOnce(
		new Response(null, { status: 302, headers: { location } }),
	);
	await expect(
		api.editions.byIsbn({ isbn: '9780140328721' }),
	).rejects.toMatchObject({ status: 302 });
	expect(fetcher).toHaveBeenCalledTimes(1);
});
it('accepts the documented num_found variant and protects query delimiters', async () => {
	const f = mock().mockResolvedValueOnce(
		Response.json({ num_found: 0, start: 0, docs: [] }),
	);
	const result = await api.works.search({ query: 'a&sort=new', offset: 0 });
	expect(result.docs).toEqual([]);
	expect(f.mock.calls[0]?.[0]).toBe(
		'https://openlibrary.org/search.json?q=a%26sort%3Dnew&offset=0',
	);
});
