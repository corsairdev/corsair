import { send, server } from './client';
import {
	immichEndpointInputSchemas,
	immichEndpointOutputSchemas,
} from './endpoints/types';
import { immich } from './index';

const options = JSON.stringify({
	baseUrl: 'https://photos.example.org',
	key: 'fixture',
});
const id = '3f1b6c0e-6a55-4c1c-9d0e-5b1c6a7d8e90';

let calls: { url: string; init: RequestInit }[];
let replies: Response[];
const json = (body: object, status = 200) =>
	new Response(JSON.stringify(body), { status });

beforeEach(() => {
	calls = [];
	replies = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		calls.push({ url: String(url), init: init ?? {} });
		return replies.shift() ?? json({});
	});
});
afterEach(() => jest.restoreAllMocks());

test.each([
	['https://photos.example.org', 'https://photos.example.org'],
	['photos.example.org/', 'https://photos.example.org'],
	['https://photos.example.org/api/', 'https://photos.example.org'],
	['https://example.org/immich/api', 'https://example.org/immich'],
	['https://photos.example.org/?a=1#b', 'https://photos.example.org'],
	['http://localhost:2283', 'http://localhost:2283'],
])('reads the server address %s', (raw, expected) => {
	expect(server(raw)).toBe(expected);
});

test.each([
	'http://photos.example.org',
	'https://user:pass@photos.example.org',
	'https://photos.example.org\\@evil.example',
	'ftp://photos.example.org',
	'https://',
])('refuses the server address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

const noRoute = () =>
	json({ message: `Cannot PATCH /api/tags/${id}`, statusCode: 404 }, 404);

test('uses PUT on a server from before Immich 4', async () => {
	replies = [noRoute(), json({ id })];
	await expect(
		send(options, 'tags.update', { id, color: '#ff0000' }),
	).resolves.toEqual({ id });
	expect(calls.map(({ init }) => init.method)).toEqual(['PATCH', 'PUT']);
	expect(calls[1]?.url).toBe(calls[0]?.url);
	expect(calls[1]?.init.body).toBe('{"color":"#ff0000"}');
});

test('does not send a change again for any other failure', async () => {
	for (const [status, message] of [
		[404, 'Tag not found'],
		[500, 'Internal server error'],
		[400, `Cannot PATCH /api/tags/${id}`],
	] as const) {
		calls = [];
		replies = [json({ message }, status)];
		await expect(
			send(options, 'tags.update', { id, color: null }),
		).rejects.toThrow(`(${status})`);
		expect(calls).toHaveLength(1);
	}
});

test('names the permission a key lacks', async () => {
	replies = [
		json({ message: 'Missing required permission: album.create' }, 403),
	];
	await expect(
		send(options, 'albums.create', { albumName: 'Italy' }),
	).rejects.toThrow('the API key lacks the permission album.create');
});

test('names the values the server refused, not what was in them', async () => {
	replies = [
		json(
			{
				message: 'Validation failed',
				errors: [
					{ code: 'custom', path: ['assetIds', 0], message: 'secret-value' },
				],
			},
			400,
		),
	];
	const failed = send(options, 'albums.create', { albumName: 'Italy' });
	await expect(failed).rejects.toThrow('Check assetIds.0.');
	await expect(failed).rejects.not.toThrow('secret-value');
});

test('uploads a photo with its dates and custom data', async () => {
	replies = [json({ id, status: 'created' }, 201)];
	const metadata = [{ key: 'app', value: { album: 'Italy' } }];
	await send(options, 'assets.upload', {
		assetData: {
			base64: Buffer.from('photo').toString('base64'),
			filename: 'a.jpg',
			contentType: 'image/jpeg',
		},
		fileCreatedAt: '2026-12-24T10:00:00Z',
		fileModifiedAt: '2026-12-24T10:00:00Z',
		isFavorite: true,
		metadata,
	});
	const form = calls[0]?.init.body;
	if (!(form instanceof FormData)) throw new Error('not a form');
	expect(calls[0]?.url).toBe('https://photos.example.org/api/assets');
	expect(form.get('metadata')).toBe(JSON.stringify(metadata));
	expect(form.get('isFavorite')).toBe('true');
	expect(form.get('fileCreatedAt')).toBe('2026-12-24T10:00:00Z');
	const file = form.get('assetData');
	if (!(file instanceof File)) throw new Error('not a file');
	expect([file.name, file.type, await file.text()]).toEqual([
		'a.jpg',
		'image/jpeg',
		'photo',
	]);
});

test('leaves passwords out of settings and links', async () => {
	replies = [
		json({
			oauth: { clientId: 'a', clientSecret: 's1' },
			notifications: {
				apprise: { username: 'b', password: 's2' },
				smtp: { transport: { host: 'mail', password: 's3' } },
			},
		}),
		json([
			{ id, key: 'link', password: 's4' },
			{ id, key: 'open', password: null },
		]),
		json({ appriseNotifications: { enabled: true, urls: ['tgram://s5'] } }),
	];
	const seen = [
		await send(options, 'adminConfig.get', {}),
		await send(options, 'sharedLinks.list', {}),
		await send(options, 'users.getPreferences', {}),
	];
	expect(JSON.stringify(seen)).not.toMatch(/s[1-5]/);
	expect(seen[1]).toEqual([
		{ id, key: 'link', password: '[set]' },
		{ id, key: 'open', password: null },
	]);
	expect(seen[0]).toMatchObject({ oauth: { clientId: 'a' } });
});

test('leaves passwords out of the list of settings', async () => {
	replies = [
		json([
			{
				key: 'oauth.clientSecret',
				value: 's1',
				sources: [
					{ source: 'default', value: '' },
					{ source: 'database', value: 's2' },
				],
			},
			{ key: 'passwordLogin.enabled', value: true, sources: [] },
		]),
	];
	await expect(send(options, 'adminConfig.listFields', {})).resolves.toEqual([
		{
			key: 'oauth.clientSecret',
			value: '[set]',
			sources: [
				{ source: 'default', value: '' },
				{ source: 'database', value: '[set]' },
			],
		},
		{ key: 'passwordLogin.enabled', value: true, sources: [] },
	]);
});

test('keeps the slug of a shared link that a change does not name', async () => {
	replies = [json({ id, slug: 'italy' }), json({ id, slug: 'italy' })];
	await send(options, 'sharedLinks.update', { id, allowDownload: false });
	expect(calls.map(({ init }) => init.method)).toEqual(['GET', 'PATCH']);
	expect(calls[1]?.init.body).toBe('{"allowDownload":false,"slug":"italy"}');
	calls = [];
	replies = [json({ id, slug: null })];
	await send(options, 'sharedLinks.update', { id, slug: null });
	expect(calls.map(({ init }) => init.body)).toEqual(['{"slug":null}']);
});

test('changes nothing when the shared link cannot be read first', async () => {
	replies = [json({ message: 'Shared link not found' }, 400)];
	await expect(
		send(options, 'sharedLinks.update', { id, allowDownload: false }),
	).rejects.toThrow('(400)');
	expect(calls).toHaveLength(1);
	// Without the slug in the answer the change would clear it.
	for (const link of [{ id }, { id, slug: 7 }, [], 'link']) {
		calls = [];
		replies = [json(link as object)];
		await expect(
			send(options, 'sharedLinks.update', { id, allowDownload: false }),
		).rejects.toThrow('nothing was changed');
		expect(calls).toHaveLength(1);
	}
});

test('asks for an answer with a cursor', async () => {
	await send(options, 'search.metadata', {});
	await send(options, 'search.smart', { query: 'dog', cursor: 'abc' });
	expect(calls.map(({ init }) => init.body)).toEqual([
		'{"filter":{}}',
		'{"query":"dog","cursor":"abc"}',
	]);
});

test('never sends a key from the options to a stored address', async () => {
	const { keyBuilder } = immich({
		baseUrl: 'https://photos.example.org',
		key: 'fixture',
	});
	const resolve = (stored: { url?: string; key?: string }) =>
		keyBuilder?.(
			{
				tenantId: 'default',
				hasExplicitAccount: false,
				keys: {
					get_base_url: async () => stored.url,
					get_api_key: async () => stored.key,
				},
				// The rest of the context is not read here.
			} as never,
			'endpoint',
		);
	expect(await resolve({})).toBe(options);
	expect(await resolve({ url: 'https://a.example', key: 'k' })).toBe(
		'{"baseUrl":"https://a.example","key":"k"}',
	);
	await expect(resolve({ url: 'https://a.example' })).rejects.toThrow();
	await expect(resolve({ key: 'k' })).rejects.toThrow();
});

test('deletes for good only when asked to', async () => {
	replies = [
		new Response(null, { status: 204 }),
		new Response(null, { status: 204 }),
	];
	await send(options, 'assets.trash', { ids: [id] });
	await send(options, 'assets.deletePermanently', { ids: [id] });
	expect(calls.map(({ init }) => init.body)).toEqual([
		JSON.stringify({ ids: [id] }),
		JSON.stringify({ ids: [id], force: true }),
	]);
});

test('does not call a new key done without its secret', async () => {
	const output = immichEndpointOutputSchemas['apiKeys.rotate'];
	for (const secret of ['', ' ', 7, null, undefined]) {
		replies = [json({ id, secret }, 201)];
		const blank = await send(options, 'apiKeys.rotate', { id });
		expect(output.safeParse(blank).success).toBe(false);
	}
	replies = [json({ id, secret: 'new' }, 201)];
	await expect(send(options, 'apiKeys.rotate', { id })).resolves.toEqual({
		id,
		secret: 'new',
	});
});

test('hides the values in the addresses of workflow steps, and nothing else', async () => {
	const url = 'HTTPS://example.org/hook?token=private';
	const shown = 'HTTPS://example.org/hook?token=[set]';
	const workflow = (address: string) => ({
		id,
		name: 'https://example.org/?album=Italy',
		description: 'https://example.org/?a=b',
		steps: [{ config: { url: address, note: 'a?b' } }],
	});
	replies = [json(workflow(url)), json([workflow(url)])];
	await expect(send(options, 'workflows.get', { id })).resolves.toEqual(
		workflow(shown),
	);
	await expect(send(options, 'workflows.list', {})).resolves.toEqual([
		workflow(shown),
	]);
	calls = [];
	for (const name of ['workflows.update', 'workflows.create'] as const)
		await expect(send(options, name, workflow(shown))).rejects.toThrow(
			'stands for a value',
		);
	expect(calls).toEqual([]);
	// A name can hold the mark, and so can what someone looks for.
	await send(options, 'workflows.update', { id, name: 'Album [set]' });
	await send(options, 'workflows.list', { name: 'Album [set]' });
	expect(calls).toHaveLength(2);
});

test.each([
	['https://apprise.example.org/', 'https://apprise.example.org'],
	['https://apprise.example.org', 'https://apprise.example.org'],
	[
		'https://apprise.example.org/notify/private',
		'https://apprise.example.org/[set]',
	],
	[
		'https://private:private@apprise.example.org',
		'https://apprise.example.org/[set]',
	],
	['tgram://private/1', '[set]'],
	['private', '[set]'],
	['', ''],
])('shows of the Apprise address %s only %s', async (url, shown) => {
	const field = { key: 'notifications.apprise.url', value: url };
	replies = [
		json({ notifications: { apprise: { url } } }),
		json([{ ...field, sources: [{ source: 'database', value: url }] }]),
	];
	await expect(send(options, 'adminConfig.get', {})).resolves.toEqual({
		notifications: { apprise: { url: shown } },
	});
	await expect(send(options, 'adminConfig.listFields', {})).resolves.toEqual([
		{
			...field,
			value: shown,
			sources: [{ source: 'database', value: shown }],
		},
	]);
});

test('never saves the mark as the password of a shared link', async () => {
	replies = [json({ id, slug: null, password: 'private' })];
	const link = await send(options, 'sharedLinks.get', { id });
	expect(link).toMatchObject({ password: '[set]' });
	calls = [];
	const { password } = Object(link);
	for (const name of ['sharedLinks.update', 'sharedLinks.create'] as const)
		await expect(
			send(options, name, { id, password, description: 'Italy' }),
		).rejects.toThrow('or leave it out');
	expect(calls).toEqual([]);
	await send(options, 'sharedLinks.update', {
		id,
		slug: null,
		password: 'new',
	});
	expect(calls[0]?.init.body).toBe('{"slug":null,"password":"new"}');
	// Any other password is taken as it is, also when the mark is part of it.
	for (const password of ['a[set]b', '%5Bset%5D']) {
		await send(options, 'sharedLinks.update', { id, slug: null, password });
		expect(calls.at(-1)?.init.body).toBe(
			JSON.stringify({ slug: null, password }),
		);
	}
});

test('keeps the supporter keys of people to itself', async () => {
	const user = (license: object | null) => ({ id, name: 'Anna', license });
	const activatedAt = '2026-01-01T00:00:00.000Z';
	const full = user({
		activatedAt,
		licenseKey: 'private',
		activationKey: 'private',
	});
	replies = [json(full), json([full, user(null)]), json(full)];
	await expect(send(options, 'users.getMe', {})).resolves.toEqual(
		user({ activatedAt }),
	);
	await expect(send(options, 'adminUsers.list', {})).resolves.toEqual([
		user({ activatedAt }),
		user(null),
	]);
	await expect(
		send(options, 'adminUsers.update', { id, name: 'Anna' }),
	).resolves.toEqual(user({ activatedAt }));
});

test('a comment needs its text, a like does not', () => {
	const input = immichEndpointInputSchemas['activities.create'];
	const base = { albumId: id };
	expect(input.safeParse({ ...base, type: 'comment' }).success).toBe(false);
	expect(
		input.safeParse({ ...base, type: 'comment', comment: 'Nice' }).success,
	).toBe(true);
	expect(input.safeParse({ ...base, type: 'like' }).success).toBe(true);
});

test.each([
	['duplicate', 'these albums hold all of these items already'],
	['no_permission', 'there are no such albums or items for this user'],
])('says why no album took an item: %s', async (error, words) => {
	replies = [json({ success: false, error })];
	await expect(
		send(options, 'albums.addAssetsToMany', { albumIds: [id], assetIds: [id] }),
	).rejects.toThrow(words);
});

test('asks before others get a message', () => {
	const { endpointMeta } = immich({});
	for (const id of [
		'activities.create',
		'albums.addAssets',
		'albums.addAssetsToMany',
		'albums.addUsers',
		'clusterGroups.invite',
	] as const)
		expect(endpointMeta?.[id]?.riskLevel).toBe('destructive');
});
