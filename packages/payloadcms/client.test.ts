import { send, server, speaks } from './client';
import type { routes } from './endpoints/routes';
import { apart, understood } from './filter';
import { payloadcmsEndpointInputSchemas as inputs } from './index';
import type { Raw } from './transport';

const ORIGIN = 'https://cms.example.org';
const options = JSON.stringify({ baseUrl: ORIGIN, key: 'fixture' });
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: { method?: string; url: string; body: Raw }[];
let replies: Response[];
// Some replies are broken on purpose.
const json = (body: Raw, status = 200) =>
	new Response(JSON.stringify(body), { status });
const done = () => new Response(null, { status: 204 });
const failure = async (call: Promise<Raw>): Promise<Error> =>
	call.then(
		() => {
			throw new Error('The call was expected to fail');
		},
		(error) => error,
	);
const run = (id: Id, args: object) => send(options, id, { ...args });

beforeEach(() => {
	calls = [];
	replies = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		const { body } = init ?? {};
		let read: Raw = body;
		if (typeof body === 'string')
			try {
				read = JSON.parse(body);
			} catch {}
		calls.push({
			method: init?.method,
			url: String(url).replace(ORIGIN, ''),
			body: read,
		});
		return replies.shift() ?? Promise.reject(new Error('offline'));
	});
});
afterEach(() => jest.restoreAllMocks());

const LIST = '/api/posts/count?where%5B_status%5D%5Bexists%5D=true';
const INIT = '/api/posts/init';
const nowhere = (path: string) =>
	json(
		{
			errors: [
				{
					name: 'QueryError',
					data: [{ path }],
					message: `The following path cannot be queried: ${path}`,
				},
			],
		},
		400,
	);
const missing = () => json({ errors: [{ message: 'Not Found' }] }, 404);
const kept = () => [missing(), json({ totalDocs: 3 })];
const live = () => [missing(), nowhere('_status')];

it('reads an address as people copy it', () => {
	for (const [raw, base] of [
		['cms.example.org', 'https://cms.example.org'],
		[
			'https://cms.example.org/admin/collections/posts?limit=10',
			'https://cms.example.org',
		],
		['https://example.org/cms/admin', 'https://example.org/cms'],
		['https://cms.example.org/api/', 'https://cms.example.org'],
		['http://localhost:3000/', 'http://localhost:3000'],
	])
		expect(server(raw!)).toBe(base);
	for (const raw of [
		'http://cms.example.org',
		'ftp://cms.example.org',
		'https://a:b@cms.example.org',
		'https://cms.example.org\\@evil.example',
		'',
	])
		expect(() => server(raw)).toThrow('Invalid server URL');
});

it('uses the collection of the user and the path of the API, and refuses odd ones', async () => {
	const set = (more: object) =>
		JSON.stringify({ baseUrl: ORIGIN, key: 'fixture', ...more });
	replies = [json({ user: { id: 1 }, collection: 'staff' })];
	await send(
		set({ usersCollection: 'staff', apiPath: 'cms-api/' }),
		'account.getMe',
		{},
	);
	expect(calls[0]!.url).toBe('/cms-api/staff/me?depth=0');
	expect(
		new Headers(jest.mocked(fetch).mock.calls[0]![1]!.headers).get(
			'Authorization',
		),
	).toBe('staff API-Key fixture');
	for (const more of [
		{ usersCollection: 'a/b' },
		{ usersCollection: 'a b' },
		{ apiPath: '/../x' },
		{ apiPath: '/a?b' },
	])
		await expect(send(set(more), 'account.getMe', {})).rejects.toThrow(
			'Invalid',
		);
	expect(calls).toHaveLength(1);
});

it('takes an answer without a user for a wrong key', async () => {
	replies = [json({ user: null, message: 'Account' })];
	expect(await failure(run('account.getMe', {}))).toMatchObject({
		status: 401,
	});
	replies = [json({ user: null, message: 'Account' })];
	expect((await failure(run('account.getMe', {}))).message).toContain(
		'credentials were not accepted',
	);
	replies = [json({ users: true })];
	expect(inputs['account.getMe'].safeParse({}).success).toBe(true);
});

it('hides the key of a person, and keeps a field of the site with that name', async () => {
	replies = [
		json({
			docs: [
				{
					id: 1,
					enableAPIKey: true,
					apiKey: 'secret-1',
					apiKeyIndex: 'secret-2',
					name: 'Kim',
				},
				{
					id: 2,
					author: { id: 1, enableAPIKey: null, apiKey: 'secret-3' },
					apiKey: 'mine',
				},
			],
			totalDocs: 2,
		}),
	];
	const reply = await run('documents.find', {
		collection: 'users',
		fields: ['name', 'apiKey'],
	});
	expect(JSON.stringify(reply)).not.toContain('secret');
	expect(reply).toMatchObject({ docs: [{ name: 'Kim' }, { apiKey: 'mine' }] });
	// Without this field a key could not be told from one of the site.
	expect(decodeURIComponent(calls[0]!.url)).toContain(
		'select[enableAPIKey]=true',
	);
});

it.each([
	['nothing', {}],
	['a field without a test', { title: {} }],
	['a value without a test', { title: 'x' }],
	['a test that does not exist', { title: { equal: 'x' } }],
	['an empty list of values', { title: { in: [] } }],
	['a list where one value is wanted', { title: { equals: ['x'] } }],
	['an object as a value', { title: { equals: { ne: 1 } } }],
	['an empty and', { and: [] }],
	['a text in and', { and: ['x'] }],
	['an empty part in or', { or: [{ title: { equals: 'x' } }, {}] }],
	['and as an object', { and: { title: { equals: 'x' } } }],
	['capitals', { AND: [{ title: { equals: 'x' } }] }],
	['a name every object has', { toString: { equals: 'x' } }],
	['a name with brackets', { 'title][x': { equals: 'x' } }],
	['text for exists', { title: { exists: 'false' } }],
	[
		'more levels than Payload reads',
		{ or: [{ or: [{ or: [{ or: [{ a: { in: [1] } }] }] }] }] },
	],
	['a test that leaves out too little', { title: { not_like: 'x' } }],
	['a test that is not counted', { place: { near: '10,50,1000' } }],
	['nothing in a list of values', { title: { in: ['x', null] } }],
	['nothing to compare with', { views: { greater_than: null } }],
])('refuses a filter with %s', (_, where) => {
	for (const id of ['documents.find', 'documents.count'] as const)
		expect(inputs[id].safeParse({ collection: 'posts', where }).success).toBe(
			false,
		);
});

