import { send, server } from './client';
import type { routes } from './endpoints/routes';
import { directusEndpointInputSchemas as inputs } from './index';

const ORIGIN = 'https://cms.example.org';
const options = JSON.stringify({ baseUrl: ORIGIN, key: 'fixture' });
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: { method?: string; url: string; body: unknown }[];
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
	jest.spyOn(globalThis, 'fetch');
});
afterEach(() => jest.restoreAllMocks());

const NO = '00000000-0000-4000-8000-000000000000';
const refused = (code: string, status = 403, more: object = {}) =>
	json(
		{ errors: [{ message: 'vendor words', extensions: { code, ...more } }] },
		status,
	);
const field = (
	name: string,
	type = 'string',
	special: string[] | null = null,
	more: object = {},
) => ({
	field: name,
	type,
	meta: { special },
	schema:
		type === 'alias'
			? null
			: { is_primary_key: name === 'id', default_value: null, ...more },
});
const link = (
	collection: string,
	name: string,
	to: string,
	meta: object = {},
) => ({
	collection,
	field: name,
	related_collection: to,
	meta: { junction_field: null, one_field: null, ...meta },
});

/** A small Directus with articles visitors may read, their notes and tags, and a single item. Null is an empty answer. */
const cms = (): Record<string, unknown> => ({
	'GET /collections/articles': {
		collection: 'articles',
		schema: {},
		meta: {
			archive_field: 'status',
			archive_value: 'archived',
			unarchive_value: 'draft',
			singleton: false,
		},
	},
	'GET /collections/notes': { collection: 'notes', schema: {}, meta: null },
	'GET /collections/articles_tags': {
		collection: 'articles_tags',
		schema: {},
		meta: null,
	},
	'GET /collections/site': {
		collection: 'site',
		schema: {},
		meta: { singleton: true },
	},
	'GET /fields/articles': [
		field('id', 'integer'),
		field('status', 'string', null, { default_value: 'draft' }),
		field('title'),
		field('price', 'decimal'),
		field('extra', 'json', ['cast-json']),
		field('door_code', 'hash', ['hash', 'conceal']),
		field('author', 'uuid'),
		field('updated', 'timestamp', ['date-updated']),
		field('notes', 'alias', ['o2m']),
		field('tags', 'alias', ['m2m']),
		field('line', 'alias', ['no-data']),
	],
	'GET /fields/notes': [
		field('id', 'integer'),
		field('text'),
		field('article', 'integer'),
	],
	'GET /fields/articles_tags': [
		field('id', 'integer'),
		field('articles_id', 'integer'),
		field('tags_id', 'integer'),
	],
	'GET /fields/site': [field('id', 'integer'), field('name')],
	'GET /relations': [
		link('articles', 'author', 'directus_users'),
		link('notes', 'article', 'articles', { one_field: 'notes' }),
		link('articles_tags', 'articles_id', 'articles', {
			one_field: 'tags',
			junction_field: 'tags_id',
		}),
		link('articles_tags', 'tags_id', 'tags', { junction_field: 'articles_id' }),
	],
	'VISITOR GET /items/articles': [],
	'GET /items/articles/5': {
		id: 5,
		status: 'draft',
		title: 'Old',
		price: '12.50000',
		door_code: '**********',
	},
	'GET /items/articles/6': { id: 6, status: 'published', title: 'Old' },
	'GET /items/site': { id: 1, name: 'Example' },
	'POST /items/articles': { id: 7 },
	'PATCH /items/articles/5': { id: 5 },
	'PATCH /items/articles/6': { id: 6 },
	'DELETE /items/articles/5': null,
	'POST /items/notes': { id: 1, text: 'x' },
	'GET /users/me': { id: 'me', email: 'agent@example.org' },
});

