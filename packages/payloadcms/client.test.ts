import { send, server, speaks } from './client';
import type { routes } from './endpoints/routes';
import { understood } from './filter';
import { payloadcmsEndpointInputSchemas as inputs } from './index';

const ORIGIN = 'https://cms.example.org';
const options = JSON.stringify({ baseUrl: ORIGIN, key: 'fixture' });
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: { method?: string; url: string; body: unknown }[];
let replies: Response[];
// Some replies are broken on purpose.
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status });
const done = () => new Response(null, { status: 204 });
const failure = async (call: Promise<unknown>): Promise<Error> =>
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
		let read: unknown = body;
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
const unknown = (path: string) =>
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
const live = () => [missing(), unknown('_status')];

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
		{ or: [{ or: [{ or: [{ or: [{ a: { equals: 1 } }] }] }] }] },
	],
])('refuses a filter with %s', (_, where) => {
	for (const [id, more] of [
		['documents.find', {}],
		['documents.deleteMany', { max: 5 }],
		['documents.updateMany', { max: 5, data: { a: 1 } }],
	] as const)
		expect(
			inputs[id].safeParse({ collection: 'posts', where, ...more }).success,
		).toBe(false);
	expect(understood(where)).toBe(false);
});

it('writes a filter the way Payload reads it', async () => {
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
		'where[or][0][title][like]=a b',
		'where[or][1][and][0][views][greater_than]=5',
		'where[or][1][and][1][seo.title][exists]=false',
		'where[category][in][0]=1',
		'where[category][in][1]=x',
		'where[author][equals]=null',
	]);
});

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
		[
			'documents.updateMany',
			{ where: { a: { equals: 1 } }, max: 1, data: { a: 1 } },
		],
		['documents.deleteMany', { where: { a: { equals: 1 } }, max: 1 }],
		['versions.restore', { versionId: 5 }],
		['versions.restoreAsDraft', { versionId: 5 }],
	] as const) {
		replies = [json({ initialized: false }), unknown('_status')];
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
});

it('changes many only when no more match than were expected', async () => {
	const args = { collection: 'posts', where: { a: { equals: 1 } }, max: 2 };
	const two = () => json({ docs: [{ id: 1 }, { id: 'b' }], totalDocs: 2 });
	for (const [reply, words] of [
		[{ docs: [{ id: 1 }, { id: 2 }], totalDocs: 3 }, 'matches 3 documents'],
		[{ docs: [], totalDocs: 0 }, 'no document matches'],
		[{}, 'did not say'],
		[{ docs: [{ id: 1 }], totalDocs: '1' }, 'did not say'],
		[{ docs: [{}], totalDocs: 1 }, 'did not say'],
		[{ docs: [{ id: 1 }], totalDocs: 2 }, 'did not say'],
		[{ totalDocs: 1 }, 'did not say'],
	] as const)
		for (const [id, more] of [
			['documents.deleteMany', {}],
			['documents.updateMany', { data: { b: 2 } }],
		] as const) {
			replies = [...kept(), json(reply)];
			expect((await failure(run(id, { ...args, ...more }))).message).toContain(
				words,
			);
		}
	expect(calls.every(({ method }) => method === 'GET')).toBe(true);
	calls = [];
	replies = [
		...kept(),
		two(),
		json(
			{
				docs: [{ id: 1 }],
				errors: [
					{ id: 'b', message: 'The following field is invalid: slug' },
					{ message: 'private words of Kim' },
				],
			},
			400,
		),
	];
	expect(
		await run('documents.updateMany', { ...args, data: { b: 2 } }),
	).toEqual({
		changed: [1],
		failed: [
			{ id: 'b', reason: 'The following field is invalid: slug' },
			{ id: undefined, reason: 'the site refused it' },
		],
	});
	const sent = (n: number) => decodeURIComponent(calls.at(n)!.url);
	// What would be changed is looked up the way Payload looks it up for the change: among the drafts.
	expect(sent(-2)).toBe(
		'/api/posts?where[a][equals]=1&depth=0&limit=2&draft=true&select[updatedAt]=true',
	);
	expect(calls.at(-1)).toMatchObject({ method: 'PATCH', body: { b: 2 } });
	const these =
		'where[a][equals]=1&where[id][in][0]=1&where[id][in][1]=b&depth=0&select[updatedAt]=true';
	expect(sent(-1)).toBe(`/api/posts?${these}&limit=2&draft=true`);
	replies = [
		...live(),
		two(),
		json({ docs: [{ id: 1 }, { id: 'b' }], errors: [] }),
	];
	expect(await run('documents.deleteMany', args)).toEqual({
		deleted: [1, 'b'],
		failed: [],
	});
	expect(sent(-1)).toBe(`/api/posts?${these}`);
	replies = [
		...live(),
		two(),
		json({ docs: [{ id: 1 }, { id: 'b' }], errors: [] }),
	];
	await run('documents.deleteMany', {
		...args,
		where: { id: { not_equals: 7, in: [1, 'b', 'c'] } },
	});
	expect(sent(-1)).toBe(
		'/api/posts?where[id][not_equals]=7&where[id][in][0]=1&where[id][in][1]=b&depth=0&select[updatedAt]=true',
	);
	replies = [...live(), two(), json({ errors: [{ message: 'x' }] }, 400)];
	expect(await failure(run('documents.deleteMany', args))).toMatchObject({
		status: 400,
	});
});

