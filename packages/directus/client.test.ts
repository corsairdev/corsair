import { send, server } from './client';
import type { routes } from './endpoints/routes';
import { directusEndpointInputSchemas as inputs } from './index';
import type { Raw } from './transport';

const ORIGIN = 'https://cms.example.org';
const options = JSON.stringify({ baseUrl: ORIGIN, key: 'fixture' });
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: { method?: string; url: string; body: Raw }[];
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

/** The rules for visitors, as an administrator reads them. */
const rules = (...permissions: object[]) => [
	{
		policy: {
			admin_access: false,
			permissions: permissions.map((one) => ({
				collection: 'articles',
				action: 'read',
				permissions: one,
			})),
		},
	},
];

/** What a token may do that sees all of them. */
const sees: Record<string, Raw> = Object.fromEntries(
	['directus_access', 'directus_policies', 'directus_permissions'].map(
		(name) => [name, { read: { access: 'full', fields: ['*'] } }],
	),
);

/** A small Directus with articles visitors may read, their notes and tags, and a single item. Null is an empty answer. */
const cms = (): Record<string, Raw> => ({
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
	'GET /permissions/me': sees,
	'GET /access': rules({ status: { _eq: 'published' } }),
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
	'GET /server/info': { version: '12.8.0' },
	'GET /roles': [
		{
			id: NO,
			name: 'Editor',
			policies: [{ policy: { name: 'Edit', admin_access: false } }],
		},
		{
			id: 'boss',
			name: 'Boss',
			policies: [{ policy: { name: 'All', admin_access: true } }],
		},
		{ id: 'deputy', name: 'Deputy', parent: 'boss', policies: [] },
	],
	'GET /permissions': [],
});

/** Answers by method and path. What is not in the table is refused, the way Directus does it. */
function serve(more: Record<string, Raw> = {}) {
	const table: Record<string, Raw> = { ...cms(), ...more };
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
	{
		_or: [
			{ title: { _eq: 'x' } },
			{ author: { 'json(auth_data)': { _eq: 'a' } } },
		],
	},
	{
		author: {
			'$FOLLOW(directus_notifications,recipient)': {
				message: { _contains: 'a' },
			},
		},
	},
	{
		_and: [
			{
				'$FOLLOW(directus_flows,user_created)': {
					_some: { name: { _eq: 'a' } },
				},
			},
		],
	},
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
		title: { _neq: 'auth_data' },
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
		{
			method: 'POST',
			url: '/items/articles?fields=*',
			body: { status: 'draft', title: 'x' },
		},
	]);
});

describe('presets of a policy', () => {
	const may = (fields: string[], presets: object | null) => ({
		'GET /permissions/me': {
			...sees,
			articles: { create: { fields, presets }, update: { fields, presets } },
		},
	});
	const list = {
		...link('teasers', 'article', 'articles', { one_field: 'teasers' }),
	};
	const teasers = {
		'GET /collections/teasers': {
			...(cms()['GET /collections/articles'] as object),
			collection: 'teasers',
		},
		'GET /fields/teasers': [
			field('id', 'integer'),
			field('text'),
			field('article', 'integer'),
			field('status', 'string', null, { default_value: 'draft' }),
		],
		'GET /relations': [...(cms()['GET /relations'] as Raw[]), list],
		'GET /fields/articles': [
			...(cms()['GET /fields/articles'] as Raw[]),
			field('teasers', 'alias', ['o2m']),
		],
		'VISITOR GET /items/articles': undefined,
		'VISITOR GET /items/teasers': undefined,
	};
	const draft = 'draft';
	it.each<[Id, object, Raw]>([
		['items.create', { data: { title: 'x' } }, { status: draft, title: 'x' }],
		[
			'items.createMany',
			{ items: [{ title: 'x' }, { title: 'y', status: draft }] },
			[
				{ status: draft, title: 'x' },
				{ status: draft, title: 'y' },
			],
		],
		[
			'items.update',
			{ id: 5, data: { title: 'x' } },
			{ status: draft, title: 'x' },
		],
		[
			'items.create',
			{ data: { teasers: [{ text: 'a' }, { text: 'b' }] } },
			{
				status: draft,
				teasers: [
					{ status: draft, text: 'a' },
					{ status: draft, text: 'b' },
				],
			},
		],
		[
			'items.update',
			{ id: 5, data: { teasers: { create: [{ text: 'a' }] } } },
			{
				status: draft,
				teasers: {
					create: [{ status: draft, text: 'a' }],
					update: [],
					delete: [],
				},
			},
		],
		['items.createLive', { items: [{ title: 'x' }] }, [{ title: 'x' }]],
		['items.updateLive', { id: 5, data: { title: 'x' } }, { title: 'x' }],
	])('%s sends the status of a draft along: %j', async (id, args, body) => {
		serve({ ...teasers, ...may(['*'], { status: 'published' }) });
		await run(id, { ...A, ...args });
		expect(changes().map((one) => one.body)).toEqual([body]);
	});
	it.each<[Id, object]>([
		['items.create', { data: { title: 'x' } }],
		['items.createMany', { items: [{ title: 'x' }] }],
		['items.update', { id: 5, data: { title: 'x' } }],
	])(
		'%s only leaves the status out where no preset sets it',
		async (id, args) => {
			for (const presets of [null, {}, { title: 'y' }, { status: draft }]) {
				calls = [];
				serve(may(['title'], presets));
				await run(id, { ...A, ...args });
				expect(JSON.stringify(changes())).not.toContain('status');
			}
			for (const status of ['published', null]) {
				calls = [];
				serve(may(['title'], { status }));
				expect(await says(id, { ...A, ...args })).toMatch(
					/may not set status in articles, and its policy fills in another value than draft.*Live/,
				);
				expect(changes()).toEqual([]);
			}
		},
	);
});

