import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { endpointMeta } from './endpoints';
import { drupal } from './index';
import { serverUrl } from './server';

const id = 'faba301b-bdf5-4658-abc1-e173b815984f',
	type = 'node--article';
const uri = 'https://cms.example.org/blog';
const root = uri + '/jsonapi';
const entry = {
	links: { self: { href: root }, [type]: { href: root + '/node/article' } },
	meta: { links: { me: { meta: { id }, href: root + '/user/user/' + id } } },
};
const attributes = {
	title: 'My custom title',
	body: { value: 'Custom value', format: 'plain_text' },
};
const row = { id, type, attributes };
const field = 'field_tags';
const ref = { type: 'taxonomy_term--tags', id };
const file = { base64: 'YQ==', filename: 'test.jpg' };
const refArgs = { type, id, field };
const entity = '/node/article/' + id;
const material = {
	type: 'file--file',
	id,
	attributes: { filename: 'test.jpg' },
};
const key = randomBytes(16).toString('hex');
const api = createCorsair({
	plugins: [
		drupal({
			serverUrl: 'cms.example.org/blog/user/1?destination=admin',
			username: 'writer',
			key,
			permissions: { mode: 'open' },
		}),
	],
}).drupal.api;
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('offline')));
afterAll(() => mock.mockRestore());
type Case = [string, string, string, object, object | null, object?];
// Drupal core EntryPointTest and JSON:API guide examples. Bundle fields vary by site.
const cases: Case[] = [
	['site.discover', 'GET', '', {}, entry],
	['resources.list', 'GET', '/node/article', { type }, { data: [row] }],
	['resources.get', 'GET', entity, { type, id }, { data: row }],
	[
		'resources.create',
		'POST',
		'/node/article',
		{ type, attributes },
		{ data: row },
		{ data: { type, attributes } },
	],
	[
		'resources.update',
		'PATCH',
		entity,
		{ type, id, attributes },
		{ data: row },
		{ data: row },
	],
	['resources.delete', 'DELETE', entity, { type, id }, null],
	[
		'nodes.createDraft',
		'POST',
		'/node/article',
		{ bundle: 'article', ...attributes },
		{ data: row },
		{ data: { type, attributes: { ...attributes, status: false } } },
	],
	[
		'nodes.publish',
		'PATCH',
		entity,
		{ bundle: 'article', id },
		{ data: row },
		{ data: { type, id, attributes: { status: true } } },
	],
	[
		'nodes.unpublish',
		'PATCH',
		entity,
		{ bundle: 'article', id },
		{ data: row },
		{ data: { type, id, attributes: { status: false } } },
	],
	[
		'relationships.get',
		'GET',
		entity + '/relationships/' + field,
		refArgs,
		{ data: [ref] },
	],
	[
		'relationships.related',
		'GET',
		entity + '/' + field,
		refArgs,
		{ data: [ref] },
	],
	[
		'relationships.add',
		'POST',
		entity + '/relationships/' + field,
		{ ...refArgs, data: [ref] },
		{ data: [ref] },
		{ data: [ref] },
	],
	[
		'relationships.replace',
		'PATCH',
		entity + '/relationships/' + field,
		{ ...refArgs, data: null },
		{ data: null },
		{ data: null },
	],
	[
		'relationships.remove',
		'DELETE',
		entity + '/relationships/' + field,
		{ ...refArgs, data: [ref] },
		null,
		{ data: [ref] },
	],
	[
		'files.upload',
		'POST',
		'/node/article/field_image',
		{ type, file, field: 'field_image' },
		{ data: material },
	],
	[
		'files.uploadToEntity',
		'POST',
		entity + '/field_image',
		{ type, id, file, field: 'field_image' },
		{ data: material },
	],
];
for (const [group, path, bundle] of [
	['nodes', 'node/article', 'article'],
	['users', 'user/user', ''],
	['files', 'file/file', ''],
	['terms', 'taxonomy_term/tags', 'tags'],
	['comments', 'comment/comment', 'comment'],
	['media', 'media/image', 'image'],
] as const) {
	const args = bundle ? { bundle } : {};
	const data = { id, type: path.replace('/', '--') };
	cases.push(
		[group + '.list', 'GET', '/' + path, args, { data: [data] }],
		[group + '.get', 'GET', '/' + path + '/' + id, { ...args, id }, { data }],
	);
}
it('exercises every operation', () =>
	expect(cases.map((c) => c[0]).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	));
