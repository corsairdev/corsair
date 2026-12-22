// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { OpenLibraryOperation } from './index';
import { openlibrary, openlibraryEndpointSchemas } from './index';

const plugin = openlibrary({
	key: 'mock-access',
	apiSecret: 'mock-secret',
	errorHandlers: {
		SERVER_ERROR: {
			match: (_, ctx) => writes.some((c) => c.id === ctx.operation),
			handler: async () => ({ maxRetries: 1 }),
		},
	},
});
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
	{
		id: 'works.trending',
		args: { period: 'daily', limit: 1 },
		path: '/trending/daily.json?limit=1',
		reply: {
			works: [{ key: '/works/OL45804W', title: 'Fantastic Mr Fox' }],
			days: 1,
		},
		result: {
			works: [{ key: '/works/OL45804W', title: 'Fantastic Mr Fox' }],
			days: 1,
		},
	},
	{
		id: 'subjects.search',
		args: { query: 'love', limit: 1 },
		path: '/search/subjects.json?q=love&limit=1',
		reply: {
			numFound: 1,
			start: 0,
			docs: [{ key: '/subjects/love', name: 'Love', work_count: 12 }],
		},
		result: {
			numFound: 1,
			start: 0,
			docs: [{ key: '/subjects/love', name: 'Love', work_count: 12 }],
		},
	},
	{
		id: 'editions.search',
		args: { query: 'fox', limit: 1 },
		path: '/search/editions.json?q=fox&limit=1',
		reply: {
			numFound: 1,
			start: 0,
			docs: [
				{
					key: '/books/OL7353617M',
					title: 'Fantastic Mr. Fox',
					work_key: ['OL45804W'],
				},
			],
		},
		result: {
			numFound: 1,
			start: 0,
			docs: [
				{
					key: '/books/OL7353617M',
					title: 'Fantastic Mr. Fox',
					work_key: ['OL45804W'],
				},
			],
		},
	},
	{
		id: 'lists.search',
		args: { query: 'book', limit: 1 },
		path: '/search/lists.json?q=book&limit=1',
		reply: {
			start: 0,
			docs: [
				{
					url: '/people/george08/lists/OL97L',
					full_url: '/people/george08/lists/OL97L/Time_Travel',
					name: 'Time Travel',
					seed_count: 5,
					edition_count: 838,
					last_update: '2010-12-17T18:27:14.781336',
				},
			],
		},
		result: {
			start: 0,
			docs: [
				{
					url: '/people/george08/lists/OL97L',
					full_url: '/people/george08/lists/OL97L/Time_Travel',
					name: 'Time Travel',
					seed_count: 5,
					edition_count: 838,
					last_update: '2010-12-17T18:27:14.781336',
				},
			],
		},
	},
	{
		id: 'lists.byUser',
		args: { username: 'george08', limit: 1 },
		path: '/people/george08/lists.json?limit=1',
		reply: {
			size: 1,
			entries: [
				{
					url: '/people/george08/lists/OL97L',
					full_url: '/people/george08/lists/OL97L/Time_Travel',
					name: 'Time Travel',
					seed_count: 5,
					edition_count: 838,
					last_update: '2010-12-17T18:27:14.781336',
				},
			],
		},
		result: {
			size: 1,
			entries: [
				{
					url: '/people/george08/lists/OL97L',
					full_url: '/people/george08/lists/OL97L/Time_Travel',
					name: 'Time Travel',
					seed_count: 5,
					edition_count: 838,
					last_update: '2010-12-17T18:27:14.781336',
				},
			],
		},
	},
	{
		id: 'lists.containing',
		args: { seed: '/works/OL45804W', limit: 1 },
		path: '/works/OL45804W/lists.json?limit=1',
		reply: {
			size: 1,
			entries: [
				{
					url: '/people/george08/lists/OL97L',
					full_url: '/people/george08/lists/OL97L/Time_Travel',
					name: 'Time Travel',
					seed_count: 5,
					edition_count: 838,
					last_update: '2010-12-17T18:27:14.781336',
				},
			],
		},
		result: {
			size: 1,
			entries: [
				{
					url: '/people/george08/lists/OL97L',
					full_url: '/people/george08/lists/OL97L/Time_Travel',
					name: 'Time Travel',
					seed_count: 5,
					edition_count: 838,
					last_update: '2010-12-17T18:27:14.781336',
				},
			],
		},
	},
	{
		id: 'lists.get',
		args: { username: 'george08', listId: 'OL97L' },
		path: '/people/george08/lists/OL97L.json',
		reply: {
			name: 'Time Travel',
			links: { self: '/people/george08/lists/OL97L' },
			seed_count: 5,
			meta: { revision: 5, created: '2010-12-17T18:50:35.064318' },
		},
		result: {
			name: 'Time Travel',
			links: { self: '/people/george08/lists/OL97L' },
			seed_count: 5,
			meta: { revision: 5, created: '2010-12-17T18:50:35.064318' },
		},
	},
	{
		id: 'lists.seeds',
		args: { username: 'george08', listId: 'OL97L' },
		path: '/people/george08/lists/OL97L/seeds.json',
		reply: {
			size: 5,
			entries: [
				{
					url: '/books/OL24331810M',
					type: 'edition',
					title: 'The Time Machine',
					work_count: 1,
					edition_count: 1,
				},
			],
		},
		result: {
			size: 5,
			entries: [
				{
					url: '/books/OL24331810M',
					type: 'edition',
					title: 'The Time Machine',
					work_count: 1,
					edition_count: 1,
				},
			],
		},
	},
	{
		id: 'lists.editions',
		args: { username: 'george08', listId: 'OL97L', limit: 1 },
		path: '/people/george08/lists/OL97L/editions.json?limit=1',
		reply: {
			size: 838,
			entries: [
				{
					key: '/books/OL24331810M',
					title: 'The Time Machine',
					publish_date: '1895',
					number_of_pages: 216,
				},
			],
		},
		result: {
			size: 838,
			entries: [
				{
					key: '/books/OL24331810M',
					title: 'The Time Machine',
					publish_date: '1895',
					number_of_pages: 216,
				},
			],
		},
	},
	{
		id: 'lists.subjects',
		args: { username: 'george08', listId: 'OL97L', limit: 1 },
		path: '/people/george08/lists/OL97L/subjects.json?limit=1',
		reply: {
			subjects: [
				{ name: 'Time travel', url: '/subjects/time_travel', count: 2 },
			],
			people: [],
			times: [],
			places: [],
		},
		result: {
			subjects: [
				{ name: 'Time travel', url: '/subjects/time_travel', count: 2 },
			],
			people: [],
			times: [],
			places: [],
		},
	},
	{
		id: 'readingLog.get',
		args: { username: 'mekBot', shelf: 'want-to-read', limit: 1 },
		path: '/people/mekBot/books/want-to-read.json?limit=1',
		reply: {
			page: 1,
			numFound: 1,
			reading_log_entries: [
				{
					work: { key: '/works/OL45804W', title: 'Fantastic Mr. Fox' },
					logged_date: null,
				},
			],
		},
		result: {
			page: 1,
			numFound: 1,
			reading_log_entries: [
				{
					work: { key: '/works/OL45804W', title: 'Fantastic Mr. Fox' },
					logged_date: null,
				},
			],
		},
	},
	{
		id: 'changes.recent',
		args: { limit: 1 },
		path: '/recentchanges.json?limit=1',
		reply: [
			{
				id: '123',
				kind: 'merge-authors',
				timestamp: '2010-08-31T19:54:34.604493',
				changes: [{ key: '/authors/OL23919A', revision: 2 }],
			},
		],
		result: [
			{
				id: '123',
				kind: 'merge-authors',
				timestamp: '2010-08-31T19:54:34.604493',
				changes: [{ key: '/authors/OL23919A', revision: 2 }],
			},
		],
	},
];
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function request(id: OpenLibraryOperation, input: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(input);
}
function mock() {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected request'));
}
const writes = [
	{
		id: 'lists.create',
		suffix: '',
		payload: { name: 'Time Travel', seeds: ['/works/OL45804W'] },
		reply: { key: '/people/sample_reader/lists/OL97L', revision: 1 },
	},
	{
		id: 'lists.updateSeeds',
		suffix: '/OL97L/seeds',
		payload: { add: ['/works/OL45804W'], remove: ['/books/OL7353617M'] },
		reply: { key: '/people/sample_reader/lists/OL97L', revision: 2 },
	},
	{
		id: 'lists.delete',
		suffix: '/OL97L/delete',
		payload: {},
		reply: { status: 'ok' },
	},
] as const;
const session =
	'session=/people/sample_reader%2C2026-01-01T00%3A00%3A00%2Csample%24fixture';