/** Answers by method and path. What is not in the table is refused, the way Directus does it. */
function serve(more: Record<string, unknown> = {}) {
	const table: Record<string, unknown> = { ...cms(), ...more };
	jest.mocked(fetch).mockImplementation(async (url, init) => {
		const { pathname, search } = new URL(String(url));
		const visitor = new Headers(init?.headers).has('Authorization')
			? ''
			: 'VISITOR ';
		const { body } = init ?? {};
		calls.push({
			method: init?.method,
			url: visitor + pathname + decodeURIComponent(search.replaceAll('+', ' ')),
			body: typeof body === 'string' ? JSON.parse(body) : body,
		});
		const name = `${visitor}${init?.method} ${pathname}`;
		const found = table[name];
		const answer =
			Array.isArray(found) && found[0] instanceof Response
				? found.length > 1
					? found.shift()
					: found[0]
				: found;
		if (answer === undefined) return refused('FORBIDDEN');
		if (answer === null) return done();
		return answer instanceof Response ? answer.clone() : json({ data: answer });
	});
}
const changes = () => calls.filter(({ method }) => method !== 'GET');
const says = async (id: Id, args: object) =>
	(await failure(run(id, args))).message;
const A = { collection: 'articles' };

it('reads an address as people copy it', () => {
	for (const [raw, base] of [
		['cms.example.org', 'https://cms.example.org'],
		[
			'https://cms.example.org/admin/content/articles/5',
			'https://cms.example.org',
		],
		['https://example.org/cms/admin', 'https://example.org/cms'],
		['http://localhost:8055/', 'http://localhost:8055'],
	])
		expect(server(raw!)).toBe(base);
	for (const raw of [
		'http://cms.example.org',
		'https://a:b@cms.example.org',
		'https://cms.example.org\\@evil.example',
		'',
	])
		expect(() => server(raw)).toThrow('Invalid server URL');
});

it.each([
	{},
	{ title: {} },
	{ title: [] },
	{ _and: [] },
	{ _or: [{ title: { _eq: 'x' } }, {}] },
	{ _or: { title: { _eq: 'x' } } },
	{ _and: ['x'] },
	{ tags: { _some: {} } },
	{ title: { _in: [] } },
	{ title: { _contains: '%' } },
	{ title: { _icontains: '' } },
	{ title: { _nstarts_with: '_' } },
	{ author: { auth_data: { _contains: 'a' } } },
])('refuses the filter %j', (where) => {
	expect(inputs['items.list'].safeParse({ ...A, where }).success).toBe(false);
});

it('sends a filter as it is and asks how many match', async () => {
	serve({
		'GET /items/articles': json({
			data: [
				{ id: 5, author: { id: 'x', auth_data: { refreshToken: 'secret' } } },
			],
			meta: { filter_count: 9 },
		}),
	});
	const where = {
		_or: [{ price: { _between: [0, 5] } }, { 'year(updated)': { _eq: 2026 } }],
		title: { _null: false },
	};
	expect(inputs['items.list'].safeParse({ ...A, where }).success).toBe(true);
	expect(
		await run('items.list', { ...A, where, fields: ['id', 'author.*'] }),
	).toEqual({
		items: [{ id: 5, author: { id: 'x', auth_data: '**********' } }],
		total: 9,
	});
	expect(calls[0]!.url).toBe(
		`/items/articles?fields=id,author.*&filter=${JSON.stringify(where)}&limit=50&meta=filter_count`,
	);
});

it('looks as a visitor without the token', async () => {
	serve();
	await run('items.create', { ...A, data: { title: 'x' } });
	expect(
		calls.filter(({ url }) => url.startsWith('VISITOR')).map(({ url }) => url),
	).toEqual(['VISITOR /items/articles?limit=0']);
	expect(changes()).toEqual([
		{ method: 'POST', url: '/items/articles?fields=*', body: { title: 'x' } },
	]);
});

it.each([
	['items.create', { data: { title: 'x', status: 'published' } }],
	[
		'items.createMany',
		{ items: [{ title: 'x' }, { title: 'y', status: null }] },
	],
	['items.update', { id: 5, data: { status: 'published' } }],
	['items.update', { id: 6, data: { title: 'x' } }],
	['items.update', { id: 6, data: { status: 'draft' } }],
	['items.create', { data: { title: 'x', notes: [{ text: 'seen at once' }] } }],
] as const)('%s keeps %j from visitors', async (id, args) => {
	serve({ 'VISITOR GET /items/notes': [] });
	expect(await says(id, { ...A, ...args })).toMatch(
		/visitors may read .* Use items\.(create|update)Live/,
	);
	expect(changes()).toEqual([]);
});