it('reads a list to its end where the server gives a part at a time', async () => {
	const part = (
		from: number,
		to: number,
		total: number,
		record: (n: number) => object,
	) =>
		json({
			data: Array.from({ length: to - from }, (_, i) => record(from + i)),
			meta: { filter_count: total },
		});
	const one = (n: number) => ({ id: `r${n}`, name: `Role ${n}` });
	serve({
		'GET /roles': [
			part(0, 5, 12, one),
			part(5, 10, 12, one),
			part(10, 12, 12, one),
		],
	});
	expect(await run('roles.list', { limit: 5, page: 3 })).toMatchObject({
		roles: [{ id: 'r10' }, { id: 'r11' }],
		total: 12,
	});
	expect(calls.map(({ url }) => /offset=(\d+)/.exec(url)?.[1])).toEqual([
		undefined,
		'5',
		'10',
	]);
	serve({ 'GET /roles': [part(0, 5, 12, one), part(5, 5, 12, one)] });
	expect(await says('roles.list', {})).toContain('only a part of a list');
	// A folder far down would make a ring.
	const folder = (n: number) => ({
		id: `f${n}`,
		parent: n ? `f${n - 1}` : null,
	});
	serve({
		'GET /folders/f0': folder(0),
		'GET /folders': [part(0, 2, 4, folder), part(2, 4, 4, folder)],
	});
	expect(await says('folders.update', { id: 'f0', parent: 'f3' })).toContain(
		'a folder below it',
	);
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
		/(articles has drafts, so only items with status draft|visitors may read notes).* Use items\.(create|update)Live/,
	);
	expect(changes()).toEqual([]);
	// A site can read them with a token of its own.
	serve({
		'VISITOR GET /items/articles': undefined,
		'VISITOR GET /items/notes': [],
	});
	expect(await says(id, { ...A, ...args })).toMatch(
		/Use items\.(create|update)Live/,
	);
	expect(changes()).toEqual([]);
});

it('takes what no visitor can see, and nothing where a draft cannot be told', async () => {
	const closed = { 'VISITOR GET /items/articles': undefined };
	const about = (meta: Raw) => ({
		'GET /collections/articles': { collection: 'articles', meta },
	});
	const status = (...choices: Raw[]) => ({
		'GET /fields/articles': [
			field('id', 'integer'),
			field('title'),
			{ ...field('status'), meta: { options: { choices } } },
		],
	});
	const switched = (value: Raw) => ({
		archive_field: 'status',
		archive_value: 'true',
		unarchive_value: value,
	});
	for (const [meta, more] of [
		[{ archive_field: 'status', unarchive_value: 'published' }, {}],
		[{ archive_field: 'status', unarchive_value: null }, {}],
		[switched('false'), {}],
		[switched('0'), {}],
		[null, status({ value: 'draft' }, { value: 'Published' })],
		[{}, status('draft', 'live')],
	] as const) {
		serve({ ...closed, ...about(meta), ...more });
		for (const id of [5, 6])
			expect(
				await says('items.update', { ...A, id, data: { title: 'x' } }),
			).toContain(
				'Directus knows no value in it for drafts of articles. Use items.updateLive',
			);
		expect(
			await says('items.create', { ...A, data: { title: 'x' } }),
		).toContain(
			'Directus knows no value in it for drafts of articles. Use items.createLive',
		);
	}
	expect(changes()).toEqual([]);
	for (const more of [{}, status(), status('new', 'paid')]) {
		calls = [];
		serve({ ...closed, ...about(null), ...more });
		await run('items.update', { ...A, id: 6, data: { title: 'x' } });
		await run('items.create', { ...A, data: { title: 'x' } });
		expect(changes()).toHaveLength(2);
		serve({ ...about(null), ...more });
		expect(
			await says('items.create', { ...A, data: { title: 'x' } }),
		).toContain('no status field with a value for drafts');
		expect(changes()).toHaveLength(2);
	}
	calls = [];
	serve({
		'GET /items/articles/5': {
			id: 5,
			title: 'A token that may not read the status',
		},
	});
	expect(
		await says('items.update', { ...A, id: 5, data: { title: 'x' } }),
	).toContain('items.updateLive');
	serve({ ...closed, 'GET /collections/articles': undefined });
	expect(
		await says('items.update', { ...A, id: 5, data: { title: 'x' } }),
	).toContain('and whether a site shows this. Use items.updateLive');
	expect(changes()).toEqual([]);
});

const HIDDEN = () =>
	refused('INVALID_QUERY', 400, {
		reason: 'Field with "conceal" special does not allow this',
	});
it.each([
	[
		'items.list',
		{ ...A, sort: '-door_code,title' },
		'/items/articles',
		[{ door_code: { _eq: null } }, { title: { _eq: null } }],
	],
	[
		'items.list',
		{ ...A, sort: 'author.token' },
		'/items/articles',
		[{ author: { token: { _eq: null } } }],
	],
	[
		'users.list',
		{ sort: 'tfa_secret' },
		'/users',
		[{ tfa_secret: { _eq: null } }],
	],
	[
		'files.list',
		{ sort: 'uploaded_by.password' },
		'/files',
		[{ uploaded_by: { password: { _eq: null } } }],
	],
	[
		'items.aggregate',
		{
			...A,
			aggregate: { count: ['*'], min: ['door_code'] },
			groupBy: ['year(updated)', 'status'],
		},
		'/items/articles',
		[
			{ door_code: { _eq: null } },
			{ updated: { _eq: null } },
			{ status: { _eq: null } },
		],
	],
] as const)(
	'%s asks first whether %j names a hidden value',
	async (id, args, path, tests) => {
		serve({ [`GET ${path}`]: HIDDEN() });
		expect(await failure(run(id, args))).toMatchObject({
			status: 400,
			message: expect.stringContaining('takes no hidden values'),
		});
		expect(calls.map(({ url }) => url)).toEqual([
			`${path}?filter=${JSON.stringify({ _and: tests })}&limit=0`,
		]);
		serve({ [`GET ${path}`]: refused('FORBIDDEN') });
		expect(await failure(run(id, args))).toMatchObject({ status: 403 });
		serve({ [`GET ${path}`]: [] });
		calls = [];
		await run(id, args);
		expect(calls).toHaveLength(2);
	},
);