function loggedIn(value = session) {
	const headers = new Headers();
	headers.append('set-cookie', 's3=do-not-forward; HttpOnly');
	headers.append('set-cookie', value + '; Path=/; HttpOnly; Secure');
	return new Response(null, { headers });
}
afterEach(() => jest.restoreAllMocks());

it('exercises every operation, accepts every documented example and exposes no provider credentials', () => {
	const names = Object.keys(openlibraryEndpointSchemas).sort();
	expect(
		[...cases, ...writes, { id: 'account.check' }].map((c) => c.id).sort(),
	).toEqual(names);
	expect(plugin.authConfig?.api_key.account).toEqual(['api_secret']);
	expect(plugin.keyBuilder).toBeDefined();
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
		expect(headers.get('Cookie')).toBeNull();
		expect(headers.get('User-Agent')).toContain('Corsair-OpenLibrary');

		expect(headers.get('User-Agent')).toContain('mailto:team@corsair.dev');
		expect(plugin.endpointMeta?.[c.id]?.riskLevel).toBe('read');
	},
);
it.each(cases)('$id rejects a malformed success envelope', async (c) => {
	mock().mockResolvedValueOnce(Response.json({ errors: ['private data'] }));
	await expect(request(c.id, c.args)).rejects.toThrow(/Unexpected|Invalid/);
});
it.each(writes)(
	'$id exchanges keys once, sends only the session to the owner path and strips unrelated fields',
	async (c) => {
		const f = mock()
			.mockResolvedValueOnce(loggedIn())
			.mockResolvedValueOnce(Response.json({ ...c.reply, token: 'omitted' }));
		const args = {
			username: 'sample_reader',
			...(c.suffix ? { listId: 'OL97L' } : {}),
			...c.payload,
		};
		await expect(request(c.id, args)).resolves.toEqual(c.reply);
		expect(plugin.endpointMeta?.[c.id]?.riskLevel).toBe('destructive');
		expect(f).toHaveBeenCalledTimes(2);
		const [[login, first], [url, second]] = f.mock.calls as [
			Parameters<typeof fetch>,
			Parameters<typeof fetch>,
		];
		expect(login).toBe('https://openlibrary.org/account/login.json');
		expect(first).toMatchObject({
			method: 'POST',
			redirect: 'manual',
			credentials: 'omit',
			body: JSON.stringify({ access: 'mock-access', secret: 'mock-secret' }),
		});
		expect(new Headers(first?.headers).get('Cookie')).toBeNull();
		expect(url).toBe(
			'https://openlibrary.org/people/sample_reader/lists' + c.suffix + '.json',
		);
		expect(second).toMatchObject({
			method: 'POST',
			redirect: 'manual',
			credentials: 'omit',
			body: JSON.stringify(c.payload),
		});
		expect(new Headers(second?.headers).get('Cookie')).toBe(session);
		expect(new Headers(second?.headers).get('Content-Type')).toBe(
			'application/json',
		);
		expect(JSON.stringify(second)).not.toMatch(
			/mock-access|mock-secret|do-not-forward/,
		);
	},
);
it.each(writes)(
	'$id neither retries nor discloses the session, secrets or provider messages',
	async (c) => {
		const f = mock()
			.mockResolvedValueOnce(loggedIn())
			.mockResolvedValueOnce(
				new Response('private', {
					status: 503,
					headers: { 'Retry-After': '5' },
				}),
			);
		const error = await request(c.id, {
			username: 'sample_reader',
			...(c.suffix ? { listId: 'OL97L' } : {}),
			...c.payload,
		}).catch((e: unknown) => e);
		expect(error).toMatchObject({
			status: 503,
			retryAfter: 5000,
			request: { method: 'POST' },
		});
		expect(JSON.stringify(error) + String(error)).not.toMatch(
			/private|sample_reader|mock-access|mock-secret|session/,
		);
		expect(f).toHaveBeenCalledTimes(2);
	},
);
it('account.check returns only the username even for a quoted server cookie', async () => {
	const f = mock().mockResolvedValueOnce(
		loggedIn(
			'session="/people/sample_reader\\0542026-01-01T00:00:00\\054sample$fixture"',
		),
	);
	await expect(api.account.check({})).resolves.toEqual({
		username: 'sample_reader',
	});
	expect(f).toHaveBeenCalledTimes(1);
});
it.each(writes)(
	'$id rejects invalid success data and never replays a write',
	async (c) => {
		const f = mock()
			.mockResolvedValueOnce(loggedIn())
			.mockResolvedValueOnce(
				Response.json({ key: '/people/other/lists/OL97L', token: 'private' }),
			);
		await expect(
			request(c.id, {
				username: 'sample_reader',
				...(c.suffix ? { listId: 'OL97L' } : {}),
				...c.payload,
			}),
		).rejects.toThrow('Unexpected Open Library list key');
		expect(f).toHaveBeenCalledTimes(2);
	},
);
it('handles documented legacy creation and seed acknowledgements without following links', async () => {
	const f = mock()
		.mockResolvedValueOnce(loggedIn())
		.mockResolvedValueOnce(
			new Response(null, {
				status: 201,
				headers: { location: '/people/sample_reader/lists/OL97L' },
			}),
		)
		.mockResolvedValueOnce(loggedIn())
		.mockResolvedValueOnce(Response.json({ ok: 'true' }));
	await expect(
		api.lists.create({ username: 'sample_reader', name: 'Books' }),
	).resolves.toEqual({ key: '/people/sample_reader/lists/OL97L' });
	await expect(
		api.lists.updateSeeds({
			username: 'sample_reader',
			listId: 'OL97L',
			add: ['/books/OL7353617M'],
		}),
	).resolves.toEqual({ ok: 'true' });
	expect(f).toHaveBeenCalledTimes(4);
});
it('normalizes search ISBNs and restricts recent edits to record metadata', async () => {
	const edit = {
		id: '123',
		kind: 'edit-book',
		timestamp: '2010-08-31T19:54:34Z',
		changes: [{ key: '/works/OL1W', revision: 1 }],
	};
	const f = mock()
		.mockResolvedValueOnce(Response.json(results))
		.mockResolvedValueOnce(
			Response.json([
				{
					...edit,
					ip: 'omitted',
					comment: 'omitted',
					data: { token: 'omitted' },
				},
			]),
		);
	await api.works.search({ isbn: '978-0-14-032872-1' });
	await expect(
		api.changes.recent({ date: '2010-08-31', kind: 'edit-book', offset: 3 }),
	).resolves.toEqual([edit]);
	expect(f.mock.calls.map(([url]) => url)).toEqual([
		'https://openlibrary.org/search.json?isbn=9780140328721',
		'https://openlibrary.org/recentchanges/2010/08/31/edit-book.json?offset=3',
	]);
});
it('rejects missing, malformed or cross-account sessions before any list write', async () => {
	const f = mock()
		.mockResolvedValueOnce(loggedIn('session=%XX'))
		.mockResolvedValueOnce(loggedIn())
		.mockResolvedValueOnce(
			new Response(null, {
				status: 302,
				headers: { location: 'https://example.org' },
			}),
		);
	const post = () => api.lists.create({ username: 'other', name: 'Books' });
	await expect(post()).rejects.toThrow(/Invalid Open Library session/);
	await expect(post()).rejects.toThrow(/does not match/);
	await expect(post()).rejects.toMatchObject({ status: 302 });
	expect(
		f.mock.calls.every(
			([url]) => url === 'https://openlibrary.org/account/login.json',
		),
	).toBe(true);
	expect(f).toHaveBeenCalledTimes(3);
});
it('sends a one-based reading log page and a trimmed query', async () => {
	const reply = {
		page: 2,
		numFound: 2,
		reading_log_entries: [
			{ work: { key: '/works/OL1W', title: null, edition_key: null } },
		],
	};
	const f = mock().mockResolvedValueOnce(Response.json(reply));
	await expect(
		api.readingLog.get({
			username: 'mekBot',
			shelf: 'want-to-read',
			query: ' fox ',
			page: 2,
			limit: 1,
		}),
	).resolves.toEqual(reply);
	expect(f.mock.calls[0]?.[0]).toBe(
		'https://openlibrary.org/people/mekBot/books/want-to-read.json?q=fox&limit=1&page=2',
	);
});
it.each([
	{ query: ' ab  ' },
	{ query: 'x'.repeat(101) },
	{ page: 0 },
	{ offset: 1 },
])('rejects invalid reading log parameters %p', async (params) => {
	const f = mock();
	await expect(
		api.readingLog.get({
			username: 'mekBot',
			shelf: 'want-to-read',
			...params,
		}),
	).rejects.toThrow();
	expect(f).not.toHaveBeenCalled();
});