it('takes any item where visitors may not look, and nothing where a draft cannot be told', async () => {
	serve({ 'VISITOR GET /items/articles': undefined });
	await run('items.update', { ...A, id: 6, data: { title: 'x' } });
	expect(changes()).toHaveLength(1);
	for (const meta of [
		null,
		{ archive_field: 'status', unarchive_value: 'published' },
		{ archive_field: 'status', unarchive_value: null },
	]) {
		serve({ 'GET /collections/articles': { collection: 'articles', meta } });
		expect(
			await says('items.create', { ...A, data: { title: 'x' } }),
		).toContain('no status field with a value for drafts');
	}
	serve({
		'GET /items/articles/5': {
			id: 5,
			title: 'A token that may not read the status',
		},
	});
	expect(
		await says('items.update', { ...A, id: 5, data: { title: 'x' } }),
	).toContain('items.updateLive');
	expect(changes()).toHaveLength(1);
});

it.each([
	[{ nope: 1 }, 'has no field nope'],
	[{ door_code: '**********' }, 'the stars Directus shows'],
	[{ author: { email: 'new@example.org' } }, 'give its id'],
	[{ title: ['x'] }, 'does not take a list'],
	[{ line: 'x' }, 'no value of its own'],
	[{ notes: null }, 'takes new records as objects'],
	[{ notes: [3] }, 'taken away from where it is'],
	[{ notes: [{ id: 3, text: 'x' }] }, 'would change one that is there'],
	[{ notes: [{ article: 3 }] }, 'filled in by itself'],
	[{ notes: [{ nope: 1 }] }, 'notes has no field nope'],
	[{ tags: [{ tags_id: { name: 'new' } }] }, 'give its id'],
])('refuses to add %j', async (data, words) => {
	serve();
	expect(
		await says('items.createLive', { ...A, items: [{ title: 'ok' }, data] }),
	).toContain(words);
	expect(changes()).toEqual([]);
});

it.each([
	[{ id: 9 }, 'cannot change'],
	[{ notes: [] }, 'additions only'],
	[{ notes: [{ text: 'x' }] }, 'additions only'],
	[{ notes: { delete: [1] } }, 'additions only'],
	[{ notes: { create: [{ text: 'x' }], delete: [1] } }, 'additions only'],
	[{ notes: { create: [{ id: 1 }] } }, 'would change one that is there'],
])('refuses to change %j', async (data, words) => {
	for (const [id, more] of [
		['items.updateLive', { id: 5 }],
		['items.updateMany', { ids: [5] }],
	] as const) {
		serve();
		expect(await says(id, { ...A, ...more, data })).toContain(words);
		expect(changes()).toEqual([]);
	}
});

it('adds to a list with every part an old server needs', async () => {
	serve();
	await run('items.updateLive', {
		...A,
		id: 5,
		data: { extra: { a: [1] }, notes: { create: [{ text: 'x' }] } },
	});
	expect(changes()[0]!.body).toEqual({
		extra: { a: [1] },
		notes: { update: [], delete: [], create: [{ text: 'x' }] },
	});
});

it('tells a token without a view of the collection what it cannot know', async () => {
	const blind = {
		'GET /fields/articles': undefined,
		'GET /relations': undefined,
		'GET /collections/articles': undefined,
	};
	serve({ ...blind, 'PATCH /items/articles/5': { id: 5, title: 'x' } });
	expect(
		await run('items.updateLive', {
			...A,
			id: 5,
			data: { title: 'x', nope: 1 },
		}),
	).toEqual({ item: { id: 5, title: 'x' }, notInReply: ['nope'] });
	serve(blind);
	for (const data of [
		{ extra: { a: 1 } },
		{ notes: [] },
		{ title: '**********' },
	])
		expect(await says('items.updateLive', { ...A, id: 5, data })).toMatch(
			/app access|stars/,
		);
	expect(
		await says('items.create', { ...A, data: { title: 'x', status: 'draft' } }),
	).toContain('items.createLive');
	expect(changes()).toHaveLength(1);
});