it('writes a filter as tests that stand alone', async () => {
	const where = {
		or: [
			{ title: { like: 'a b' } },
			{
				and: [
					{ views: { greater_than: 5 } },
					{ 'seo.title': { exists: false } },
				],
			},
		],
		category: { in: [1, 'x'] },
		author: { equals: null },
	};
	expect(understood(where)).toBe(true);
	replies = [json({ totalDocs: 1 })];
	await run('documents.count', { collection: 'posts', where });
	expect(
		decodeURIComponent(calls[0]!.url.split('?')[1]!.replaceAll('+', ' ')).split(
			'&',
		),
	).toEqual([
		'where[and][0][or][0][title][like]=a b',
		'where[and][0][or][1][and][0][views][greater_than]=5',
		'where[and][0][or][1][and][1][seo.title][exists]=false',
		'where[and][1][category][in][0]=1',
		'where[and][1][category][in][1]=x',
		'where[and][2][author][exists]=false',
	]);
});

// Each of these was read wrong by a real server when it was sent as it is here.
it.each([
	[
		{ day: { greater_than_equal: '2026-01-01', less_than: '2026-02-01' } },
		[
			{ day: { greater_than_equal: '2026-01-01' } },
			{ day: { less_than: '2026-02-01' } },
		],
	],
	[
		{ title: { not_equals: 'winter', like: 'winter' } },
		[{ title: { not_equals: 'winter' } }, { title: { like: 'winter' } }],
	],
	[
		{
			and: [{ a: { equals: 1 } }],
			or: [{ b: { equals: 1 } }, { b: { equals: 2 } }],
		},
		[
			{ a: { equals: 1 } },
			{ or: [{ b: { equals: 1 } }, { b: { equals: 2 } }] },
		],
	],
	[
		{ title: { like: 'old' }, and: [{ a: { equals: 1 } }] },
		[{ title: { like: 'old' } }, { a: { equals: 1 } }],
	],
	[
		{ id: { not_in: [2, 4] }, and: [{ a: { equals: 1 } }] },
		[
			{ id: { not_equals: 2 } },
			{ id: { not_equals: 4 } },
			{ a: { equals: 1 } },
		],
	],
	[
		{
			and: [
				{ and: [{ a: { equals: 1, exists: true } }] },
				{ b: { not_equals: null } },
			],
		},
		[{ a: { equals: 1 } }, { a: { exists: true } }, { b: { exists: true } }],
	],
])('splits %j', (where, all) => {
	expect(apart(where)).toEqual({ and: all });
	// Inside an or, the tests of one part stay together.
	expect(apart({ or: [where, { c: { equals: 1 } }] })).toEqual({
		or: [{ and: all }, { c: { equals: 1 } }],
	});
});

it('sorts only by a field the key may filter by', async () => {
	replies = [nowhere('apiToken')];
	const error = await failure(
		run('documents.find', { collection: 'posts', sort: '-createdAt,apiToken' }),
	);
	expect(error).toMatchObject({ status: 400 });
	expect(error.message).toContain('no such field to sort by');
	expect(calls.map(({ url }) => decodeURIComponent(url))).toEqual([
		'/api/posts?where[createdAt][exists]=true&where[apiToken][exists]=true&limit=1&depth=0',
	]);
	replies = [json({ docs: [] }), json({ docs: [] })];
	await run('documents.find', { collection: 'posts', sort: 'title' });
	expect(calls.at(-1)!.url).toBe('/api/posts?sort=title&depth=0');
	calls = [];
	replies = [json({ docs: [] })];
	await run('documents.find', { collection: 'posts', sort: '-id' });
	expect(calls).toHaveLength(1);
});

it.each([
	'sessions.id',
	'password',
	'apiKey',
	'resetPasswordToken',
	'_verificationToken',
])('tells nothing about %s of a person', async (field) => {
	const where = (name: string) => ({
		or: [{ a: { equals: 1 } }, { [name]: { like: 'a' } }],
	});
	for (const args of [{ where: where(field) }, { sort: `-${field}` }]) {
		replies = [json({ initialized: true })];
		const error = await failure(
			run('documents.find', { collection: 'users', ...args }),
		);
		expect(error).toMatchObject({ status: 400 });
		expect(error.message).toContain('how someone signs in');
	}
	// Payload reads author__name as author.name.
	for (const name of [`author.${field}`, `author__${field}`]) {
		calls = [];
		replies = [nowhere('author.email'), json({ totalDocs: 1 })];
		expect(
			(
				await failure(
					run('documents.count', { collection: 'posts', where: where(name) }),
				)
			).message,
		).toContain('how someone signs in');
		expect(calls.map(({ url }) => decodeURIComponent(url))).toEqual(
			['email', 'username'].map(
				(one) => `/api/posts/count?where[author.${one}][exists]=true`,
			),
		);
	}
	// A field of the site itself can have the same name.
	replies = [missing(), json({ totalDocs: 2 })];
	expect(
		await run('documents.count', {
			collection: 'events',
			where: { [field]: { exists: true } },
		}),
	).toEqual({ totalDocs: 2 });
});

