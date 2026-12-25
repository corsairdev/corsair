import { createCorsair } from 'corsair/core';
import { send, server } from './client';
import { endpointMeta } from './endpoints';
import { pocketbase } from './index';

const options = JSON.stringify({
	baseUrl: 'https://pocketbase.example.org',
	key: 'super-token',
});
const json = (body: object, status = 200) => Response.json(body, { status });
const field = (name: string, type: string) => ({ name, type });
// As PocketBase 0.40.6 gave them, cut to the parts that are read.
const clients = {
	name: 'clients',
	type: 'base',
	system: false,
	fields: [
		field('id', 'text'),
		field('name', 'text'),
		field('email', 'email'),
		field('seats', 'number'),
		field('tags', 'select'),
		field('logo', 'file'),
		field('docs', 'file'),
		field('expand', 'file'),
	],
};
const users = {
	name: 'users',
	type: 'auth',
	system: false,
	fields: [
		'id',
		'password',
		'tokenKey',
		'email',
		'emailVisibility',
		'verified',
		'name',
	].map((name) => field(name, 'text')),
};
const links = {
	name: '_externalAuths',
	type: 'base',
	system: true,
	fields: [],
};
const row = { id: 'zfhh2ojvlq7okqc', collectionName: 'clients', name: 'Acme' };
const refusal = (status: number, message: string, data = {}) =>
	json({ data, message, status }, status);
const file = (text: string, filename: string) => ({
	base64: Buffer.from(text).toString('base64'),
	filename,
	contentType: 'application/pdf',
});

let replies: Response[] = [];
let calls: { url: string; init: RequestInit }[] = [];
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	calls = [];
	replies = [];
	mock.mockReset().mockImplementation(async (url, init) => {
		calls.push({ url: String(url), init: init ?? {} });
		const reply = replies.shift();
		if (!reply) throw new Error('offline');
		return reply;
	});
});
afterAll(() => {
	mock.mockRestore();
});
const body = (at: number) => JSON.parse(String(calls[at]?.init.body));
const records =
	'https://pocketbase.example.org/api/collections/clients/records';

test.each([
	['pocketbase.example.org', 'https://pocketbase.example.org'],
	['https://pocketbase.example.org/_/', 'https://pocketbase.example.org'],
	[
		'https://pocketbase.example.org/_/?a=1#/collections?collection=clients',
		'https://pocketbase.example.org',
	],
	[
		'https://pocketbase.example.org/_/#/login',
		'https://pocketbase.example.org',
	],
	['https://example.org/pb/api/', 'https://example.org/pb'],
	['http://127.0.0.1:8090/_/', 'http://127.0.0.1:8090'],
])('takes the address %s', (raw, address) => {
	expect(server(raw)).toBe(address);
});