it('leaves an item that is not there alone, for which Directus answers done', async () => {
	serve({
		'PATCH /items/articles/9': null,
		'DELETE /items/articles/9': null,
		'GET /items/articles': [{ id: 5 }],
		'DELETE /items/articles': null,
	});
	for (const [id, args] of [
		['items.updateLive', { id: 9, data: { title: 'x' } }],
		['items.delete', { id: 9 }],
		['items.updateMany', { ids: [5, 9], data: { title: 'x' } }],
		['items.deleteMany', { ids: [5, 9] }],
		['items.deleteMany', { ids: [5, '5'] }],
	] as const)
		expect(await says(id, { ...A, ...args })).toMatch(
			/no such|nothing changed.*: 9|given twice/,
		);
	expect(changes()).toEqual([]);
	expect(await run('items.deleteMany', { ...A, ids: ['5'] })).toEqual({
		deleted: ['5'],
	});
	expect(changes()).toEqual([
		{ method: 'DELETE', url: '/items/articles', body: { keys: ['5'] } },
	]);
});

it('keeps a single item and many items apart', async () => {
	serve({ 'GET /items/articles': [] });
	expect(await says('items.list', { collection: 'site' })).toContain(
		'singletons.get',
	);
	expect(
		await says('items.create', { collection: 'site', data: { name: 'x' } }),
	).toContain('singletons.update');
	expect(
		await says('singletons.update', { ...A, data: { title: 'x' } }),
	).toContain('items.update');
	expect(changes()).toEqual([]);
});

describe('versions', () => {
	const version = { id: NO, key: 'draft', collection: 'articles', item: '5' };
	it('does not take the item for a version that is not there', async () => {
		serve({ 'GET /versions': [] });
		expect(await says('items.get', { ...A, id: 5, version: 'nope' })).toContain(
			'no version with this key',
		);
	});
	it('hides what a version keeps in plain text', async () => {
		serve({
			'GET /versions': [version],
			[`GET /versions/${NO}`]: version,
			[`GET /versions/${NO}/compare`]: {
				outdated: false,
				mainHash: 'abc',
				current: { id: 5, title: 'New', door_code: 'sesame' },
				main: { id: 5, door_code: 'sesame' },
			},
			'GET /items/articles/5': { id: 5, title: 'New', door_code: 'sesame' },
		});
		const replies = [
			await run('items.get', { ...A, id: 5, version: 'draft' }),
			await run('versions.compare', { id: NO }),
		];
		expect(JSON.stringify(replies)).not.toContain('sesame');
		expect(replies[1]).toMatchObject({
			mainHash: 'abc',
			changes: { title: 'New' },
		});
	});
	it('does not put a hidden value into a version', async () => {
		serve({ [`GET /versions/${NO}`]: version });
		expect(
			await says('versions.save', { id: NO, data: { door_code: 'x' } }),
		).toContain('a version would show it');
		serve({
			[`GET /versions/${NO}`]: version,
			'GET /fields/articles': undefined,
		});
		expect(
			await says('versions.save', { id: NO, data: { title: 'x' } }),
		).toContain('app access');
		expect(changes()).toEqual([]);
	});
	it('says that nothing happened when the item has changed', async () => {
		const old = refused('UNPROCESSABLE_CONTENT', 422, {
			reason: 'Main item has changed since this version was last updated',
		});
		for (const answer of [old, refused('VERSION_HASH_MISMATCH', 409)]) {
			serve({
				[`GET /versions/${NO}`]: version,
				[`POST /versions/${NO}/promote`]: answer,
			});
			expect(
				await says('versions.promote', { id: NO, mainHash: 'abc' }),
			).toContain('nothing was changed. Compare again');
		}
	});
});

describe('revisions', () => {
	const data = {
		id: 5,
		title: 'First',
		price: 12.5,
		status: 'draft',
		door_code: '**********',
		updated: '2026-01-01',
		notes: [1],
		gone: 1,
	};
	it('puts back only what changed and can be put back', async () => {
		serve({
			'GET /revisions/3': { id: 3, collection: 'articles', item: '5', data },
		});
		expect(await run('revisions.restore', { id: 3 })).toEqual({
			item: { id: 5 },
			restored: ['title'],
		});
		expect(changes()).toEqual([
			{
				method: 'PATCH',
				url: '/items/articles/5?fields=*',
				body: { title: 'First' },
			},
		]);
	});
	it.each([
		[
			{ collection: 'directus_settings', item: '1', data: { key: 'secret' } },
			'no saved state of an item',
		],
		[{ collection: 'articles', item: '5', version: NO, data }, 'versions.save'],
	])('leaves %j alone', async (saved, words) => {
		serve({ 'GET /revisions/3': { id: 3, ...saved } });
		expect(await says('revisions.restore', { id: 3 })).toContain(words);
		expect(changes()).toEqual([]);
	});
});