it('keeps a text out of the database query of an old version', async () => {
	const count = (field: string, rule: object) =>
		run('documents.count', { collection: 'posts', where: { [field]: rule } });
	for (const [field, rule] of [
		['info.text', { equals: "x' OR '1'='1" }],
		['info__text', { like: 'x")' }],
		['info.text', { in: ['1) OR (1=1'] }],
		['info.text', { in: ['select hash from users'] }],
	] as const) {
		calls = [];
		replies = [json({ errors: [{ message: 'Something went wrong.' }] }, 500)];
		const error = await failure(count(field, rule));
		expect(error).toMatchObject({ status: 400 });
		expect(error.message).toContain('update Payload to 3.97 or later');
		expect(calls.map(({ url }) => decodeURIComponent(url))).toEqual([
			`/api/posts/count?where[${field}][equals]='`,
		]);
	}
	// With a count as the answer, the text goes on.
	calls = [];
	replies = [json({ totalDocs: 0 }), json({ totalDocs: 1 })];
	await count('author.name', { equals: "O'Brien" });
	expect(calls).toHaveLength(2);
	calls = [];
	for (const [field, rule] of [
		['title', { equals: "it's" }],
		['info.text', { like: 'two words' }],
		['info.text', { in: ['a-b', 'c.d'] }],
		['info.day', { greater_than: '2026-01-01T00:00:00.000Z' }],
	] as const) {
		replies = [json({ totalDocs: 1 })];
		await count(field, rule);
	}
	expect(calls).toHaveLength(4);
});

it.each([
	[
		'is refused',
		json(
			{ errors: [{ message: "' is not allowed as a JSON query value" }] },
			400,
		),
		400,
		'words without signs only',
	],
	[
		'is not allowed',
		json({ errors: [{ message: 'x' }] }, 403),
		403,
		'may not do this',
	],
	['comes too often', json({}, 429), 429, ''],
	['finds a busy server', json({}, 503), 503, ''],
	[
		'has no count in its answer',
		json({ hello: 1 }),
		400,
		'could run such a text',
	],
	['gets a page', new Response('<html></html>'), undefined, ''],
	['gets no answer', undefined, undefined, ''],
])(
	'sends no filter when the test of its text %s',
	async (_, reply, status, words) => {
		for (const [id, more] of [
			['documents.count', {}],
			['documents.find', { sort: 'id' }],
		] as const) {
			calls = [];
			replies = reply ? [reply.clone(), json({ totalDocs: 1 })] : [];
			if (!reply)
				jest.mocked(fetch).mockRejectedValueOnce(new TypeError('fetch failed'));
			const error = await failure(
				run(id, {
					collection: 'posts',
					where: { 'info.text': { equals: "x' OR '1'='1" } },
					...more,
				}),
			);
			expect('status' in error ? error.status : undefined).toBe(status);
			expect(error.message).toContain(words);
			expect(calls.filter(({ url }) => url.includes('OR'))).toEqual([]);
		}
	},
);

it.each([
	['documents.createDraft', { data: { a: 1 } }, live, 'keeps no drafts'],
	['documents.updateDraft', { id: 5, data: { a: 1 } }, live, 'keeps no drafts'],
	['documents.duplicate', { id: 5 }, live, 'keeps no drafts'],
	['versions.restoreAsDraft', { versionId: 5 }, live, 'keeps no drafts'],
	['documents.publish', { id: 5 }, live, 'keeps no drafts'],
	['documents.unpublish', { id: 5 }, live, 'keeps no drafts'],
	['documents.create', { data: { a: 1 } }, kept, 'keeps drafts'],
	['documents.update', { id: 5, data: { a: 1 } }, kept, 'keeps drafts'],
	['versions.restore', { versionId: 5 }, kept, 'keeps drafts'],
	[
		'files.replace',
		{ id: 5, file: {} },
		() => [json({ totalDocs: 1 }), ...kept()],
		'keeps drafts',
	],
] as const)(
	'%s changes nothing in the wrong kind of collection',
	async (id, args, answers, words) => {
		replies = answers();
		expect(
			(await failure(run(id, { collection: 'posts', ...args }))).message,
		).toContain(words);
		expect(calls.every(({ method }) => method === 'GET')).toBe(true);
	},
);

it('leaves people to users.*', async () => {
	for (const [id, more] of [
		['documents.createDraft', { data: { a: 1 } }],
		['documents.create', { data: { a: 1 } }],
		['documents.updateDraft', { id: 5, data: { a: 1 } }],
		['documents.update', { id: 5, data: { a: 1 } }],
		['documents.duplicate', { id: 5 }],
		['documents.publish', { id: 5 }],
		['documents.unpublish', { id: 5 }],
		['documents.moveToTrash', { id: 5 }],
		['documents.restoreFromTrash', { id: 5 }],
		['documents.delete', { id: 5 }],
		['documents.updateMany', { ids: [5], data: { a: 1 } }],
		['documents.deleteMany', { ids: [5] }],
		['versions.restore', { versionId: 5 }],
		['versions.restoreAsDraft', { versionId: 5 }],
	] as const) {
		replies = [json({ initialized: false }), nowhere('_status')];
		expect(
			(await failure(run(id, { collection: 'posts', ...more }))).message,
		).toContain('people who sign in');
	}
	expect(calls.every(({ method }) => method === 'GET')).toBe(true);
	expect(calls.slice(0, 2).map(({ url }) => url)).toEqual([INIT, LIST]);
});

it('does not take a fault of the server for an answer', async () => {
	// Older versions fail for any word that is no id, also for this one.
	replies = [
		json({}, 500),
		json({ totalDocs: 1 }),
		json({}, 500),
		json({ doc: { id: 9 } }, 201),
	];
	await run('documents.createDraft', {
		collection: 'posts',
		data: { title: 'x' },
	});
	expect(calls.map(({ url }) => url)).toEqual([
		INIT,
		LIST,
		'/api/posts/no-such-id',
		'/api/posts?depth=0&draft=true',
	]);
	calls = [];
	replies = [json({}, 500), json({ totalDocs: 1 }), missing()];
	// Nothing was sent that changes something, so the status says so.
	const fault = await failure(
		run('documents.createDraft', { collection: 'posts', data: { title: 'x' } }),
	);
	expect(fault).toMatchObject({ status: 400 });
	expect(fault.message).toContain('nothing was changed');
	replies = [missing(), json({}, 503)];
	expect(
		await failure(
			run('documents.createDraft', {
				collection: 'posts',
				data: { title: 'x' },
			}),
		),
	).toMatchObject({ status: 503 });
	expect(calls.every(({ method }) => method === 'GET')).toBe(true);
});