it('counts all items without a look before it', async () => {
	serve({ 'GET /items/articles': [{ count: 3 }] });
	expect(
		await run('items.aggregate', { ...A, aggregate: { count: ['*'] } }),
	).toEqual({ groups: [{ count: 3 }] });
	expect(calls).toHaveLength(1);
});

it.each([
	['12.8.0', {}, true],
	['11.17.0', {}, true],
	['11.16.9', {}, false],
	[undefined, {}, false],
	[
		'11.2.0',
		{
			'GET /fields/articles': [
				field('id', 'integer'),
				field('title'),
				field('door_code', 'hash', ['hash', 'conceal']),
			],
		},
		true,
	],
	[
		'11.2.0',
		{
			'GET /fields/articles': [field('title')],
			'GET /permissions/me': {
				articles: { read: { access: 'full', fields: ['title'] } },
			},
		},
		false,
	],
	['11.2.0', { 'GET /fields/articles': undefined }, false],
])(
	'searches items on %s only where nothing hidden is found (%#)',
	async (version, more, fine) => {
		for (const [id, args] of [
			['items.list', {}],
			['items.aggregate', { aggregate: { count: ['*'] } }],
		] as const) {
			serve({
				'GET /fields/articles': [
					field('title'),
					field('pin', 'string', ['conceal']),
				],
				'GET /server/info': { version },
				'GET /items/articles': [],
				'GET /permissions/me': {
					articles: { read: { access: 'full', fields: ['*'] } },
				},
				...more,
			});
			calls = [];
			const search = run(id, { ...A, ...args, search: 'summer' });
			if (fine) await search;
			else
				expect(await failure(search)).toMatchObject({
					status: 400,
					message: expect.stringContaining(
						'before Directus 11.17 a search can look into hidden values',
					),
				});
			expect(calls.some(({ url }) => url.includes('search=summer'))).toBe(fine);
		}
	},
);

it.each([
	['versions.list', { ...A, id: 5 }, 'versions'],
	['folders.list', { search: 'x' }, 'folders'],
	['flows.list', {}, 'flows'],
] as const)('%s goes on where a page ends', async (id, args, name) => {
	serve({ [`GET /${name}`]: json({ data: [], meta: { filter_count: 120 } }) });
	expect(await run(id, { ...args, limit: 20, page: 3 })).toEqual({
		[name]: [],
		total: 120,
	});
	expect(calls.at(-1)!.url).toMatch(
		/sort=(date_created|name),id&limit=20&page=3&meta=filter_count/,
	);
	await run(id, args);
	expect(calls.at(-1)!.url).toContain('limit=50&meta');
});

it('searches people, files and folders by the fields it shows', async () => {
	serve({ 'GET /users': [], 'GET /files': [], 'GET /folders': [] });
	const test = (names: string[], word: string) => ({
		_or: names.map((name) => ({ [name]: { _icontains: word } })),
	});
	const status = { status: { _eq: 'active' } };
	await run('users.list', { search: ' Kim  example', where: status });
	await run('files.list', { search: 'summer', folder: NO });
	await run('folders.list', { search: 'summer' });
	const people = ['first_name', 'last_name', 'email'];
	expect(
		calls.map(({ url }) =>
			JSON.parse(new URLSearchParams(url.split('?')[1]).get('filter')!),
		),
	).toEqual([
		{
			_and: [{ _and: [test(people, 'Kim'), test(people, 'example')] }, status],
		},
		{
			_and: [
				{ folder: { _eq: NO } },
				{
					_and: [test(['title', 'description', 'filename_download'], 'summer')],
				},
			],
		},
		{ _and: [test(['name'], 'summer')] },
	]);
	expect(calls.some(({ url }) => url.includes('search='))).toBe(false);
});

it.each([
	[{ action: { _eq: 'delete' }, collection: { _in: ['articles'] } }, true],
	[
		{
			_and: [
				{ user: { email: { _contains: 'kim' } } },
				{
					_or: [{ user: { _eq: NO } }, { timestamp: { _gt: '$NOW(-1 day)' } }],
				},
			],
		},
		true,
	],
	[{ user: { _and: [{ first_name: { _eq: 'Kim' } }] } }, true],
	[
		{
			revisions: {
				data: {
					_json: { 'options.headers[0].value': { _starts_with: 'Bearer s' } },
				},
			},
		},
		false,
	],
	[
		{ _or: [{ action: { _eq: 'x' } }, { revisions: { id: { _gt: 0 } } }] },
		false,
	],
	[{ user: { token: { _nnull: true } } }, false],
	[{ user: { role: { name: { _eq: 'x' } } } }, false],
	[{ user: { _some: { token: { _nnull: true } } } }, false],
	[{ comment: { _contains: 'x' } }, false],
	[{ action: { name: { _eq: 'x' } } }, false],
])('asks the activity %j', (where, fine) => {
	expect(inputs['activity.list'].safeParse({ where }).success).toBe(fine);
});