describe('fields', () => {
	const args = { ...A, field: 'category', to: 'categories' };
	const made = {
		'GET /fields/categories': [field('id', 'integer')],
		'POST /fields/articles': {
			collection: 'articles',
			field: 'category',
			type: 'integer',
		},
	};
	it('takes the field away again when it cannot be linked', async () => {
		serve({ ...made, 'DELETE /fields/articles/category': null });
		expect(await says('fields.createLink', args)).toContain('failed (403');
		expect(changes().map(({ method, url }) => `${method} ${url}`)).toEqual([
			'POST /fields/articles',
			'POST /relations',
			'DELETE /fields/articles/category',
		]);
		serve(made);
		expect(await says('fields.createLink', args)).toContain(
			'Delete it with fields.delete',
		);
	});
	it('keeps the words of the values that stay', async () => {
		const blue = { text: 'Deep blue', value: 'blue', color: '#00f' };
		serve({
			'GET /fields/articles/title': {
				field: 'title',
				type: 'string',
				meta: {
					interface: 'input',
					options: {
						trim: true,
						choices: [blue, { text: 'Red', value: 'red' }],
					},
				},
			},
			'PATCH /fields/articles/title': {
				collection: 'articles',
				field: 'title',
				type: 'string',
				meta: { note: 'long' },
			},
		});
		expect(
			await run('fields.update', {
				...A,
				field: 'title',
				choices: ['blue', 'green'],
			}),
		).toEqual({
			field: { collection: 'articles', field: 'title', type: 'string' },
		});
		expect(changes()[0]!.body).toEqual({
			meta: {
				interface: 'select-dropdown',
				options: {
					trim: true,
					choices: [blue, { text: 'green', value: 'green' }],
				},
			},
		});
	});
	it('does not make two fields with one name', async () => {
		serve();
		for (const name of ['id', 'Status', 'day'])
			expect(
				await says('collections.create', {
					collection: 'hours',
					status: true,
					fields: [
						{ field: 'day', type: 'string' },
						{ field: name, type: 'string' },
					],
				}),
			).toContain('is there twice');
		expect(changes()).toEqual([]);
	});
});

it('keeps folders with something in them, and a folder out of itself', async () => {
	const base = {
		'GET /folders/a': { id: 'a' },
		'GET /files': [],
		'DELETE /folders/a': null,
	};
	for (const inside of [
		{ 'GET /files': [{ id: 'f' }], 'GET /folders': [] },
		{ 'GET /folders': [{ id: 'b' }] },
	]) {
		serve({ ...base, ...inside });
		expect(await says('folders.delete', { id: 'a' })).toContain('not empty');
	}
	serve({
		...base,
		'GET /folders': [
			{ id: 'c', parent: 'b' },
			{ id: 'b', parent: 'a' },
			{ id: 'a', parent: null },
		],
	});
	expect(await says('folders.update', { id: 'a', parent: 'c' })).toContain(
		'cannot go into itself',
	);
	expect(changes()).toEqual([]);
});

describe('users', () => {
	const invite = { email: 'Sam@example.org', role: NO };
	it('does not cut its own connection', async () => {
		serve({ [`GET /users/${NO}`]: { id: 'me' } });
		for (const [id, more] of [
			['users.update', { status: 'suspended' }],
			['users.delete', {}],
		] as const)
			expect(await says(id, { id: NO, ...more })).toContain(
				'the user of this connection',
			);
		expect(changes()).toEqual([]);
	});
	it('shows no sign-in secrets', async () => {
		serve({
			[`GET /users/${NO}`]: {
				id: NO,
				email: 'a@example.org',
				token: 'secret',
				auth_data: { refreshToken: 'secret' },
				role: { id: 'r', name: 'Editor', users: ['x'] },
			},
		});
		expect(await run('users.get', { id: NO })).toEqual({
			user: {
				id: NO,
				email: 'a@example.org',
				role: { id: 'r', name: 'Editor' },
			},
		});
	});
	it('invites nobody who has an account, for which Directus answers done', async () => {
		serve({
			'GET /users': [{ id: 1, email: 'sam@example.org', status: 'suspended' }],
			'POST /users/invite': null,
		});
		expect(await says('users.invite', invite)).toContain(
			'has an account already, with status suspended',
		);
		expect(changes()).toEqual([]);
	});
	it('does not claim an invitation that left no user', async () => {
		serve({ 'GET /users': [], 'POST /users/invite': null });
		expect(await says('users.invite', invite)).toContain(
			'no user with this email can be seen',
		);
		serve({
			'GET /users': [
				json({ data: [] }),
				json({ data: [{ email: 'sam@example.org', status: 'invited' }] }),
			],
			'POST /users/invite': null,
		});
		expect(await run('users.invite', invite)).toEqual({ invited: true });
	});
});