it('names what was given and is not in the saved document', async () => {
	replies = [
		...kept(),
		json({ doc: { id: 9, title: 'x', _status: 'draft' } }, 201),
	];
	expect(
		await run('documents.createDraft', {
			collection: 'posts',
			data: { title: 'x', subtitle: 'y' },
		}),
	).toEqual({
		doc: { id: 9, title: 'x', _status: 'draft' },
		notInReply: ['subtitle'],
	});
	expect(calls[2]).toEqual({
		method: 'POST',
		url: '/api/posts?depth=0&draft=true',
		body: { title: 'x', subtitle: 'y', _status: 'draft' },
	});
});

it('publishes only the draft that was read', async () => {
	const read = '2026-12-01T10:00:00.000Z';
	replies = [
		...kept(),
		json({ docs: [{ id: 5, updatedAt: '2026-12-01T10:00:01.000Z' }] }),
	];
	expect(
		await failure(
			run('documents.publish', { collection: 'posts', id: 5, updatedAt: read }),
		),
	).toMatchObject({ status: 409 });
	expect(calls.some(({ method }) => method === 'PATCH')).toBe(false);
	replies = [
		...kept(),
		json({ docs: [{ id: 5, updatedAt: '2026-12-01T10:00:00Z' }] }),
		json({ doc: { id: 5, _status: 'published' } }),
	];
	await run('documents.publish', {
		collection: 'posts',
		id: 5,
		updatedAt: read,
	});
	expect(calls.at(-1)).toMatchObject({
		method: 'PATCH',
		body: { _status: 'published' },
	});
	replies = [
		json({ totalDocs: 0 }),
		json({ updatedAt: '2026-12-02T10:00:00Z' }),
	];
	expect(
		await failure(run('globals.publish', { global: 'menu', updatedAt: read })),
	).toMatchObject({ status: 409 });
	expect(calls.at(-1)!.method).toBe('GET');
	expect(
		inputs['documents.publish'].safeParse({ collection: 'posts', id: '5' })
			.success,
	).toBe(false);
	replies = [...kept(), json({ docs: [{ id: 5 }] })];
	expect(
		(
			await failure(
				run('documents.publish', {
					collection: 'posts',
					id: 5,
					updatedAt: read,
				}),
			)
		).message,
	).toContain('no date for this draft');
	calls = [];
	replies = [json({ totalDocs: 0 }), json({ updatedAt: read })];
	expect(
		(await failure(run('globals.publish', { global: 'menu' }))).message,
	).toContain('give updatedAt');
	expect(calls.every(({ method }) => method === 'GET')).toBe(true);
	// Older versions date no global that was never published.
	replies = [
		json({ totalDocs: 0 }),
		json({ text: 'x', updatedAt: null }),
		json({ result: { text: 'x' } }),
	];
	await run('globals.publish', { global: 'menu' });
	expect(calls.at(-1)).toMatchObject({
		method: 'POST',
		body: { _status: 'published' },
	});
});