it.each([
	[rules({ status: { _eq: 'published' } }), true],
	[
		rules({
			_and: [
				{ price: { _gt: 0 } },
				{ status: { _in: ['published', 'archived'] } },
			],
		}),
		true,
	],
	[
		rules({
			_or: [{ status: { _neq: 'draft' } }, { status: { _nin: 'draft,old' } }],
		}),
		true,
	],
	[
		rules(
			{ status: { _eq: 'published' } },
			{ price: { _gt: 0 }, status: { _eq: 'archived' } },
		),
		true,
	],
	// _eq takes one value, also one with a comma in it.
	[rules({ status: { _eq: 'published,draft' } }), true],
	[rules({ status: { _in: 'published,draft' } }), false],
	[rules({}), false],
	[rules(null as never), false],
	[rules({ status: { _eq: 'published' } }, {}), false],
	[
		rules({ _or: [{ status: { _eq: 'published' } }, { price: { _gt: 0 } }] }),
		false,
	],
	[rules({ _or: [] }), false],
	[rules({ status: { _in: 'Draft,published' } }), false],
	[rules({ status: { _eq: ' DRAFT ' } }), false],
	[rules({ status: { _neq: 'Draft' } }), false],
	[rules({ status: { _nnull: true } }), false],
	[rules({ author: { status: { _eq: 'active' } } }), false],
	[
		[
			{ policy: { admin_access: true, permissions: [] } },
			...rules({ status: { _eq: 'published' } }),
		],
		false,
	],
])('reads the rule for visitors %j', async (access, kept) => {
	serve({ 'GET /access': access });
	const save = run('items.create', {
		...A,
		data: { title: 'x', status: 'draft' },
	});
	if (kept) await save;
	else
		expect((await failure(save)).message).toContain(
			'visitors may read articles with its drafts, so this would show at once. Use items.createLive',
		);
	expect(changes()).toHaveLength(kept ? 1 : 0);
});

it.each([
	[
		'some of the rules',
		{ directus_permissions: { read: { access: 'partial', fields: ['*'] } } },
	],
	['no policies', { directus_policies: undefined }],
	[
		'policies without their rules',
		{
			directus_policies: {
				read: { access: 'full', fields: ['id', 'name', 'admin_access'] },
			},
		},
	],
	['no right to read them', { directus_access: { read: { access: 'none' } } }],
	['nothing at all', undefined],
])('saves no draft for a token that sees %s', async (_, more) => {
	// The drafts that are there are hidden from visitors. That proves nothing about this one.
	serve({
		'GET /permissions/me': more && { ...sees, ...more },
		'GET /items/articles': [{ id: 5 }],
		'VISITOR GET /items/articles': [],
	});
	const error = await failure(
		run('items.update', { ...A, id: 5, data: { title: 'x' } }),
	);
	expect(error).toMatchObject({
		status: 400,
		message: expect.stringContaining(
			'Use items.updateLive, or give it full read access to directus_access, directus_policies and directus_permissions',
		),
	});
	expect(error.message.length).toBeLessThanOrEqual(200);
	expect(changes()).toEqual([]);
	expect(calls.some(({ url }) => url.startsWith('/access'))).toBe(false);
});

it('saves a draft with the fields of the rules it needs, and asks for all rules of the collection', async () => {
	const read = (...fields: string[]) => ({ read: { access: 'full', fields } });
	serve({
		'GET /permissions/me': {
			directus_access: read('role', 'user', 'policy'),
			directus_policies: read('admin_access', 'permissions'),
			directus_permissions: read('collection', 'action', 'permissions'),
		},
	});
	await run('items.update', { ...A, id: 5, data: { title: 'x' } });
	expect(changes()).toHaveLength(1);
	expect(calls.find(({ url }) => url.startsWith('/access'))!.url).toContain(
		'deep={"policy":{"permissions":{"_filter":{"collection":{"_eq":"articles"},"action":{"_eq":"read"}},"_limit":-1}}}',
	);
	// Visitors may read it, so an answer without a rule for it is not the whole answer.
	for (const access of [[], rules()]) {
		serve({ 'GET /access': access });
		expect(
			await says('items.update', { ...A, id: 5, data: { title: 'x' } }),
		).toContain('may not see the rules for visitors');
		expect(changes()).toHaveLength(1);
	}
});

it('repeats only names of fields the collection has', async () => {
	const failed = (...names: Raw[]) =>
		json(
			{
				errors: names.map((name) => ({
					message: 'vendor words',
					extensions: { code: 'FAILED_VALIDATION', field: name },
				})),
			},
			400,
		);
	serve({
		'POST /items/articles': failed('title', 'kim@example.org', 'Kim', 7),
	});
	const said = await says('items.createLive', {
		...A,
		items: [{ title: 'x' }],
	});
	expect(said).toMatch(/Check title\.$/);
	expect(said).not.toMatch(/kim/i);
	serve({
		'GET /items/articles': refused('FORBIDDEN', 403, {
			reason:
				'You don\'t have permission to access fields "door_code", "nope" in collection "articles"',
		}),
	});
	expect(
		await says('items.list', { ...A, fields: ['door_code', 'nope'] }),
	).toMatch(/Check door_code\.$/);
	serve({
		'GET /fields/articles': undefined,
		'POST /items/articles': failed('title'),
	});
	expect(
		await says('items.createLive', { ...A, items: [{ title: 'x' }] }),
	).not.toContain('Check');
	serve({
		'POST /users': refused('RECORD_NOT_UNIQUE', 400, { field: 'email' }),
		'GET /fields/directus_users': [field('email')],
	});
	expect(
		await says('users.create', {
			email: 'sam@example.org',
			password: 'example-Passw0rd',
		}),
	).toMatch(/Check email\.$/);
});