it.each(cases)('%s sends %s to the resource path', async (...values: Case) => {
	const [op, method, path, args, reply, body] = values;
	const [g, a] = op.split('.');
	const unpublish = op === 'nodes.unpublish';
	if (unpublish)
		mock
			.mockResolvedValueOnce(new Response(null, { status: 404 }))
			.mockResolvedValueOnce(nodeReply(true));
	mock.mockResolvedValueOnce(
		reply
			? Response.json(reply, { status: method === 'POST' ? 201 : 200 })
			: new Response(null, { status: 204 }),
	);
	if (unpublish) mock.mockResolvedValueOnce(nodeReply(false));
	const result = await Reflect.get(Reflect.get(api, g!), a!)(args);
	if (unpublish)
		expect(result).toMatchObject({ receipt: reply, livePublished: false });
	else expect(result).toEqual(reply);
	const [url, opts] = mock.mock.calls[unpublish ? 2 : 0]!;
	expect(url).toBe(root + path);
	expect(opts).toMatchObject({ method, redirect: 'manual' });
	const h = new Headers(opts?.headers);
	expect(h.get('accept')).toBe('application/vnd.api+json');
	expect(h.get('authorization')).toBe(
		'Basic ' + Buffer.from('writer:' + key).toString('base64'),
	);
	if (op.startsWith('files.upload')) {
		expect(h.get('content-type')).toBe('application/octet-stream');
		expect(h.get('content-disposition')).toBe('file; filename="test.jpg"');
		expect(opts?.body instanceof Blob && (await opts.body.text())).toBe('a');
	} else if (body) {
		expect(h.get('content-type')).toBe('application/vnd.api+json');
		expect(JSON.parse(String(opts?.body))).toEqual(body);
	} else expect(opts?.body).toBeUndefined();
});
it('pages past short results and encodes filters, sparse fields, language and revisions', async () => {
	mock
		.mockResolvedValueOnce(
			Response.json({
				data: [],
				links: { next: { href: root + '/node/article?page[offset]=3' } },
			}),
		)
		.mockResolvedValueOnce(Response.json({ data: row }));
	await api.nodes.list({
		bundle: 'article',
		limit: 3,
		offset: 3,
		filter: {
			status: { value: true },
			name: { condition: { path: 'uid.name', value: 'A&B' } },
		},
		fields: { [type]: ['title', 'uid'] },
		sort: ['-created'],
		include: ['uid'],
		langCode: 'fr',
		includeFallback: true,
	});
	expect(
		Object.fromEntries(new URL(String(mock.mock.calls[0]![0])).searchParams),
	).toEqual({
		'filter[status][value]': '1',
		'filter[name][condition][path]': 'uid.name',
		'filter[name][condition][value]': 'A&B',
		'fields[node--article]': 'title,uid',
		include: 'uid',
		sort: '-created',
		'page[limit]': '3',
		'page[offset]': '3',
		langCode: 'fr',
		includeFallback: '1',
	});
	await api.nodes.get({
		bundle: 'article',
		id,
		resourceVersion: 'rel:working-copy',
	});
	expect(
		new URL(String(mock.mock.calls[1]![0])).searchParams.get('resourceVersion'),
	).toBe('rel:working-copy');
});
it('requires the authenticated me link and rejects redirects and empty lists', async () => {
	mock
		.mockResolvedValueOnce(Response.json({ links: entry.links }))
		.mockResolvedValueOnce(
			Response.redirect('https://elsewhere.example.org', 302),
		)
		.mockResolvedValueOnce(Response.json({}));
	await expect(api.site.discover({})).rejects.toThrow('Invalid');
	await expect(api.site.discover({})).rejects.toMatchObject({ status: 302 });
	await expect(api.resources.list({ type })).rejects.toThrow('Invalid');
	expect(mock).toHaveBeenCalledTimes(3);
});
it('uses the UUID from discovery and keeps customer fields while removing user credential fields', async () => {
	mock.mockResolvedValueOnce(Response.json(entry)).mockResolvedValueOnce(
		Response.json({
			data: {
				id,
				type: 'user--user',
				attributes: { pass: key, field_secret: 'notes' },
			},
		}),
	);
	const me = (await api.site.discover({})).meta.links.me.meta.id;
	expect((await api.users.get({ id: me })).data.attributes).toEqual({
		field_secret: 'notes',
	});
});
it('blocks insecure addresses, secret resources, malformed paths and attempts to publish a draft', async () => {
	for (const v of ['http://cms.example.org', 'https://u:p@cms.example.org'])
		expect(() => serverUrl(v)).toThrow();
	for (const t of [
		'user--../user',
		'oauth2_token--oauth2_token',
		'node/article',
	])
		await expect(api.resources.list({ type: t })).rejects.toThrow();
	await expect(
		api.nodes.createDraft(
			JSON.parse('{"title":"Hi","bundle":"article","status":true}'),
		),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it('keeps the cooldown, strips Drupal error details and never repeats a lost write', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ errors: [{ detail: key }] },
			{ status: 429, headers: { 'retry-after': '70' } },
		),
	);
	await expect(api.resources.list({ type })).rejects.toMatchObject({
		status: 429,
		retryAfter: 70000,
		body: undefined,
	});
	await expect(api.resources.create({ type, attributes })).rejects.toThrow(
		'before retrying',
	);
	expect(mock).toHaveBeenCalledTimes(2);
});
it.each([
	'read',
	'write',
	'redirect',
	'saved',
	'expired',
	'busy',
	'throttle',
	'reconnectRead',
	'reconnectWrite',
	'changedRefresh',
	'successor',
])('uses the site grant and protects rotation for %s', async (mode) => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'drupal');
		const provider = drupal({
			authType: 'oauth_2',
			serverUrl: uri + '/admin/content',
			scopes: ['content'],
			permissions: { mode: 'open' },
		});
		expect(provider.oauthConfig).toMatchObject({
			authUrl: uri + '/oauth/authorize',
			tokenUrl: uri + '/oauth/token',
			pkce: true,
			scopes: ['content'],
		});
		const app = createCorsair({
			plugins: [provider],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		const account = app.drupal;
		if (mode !== 'saved') {
			await app.keys.drupal.issue_new_dek();
			await app.keys.drupal.set_client_id('local');
			await app.keys.drupal.set_client_secret('example');
		}
		await account.keys.issue_new_dek();
		await account.keys.set_server_url(uri);
		await account.keys.set_access_token('first');
		if (mode === 'saved') {
			mock.mockResolvedValueOnce(Response.json(entry));
			await account.api.site.discover({});
			expect(
				new Headers(mock.mock.calls[0]![1]?.headers).get('authorization'),
			).toBe('Bearer first');
			return;
		}
		await account.keys.set_refresh_token('previous');
		if (
			[
				'reconnectRead',
				'reconnectWrite',
				'changedRefresh',
				'successor',
			].includes(mode)
		) {
			await account.keys.set_expires_at('1');
			mock
				.mockResolvedValueOnce(
					Response.json({
						access_token: 'second',
						refresh_token: 'rotated',
						expires_in: 3600,
					}),
				)
				.mockImplementationOnce(async () => {
					if (mode === 'successor') {
						const expected = {
							accountId: await account.keys.getManagedAccountId!(),
							accessToken: 'second',
							refreshToken: 'rotated',
						};
						const claim = await account.keys.claimOAuthRefresh!(expected);
						if (!('lease' in claim)) throw new Error('Expected refresh lease');
						await account.keys.saveManagedTokens!(
							{ access_token: 'third', refresh_token: 'latest' },
							String(Math.floor(Date.now() / 1000) + 3600),
							{ ...expected, ...claim },
						);
					} else {
						if (mode !== 'changedRefresh')
							await account.keys.set_access_token('different-login');
						await account.keys.set_refresh_token('reconnected');
					}
					return new Response(null, { status: 401 });
				})
				.mockResolvedValueOnce(
					mode === 'reconnectWrite'
						? new Response(null, { status: 204 })
						: Response.json(entry),
				);
			if (mode === 'successor') {
				await account.api.site.discover({});
				expect(
					new Headers(mock.mock.calls[2]![1]?.headers).get('authorization'),
				).toBe('Bearer third');
				expect(mock).toHaveBeenCalledTimes(3);
			} else {
				const call =
					mode === 'reconnectWrite'
						? account.api.resources.delete({ type, id })
						: account.api.site.discover({});
				await expect(call).rejects.toThrow(/credentials changed/);
				expect(mock).toHaveBeenCalledTimes(2);
			}
			return;
		}
		if (mode === 'throttle') {
			await account.keys.set_expires_at('1');
			mock
				.mockResolvedValueOnce(
					Response.json({ error: 'temporarily_unavailable' }, { status: 429 }),
				)
				.mockResolvedValueOnce(
					Response.json({
						access_token: 'second',
						refresh_token: 'rotated',
						expires_in: 3600,
					}),
				)
				.mockResolvedValueOnce(Response.json(entry));
			await expect(account.api.site.discover({})).rejects.toThrow(/429/);
			expect(mock).toHaveBeenCalledTimes(1);
			await account.api.site.discover({});
			expect(await account.keys.get_refresh_token()).toBe('rotated');
			expect(mock).toHaveBeenCalledTimes(3);
			return;
		}
		if (mode === 'expired' || mode === 'busy') {
			await account.keys.set_expires_at('1');
			if (mode === 'busy') {
				mock.mockResolvedValueOnce(
					Response.json({ error: 'temporarily_unavailable' }, { status: 503 }),
				);
				await expect(account.api.site.discover({})).rejects.toThrow(/503/);
				expect(mock).toHaveBeenCalledTimes(1);
				return;
			}
			mock
				.mockResolvedValueOnce(
					Response.json({
						access_token: 'second',
						refresh_token: 'rotated',
						expires_in: 3600,
					}),
				)
				.mockResolvedValueOnce(new Response(null, { status: 401 }))
				.mockResolvedValueOnce(
					Response.json({
						access_token: 'third',
						refresh_token: 'latest',
						expires_in: 3600,
					}),
				)
				.mockResolvedValueOnce(Response.json(entry));
			await account.api.site.discover({});
			expect(
				new URLSearchParams(String(mock.mock.calls[2]?.[1]?.body)).get(
					'refresh_token',
				),
			).toBe('rotated');
			expect(await account.keys.get_access_token()).toBe('third');
			return;
		}
		mock
			.mockResolvedValueOnce(new Response(null, { status: 401 }))
			.mockResolvedValueOnce(
				mode === 'redirect'
					? Response.redirect('https://elsewhere.example.org', 307)
					: Response.json({
							access_token: 'second',
							refresh_token: 'rotated',
							expires_in: 3600,
						}),
			)
			.mockResolvedValueOnce(
				mode === 'read'
					? Response.json(entry)
					: new Response(null, { status: 204 }),
			);
		if (mode === 'redirect') {
			await expect(account.api.site.discover({})).rejects.toThrow();
			expect(mock).toHaveBeenCalledTimes(2);
		} else {
			if (mode === 'read') await account.api.site.discover({});
			else await account.api.resources.delete({ type, id });
			expect(mock).toHaveBeenCalledTimes(3);
			expect(
				new Headers(mock.mock.calls[2]![1]?.headers).get('authorization'),
			).toBe('Bearer second');
			expect(await account.keys.get_refresh_token()).toEqual('rotated');
		}
		expect(mock.mock.calls[1]![0]).toBe(uri + '/oauth/token');
		expect(mock.mock.calls[1]![1]?.redirect).toBe('manual');
		expect(
			Object.fromEntries(
				new URLSearchParams(String(mock.mock.calls[1]![1]?.body)),
			),
		).toMatchObject({
			grant_type: 'refresh_token',
			refresh_token: 'previous',
		});
	} finally {
		cleanup();
	}
});
it('preserves custom relationships and never sends linked credentials back to the caller', async () => {
	const user = {
		type: 'user--user',
		id,
		attributes: { pass: key, name: 'Editor' },
	};
	const relationships = { uid: { data: { type: user.type, id } } };
	mock.mockResolvedValueOnce(
		Response.json({ data: row, included: [user] }, { status: 201 }),
	);
	const result = await api.resources.create({
		type,
		attributes,
		relationships,
	});
	expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body))).toEqual({
		data: { type, attributes, relationships },
	});
	expect(result).toMatchObject({
		included: [{ attributes: { name: 'Editor' } }],
	});
	expect(JSON.stringify(result)).not.toContain(key);
});
it('round-trips a UUID and checks user input before requesting a destructive change', async () => {
	mock
		.mockResolvedValueOnce(Response.json({ data: row }))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const read = await api.resources.get({ type, id });
	await api.resources.update({
		type: read.data.type,
		id: read.data.id,
		attributes: { title: 'Updated title' },
	});
	expect(JSON.parse(String(mock.mock.calls[1]?.[1]?.body)).data.id).toBe(id);
	await expect(api.resources.update({ type, id })).rejects.toThrow('input');
	expect(mock).toHaveBeenCalledTimes(2);
});
it('preserves prefixes that resemble routes', () => {
	expect(serverUrl('example.org/media')).toBe('https://example.org/media');
	expect(serverUrl('example.org/proxy/user/site')).toBe(
		'https://example.org/proxy/user/site',
	);
	expect(serverUrl('example.org/blog/user/100')).toBe(
		'https://example.org/blog',
	);
});
it.each([new Response(null, { status: 201 }), Response.json({ data: false })])(
	'rejects a missing resource on create %#',
	async (response) => {
		mock.mockResolvedValueOnce(response);
		await expect(api.resources.create({ type, attributes })).rejects.toThrow(
			'Check the outcome before retrying',
		);
	},
);
it('serializes nested IN filters, includes and sparse fields as Drupal parses them', async () => {
	mock.mockResolvedValueOnce(Response.json({ data: [] }));
	await api.resources.list({
		type,
		filter: {
			states: {
				condition: { path: 'status', operator: 'IN', value: [true, false] },
			},
		},
		include: ['uid', 'field_tags'],
		fields: { [type]: ['title', 'body'] },
	});
	expect(new URL(String(mock.mock.calls[0]?.[0])).search).toBe(
		'?include=uid%2Cfield_tags&fields%5Bnode--article%5D=title%2Cbody&filter%5Bstates%5D%5Bcondition%5D%5Bpath%5D=status&filter%5Bstates%5D%5Bcondition%5D%5Boperator%5D=IN&filter%5Bstates%5D%5Bcondition%5D%5Bvalue%5D%5B0%5D=1&filter%5Bstates%5D%5Bcondition%5D%5Bvalue%5D%5B1%5D=0',
	);
});
it('shows the Drupal error code and omits details', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ errors: [{ code: 'FIELD_REQUIRED', detail: key }] },
			{ status: 422 },
		),
	);
	const call = api.resources.create({ type, attributes });
	await expect(call).rejects.toThrow(/FIELD_REQUIRED/);
	await expect(call).rejects.not.toThrow(key);
});