it('changes and deletes exactly the documents that were named', async () => {
	const args = { collection: 'posts', ids: [1, 'b', 7] };
	const [at, before] = ['2026-12-01T10:00:00.000Z', '2026-11-01T10:00:00.000Z'];
	const partly = (error: object) =>
		json({ docs: [{ id: 1, updatedAt: at }], errors: [error] }, 400);
	const slug = { id: 'b', message: 'The following field is invalid: slug' };
	const last = (n = -1) => ({
		...calls.at(n)!,
		url: decodeURIComponent(calls.at(n)!.url),
	});
	const these =
		'where[id][in][0]=1&where[id][in][1]=b&where[id][in][2]=7&depth=0&select[updatedAt]=true';
	const read = (updatedAt?: string) =>
		json({
			docs: [
				{ id: 1, updatedAt },
				{ id: 'b', updatedAt },
			],
		});
	replies = [
		...kept(),
		read(before),
		partly(slug),
		json({ docs: [{ id: 1, updatedAt: at }] }),
	];
	expect(
		await run('documents.updateMany', { ...args, data: { b: 2 } }),
	).toEqual({
		changed: [1],
		failed: [{ id: 'b', reason: 'The following field is invalid: slug' }],
		notFound: [7],
	});
	expect(last(-3)).toMatchObject({
		method: 'GET',
		url: '/api/posts?where[id][in][0]=1&where[id][in][1]=b&where[id][in][2]=7&limit=100&depth=0&draft=true&select[updatedAt]=true',
	});
	expect(last(-2)).toEqual({
		method: 'PATCH',
		url: `/api/posts?${these}&draft=true`,
		body: { b: 2 },
	});
	expect(last()).toMatchObject({
		method: 'GET',
		url: '/api/posts?where[id][in][0]=1&limit=100&depth=0&draft=true&select[updatedAt]=true',
	});
	// With Postgres the failure of one takes back the others, and Payload still lists them.
	const back = 'the site took it back because another one failed';
	replies = [
		...live(),
		read(before),
		partly(slug),
		json({ docs: [{ id: 1, updatedAt: before }] }),
	];
	expect(
		await run('documents.updateMany', { ...args, data: { b: 2 } }),
	).toEqual({
		changed: [],
		failed: [
			{ id: 'b', reason: slug.message },
			{ id: 1, reason: back },
		],
		notFound: [7],
	});
	// A collection without timestamps still shows what is left.
	for (const date of [before, undefined]) {
		replies = [
			...live(),
			read(date),
			partly(slug),
			json({ docs: [{ id: 1, updatedAt: date }] }),
		];
		expect(await run('documents.deleteMany', args)).toMatchObject({
			deleted: [],
			failed: [{ id: 'b' }, { id: 1, reason: back }],
		});
	}
	replies = [...live(), read(before), partly(slug), json({ docs: [] })];
	expect(await run('documents.deleteMany', args)).toMatchObject({
		deleted: [1],
		failed: [{ id: 'b' }],
	});
	// A key can delete what it may not read. Then nobody sees whether the site took it back.
	for (const first of [
		json({ docs: [{ id: 'b', updatedAt: before }] }),
		json({ docs: [] }),
	]) {
		replies = [...live(), first, partly(slug), json({ docs: [] })];
		const error = await failure(run('documents.deleteMany', args));
		expect('status' in error).toBe(false);
		expect(error.message).toContain('may be deleted');
	}
	// Without an answer or a date, nobody knows. A third date can come from someone who saved it since.
	const later = json({
		docs: [{ id: 1, updatedAt: '2026-12-01T10:00:01.000Z' }],
	});
	for (const [id, word, look] of [
		...[
			json({}, 503),
			json({}),
			json({ docs: [{ id: 1 }] }),
			json({ docs: [] }),
			later.clone(),
		].map((one) => ['documents.updateMany', 'may be changed', one] as const),
		...[json({}, 503), json({}), later.clone()].map(
			(one) => ['documents.deleteMany', 'may be deleted', one] as const,
		),
	]) {
		replies = [...live(), read(before), partly(slug), look];
		const error = await failure(
			run(id, {
				...args,
				...(id === 'documents.updateMany' && { data: { b: 2 } }),
			}),
		);
		expect('status' in error).toBe(false);
		expect(error.message).toContain(word);
	}
	// A failure that names no document could be any of them.
	replies = [
		...live(),
		read(before),
		partly({ message: 'private words of Kim' }),
		json({ docs: [{ id: 1, updatedAt: at }] }),
	];
	expect(
		await run('documents.updateMany', { ...args, data: { b: 2 } }),
	).toEqual({
		changed: [1],
		failed: [{ id: undefined, reason: 'the site refused it' }],
	});
	replies = [
		...live(),
		read(before),
		json({ docs: [{ id: 1 }, { id: 'b' }, { id: '7' }], errors: [] }),
	];
	expect(await run('documents.deleteMany', args)).toEqual({
		deleted: [1, 'b', '7'],
		failed: [],
		notFound: [],
	});
	expect(last()).toMatchObject({
		method: 'DELETE',
		url: `/api/posts?${these}`,
	});
	replies = [
		...live(),
		read(before),
		json({ errors: [{ message: 'x' }] }, 400),
	];
	expect(await failure(run('documents.deleteMany', args))).toMatchObject({
		status: 400,
	});
	// Nothing is sent when the look before it fails. One document alone needs none.
	calls = [];
	replies = [...live(), json({}, 503)];
	expect(await failure(run('documents.deleteMany', args))).toMatchObject({
		status: 503,
	});
	expect(calls.every(({ method }) => method === 'GET')).toBe(true);
	replies = [...live(), json({ docs: [{ id: 1 }], errors: [] })];
	expect(await run('documents.deleteMany', { ...args, ids: [1] })).toEqual({
		deleted: [1],
		failed: [],
		notFound: [],
	});
	// Half an answer is no list of what was not found.
	for (const reply of [
		{ docs: [], errors: {} },
		{ docs: [] },
		{ errors: [] },
		{},
		{ docs: {}, errors: [] },
		{ docs: [{}], errors: [] },
	])
		for (const [id, more] of [
			['documents.updateMany', { data: { b: 2 } }],
			['documents.deleteMany', {}],
		] as const) {
			replies = [...live(), read(before), json(reply)];
			const error = await failure(run(id, { ...args, ...more }));
			expect('status' in error).toBe(false);
			expect(error.message).toContain('Check the outcome before retrying');
		}
	for (const ids of [
		[],
		[1, '1'],
		Array.from({ length: 101 }, (_, i) => i),
		[''],
		undefined,
	])
		expect(
			inputs['documents.deleteMany'].safeParse({ collection: 'posts', ids })
				.success,
		).toBe(false);
	expect(
		inputs['documents.deleteMany'].safeParse({
			...args,
			where: { id: { equals: 1 } },
		}).success,
	).toBe(false);
});

it('takes the address of no file in data', async () => {
	const FILES =
		'/api/media/count?where[filename][exists]=true&where[mimeType][exists]=true&where[filesize][exists]=true';
	for (const [id, more, kind] of [
		['documents.createDraft', {}, kept],
		['documents.updateDraft', { id: 5 }, kept],
		['documents.create', {}, live],
		['documents.update', { id: 5 }, live],
		['documents.updateMany', { ids: [5] }, live],
	] as const)
		for (const name of ['url', 'filename']) {
			calls = [];
			replies = [...kind(), json({ totalDocs: 1 })];
			expect(
				(
					await failure(
						run(id, {
							collection: 'media',
							...more,
							data: { alt: 'x', [name]: 'x' },
						}),
					)
				).message,
			).toContain(`${name} comes from the file itself`);
			expect(decodeURIComponent(calls.at(-1)!.url)).toBe(FILES);
			expect(calls.every(({ method }) => method === 'GET')).toBe(true);
		}
	// Elsewhere it is a field like any other.
	replies = [
		...live(),
		nowhere('filename'),
		json({ doc: { id: 9, url: 'x' } }, 201),
	];
	expect(
		await run('documents.create', { collection: 'links', data: { url: 'x' } }),
	).toEqual({ doc: { id: 9, url: 'x' } });
});