it('validates owner and catalog paths, disjoint seed sets, dates and credentials before login', async () => {
	const f = mock();
	const target = { username: 'sample_reader', listId: 'OL97L' };
	await expect(api.lists.updateSeeds(target)).rejects.toThrow();
	for (const add of [
		'/subjects/science,fiction',
		'/subjects/science__fiction',
	]) {
		await expect(
			api.lists.updateSeeds({
				...target,
				add: [add],
				remove: ['/subjects/science_fiction'],
			}),
		).rejects.toThrow();
	}
	expect(
		openlibraryEndpointSchemas['lists.updateSeeds'].input.safeParse({
			...target,
			add: ['/subjects/science fiction'],
			remove: ['/subjects/science_fiction'],
		}).success,
	).toBe(true);
	await expect(
		api.lists.updateSeeds({
			...target,
			add: ['/works/OL1W'],
			remove: ['/works/OL1W'],
		}),
	).rejects.toThrow();
	await expect(
		api.lists.delete({ ...target, username: '..' }),
	).rejects.toThrow();
	await expect(
		api.lists.containing({ seed: '/subjects/../account' }),
	).rejects.toThrow();
	await expect(api.changes.recent({ date: '2026-02-30' })).rejects.toThrow();
	const anon = createCorsair({ plugins: [openlibrary()] }).openlibrary.api;
	await expect(anon.lists.delete(target)).rejects.toThrow();
	expect(f).not.toHaveBeenCalled();
});
it('never pairs a stored access key with a default secret', async () => {
	const builder = plugin.keyBuilder!;
	type Ctx = Parameters<typeof builder>[0];
	const resolved = (overrides: object) =>
		builder(
			{
				// The key builder only reads the credential getters below. The test omits the
				// account manager's persistence methods because it has no backing database.
				options: plugin.options,
				authType: 'api_key',
				tenantId: 'default',
				hasExplicitAccount: false,
				meteredOperationId: 'lists.create',
				keys: {
					get_api_key: async () => 'stored',
					get_api_secret: async () => null,
				},
				...overrides,
			} as Ctx,
			'endpoint',
		);
	await expect(resolved({})).resolves.toBe(
		JSON.stringify({ access: 'stored', secret: null }),
	);
	for (const args of [
		{ tenantId: 'other' },
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: undefined },
	])
		await expect(resolved(args)).resolves.not.toContain('mock-secret');
	await expect(resolved({ meteredOperationId: 'lists.get' })).resolves.toBe('');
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