it('refuses a filter that is too long for the address of a request', () => {
	const many = (count: number) => ({
		and: Array.from({ length: count }, () => ({
			a: { not_in: Array.from({ length: 100 }, (_, i) => i) },
		})),
	});
	expect(
		inputs['documents.find'].safeParse({ collection: 'posts', where: many(2) })
			.success,
	).toBe(true);
	expect(
		inputs['documents.find'].safeParse({ collection: 'posts', where: many(3) })
			.success,
	).toBe(false);
	expect(
		inputs['documents.deleteMany'].safeParse({
			collection: 'posts',
			where: many(3),
			max: 1,
		}).success,
	).toBe(false);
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
	const doc = (id: number, title: unknown, updatedAt = at) => ({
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
		json({ docs: [{ id: 1 }, { id: 2 }], totalDocs: 2 }),
		new Response(body, { status: 400 }),
	];
	const error = await failure(
		run('documents.updateMany', {
			collection: 'posts',
			where: { a: { equals: 1 } },
			max: 2,
			data: { b: 2 },
		}),
	);
	// A 4xx would say that nothing was changed, and the approval could be used again.
	expect('status' in error && error.status).toBe(unclear ? false : 400);
	if (unclear) expect(error.message).toContain(unclear);
});

it('says what to do when the ids make the address too long', async () => {
	replies = [
		...live(),
		json({ docs: [{ id: 1 }], totalDocs: 1 }),
		new Response('', { status: 431 }),
	];
	const error = await failure(
		run('documents.deleteMany', {
			collection: 'posts',
			where: { a: { equals: 1 } },
			max: 1,
		}),
	);
	expect(error).toMatchObject({ status: 431 });
	expect(error.message).toContain('a smaller max');
});

it('names a field in a refusal only when it was sent or the site has it', async () => {
	const refusal = (...names: unknown[]) =>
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
		unknown('kim.example'),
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
	replies = [unknown('kim')];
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
		replies = [
			json({ totalDocs: 0 }),
			json({ updatedAt: 1 }),
			refusal('title'),
			json(has),
		];
		expect(
			(await failure(run('globals.publish', { global: 'menu' }))).message,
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
		[unknown('version._status'), 'globals.updateDraft', 'keeps no drafts'],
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
	const at = (url: unknown, filename: unknown = 'a.txt') =>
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

it('says who is not there before it unlocks or emails', async () => {
	for (const id of ['users.unlock', 'users.sendPasswordReset'] as const) {
		replies = [json({ initialized: true }), json({ totalDocs: 0 })];
		expect(await failure(run(id, { email: 'Sam@Example.org' }))).toMatchObject({
			status: 404,
		});
		replies = [
			json({ initialized: true }),
			json({ totalDocs: 1 }),
			json({ message: 'Success' }),
		];
		await run(id, { username: 'Sam' });
		expect(calls.at(-1)).toMatchObject({
			method: 'POST',
			body: { username: 'sam' },
		});
	}
	expect(calls.filter(({ method }) => method === 'POST')).toHaveLength(2);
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