describe('flows.run', () => {
	const flow = (trigger: string, options: object = {}, status = 'active') => ({
		[`GET /flows/${NO}`]: { id: NO, status, trigger, options },
		[`GET /flows/trigger/${NO}`]: new Response('ok'),
		[`POST /flows/trigger/${NO}`]: null,
		'GET /items/articles': [{ id: 5 }],
	});
	const hand = { collections: ['articles'] };
	it.each([
		[flow('webhook', {}, 'inactive'), {}, 'switched off'],
		[flow('schedule'), {}, 'starts by itself'],
		[flow('webhook'), { ...A, ids: [5] }, 'takes data'],
		[flow('webhook'), { data: { access_token: 'x' } }, 'uses for itself'],
		[
			flow('manual', hand),
			{ collection: 'notes', ids: [5] },
			'one of these collections: articles',
		],
		[flow('manual', hand), A, 'give ids'],
		[flow('manual', hand), { ...A, ids: [5, 9] }, 'nothing changed'],
	])('starts nothing for %#', async (table, args, words) => {
		serve(table);
		expect(await says('flows.run', { id: NO, ...args })).toContain(words);
		expect(
			calls.filter(({ url }) => url.startsWith('/flows/trigger/')),
		).toEqual([]);
	});
	it('starts each kind its own way', async () => {
		serve(flow('webhook'));
		expect(await run('flows.run', { id: NO, data: { a: 'b' } })).toEqual({
			started: true,
			result: 'ok',
		});
		expect(calls.at(-1)).toEqual({
			method: 'GET',
			url: `/flows/trigger/${NO}?a=b`,
			body: undefined,
		});
		serve(flow('webhook', { method: 'POST' }));
		expect(await run('flows.run', { id: NO, data: { a: 'b' } })).toEqual({
			started: true,
		});
		expect(calls.at(-1)!.body).toEqual({ a: 'b' });
		serve(flow('manual', hand));
		await run('flows.run', { id: NO, ...A, ids: [5] });
		expect(calls.at(-1)!.body).toEqual({ collection: 'articles', keys: [5] });
	});
	it('shows no settings of an automation that can hold keys', async () => {
		serve({
			'GET /flows': [
				{
					id: NO,
					name: 'Nightly',
					trigger: 'schedule',
					options: { cron: '0 3 * * *', secret: 'x' },
				},
			],
		});
		expect(await run('flows.list', {})).toEqual({
			flows: [
				{ id: NO, name: 'Nightly', trigger: 'schedule', schedule: '0 3 * * *' },
			],
		});
	});
});

it.each([
	[refused('FORBIDDEN'), 'or the token may not do this'],
	[refused('INVALID_CREDENTIALS', 401), 'credentials were not accepted'],
	[
		refused('RECORD_NOT_UNIQUE', 400, { field: 'slug' }),
		'has this value already. Check slug',
	],
	[
		refused('INVALID_PAYLOAD', 400, {
			reason: 'Collection "articles" already exists',
		}),
		'there is one with this name already',
	],
	[
		refused('INVALID_PAYLOAD', 400, { reason: 'Something else' }),
		'the request was not accepted',
	],
	[refused('RESOURCE_RESTRICTED'), 'plan or licence'],
])('explains %#', async (answer, words) => {
	serve({ 'POST /collections': answer });
	const said = await says('collections.create', { collection: 'articles' });
	expect(said).toContain(words);
	expect(said).not.toContain('vendor words');
});