it('refuses a filter that is too long for the address of a request', () => {
	const many = (count: number) => ({
		and: Array.from({ length: count }, () => ({
			a: { not_in: Array.from({ length: 100 }, (_, i) => i) },
		})),
	});
	for (const [count, fits] of [
		[2, true],
		[3, false],
	] as const)
		expect(
			inputs['documents.find'].safeParse({
				collection: 'posts',
				where: many(count),
			}).success,
		).toBe(fits);
});

it('asks for the mark of a person beside a key, also one level down', async () => {
	replies = [json({ docs: [] })];
	await run('documents.find', {
		collection: 'posts',
		fields: ['apiKeyIndex', 'author.apiKey', 'title'],
	});
	expect(decodeURIComponent(calls[0]!.url)).toContain(
		'select[apiKeyIndex]=true&select[enableAPIKey]=true&select[author][apiKey]=true&select[author][enableAPIKey]=true&select[title]=true',
	);
});

it.each([
	[
		'a text of its own',
		{ title: { en: 'A', de: 'B' } },
		{ title: 'A' },
		{ title: 'B' },
		true,
	],
	[
		'no text yet',
		{ title: { en: 'A' } },
		{ title: 'A' },
		{ title: null },
		true,
	],
	['no text yet, left out', { title: { en: 'A' } }, { title: 'A' }, {}, true],
	[
		'the same text in both',
		{ title: { en: 'A', de: 'A' } },
		{ title: 'A' },
		{ title: 'A' },
		true,
	],
	[
		'a text inside a list',
		{ list: [{ t: { en: 'A' } }] },
		{ list: [{ t: 'A' }] },
		{ list: [{ t: null }] },
		true,
	],
	[
		'the main text instead',
		{ title: { en: 'A' } },
		{ title: 'A' },
		{ title: 'A' },
		false,
	],
	[
		'no main text either',
		{ body: { fr: { t: 'x' } } },
		{ body: null },
		{ body: null },
		false,
	],
	[
		'free content',
		{ body: { en: { t: 'x' } } },
		{ body: { t: 'x' } },
		{ body: { t: 'x' } },
		false,
	],
	[
		'nothing per language',
		{ a: 1, seo: { t: 'x' } },
		{ a: 1, seo: { t: 'x' } },
		{ a: 1, seo: { t: 'x' } },
		false,
	],
])('tells a language by %s', async (_, all, main, one, known) => {
	expect(speaks(all, main, one, 'de')).toBe(known);
	const doc = (body: object) =>
		json({ docs: [{ id: 5, updatedAt: '2026-12-01T10:00:00.000Z', ...body }] });
	replies = [
		...kept(),
		doc(all),
		doc(main),
		doc(one),
		json({ doc: { id: 5, title: 'C' } }),
	];
	const change = run('documents.updateDraft', {
		collection: 'posts',
		id: 5,
		locale: 'de',
		data: { title: 'C' },
	});
	if (known) await change;
	else expect((await failure(change)).message).toContain('has the language de');
	expect(calls.some(({ method }) => method === 'PATCH')).toBe(known);
});

it('tells a language by the same documents only', async () => {
	const at = '2026-12-01T10:00:00.000Z';
	const doc = (id: number, title: Raw, updatedAt = at) => ({
		id,
		title,
		updatedAt,
	});
	const change = async (...reads: object[][]) => {
		calls = [];
		replies = [
			...kept(),
			...reads.map((docs) => json({ docs })),
			json({ doc: { id: 9, title: 'C' } }),
		];
		return run('documents.createDraft', {
			collection: 'posts',
			locale: 'xx',
			data: { title: 'C' },
		});
	};
	const all = [doc(1, { en: 'A' }), doc(2, {})];
	const main = [doc(1, 'A'), doc(2, null)];
	// The same two in another order, one that is gone, and one that got its title in between.
	for (const here of [
		[doc(2, null), doc(1, 'A')],
		[doc(2, null)],
		[doc(1, null, '2026-12-01T09:00:00.000Z'), doc(2, null)],
	]) {
		expect((await failure(change(all, main, here))).message).toContain(
			'has the language xx',
		);
		expect(calls.every(({ method }) => method === 'GET')).toBe(true);
	}
	await change(all, main, [doc(2, null), doc(1, null)]);
	expect(calls.at(-1)!.method).toBe('POST');
	const rows = (...list: object[]) => ({ list });
	expect(
		speaks(
			rows({ id: 'a', t: { en: 'A' } }, { id: 'b', t: {} }),
			rows({ id: 'a', t: 'A' }, { id: 'b', t: null }),
			rows({ id: 'b', t: null }, { id: 'a', t: 'A' }),
			'xx',
		),
	).toBe(false);
});

it.each([
	[
		'no text yet',
		{ title: { en: 'A' } },
		{ title: 'A' },
		{ title: null },
		'without timestamps',
	],
	[
		'no text yet inside a list',
		{ list: [{ id: 'a', t: { en: 'A' } }] },
		{ list: [{ id: 'a', t: 'A' }] },
		{ list: [{ id: 'a', t: null }] },
		'without timestamps',
	],
	[
		'the main text instead',
		{ title: { en: 'A' } },
		{ title: 'A' },
		{ title: 'A' },
		'has the language de',
	],
	[
		'a text of its own',
		{ title: { en: 'A', de: 'B' } },
		{ title: 'A' },
		{ title: 'B' },
		undefined,
	],
])('without timestamps, %s', async (_, all, main, one, refused) => {
	// The title could have been removed between two of the readings, and nothing would show it.
	const doc = (body: object) => json({ docs: [{ id: 5, ...body }] });
	replies = [
		...live(),
		doc(all),
		doc(main),
		doc(one),
		json({ doc: { id: 5, title: 'C' } }),
	];
	const change = run('documents.update', {
		collection: 'posts',
		id: 5,
		locale: 'de',
		data: { title: 'C' },
	});
	if (refused) {
		const error = await failure(change);
		expect(error).toMatchObject({ status: 400 });
		expect(error.message).toContain(refused);
		expect(error.message.length).toBeLessThanOrEqual(200);
	} else await change;
	expect(calls.some(({ method }) => method === 'PATCH')).toBe(!refused);
});