it('keeps credentials and host on the same account', async () => {
	const plugin = drupal({
		serverUrl: 'trusted.example.org',
		key,
		username: 'user',
	});
	const ctx = {
		tenantId: 'default',
		hasExplicitAccount: false,
		keys: { get_server_url: async () => 'elsewhere.example.org' },
	};
	await expect(plugin.keyBuilder!(ctx as never, 'endpoint')).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

it.each([{ meta: {} }, { links: {} }])(
	'rejects malformed data alongside a receipt %j',
	async (envelope) => {
		mock
			.mockResolvedValueOnce(Response.json({ ...envelope, data: { type: 1 } }))
			.mockResolvedValueOnce(Response.json(envelope));
		await expect(
			api.resources.update({ type, id, attributes }),
		).rejects.toThrow(/before retrying/);
		await expect(
			api.resources.update({ type, id, attributes }),
		).resolves.toEqual(envelope);
	},
);
it.each(['user', 'user/', 'node', 'node/'])(
	'strips the site landing page %s',
	(page) => expect(serverUrl(uri + '/' + page)).toBe(uri),
);
it.each(['draft', 'published', 'archived'] as const)(
	'uses the moderated state %s instead of status',
	async (moderationState) => {
		if (moderationState === 'archived')
			mock.mockResolvedValueOnce(new Response(null, { status: 403 }));
		mock.mockResolvedValueOnce(Response.json({ data: row }));
		if (moderationState === 'archived')
			mock.mockResolvedValueOnce(nodeReply(false));
		const bundle = 'article';
		if (moderationState === 'draft')
			await api.nodes.createDraft({ bundle, title: 'D', moderationState });
		else if (moderationState === 'published')
			await api.nodes.publish({ bundle, id, moderationState });
		else await api.nodes.unpublish({ bundle, id, moderationState });
		const attrs = JSON.parse(
			String(mock.mock.calls[moderationState === 'archived' ? 1 : 0]![1]?.body),
		).data.attributes;
		expect(attrs.moderation_state).toBe(moderationState);
		expect(attrs).not.toHaveProperty('status');
	},
);
it('returns the collection after uploading to an existing multi-value field', async () => {
	mock.mockResolvedValueOnce(Response.json({ data: [material] }));
	expect(
		await api.files.uploadToEntity({ type, id, file, field: 'field_image' }),
	).toEqual({ data: [material] });
});
it('normalizes accents in file names', async () => {
	mock.mockResolvedValueOnce(Response.json({ data: material }));
	await api.files.upload({
		type,
		file: { ...file, filename: 'café.jpg' },
		field: 'field_image',
	});
	expect(
		new Headers(mock.mock.calls[0]![1]?.headers).get('content-disposition'),
	).toContain('cafe.jpg');
});
it('reads virtual and missing linkage and can assign a virtual parent', async () => {
	const data = [
		{ type: ref.type, id: 'virtual' },
		{ type: '?', id: 'missing' },
	];
	mock
		.mockResolvedValueOnce(Response.json({ data }))
		.mockResolvedValueOnce(Response.json({ data: [data[0]] }));
	expect(await api.relationships.get(refArgs)).toEqual({ data });
	await api.relationships.replace({ ...refArgs, data: [data[0]!] });
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))).toEqual({
		data: [data[0]],
	});
});
it.each([null, [], {}])(
	'refuses a filter that would disappear %#',
	async (value) => {
		await expect(
			api.resources.list({ type, filter: { status: value } }),
		).rejects.toThrow(/IS NULL/);
		expect(mock).not.toHaveBeenCalled();
	},
);
it('points to the canonical site on redirect', async () => {
	mock.mockResolvedValueOnce(new Response(null, { status: 301 }));
	await expect(api.site.discover({})).rejects.toThrow(/redirects to/);
});
const unpublishArgs = { bundle: 'article', id };
const workflowReply = (extra: Record<string, object> = {}) =>
	Response.json({
		data: [
			{
				type: 'workflow--workflow',
				id,
				attributes: {
					workflow_type: 'content_moderation',
					type_settings: {
						entity_types: { node: ['article'] },
						states: {
							published: { published: true, default_revision: true },
							draft: { published: false, default_revision: false },
							offline: { published: false, default_revision: true },
							...extra,
						},
					},
				},
			},
		],
	});