test.each([
	'http://pocketbase.example.org',
	'https://a:b@example.org',
	'https://example.org\\@evil.example',
	'ftp://example.org',
	'https://',
])('refuses the address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

test('reads the collection first, then creates the record', async () => {
	replies = [json(clients), json(row)];
	await expect(
		send(options, 'records.create', {
			collection: 'clients',
			data: { name: 'Acme', 'tags+': ['new'] },
			fields: 'id,name',
		}),
	).resolves.toEqual(row);
	expect(calls.map(({ url, init }) => [init.method, url])).toEqual([
		['GET', 'https://pocketbase.example.org/api/collections/clients'],
		['POST', `${records}?fields=id%2Cname`],
	]);
	expect(body(1)).toEqual({ name: 'Acme', 'tags+': ['new'] });
	expect(new Headers(calls[1]?.init.headers).get('Authorization')).toBe(
		'super-token',
	);
});

test.each([
	['name', 'name,id'],
	['name,expand.client.id', 'name,expand.client.id,id'],
	['name, id', 'name, id'],
	['', ''],
	['*,expand.client.name', '*,expand.client.name'],
])('returns the id beside the fields %s', async (fields, asked) => {
	replies = [json(row), json(clients), json(clients), json(row), json(clients)];
	await send(options, 'records.get', {
		collection: 'clients',
		id: row.id,
		fields,
	});
	await send(options, 'records.update', {
		collection: 'clients',
		id: row.id,
		data: { name: 'A' },
		fields,
	});
	await send(options, 'collections.get', { collection: 'clients', fields });
	expect(
		[0, 3, 4].map((at) =>
			new URL(calls[at]?.url ?? '').searchParams.get('fields'),
		),
	).toEqual([asked, asked, asked]);
});

test('takes the additions and removals a type knows', async () => {
	replies = [json(clients), json(row)];
	const data = {
		'seats+': 1,
		'+tags': ['a'],
		'tags-': ['b'],
		'name:autogenerate': 'x',
	};
	await send(options, 'records.update', {
		collection: 'clients',
		id: row.id,
		data,
	});
	expect(body(1)).toEqual(data);
});

test('changes only what is given', async () => {
	replies = [json(clients), json(row)];
	await send(options, 'records.update', {
		collection: 'clients',
		id: row.id,
		data: { name: null },
	});
	expect([calls[1]?.init.method, calls[1]?.url]).toEqual([
		'PATCH',
		`${records}/${row.id}`,
	]);
	expect(body(1)).toEqual({ name: null });
});

test.each([
	['records.create', clients, { data: { nmae: 'x' } }, 'has no field "nmae"'],
	[
		'records.update',
		clients,
		{ data: { 'name+': 'x' } },
		'name+ does not fit the type of name',
	],
	[
		'records.update',
		clients,
		{ data: { '+seats': 1 } },
		'+seats does not fit the type of seats',
	],
	[
		'records.update',
		clients,
		{ data: { 'email:autogenerate': '' } },
		'does not fit the type of email',
	],
	[
		'records.create',
		clients,
		{ data: {}, files: { name: 'x' } },
		'name is not a file field',
	],
	['records.create', users, { data: { name: 'Ana' } }, 'Use accounts.create'],
	['records.create', links, { data: {} }, 'kept by the server itself'],
	['records.update', links, { data: {} }, 'kept by the server itself'],
	[
		'records.update',
		clients,
		{ data: { logo: null } },
		'Use records.updateFiles',
	],
	[
		'records.update',
		clients,
		{ data: { 'docs-': ['a.pdf'] } },
		'Use records.updateFiles',
	],
	[
		'records.update',
		users,
		{ data: { email: 'x@example.org' } },
		'Use accounts.update',
	],
	[
		'records.update',
		users,
		{ data: { verified: true } },
		'Use accounts.update',
	],
	[
		'records.update',
		users,
		{ data: { 'tokenKey:autogenerate': '' } },
		'Use accounts.update',
	],
	[
		'records.create',
		clients,
		{ data: {}, files: { expand: file('a', 'a.pdf') } },
		"a file field named expand can't be set here",
	],
	[
		'records.updateFiles',
		clients,
		{ remove: { name: ['x'] } },
		'name is not a file field',
	],
	['accounts.create', clients, { password: 'long-pass-1' }, 'has no accounts'],
	[
		'accounts.create',
		users,
		{ password: 'long-pass-1', data: { verified: true } },
		'beside data',
	],
	['accounts.update', clients, { verified: true }, 'has no accounts'],
	['records.create', {}, { data: {} }, 'could not be read'],
] as const)(
	'%s changes nothing when it does not fit (%#)',
	async (id, collection, args, words) => {
		replies = [json(collection)];
		const failed = send(options, id, { collection: 'x', id: 'y', ...args });
		await expect(failed).rejects.toThrow(words);
		await expect(failed).rejects.toThrow('Nothing was changed.');
		expect(calls).toHaveLength(1);
	},
);

test('an email address in a plain collection is an ordinary value', async () => {
	replies = [json(clients), json(row)];
	await send(options, 'records.update', {
		collection: 'clients',
		id: row.id,
		data: { email: 'sam@example.org' },
	});
	expect(body(1)).toEqual({ email: 'sam@example.org' });
});

test('sends files beside the values', async () => {
	replies = [json(clients), json(row)];
	await send(options, 'records.create', {
		collection: 'clients',
		data: { name: 'Acme' },
		files: {
			logo: file('a', 'a.pdf'),
			docs: [file('b', 'b.pdf'), file('c', 'c.pdf')],
		},
	});
	const form = calls[1]?.init.body;
	if (!(form instanceof FormData)) throw new Error('not a form');
	expect(form.get('@jsonPayload')).toBe('{"name":"Acme"}');
	expect(form.getAll('docs').map((one) => (one as File).name)).toEqual([
		'b.pdf',
		'c.pdf',
	]);
	expect((form.get('logo') as File).name).toBe('a.pdf');
	expect([...new Set(form.keys())]).toEqual(['@jsonPayload', 'logo', 'docs']);
});

test('adds and removes files', async () => {
	replies = [json(clients), json(row)];
	await send(options, 'records.updateFiles', {
		collection: 'clients',
		id: row.id,
		add: { docs: file('b', 'b.pdf') },
		remove: { docs: ['old.pdf'] },
	});
	const form = calls[1]?.init.body;
	if (!(form instanceof FormData)) throw new Error('not a form');
	expect(form.get('@jsonPayload')).toBe('{"docs-":["old.pdf"]}');
	expect((form.get('docs+') as File).name).toBe('b.pdf');
});

test('creates and changes accounts, and never repeats the password', async () => {
	replies = [json(users), json(row), json(users), json(row)];
	await send(options, 'accounts.create', {
		collection: 'users',
		email: 'ana@example.org',
		password: 'long-pass-1',
		data: { name: 'Ana' },
	});
	expect(body(1)).toEqual({
		name: 'Ana',
		email: 'ana@example.org',
		password: 'long-pass-1',
		passwordConfirm: 'long-pass-1',
	});
	await send(options, 'accounts.update', {
		collection: 'users',
		id: 'u1',
		verified: false,
	});
	expect(calls[3]?.url).toMatch(/users\/records\/u1$/);
	expect(body(3)).toEqual({ verified: false });
	replies = [
		json(users),
		refusal(400, 'Failed.', {
			'long-pass-1': { code: 'x' },
			email: { code: 'validation_not_unique' },
		}),
	];
	const failed = send(options, 'accounts.create', {
		collection: 'users',
		email: 'ana@example.org',
		password: 'long-pass-1',
	});
	await expect(failed).rejects.toThrow('Check email:validation_not_unique.');
	await expect(failed).rejects.not.toThrow('long-pass-1');
});

const ended = () =>
	refusal(401, 'The request requires valid record authorization token.');
test('never gives what a visitor may see for the whole answer', async () => {
	// One published row, as the server gives it to a token that has ended.
	const some = {
		items: [row],
		page: 1,
		perPage: 30,
		totalItems: 1,
		totalPages: 1,
	};
	const list = () => send(options, 'records.list', { collection: 'clients' });
	const get = () =>
		send(options, 'records.get', { collection: 'clients', id: row.id });
	replies = [json(some), ended()];
	await expect(list()).rejects.toMatchObject({ status: 401 });
	replies = [json(row), ended()];
	await expect(get()).rejects.toMatchObject({ status: 401 });
	replies = [json(some), refusal(503, 'busy')];
	await expect(list()).rejects.toMatchObject({ status: 503 });
	replies = [json(some), json(clients), json(row), json(clients)];
	await expect(list()).resolves.toEqual(some);
	await expect(get()).resolves.toEqual(row);
	const none = { ...some, items: [], totalItems: 0 };
	replies = [json(none), json(clients)];
	await expect(list()).resolves.toEqual(none);
	replies = [
		refusal(404, "The requested resource wasn't found."),
		json(clients),
	];
	await expect(get()).rejects.toMatchObject({ status: 404 });
	// Only a check that starts after the read says that the token was good for it.
	expect(calls.slice(0, 2).map(({ url }) => url)).toEqual([
		records,
		'https://pocketbase.example.org/api/collections/clients',
	]);
	calls = [];
	let answer = (_: Response) => {};
	mock.mockImplementationOnce(async (url, init) => {
		calls.push({ url: String(url), init: init ?? {} });
		return new Promise<Response>((done) => {
			answer = done;
		});
	});
	const slow = list();
	await new Promise((done) => setTimeout(done, 20));
	expect(calls).toHaveLength(1);
	replies = [ended()];
	answer(json(some));
	await expect(slow).rejects.toMatchObject({ status: 401 });
});

test('a batch leaves the collections of the server alone, also by their id', async () => {
	const batch = (...urls: string[]) =>
		send(options, 'records.batch', {
			requests: urls.map((url) => ({
				method: 'POST',
				url,
				body: { name: 'a' },
			})),
		});
	const at = (name: string) => `/api/collections/${name}/records`;
	for (const kept of [
		{ name: '_superusers', type: 'auth', system: true },
		{ name: '_mine' },
		links,
		{},
	]) {
		calls = [];
		replies = [json(clients), json(kept)];
		await expect(batch(at('clients'), at('pbc_3142635823'))).rejects.toThrow(
			"a collection of the server itself can't be changed here",
		);
		expect(calls.map(({ init }) => init.method)).toEqual(['GET', 'GET']);
	}
	calls = [];
	replies = [
		json(clients),
		json([
			{ status: 200, body: row },
			{ status: 200, body: row },
		]),
	];
	await batch(at('clients'), `${at('clients')}/x`);
	expect(calls.map(({ url }) => url)).toEqual([
		'https://pocketbase.example.org/api/collections/clients',
		'https://pocketbase.example.org/api/batch',
	]);
	expect(body(1).requests[1]).toEqual({
		method: 'POST',
		url: `${at('clients')}/x`,
		body: { name: 'a' },
	});
});

test('a view is made by its own operation', async () => {
	replies = [json({ id: 'v', name: 'totals', type: 'view' })];
	await send(options, 'collections.createView', {
		name: 'totals',
		viewQuery: 'SELECT id FROM clients',
	});
	expect([calls[0]?.init.method, calls[0]?.url]).toEqual([
		'POST',
		'https://pocketbase.example.org/api/collections',
	]);
	expect(body(0)).toEqual({
		name: 'totals',
		type: 'view',
		viewQuery: 'SELECT id FROM clients',
	});
	expect(endpointMeta['collections.createView'].riskLevel).toBe('destructive');
});

test('an index is one CREATE INDEX statement and nothing behind it', async () => {
	const { api } = createCorsair({
		plugins: [
			pocketbase({
				baseUrl: 'https://pocketbase.example.org',
				key: 'k',
				permissions: { mode: 'open' },
			}),
		],
	}).pocketbase;
	const made = { name: 'a', type: 'base' as const };
	const good = [
		'CREATE INDEX `ix` ON `a` (`name`)',
		"create unique index `iy` ON `a` (`name`) WHERE `name` != ''",
	];
	for (const index of [
		`${good[0]} WHERE 1=1; DELETE FROM victim`,
		`DELETE FROM victim; ${good[0]}`,
		`${good[0]};`,
		`DELETE FROM victim -- ${good[0]}`,
		'',
	]) {
		const indexes = [good[0]!, index];
		for (const call of [
			() => api.collections.create({ ...made, indexes }),
			() => api.collections.update({ collection: 'a', indexes }),
			() =>
				api.collections.import({
					collections: [{ ...made, indexes }],
					deleteMissing: false,
				}),
			() =>
				api.collections.import({
					collections: [{ ...made, indexes: JSON.stringify(indexes) } as never],
					deleteMissing: false,
				}),
		])
			await expect(call()).rejects.toThrow('Invalid PocketBase');
	}
	expect(calls).toHaveLength(0);
	replies = [json({ id: 'c', ...made, indexes: good })];
	await api.collections.create({ ...made, indexes: good });
	expect(body(0).indexes).toEqual(good);
});

test('refuses unclear input before any call', async () => {
	const { api } = createCorsair({
		plugins: [
			pocketbase({
				baseUrl: 'https://pocketbase.example.org',
				key: 'k',
				permissions: { mode: 'open' },
			}),
		],
	}).pocketbase;
	const batch = (url: string) => () =>
		api.records.batch({ requests: [{ method: 'POST', url }] });
	for (const call of [
		() =>
			api.collections.create({
				name: 'v',
				type: 'view',
				viewQuery: 'SELECT 1 AS id',
			} as never),
		() =>
			api.collections.create({
				name: 'v',
				type: 'base',
				viewQuery: 'SELECT 1 AS id',
			} as never),
		...[
			'/api/collections/_superusers/records',
			'/api/collections/%5fsuperusers/records',
			'/api/collections/clients/records/%2e%2e',
			'/api/collections/a%2fb/records',
			'/api/collections/clients/records/..',
			'/api/collections/../records',
			'/api/collections/a\\b/records',
			'/api/settings',
		].map(batch),
		() => api.settings.update({ smtp: { pasword: 'x' } } as never),
		() => api.settings.update({ s3: { buckets: 'x' } } as never),
		() =>
			api.collections.update({
				collection: 'users',
				options: { oauth: {} },
			} as never),
		() =>
			api.collections.update({
				collection: 'users',
				options: { otp: { enable: true } },
			} as never),
	])
		await expect(call()).rejects.toThrow('Invalid PocketBase');
	expect(calls).toHaveLength(0);
	for (const reply of [
		{},
		{ status: 'rejected' },
		{ error: 'x' },
		{ success: false },
	]) {
		replies = [json(reply)];
		await expect(
			api.settings.update({ batch: { enabled: true } }),
		).rejects.toThrow('Check the outcome before retrying.');
	}
	replies = [json({ meta: {}, smtp: {} })];
	await expect(
		api.settings.update({ smtp: { password: 'x' } }),
	).resolves.toEqual({ meta: {}, smtp: {} });
	expect(body(calls.length - 1)).toEqual({ smtp: { password: 'x' } });
});

test('a record may have fields named error and success', async () => {
	const odd = { ...row, error: 'none', success: false, ok: false };
	replies = [json(odd), json(clients), json({ items: [odd] }), json(clients)];
	await expect(
		send(options, 'records.get', { collection: 'clients', id: 'a' }),
	).resolves.toEqual(odd);
	await expect(
		send(options, 'records.list', { collection: 'clients' }),
	).resolves.toEqual({ items: [odd] });
});

test('downloads a file with a token of its own', async () => {
	replies = [
		json({ token: 'file-token' }),
		new Response('hello', { headers: { 'Content-Type': 'text/plain' } }),
	];
	const app = createCorsair({
		plugins: [
			pocketbase({
				baseUrl: 'https://pocketbase.example.org',
				key: 'super-token',
			}),
		],
	});
	await expect(
		app.pocketbase.api.files.download({
			collection: 'clients',
			recordId: row.id,
			filename: 'a_b.txt',
			thumb: '100x100',
		}),
	).resolves.toMatchObject({ byteLength: 5, contentType: 'text/plain' });
	expect(calls.map(({ url, init }) => [init.method, url])).toEqual([
		['POST', 'https://pocketbase.example.org/api/files/token'],
		[
			'GET',
			`https://pocketbase.example.org/api/files/clients/${row.id}/a_b.txt?token=file-token&thumb=100x100`,
		],
	]);
	replies = [json({})];
	await expect(
		send(options, 'files.download', {
			collection: 'c',
			recordId: 'r',
			filename: 'f',
		}),
	).rejects.toThrow('no file token');
});

test('other settings of a collection go beside the named ones', async () => {
	replies = [json(users)];
	await send(options, 'collections.update', {
		collection: 'users',
		listRule: null,
		options: { authAlert: { enabled: false }, listRule: '' },
	});
	expect(calls[0]?.init.method).toBe('PATCH');
	expect(body(0)).toEqual({ authAlert: { enabled: false }, listRule: null });
});

test.each([
	[
		400,
		'Failed to execute query. Raw error:\nSQL logic error: no such column: nope (1).',
		'sql.run',
		'there is no column nope',
	],
	[
		400,
		'Raw error: SQL logic error: near "FORM": syntax error (1).',
		'sql.run',
		'syntax error near FORM',
	],
	[
		403,
		'Batch requests are not allowed.',
		'records.batch',
		'batch requests are off',
	],
	[
		403,
		'The authorized record is not allowed to perform this action.',
		'logs.list',
		'token of a superuser',
	],
	[
		400,
		'Something went wrong while processing your request.',
		'logs.list',
		'the filter, sort or expand',
	],
	[
		400,
		'Failed: private customer text',
		'collections.delete',
		'the request was not accepted',
	],
] as const)('explains %s %s', async (status, message, id, words) => {
	replies = [refusal(status, message)];
	const failed = send(options, id, {
		requests: [],
		collection: 'c',
		query: 'x',
	});
	await expect(failed).rejects.toThrow(words);
	await expect(failed).rejects.not.toThrow('private');
});

test('names the field of a batch that failed', async () => {
	// The answer of PocketBase 0.40.6 to a record without its required name.
	replies = [
		json(clients),
		refusal(400, 'Batch transaction failed.', {
			requests: {
				'0': {
					code: 'batch_request_failed',
					message: 'Batch request failed.',
					response: {
						data: {
							name: {
								code: 'validation_required',
								message: 'Cannot be blank.',
							},
						},
						message: 'Failed to create record.',
						status: 400,
					},
				},
			},
		}),
	];
	await expect(
		send(options, 'records.batch', {
			requests: [{ method: 'POST', url: '/api/collections/clients/records' }],
		}),
	).rejects.toThrow('Check requests.0.name:validation_required.');
});