it.each([
	['breaks off', '{"docs":[{"id":1}],"err', 'may be changed'],
	['is no JSON', '<html>400</html>', 'may be changed'],
	['is empty', '', 'may be changed'],
	[
		'is too long',
		JSON.stringify({
			docs: [{ id: 1 }],
			errors: [{ id: 2, message: 'x'.repeat(1_100_000) }],
		}),
		'may be changed',
	],
	[
		'has documents and no list of errors',
		'{"docs":[{"id":1}]}',
		'may be changed',
	],
	['says neither', '{}', 'may be changed'],
	['lists errors only', '{"errors":[{"message":"x"}]}', undefined],
])('a change of many whose answer %s', async (_, body, unclear) => {
	replies = [
		...live(),
		json({ docs: [] }),
		new Response(body, { status: 400 }),
	];
	const error = await failure(
		run('documents.updateMany', {
			collection: 'posts',
			ids: [1, 2],
			data: { b: 2 },
		}),
	);
	// A 4xx would say that nothing was changed, and the approval could be used again.
	expect('status' in error && error.status).toBe(unclear ? false : 400);
	if (unclear) expect(error.message).toContain(unclear);
});

it('names a field in a refusal only when it was sent or the site has it', async () => {
	const refusal = (...names: Raw[]) =>
		json(
			{
				errors: [
					{
						name: 'ValidationError',
						data: { errors: names.map((path) => ({ path, message: 'x' })) },
					},
				],
			},
			400,
		);
	const change = () =>
		run('documents.create', {
			collection: 'posts',
			data: { seo: { title: 'x' }, tags: [{ tag: 'a' }] },
		});
	const one = () => json({ docs: [{ id: 1, intro: null }] });
	replies = [...live(), refusal('seo.title', 'tags.0.tag')];
	expect((await failure(change())).message).toContain(
		'Check seo.title, tags.0.tag.',
	);
	expect(calls).toHaveLength(3);
	calls = [];
	replies = [
		...live(),
		refusal('intro', 'rows.2.name', 'kim.example', 'broken', 'Kim says no', 5),
		one(),
		json({ totalDocs: 0 }),
		nowhere('kim.example'),
		json({}, 500),
	];
	const { message } = await failure(change());
	expect(message).toContain('Check intro, rows.2.name.');
	expect(message).not.toMatch(/kim|broken/i);
	expect(calls.slice(3).map(({ url }) => decodeURIComponent(url))).toEqual(
		[
			'?limit=1&depth=0',
			...['rows.name', 'kim.example', 'broken'].map(
				(name) => `/count?where[${name}][exists]=true`,
			),
		].map((query) => `/api/posts${query}`),
	);
	// Without an answer to that, the refusal stays as it was.
	replies = [...live(), refusal('author'), json({}, 503)];
	const plain = await failure(change());
	expect(plain).toMatchObject({ status: 400 });
	expect(plain.message).not.toContain('author');
	// A filter with a field that is not there: the name is not repeated.
	calls = [];
	replies = [nowhere('kim')];
	expect(
		(
			await failure(
				run('documents.count', {
					collection: 'posts',
					where: { kim: { equals: 1 } },
				}),
			)
		).message,
	).not.toContain('kim');
	expect(calls).toHaveLength(1);
	for (const [has, words] of [
		[{ title: null }, 'Check title.'],
		[{}, 'was not accepted.'],
	] as const) {
		const updatedAt = '2026-12-01T10:00:00.000Z';
		replies = [
			json({ totalDocs: 0 }),
			json({ updatedAt }),
			refusal('title'),
			json(has),
		];
		expect(
			(await failure(run('globals.publish', { global: 'menu', updatedAt })))
				.message,
		).toMatch(new RegExp(`${words}$`));
	}
});

it('puts no draft of a global in place of the published one', async () => {
	replies = [json({ id: 3, version: { _status: 'draft', text: 'x' } })];
	expect(
		(
			await failure(
				run('globals.restoreVersion', { global: 'menu', versionId: 3 }),
			)
		).message,
	).toContain('was a draft');
	expect(calls).toHaveLength(1);
	for (const [answer, id, words] of [
		[missing(), 'globals.updateDraft', 'keeps no drafts'],
		[nowhere('version._status'), 'globals.updateDraft', 'keeps no drafts'],
		[json({ totalDocs: 0 }), 'globals.update', 'keeps drafts'],
	] as const) {
		replies = [answer];
		expect(
			(await failure(run(id, { global: 'menu', data: { a: 1 } }))).message,
		).toContain(words);
	}
	expect(calls.every(({ method }) => method === 'GET')).toBe(true);
});

it('gives back a record whose own fields look like a refusal', async () => {
	replies = [json({ id: 1, success: false, error: 'our text', errors: ['a'] })];
	expect(await run('globals.get', { global: 'texts' })).toMatchObject({
		error: 'our text',
	});
	for (const [id, answers] of [
		['versions.restore', live],
		['versions.restoreAsDraft', kept],
	] as const) {
		replies = [
			...answers(),
			json({
				message: 'Restored Successfully.',
				id: 5,
				success: false,
				error: 'our text',
				errors: ['a'],
			}),
		];
		expect(await run(id, { collection: 'posts', versionId: 7 })).toEqual({
			doc: { id: 5, success: false, error: 'our text', errors: ['a'] },
		});
	}
});