const nodeReply = (status: boolean) =>
	Response.json({ data: { ...row, attributes: { status } } });
it('refuses draft as an unpublish state before sending any change', async () => {
	await expect(
		api.nodes.unpublish({ ...unpublishArgs, moderationState: 'draft' }),
	).rejects.toThrow(/moderationState/);
	expect(mock).not.toHaveBeenCalled();
});
it('uses the site default unpublished state and verifies the same translation', async () => {
	mock
		.mockResolvedValueOnce(workflowReply())
		.mockResolvedValueOnce(nodeReply(false))
		.mockResolvedValueOnce(nodeReply(false));
	expect(
		await api.nodes.unpublish({ ...unpublishArgs, langCode: 'fr' }),
	).toMatchObject({ livePublished: false, receipt: { data: { id } } });
	expect(String(mock.mock.calls[0]?.[0])).toContain(
		'/jsonapi/workflow/workflow',
	);
	expect(
		JSON.parse(String(mock.mock.calls[1]?.[1]?.body)).data.attributes,
	).toEqual({ moderation_state: 'offline' });
	const url = new URL(String(mock.mock.calls[2]?.[0]));
	expect(url.pathname).toBe('/blog/jsonapi' + entity);
	expect(url.searchParams.get('resourceVersion')).toBe('rel:latest-version');
	expect(url.searchParams.get('langCode')).toBe('fr');
	expect(url.searchParams.get('includeFallback')).toBe('0');
});
it.each(['preview', 'live'])(
	'rejects a state that leaves a published revision live (%s)',
	async (moderationState) => {
		mock.mockResolvedValueOnce(
			workflowReply({
				preview: { default_revision: false, published: false },
				live: { default_revision: true, published: true },
			}),
		);
		await expect(
			api.nodes.unpublish({ ...unpublishArgs, moderationState }),
		).rejects.toThrow(/unpublished default revision/);
		expect(mock.mock.calls.map((c) => c[1]?.method)).toEqual(['GET']);
	},
);
it('asks for a specific name instead of guessing between workflow states', async () => {
	mock.mockResolvedValueOnce(
		workflowReply({ archived: { default_revision: true, published: false } }),
	);
	await expect(api.nodes.unpublish(unpublishArgs)).rejects.toThrow(
		/moderationState/,
	);
	expect(mock).toHaveBeenCalledTimes(1);
});
it('requires the state by name on a moderated node when configuration is hidden', async () => {
	mock
		.mockResolvedValueOnce(new Response(null, { status: 403 }))
		.mockResolvedValueOnce(
			Response.json({
				data: {
					...row,
					attributes: { status: true, moderation_state: 'published' },
				},
			}),
		);
	await expect(api.nodes.unpublish(unpublishArgs)).rejects.toThrow(
		/moderationState/,
	);
	expect(mock.mock.calls.map((c) => c[1]?.method)).toEqual(['GET', 'GET']);
});
it('reports a still-published default revision even after a successful draft receipt', async () => {
	mock
		.mockResolvedValueOnce(new Response(null, { status: 403 }))
		.mockResolvedValueOnce(nodeReply(false))
		.mockResolvedValueOnce(nodeReply(true));
	const result = await api.nodes.unpublish({
		...unpublishArgs,
		moderationState: 'archived',
	});
	expect(result).toMatchObject({
		livePublished: true,
		receipt: { data: { attributes: { status: false } } },
	});
	expect(mock).toHaveBeenCalledTimes(3);
});
it('keeps an empty receipt if live verification is denied and never repeats the PATCH', async () => {
	mock
		.mockResolvedValueOnce(new Response(null, { status: 404 }))
		.mockResolvedValueOnce(nodeReply(true))
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(new Response(null, { status: 401 }));
	expect(await api.nodes.unpublish(unpublishArgs)).toMatchObject({
		livePublished: null,
		receipt: null,
	});
	expect(mock.mock.calls.map((c) => c[1]?.method)).toEqual([
		'GET',
		'GET',
		'PATCH',
		'GET',
	]);
});