it.each([
	[{ nope: 1 }, 'articles has no field for one of the names given'],
	[{ door_code: '**********' }, 'the stars Directus shows'],
	[{ author: { email: 'new@example.org' } }, 'give its id'],
	[{ title: ['x'] }, 'does not take a list'],
	[{ line: 'x' }, 'no value of its own'],
	[{ notes: null }, 'takes new records as objects'],
	[{ notes: [3] }, 'taken away from where it is'],
	[{ notes: [{ id: 3, text: 'x' }] }, 'would change one that is there'],
	[{ notes: [{ article: 3 }] }, 'filled in by itself'],
	[{ notes: [{ nope: 1 }] }, 'notes has no field for one of the names given'],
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

it('hides hidden values in what a write gives back', async () => {
	const saved = {
		id: 5,
		title: 'x',
		door_code: '1234',
		extra: { door_code: 'a' },
		author: 'someone',
		notes: [1],
		gone: 'y',
	};
	const told = { ...saved, door_code: '**********', gone: '**********' };
	const item = { ...A, id: 5, data: { title: 'x' } };
	serve({ 'POST /items/articles': saved, 'PATCH /items/articles/5': saved });
	for (const [id, args] of [
		['items.create', { ...A, data: { title: 'x' } }],
		['items.update', item],
		['items.updateLive', item],
	] as const)
		expect(await run(id, args)).toEqual({ item: told });
	serve({
		'POST /items/articles': [saved, saved],
		'PATCH /items/articles': [saved],
		'GET /items/articles': [{ id: 5 }],
	});
	for (const id of ['items.createMany', 'items.createLive'] as const)
		expect(
			await run(id, { ...A, items: [{ title: 'x' }, { title: 'x' }] }),
		).toEqual({ items: [told, told] });
	expect(
		await run('items.updateMany', { ...A, ids: [5], data: { title: 'x' } }),
	).toEqual({ items: [told] });
	serve({
		'GET /fields/site': [
			field('id', 'integer'),
			field('name'),
			field('key', 'string', ['conceal']),
		],
		'PATCH /items/site': { id: 1, name: 'x', key: 'k' },
	});
	expect(
		await run('singletons.update', { collection: 'site', data: { name: 'x' } }),
	).toEqual({ item: { id: 1, name: 'x', key: '**********' } });
	// What was saved is told even where nothing comes back.
	serve({ 'PATCH /items/articles/5': null });
	expect(await run('items.update', item)).toEqual({ item: null });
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
	it('hides it in linked records too, and what it cannot place', async () => {
		const pin = {
			'GET /fields/notes': [
				field('id', 'integer'),
				field('text'),
				field('pin', 'string', ['conceal']),
			],
		};
		const current = {
			notes: {
				create: [{ text: 'a', pin: 'sesame' }],
				update: [],
				delete: [3],
			},
			tags: [1, { id: 2, note: 'sesame' }],
			extra: { pin: 'mine' },
			line: { a: 'sesame' },
			gone: 'sesame',
			author: { email: 'sesame' },
		};
		serve({
			...pin,
			[`GET /versions/${NO}`]: version,
			[`GET /versions/${NO}/compare`]: {
				outdated: false,
				mainHash: 'abc',
				current,
				main: null,
			},
		});
		const stars = '**********';
		expect(await run('versions.compare', { id: NO })).toMatchObject({
			changes: {
				notes: { create: [{ text: 'a', pin: stars }], update: [], delete: [3] },
				tags: [1, { id: 2, note: stars }],
				extra: { pin: 'mine' },
				line: stars,
				gone: stars,
				author: stars,
			},
			main: null,
		});
	});
	it('shows nothing where hidden values cannot be told', async () => {
		serve({
			'GET /versions': [version],
			'GET /fields/articles': undefined,
			'GET /revisions/3': {
				id: 3,
				collection: 'articles',
				item: '5',
				data: { door_code: 'sesame' },
			},
		});
		expect(
			await says('items.get', { ...A, id: 5, version: 'draft' }),
		).toContain('app access');
		expect(await says('revisions.get', { id: 3 })).toContain('app access');
	});
	it('does not put a hidden value into a version', async () => {
		serve({
			[`GET /versions/${NO}`]: version,
			'GET /fields/notes': [field('id', 'integer'), field('pin', 'hash')],
		});
		expect(
			await says('versions.save', { id: NO, data: { door_code: 'x' } }),
		).toContain('a version would show it');
		expect(
			await says('versions.save', {
				id: NO,
				data: { notes: { create: [{ pin: 'x' }] } },
			}),
		).toContain('pin is a hidden value');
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
		['bigInteger', '9007199254740993', '9007199254740992', true],
		['bigInteger', '9007199254740993', '9007199254740993', false],
		['decimal', '0.10', 0.1, false],
		['decimal', '-12345678901234567890.10', '-12345678901234567890.1', false],
		['decimal', '12345678901234567890.11', '12345678901234567890.1', true],
		['float', '1e-7', 1e-7, false],
		['decimal', null, '0', true],
	])('compares the %s %s with %s', async (type, was, is, changed) => {
		serve({
			'GET /fields/articles': [field('id', 'integer'), field('price', type)],
			'GET /items/articles/5': { id: 5, price: is },
			'GET /revisions/3': {
				id: 3,
				collection: 'articles',
				item: '5',
				data: { price: was },
			},
		});
		expect(await run('revisions.restore', { id: 3 })).toMatchObject({
			restored: changed ? ['price'] : [],
		});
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
	it('says what is there when the link fails, and deletes nothing', async () => {
		serve(made);
		const error = await failure(run('fields.createLink', args));
		expect(error.message).toContain(
			'the field category is there, but maybe not its link to categories',
		);
		// The link can be there although its answer got lost, and then the same call is refused.
		expect(error.message).toContain(
			'See collections.get: without the link, the same call again adds it',
		);
		expect(error).not.toHaveProperty('status');
		expect(changes().map(({ method, url }) => `${method} ${url}`)).toEqual([
			'POST /fields/articles',
			'POST /relations',
		]);
	});
	it('finishes a field that was left without its link', async () => {
		const there = {
			'GET /fields/articles/category': {
				...field('category', 'integer', ['m2o']),
				collection: 'articles',
			},
		};
		serve({
			...made,
			...there,
			'GET /items/articles': [],
			'POST /relations': { collection: 'articles' },
		});
		expect(await run('fields.createLink', args)).toEqual({
			field: { collection: 'articles', field: 'category', type: 'integer' },
		});
		expect(changes().map(({ url }) => url)).toEqual(['/relations']);
		serve({ ...made, ...there, 'GET /items/articles': [] });
		expect(await failure(run('fields.createLink', args))).toMatchObject({
			status: 403,
		});
		for (const more of [
			{
				'GET /relations/articles/category': link(
					'articles',
					'category',
					'categories',
				),
			},
			{ 'GET /fields/articles/category': field('category', 'string') },
		]) {
			serve({ ...made, ...there, ...more });
			expect(await says('fields.createLink', args)).toContain(
				'has a field category already',
			);
			expect(changes()).toHaveLength(2);
		}
		// One that holds values was made for something else.
		serve({ ...made, ...there, 'GET /items/articles': [{ category: 3 }] });
		expect(await says('fields.createLink', args)).toContain(
			'and it holds values',
		);
		expect(changes()).toHaveLength(2);
	});
	it('finishes a link to records with a uuid, with the settings of this call', async () => {
		const uuids = {
			...args,
			field: 'editor',
			to: 'directus_users',
			note: 'Who checks it',
			required: true,
		};
		const half = {
			...field('editor', 'string', ['m2o'], { max_length: 36 }),
			collection: 'articles',
		};
		const all = {
			'GET /fields/directus_users': [field('id', 'uuid')],
			'GET /fields/articles/editor': half,
			'GET /items/articles': [],
			'POST /relations': {},
			'PATCH /fields/articles/editor': half,
		};
		serve(all);
		expect(await run('fields.createLink', uuids)).toEqual({
			field: { collection: 'articles', field: 'editor', type: 'string' },
		});
		expect(
			changes().map(({ method, url, body }) => [
				method,
				url,
				Object.keys(body as object),
			]),
		).toEqual([
			['PATCH', '/fields/articles/editor', ['meta']],
			[
				'POST',
				'/relations',
				['collection', 'field', 'related_collection', 'schema', 'meta'],
			],
		]);
		expect(changes()[0]!.body).toEqual({
			meta: { note: 'Who checks it', required: true },
		});
		serve({
			...all,
			'GET /fields/articles/editor': field('editor', 'string', ['m2o'], {
				max_length: 255,
			}),
		});
		expect(await says('fields.createLink', uuids)).toContain(
			'has a field editor already',
		);
		// Without the settings the link is not made, so the same call again finishes both.
		serve({ ...all, 'PATCH /fields/articles/editor': refused('FORBIDDEN') });
		calls = [];
		expect(await failure(run('fields.createLink', uuids))).toMatchObject({
			status: 403,
		});
		expect(changes().map(({ method }) => method)).toEqual(['PATCH']);
		serve({ ...all, 'POST /relations': refused('FORBIDDEN') });
		expect(await failure(run('fields.createLink', uuids))).not.toHaveProperty(
			'status',
		);
	});
	const rule = (
		collection: string,
		permissions: Raw,
		validation: Raw = null,
	) => ({ 'GET /permissions': [{ collection, permissions, validation }] });
	const gone = {
		'GET /fields/articles/title': field('title'),
		'GET /fields/articles/author': field('author', 'uuid'),
		'DELETE /fields/articles/title': null,
		'DELETE /fields/articles/author': null,
		'DELETE /collections/articles': null,
	};
	it('keeps the status field', async () => {
		serve({ 'GET /fields/articles/status': field('status') });
		expect(await says('fields.delete', { ...A, field: 'status' })).toContain(
			'this is the status field',
		);
		expect(changes()).toEqual([]);
	});
	it.each([
		[
			rule('articles', {
				_and: [{ price: { _gt: 0 } }, { title: { _nempty: true } }],
			}),
			false,
		],
		[rule('articles', null, { title: { _nnull: true } }), false],
		[rule('articles', { 'year(title)': { _eq: 1 } }), false],
		[rule('notes', { article: { title: { _eq: 'x' } } }), false],
		[rule('notes', { title: { _eq: 'x' } }), true],
		[rule('notes', { author: { title: { _eq: 'x' } } }), false],
		[rule('articles', { author: { title: { _eq: 'x' } } }), true],
		// Where that list leads is not known.
		[
			rule('articles', {
				author: { articles: { _some: { title: { _eq: 'x' } } } },
			}),
			false,
		],
		[rule('articles', { notes: { _some: { title: { _eq: 'x' } } } }), true],
		[
			rule('articles', {
				notes: { _none: { _and: [{ article: { title: { _eq: 'x' } } }] } },
			}),
			false,
		],
		[rule('blocks', { 'item:articles': { title: { _eq: 'x' } } }), false],
		[rule('blocks', { 'item:notes': { title: { _eq: 'x' } } }), true],
		[
			rule('people', { '$FOLLOW(articles,author)': { title: { _eq: 'x' } } }),
			false,
		],
		[rule('people', { team: { _eq: '$CURRENT_USER.title' } }), false],
		[
			{
				...rule('articles', { author: { title: { _eq: 'x' } } }),
				'GET /relations': undefined,
			},
			false,
		],
		[rule('articles', { status: { _in: ['title'] } }), true],
		[{ 'GET /permissions': refused('FORBIDDEN') }, false],
	])(
		'deletes a field only where no rule needs it (%#)',
		async (rules, fine) => {
			serve({ ...gone, ...rules });
			if (fine)
				expect(await run('fields.delete', { ...A, field: 'title' })).toEqual({
					deleted: true,
				});
			else
				expect(await says('fields.delete', { ...A, field: 'title' })).toMatch(
					/a rule of a policy uses this field|may not do this/,
				);
			expect(changes()).toHaveLength(fine ? 1 : 0);
		},
	);
	it('looks at the list on the other side of a link, and at the links to a collection', async () => {
		serve({
			...gone,
			...rule('people', { articles: { _some: { title: { _eq: 'x' } } } }),
			'GET /relations': [
				link('articles', 'author', 'people', { one_field: 'articles' }),
			],
		});
		expect(await says('fields.delete', { ...A, field: 'author' })).toContain(
			'a rule of a policy uses this field',
		);
		serve({ ...gone, ...rule('notes', { article: { _nnull: true } }) });
		expect(await says('collections.delete', A)).toContain(
			'a rule of a policy uses this field or a link to it',
		);
		// The list of articles a person has goes with them.
		serve({
			...gone,
			...rule('people', { articles: { _some: { title: { _eq: 'x' } } } }),
			'GET /relations': [
				link('articles', 'author', 'people', { one_field: 'articles' }),
			],
		});
		expect(await says('collections.delete', A)).toContain(
			'a rule of a policy uses this field or a link to it',
		);
		serve({
			...gone,
			...rule('blocks', { 'item:articles': { _nnull: true } }),
			'GET /fields/blocks/item': field('item'),
			'GET /collections/blocks': { collection: 'blocks', meta: null },
			'GET /relations': [
				{ ...link('blocks', 'item', ''), related_collection: null },
			],
		});
		expect(
			await says('fields.delete', { collection: 'blocks', field: 'item' }),
		).toContain('a rule of a policy uses this field');
		expect(changes()).toEqual([]);
		serve(gone);
		expect(await run('collections.delete', A)).toEqual({ deleted: true });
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
	it.each(['boss', 'deputy'])(
		'gives the rights of an administrator only when that is said (%s)',
		async (role) => {
			const who = { id: NO, role: 'boss', policies: [] };
			const table = {
				'GET /users': [],
				'POST /users': who,
				[`GET /users/${NO}`]: who,
				[`PATCH /users/${NO}`]: who,
				'POST /users/invite': null,
			};
			const add = {
				email: 'sam@example.org',
				password: 'example-Passw0rd',
				role,
			};
			for (const [id, args] of [
				['users.create', add],
				['users.invite', { email: add.email, role }],
				['users.update', { id: NO, role }],
				['users.update', { id: NO, password: add.password }],
				['users.update', { id: NO, email: add.email }],
			] as const) {
				serve(table);
				calls = [];
				expect(await failure(run(id, args))).toMatchObject({
					status: 400,
					message: expect.stringContaining(
						'makes an administrator, who may see and change everything. Give administrator: true',
					),
				});
				expect(changes()).toEqual([]);
				if (id === 'users.invite') continue;
				await run(id, { ...args, administrator: true });
				expect(changes()).toHaveLength(1);
				expect(changes()[0]!.body).not.toHaveProperty('administrator');
			}
			serve({
				...table,
				'GET /roles': [
					json({ errors: [{ extensions: { code: 'FORBIDDEN' } }] }, 403),
					json({ data: [{ id: role, name: 'x' }] }),
				],
			});
			expect(await says('users.create', add)).toContain(
				'the token may not see whether this role makes an administrator',
			);
			serve({ ...table, 'GET /roles': [] });
			expect(await failure(run('users.create', add))).toMatchObject({
				status: 404,
			});
		},
	);
	it.each([
		[
			'a policy of their own',
			{
				policies: [
					{ policy: { admin_access: false } },
					{ policy: { admin_access: true } },
				],
			},
			{},
			'this user is an administrator',
		],
		[
			'a policy without a right to read it',
			{ policies: [{ policy: null }] },
			{},
			'may not see whether this user is',
		],
		[
			'a policy named by its id',
			{ policies: ['x'] },
			{},
			'may not see whether this user is',
		],
		['policies that are not shown', {}, {}, 'may not see whether this user is'],
		[
			'policies the token may see in part',
			{ policies: [] },
			{
				'GET /permissions/me': {
					...sees,
					directus_policies: { read: { access: 'partial', fields: ['*'] } },
				},
			},
			'may not see whether this user is',
		],
		[
			'a role above it that is not shown',
			{ policies: [], role: 'lost' },
			{},
			'may not see whether this role makes',
		],
		[
			'a role with a policy that is not shown',
			{ policies: [], role: 'odd' },
			{},
			'may not see whether this role makes',
		],
	])(
		'asks before somebody with %s gets a new password',
		async (_, about, more, words) => {
			const table = {
				[`GET /users/${NO}`]: { id: NO, role: null, ...about },
				[`PATCH /users/${NO}`]: { id: NO },
				'GET /roles': [
					{ id: 'lost', name: 'Lost', parent: 'hidden', policies: [] },
					{ id: 'odd', name: 'Odd', policies: [{ policy: null }] },
				],
				...more,
			};
			for (const change of [
				{ password: 'example-Passw0rd' },
				{ email: 'new@example.org' },
			]) {
				serve(table);
				calls = [];
				expect(
					await failure(run('users.update', { id: NO, ...change })),
				).toMatchObject({
					status: 400,
					message: expect.stringContaining(words),
				});
				expect(changes()).toEqual([]);
				await run('users.update', { id: NO, ...change, administrator: true });
				expect(changes().map(({ body }) => body)).toEqual([change]);
			}
		},
	);
	it('gives a new password to somebody who is known to be no administrator', async () => {
		for (const about of [
			{ role: null, policies: [] },
			{ role: NO, policies: [{ policy: { admin_access: false } }] },
		]) {
			calls = [];
			serve({
				[`GET /users/${NO}`]: { id: NO, ...about },
				[`PATCH /users/${NO}`]: { id: NO },
			});
			await run('users.update', { id: NO, password: 'example-Passw0rd' });
			expect(changes()).toHaveLength(1);
		}
	});
	it('lists roles by the page, and says nothing about rights it cannot tell', async () => {
		serve();
		expect(await run('roles.list', { limit: 1, page: 3 })).toEqual({
			roles: [
				{
					id: 'deputy',
					name: 'Deputy',
					parent: 'boss',
					admin_access: true,
					policies: [],
				},
			],
			total: 3,
		});
		expect(await run('roles.list', { limit: 1 })).toMatchObject({
			roles: [{ id: NO, admin_access: false }],
			total: 3,
		});
		serve({ 'GET /permissions/me': undefined });
		expect(await run('roles.list', {})).toMatchObject({
			roles: [
				{ id: NO, admin_access: undefined },
				{ id: 'boss', admin_access: true },
				{ id: 'deputy', admin_access: true },
			],
		});
	});
	it('changes other details of an administrator as they are', async () => {
		serve({
			[`GET /users/${NO}`]: { id: NO, role: 'boss' },
			[`PATCH /users/${NO}`]: { id: NO },
		});
		await run('users.update', { id: NO, location: 'Berlin' });
		expect(changes()[0]!.body).toEqual({ location: 'Berlin' });
		expect(
			inputs['users.update'].safeParse({ id: NO, administrator: true }).success,
		).toBe(false);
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
		const after = (role: string) => ({
			'GET /users': [
				json({ data: [] }),
				json({ data: [{ email: 'sam@example.org', status: 'invited', role }] }),
			],
			'POST /users/invite': null,
		});
		serve(after('other'));
		expect(await says('users.invite', invite)).toContain(
			'does not have this role. Check the outcome',
		);
		serve(after(NO));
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
	it('gives back neither the request nor the settings of the server', async () => {
		const answer = (body: Raw) => ({
			...flow('webhook', { method: 'POST' }),
			[`POST /flows/trigger/${NO}`]: new Response(
				typeof body === 'string' ? body : JSON.stringify(body),
			),
		});
		serve(
			answer({
				$trigger: {
					body: { a: 1 },
					headers: { authorization: 'Bearer fixture' },
				},
				$last: [{ headers: { 'x-key': 'k' }, data: 'It has fixture in it' }],
				$env: { SHOP: 'k' },
				$accountability: { user: 'me' },
			}),
		);
		expect(await run('flows.run', { id: NO })).toEqual({
			started: true,
			result: {
				$trigger: { body: { a: 1 } },
				$last: [{ data: 'It has ********** in it' }],
			},
		});
		serve(answer('Hello Bearer fixture'));
		expect(await run('flows.run', { id: NO })).toEqual({
			started: true,
			result: 'Hello Bearer **********',
		});
	});
	it('finds the token however JSON spells it', async () => {
		const hook = (text: string) => ({
			...flow('webhook', { method: 'POST' }),
			[`POST /flows/trigger/${NO}`]: new Response(text),
		});
		serve(
			hook(
				'{"value":"\\u0066ixture","\\u0066ixture":["a \\u0066ixture b"],"n":5}',
			),
		);
		expect(await run('flows.run', { id: NO })).toEqual({
			started: true,
			result: { value: '**********', '**********': ['a ********** b'], n: 5 },
		});
		serve(hook(`${'x'.repeat(9996)}fixture`));
		expect(Object(await run('flows.run', { id: NO })).result).toBe(
			`${'x'.repeat(9996)}****`,
		);
		serve(hook('{"pin":12345678}'));
		expect(
			await send(
				JSON.stringify({ baseUrl: ORIGIN, key: '12345678' }),
				'flows.run',
				{ id: NO },
			),
		).toEqual({ started: true, result: { pin: '**********' } });
	});
	it('shows no settings of an automation that can hold keys', async () => {
		serve({
			'GET /flows': [
				{
					id: NO,
					name: 'On save',
					trigger: 'event',
					options: {
						type: 'action',
						scope: ['items.create'],
						collections: ['articles'],
						secret: 'x',
					},
				},
			],
		});
		expect(await run('flows.list', {})).toEqual({
			flows: [
				{
					id: NO,
					name: 'On save',
					trigger: 'event',
					scope: ['items.create'],
					collections: ['articles'],
				},
			],
		});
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
	serve({
		'POST /items/articles': answer,
		'GET /fields/articles': [field('id'), field('title'), field('slug')],
	});
	const said = await says('items.createLive', {
		...A,
		items: [{ title: 'x' }],
	});
	expect(said).toContain(words);
	expect(said).not.toContain('vendor words');
});