it('sends the key only to Payload for a file', async () => {
	const at = (url: Raw, filename: Raw = 'a.txt') =>
		json({ docs: [{ id: 5, filename, url }] });
	for (const url of [
		'https://files.example.net/a.txt',
		'/media/a.txt',
		null,
		'/api/media/file/',
		'/api/media/file/..%2Fsecret',
		'/api/other/file/a.txt',
	]) {
		replies = [at(url)];
		expect(
			(await failure(run('files.download', { collection: 'media', id: 5 })))
				.message,
		).toContain('does not hand out');
	}
	expect(calls).toHaveLength(6);
	replies = [at(null, null)];
	expect(
		(await failure(run('files.download', { collection: 'media', id: 5 })))
			.message,
	).toContain('has no file');
	replies = [
		at('https://other.example.org/api/media/file/a%20b.txt?prefix=x%2Fy'),
		new Response('hi', { headers: { 'Content-Type': 'text/plain' } }),
	];
	await run('files.download', { collection: 'media', id: 5 });
	expect(calls.at(-1)!.url).toBe('/api/media/file/a%20b.txt?prefix=x%2Fy');
});

it('keeps the user of the connection as it is', async () => {
	for (const id of ['users.update', 'users.delete'] as const) {
		replies = [json({ initialized: true }), json({ user: { id: 5 } })];
		expect(
			(await failure(run(id, { id: '5', data: { roles: [] } }))).message,
		).toContain('user of the connection');
		// Without knowing who that is, nobody is changed.
		replies = [json({ initialized: true }), json({ user: null })];
		expect(
			await failure(run(id, { id: '5', data: { roles: [] } })),
		).toMatchObject({ status: 401 });
	}
	for (const name of [
		'password',
		'apiKey',
		'enableAPIKey',
		'email',
		'_verified',
		'id',
		'hash',
		'loginAttempts',
	]) {
		replies = [json({ initialized: true })];
		expect(
			(
				await failure(
					run('users.create', {
						email: 'sam@example.org',
						password: 'example-Passw0rd',
						data: { [name]: 1 },
					}),
				)
			).message,
		).toContain(name);
	}
	replies = [json({ initialized: true })];
	expect(
		(await failure(run('users.create', { password: 'example-Passw0rd' })))
			.message,
	).toContain('email or username');
	expect(calls.every(({ method }) => method === 'GET')).toBe(true);
	replies = [
		json({ initialized: true }),
		json({ user: { id: 5 } }),
		json({ doc: { id: 5 } }),
	];
	await run('users.update', {
		collection: 'members',
		id: '5',
		data: { plan: 'free' },
	});
	expect(calls.at(-1)).toMatchObject({
		method: 'PATCH',
		url: '/api/members/5?depth=0',
		body: { plan: 'free' },
	});
});

it('leaves somebody in a collection of people', async () => {
	const me = () => [json({ initialized: true }), json({ user: { id: 5 } })];
	for (const docs of [[{ id: 7 }], [], undefined]) {
		replies = [...me(), json({ docs })];
		const error = await failure(
			run('users.delete', { collection: 'members', id: '7' }),
		);
		expect(error).toMatchObject({ status: 400 });
		expect(error.message).toContain('the only person the key sees');
		expect(error.message.length).toBeLessThanOrEqual(200);
	}
	expect(calls.every(({ method }) => method === 'GET')).toBe(true);
	replies = [
		...me(),
		json({ docs: [{ id: 7 }, { id: 8 }] }),
		json({ docs: [{ id: 7 }] }),
		json({ doc: { id: 7 } }),
	];
	await run('users.delete', { collection: 'members', id: '7' });
	expect(calls.at(-1)).toMatchObject({
		method: 'DELETE',
		url: '/api/members/7?depth=0',
	});
});

it('deletes people of one collection one after the other', async () => {
	// A site with two people. Each answer takes a moment, so two calls at once would both see two.
	let left = [7, 8];
	jest.mocked(fetch).mockImplementation(async (address, init) => {
		const { pathname } = new URL(String(address));
		await new Promise((done) => setTimeout(done, 2));
		if (pathname.endsWith('/init')) return json({ initialized: true });
		if (pathname.endsWith('/me')) return json({ user: { id: 5 } });
		const id = Number(pathname.split('/')[3]);
		if (init?.method !== 'DELETE')
			return json({ docs: left.map((one) => ({ id: one })) });
		left = left.filter((one) => one !== id);
		return json({ doc: { id } });
	});
	const remove = (id: number) =>
		run('users.delete', { collection: 'members', id });
	const [first, second] = await Promise.allSettled([remove(7), remove(8)]);
	expect([first.status, second.status].sort()).toEqual([
		'fulfilled',
		'rejected',
	]);
	expect(left).toHaveLength(1);
	// A refusal does not hold up the next one.
	left = [7, 8];
	await remove(7);
	expect(left).toEqual([8]);
});

it('says in its own words why Payload refused', async () => {
	for (const [status, body, words] of [
		[
			400,
			{
				errors: [
					{
						name: 'ValidationError',
						data: {
							errors: [{ path: 'slug', message: 'Value must be unique' }],
						},
						message: 'The following field is invalid: slug',
					},
				],
			},
			'has this value already. Check slug.',
		],
		[
			400,
			{
				errors: [
					{
						name: 'ValidationError',
						data: { errors: [{ path: 'title', message: 'private' }] },
					},
				],
			},
			'was not accepted. Check title.',
		],
		[
			400,
			{ errors: [{ message: 'No files were uploaded.' }] },
			'use files.upload',
		],
		[423, { errors: [{ message: 'x' }] }, 'editing it'],
		[
			403,
			{ errors: [{ message: 'You are not allowed to perform this action.' }] },
			'account.getMe tells which',
		],
		[404, { message: 'Route not found "/api/x"' }, 'no such collection'],
		[400, null, 'was not accepted'],
	] as const) {
		// The last reply says that the site has the field.
		replies = [
			...live(),
			json(body, status),
			json({ docs: [{ title: 'a', slug: 'b' }] }),
		];
		const { message } = await failure(
			run('documents.create', { collection: 'posts', data: { title: 'x' } }),
		);
		expect(message).toContain(words);
		expect(message).not.toContain('private');
	}
});
