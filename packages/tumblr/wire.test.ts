import { setupCorsair } from 'corsair';
import { createCorsair } from 'corsair/core';
import { processManagedOAuthDelivery } from 'corsair/hub';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { TumblrOperationId } from './index';
import { tumblr, tumblrEndpointSchemas } from './index';
import fixtures from './reference-fixtures.json';

const publicKey = 'mock-tumblr-key';
const blog = { 'blog-identifier': 'staff.tumblr.com' };
const post = { id_string: '1234567891234567', summary: 'Hello world!' };
const meta = { status: 200, msg: 'OK' };
const api = () =>
	createCorsair({ plugins: [tumblr({ key: publicKey })] }).tumblr.api;

function mocked(data: unknown, status = 200) {
	jest.mocked(fetch).mockResolvedValueOnce(Response.json(data, { status }));
}
function wire(method: string, path: string, token?: string) {
	const [url, init] = jest.mocked(fetch).mock.lastCall ?? [];
	expect(String(url)).toBe('https://api.tumblr.com' + path);
	expect(init?.method).toBe(method);
	const headers = new Headers(init?.headers);
	expect(headers.get('User-Agent')).toBe('Corsair-Tumblr/1.0');
	expect(headers.get('Authorization')).toBe(token ? `Bearer ${token}` : null);
	return init;
}

it('uses four-tag indexed filtering and follows a timestamp page', async () => {
	mocked({
		meta,
		response: {
			posts: [post],
			total_posts: 2,
			_links: { next: { query_params: { before: 1234567890 } } },
		},
	});
	await expect(
		api().posts.list({
			...blog,
			tag: ['something', 'example'],
			limit: 1,
			npf: true,
		}),
	).resolves.toMatchObject({
		response: {
			posts: [post],
			_links: { next: { query_params: { before: 1234567890 } } },
		},
	});
	wire(
		'GET',
		'/v2/blog/staff.tumblr.com/posts?limit=1&tag%5B0%5D=something&tag%5B1%5D=example&npf=true&api_key=mock-tumblr-key',
	);
	mocked({ meta, response: { posts: [] } });
	await expect(
		api().posts.list({ ...blog, before: 1234567890, limit: 1 }),
	).resolves.toHaveProperty('response.posts', []);
	wire(
		'GET',
		'/v2/blog/staff.tumblr.com/posts?limit=1&before=1234567890&api_key=mock-tumblr-key',
	);
});

it.each(['', ' ', '-'])(
	'preserves a provider reason for a %j API-key query',
	async (tag) => {
		mocked(
			{
				meta: { status: 400, msg: 'Bad Request' },
				errors: [
					{
						code: 8001,
						title: 'Invalid parameters',
						detail: 'The provided tag is invalid.',
					},
				],
			},
			400,
		);
		await expect(
			api().posts.list({ ...blog, tag: tag || [''].join(' ') } as never),
		).rejects.toThrow(
			tag.trim() === ''
				? /Invalid Tumblr input|Tumblr HTTP 400/
				: /Tumblr HTTP 400/,
		);
	},
);

it('reads the avatar address from the redirect without following it', async () => {
	const avatar_url = 'https://64.media.tumblr.com/mock/s128x128u_c1/mock.png';
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json(
				{ meta: { status: 302, msg: 'Found' }, response: { avatar_url } },
				{ status: 302, headers: { Location: avatar_url } },
			),
		);
	await expect(
		api().blogs.getAvatar({ ...blog, size: 128 }),
	).resolves.toHaveProperty('response.avatar_url', avatar_url);
	expect(
		wire('GET', '/v2/blog/staff.tumblr.com/avatar/128?api_key=mock-tumblr-key')
			?.redirect,
	).toBe('manual');
});

it.each([
	['that breaks off', new Error('socket closed')],
	['with no body', undefined],
])('reports an avatar answer %s', async (_, failure) => {
	const response = new Response(null, { status: 302 });
	if (failure) jest.spyOn(response, 'text').mockRejectedValue(failure);
	jest.mocked(fetch).mockResolvedValueOnce(response);
	await expect(api().blogs.getAvatar(blog)).rejects.toThrow(
		'Unable to read the Tumblr response.',
	);
});

it('still treats a redirect as an error on every other route', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json({ meta: { status: 302, msg: 'Found' } }, { status: 302 }),
		);
	await expect(api().blogs.get(blog)).rejects.toMatchObject({ status: 302 });
});

describe('Tumblr user OAuth requests', () => {
	const db = createTestDatabase();
	const corsair = createCorsair({
		plugins: [tumblr({ authType: 'oauth_2' })],
		database: db.db,
		multiTenancy: true,
		kek: '0123456789abcdef0123456789abcdef',
	});
	const getTenant = () => corsair.withTenant('editor').tumblr;
	beforeAll(async () => {
		await createIntegrationAndAccount(db.db, 'tumblr', 'editor');
		await corsair.keys.tumblr.issue_new_dek();
		await corsair.keys.tumblr.set_client_id(publicKey);
		await corsair.keys.tumblr.set_client_secret('mock-consumer-secret');
		const { keys } = getTenant();
		await keys.issue_new_dek();
		await keys.set_access_token('mock-editor');
		await keys.set_refresh_token('mock-refresh');
	});
	afterAll(async () => db.cleanup());

	it('sends a draft NPF post using the Body Parameters exactly', async () => {
		const content = [{ type: 'text', text: 'Hello world!' }] as const;
		mocked(
			{
				meta: { status: 201, msg: 'Created' },
				response: { id: '1234567891234567' },
			},
			201,
		);
		await expect(
			getTenant().api.posts.create({
				...blog,
				content: [...content],
				state: 'draft',
			}),
		).resolves.toHaveProperty('response.id', '1234567891234567');
		const req = wire('POST', '/v2/blog/staff.tumblr.com/posts', 'mock-editor');
		expect(req?.body).toBe(
			'{"content":[{"type":"text","text":"Hello world!"}],"state":"draft"}',
		);
	});

	it('sends the documented NPF carousel object and a read-more before all rows', async () => {
		const content = [
			{
				type: 'image' as const,
				media: [{ url: 'https://example.com/photo.jpg' }],
			},
		];
		const layout = [
			{
				type: 'rows' as const,
				display: [{ blocks: [0], mode: { type: 'carousel' as const } }],
				truncate_after: -1,
			},
		];
		mocked(
			{
				meta: { status: 201, msg: 'Created' },
				response: { id: '1234567891234567' },
			},
			201,
		);
		await expect(
			getTenant().api.posts.create({
				...blog,
				content,
				layout,
				state: 'draft',
			}),
		).resolves.toHaveProperty('response.id', '1234567891234567');
		const req = wire('POST', '/v2/blog/staff.tumblr.com/posts', 'mock-editor');
		expect(JSON.parse(String(req?.body))).toEqual({
			content,
			layout,
			state: 'draft',
		});
	});

	it('uploads image and video files beside the post they belong to', async () => {
		mocked({ meta, response: { id: '42', state: 'transcoding' } }, 201);
		const video = new File(['mock video'], 'clip.mp4', { type: 'video/mp4' });
		await getTenant().api.posts.create({
			...blog,
			state: 'draft',
			content: [
				{ type: 'text', text: 'Hello world!' },
				{
					type: 'image',
					alt_text: 'A lake',
					media: [
						{ url: 'https://example.com/linked.jpg' },
						{
							file: {
								base64: btoa('mock image'),
								filename: 'lake.png',
								contentType: 'image/png; charset=binary',
							},
							width: 320,
							height: 200,
						},
					],
				},
				{ type: 'video', media: { file: video } },
			],
		});
		const init = wire('POST', '/v2/blog/staff.tumblr.com/posts', 'mock-editor');
		// fetch adds the type itself, with the boundary the body uses.
		expect(new Headers(init?.headers).get('Content-Type')).toBeNull();
		const form = init?.body as FormData;
		expect([...form.keys()]).toEqual(['json', 'file-0', 'file-1']);
		// Not a Blob: its filename makes Tumblr read the post itself as media.
		const json = form.get('json');
		expect(typeof json).toBe('string');
		expect(JSON.parse(String(json))).toEqual({
			state: 'draft',
			content: [
				{ type: 'text', text: 'Hello world!' },
				{
					type: 'image',
					alt_text: 'A lake',
					media: [
						{ url: 'https://example.com/linked.jpg' },
						{
							type: 'image/png',
							identifier: 'file-0',
							width: 320,
							height: 200,
						},
					],
				},
				{
					type: 'video',
					media: { type: 'video/mp4', identifier: 'file-1' },
				},
			],
		});
		const image = form.get('file-0') as File;
		expect([image.name, image.type, await image.text()]).toEqual([
			'lake.png',
			'image/png',
			'mock image',
		]);
		expect(await (form.get('file-1') as File).text()).toBe('mock video');
	});

	it.each([
		['update', 'PUT', '/posts/42', { 'post-id': '42' }],
		[
			'reblog',
			'POST',
			'/posts',
			{ parent_tumblelog_uuid: 't:abc', parent_post_id: '7', reblog_key: 'k' },
		],
	] as const)(
		'uploads a file on %s and keeps its other fields',
		async (verb, method, path, fields) => {
			mocked({ meta, response: { id: '42' } });
			const { posts } = getTenant().api;
			await posts[verb]({
				...blog,
				...fields,
				tags: 'one,two',
				content: [
					{
						type: 'image',
						media: [
							{ file: new File(['mock'], 'a.gif', { type: 'image/gif' }) },
						],
					},
				],
			} as never);
			const init = wire(
				method,
				`/v2/blog/staff.tumblr.com${path}`,
				'mock-editor',
			);
			const form = init?.body as FormData;
			const { 'post-id': _, ...sent } = fields as Record<string, string>;
			expect(JSON.parse(String(form.get('json')))).toEqual({
				...sent,
				tags: 'one,two',
				content: [
					{
						type: 'image',
						media: [{ type: 'image/gif', identifier: 'file-0' }],
					},
				],
			});
			expect(await (form.get('file-0') as File).text()).toBe('mock');
		},
	);

	it('holds all the files in a post to one limit', async () => {
		const file = new File([new Uint8Array(60 * 1024 * 1024)], 'big.png', {
			type: 'image/png',
		});
		await expect(
			getTenant().api.posts.create({
				...blog,
				content: [{ type: 'image', media: [{ file }, { file }] }],
			}),
		).rejects.toThrow('The files in one post can be 100 MB together.');
		expect(fetch).not.toHaveBeenCalled();
	});

	it.each([
		['image', { base64: btoa('%PDF'), contentType: 'application/pdf' }],
		['video', { base64: btoa('mock') }],
	] as const)(
		'refuses a file that is not the %s its block says, before sending anything',
		async (type, file) => {
			const media = type === 'image' ? [{ file }] : { file };
			await expect(
				getTenant().api.posts.create({
					...blog,
					content: [{ type, media } as never],
				}),
			).rejects.toThrow(`The ${type} file has the media type application/`);
			expect(fetch).not.toHaveBeenCalled();
		},
	);

	it('takes a link or a file for an image, never both', async () => {
		await expect(
			getTenant().api.posts.create({
				...blog,
				content: [
					{
						type: 'image',
						media: [
							{
								url: 'https://example.com/a.png',
								file: 'https://example.com/a.png',
							} as never,
						],
					},
				],
			}),
		).rejects.toThrow('Invalid Tumblr input. content:');
		expect(fetch).not.toHaveBeenCalled();
	});

	it('asks for what Tumblr needs to remove a member or react', async () => {
		const community = { 'community-handle': 'tumblr-staff' };
		const { communities } = getTenant().api;
		await expect(
			communities.removeMember({ ...community, ...blog, reason: 'other' }),
		).rejects.toThrow('Provide a note when the reason is other.');
		await expect(
			communities.addReaction({ ...community, 'post-id': '1' }),
		).rejects.toThrow('Provide slug or grapheme.');
		expect(fetch).not.toHaveBeenCalled();
	});

	it('deletes by a decimal ID without loss of precision', async () => {
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(new Response(null, { status: 200 }));
		await expect(
			getTenant().api.posts.delete({ ...blog, id: '9223372036854775807' }),
		).resolves.toEqual({ ok: true, status: 200 });
		expect(
			wire('POST', '/v2/blog/staff.tumblr.com/post/delete', 'mock-editor')
				?.body,
		).toBe('{"id":"9223372036854775807"}');
	});

	it.each(['', ' ', '-'])(
		'preserves the complete provider reason with a %j draft tag',
		async (tags) => {
			mocked(
				{
					meta: { status: 400, msg: 'Bad Request' },
					errors: [
						{
							code: 8001,
							title: 'Invalid NPF',
							detail: 'The post content is invalid.',
						},
					],
				},
				400,
			);
			await expect(
				getTenant().api.posts.create({
					...blog,
					content: [{ type: 'text', text: 'Hello world!' }],
					state: 'draft',
					tags,
				}),
			).rejects.toMatchObject({
				status: 400,
				message:
					'Tumblr HTTP 400: Bad Request Invalid NPF (8001) The post content is invalid.',
			});
		},
	);

	it('rejects unknown fields in a nested NPF block', async () => {
		await expect(
			getTenant().api.posts.create({
				...blog,
				content: [{ type: 'text', text: 'Hello world!', typo: true }],
			} as never),
		).rejects.toThrow('Invalid Tumblr input');
		expect(fetch).not.toHaveBeenCalled();
	});

	it.each(fixtures)(
		'keeps the public reference route for $id',
		async ({
			id,
			method,
			path,
			args,
			query,
			body,
			examples,
			public: isPublic,
		}) => {
			const schema = tumblrEndpointSchemas[id as TumblrOperationId];
			expect(schema.input.safeParse(args).success).toBe(true);
			for (const sample of examples)
				expect(schema.output.safeParse(sample).success).toBe(true);
			const instance = (isPublic
				? api()
				: getTenant().api) as unknown as Record<
				string,
				Record<string, (arg: unknown) => Promise<unknown>>
			>;
			const [group, verb] = id.split('.');
			const action = instance[group ?? '']?.[verb ?? ''];
			expect(action).toBeDefined();
			const response = examples[0];
			jest
				.mocked(fetch)
				.mockResolvedValueOnce(
					response === undefined
						? new Response(null, { status: 204 })
						: Response.json(response),
				);
			const actual = await action?.(args);
			expect(actual).toBeDefined();
			const [url, init] = jest.mocked(fetch).mock.lastCall ?? [];
			const expected = path.replace(/\{([\w-]+)\}/g, (_, field: string) =>
				encodeURIComponent(String((args as Record<string, unknown>)[field])),
			);
			expect(String(url).split('?')[0]).toBe(
				'https://api.tumblr.com' + expected,
			);
			expect(init?.method).toBe(method);
			const params = new URL(String(url)).searchParams;
			for (const [k, v] of Object.entries(query))
				expect(params.get(k)).toBe(String(v));
			if (isPublic) expect(params.get('api_key')).toBe(publicKey);
			else
				expect(new Headers(init?.headers).get('Authorization')).toBe(
					'Bearer mock-editor',
				);
			if (body === null) expect(init?.body).toBeUndefined();
			else expect(JSON.parse(String(init?.body))).toEqual(body);
		},
	);
});

describe('managed Tumblr connections', () => {
	// Status reports run in the background and can land during the next test.
	// Keep them apart from provider requests and Hub token calls.
	const calls = jest.fn<ReturnType<typeof fetch>, Parameters<typeof fetch>>();
	beforeEach(() => {
		calls.mockReset().mockRejectedValue(new Error('Unexpected request'));
		jest
			.mocked(fetch)
			.mockImplementation(async (url, init) =>
				String(url) === 'https://hub.test/connections/report'
					? Response.json({ ok: true })
					: calls(url, init),
			);
	});
	const reply = (body: object, status = 200) =>
		calls.mockResolvedValueOnce(Response.json(body, { status }));
	const urls = () => calls.mock.calls.map(([url]) => String(url));
	const bearer = (n: number) =>
		new Headers(calls.mock.calls[n]?.[1]?.headers).get('Authorization');

	const database = createTestDatabase();
	const config = {
		database: database.db,
		multiTenancy: true as const,
		kek: '0123456789abcdef0123456789abcdef',
		hub: {
			apiUrl: 'https://hub.test',
			projectApiKey: 'ck_prod_test',
			signingSecret: 'mock-signing-secret',
		},
	};
	const client = createCorsair({
		...config,
		plugins: [tumblr({ authType: 'managed', key: publicKey })],
	});
	const tenant = (id: string) => client.withTenant(id).tumblr;
	const inSeconds = (seconds: number) =>
		String(Math.floor(Date.now() / 1000) + seconds);
	beforeAll(async () => {
		for (const id of ['default', 'writer', 'stale', 'expiring', 'revoked']) {
			await setupCorsair(client, { tenantId: id, silent: true });
			if (id === 'default') continue;
			const { keys } = tenant(id);
			await keys.set_access_token(`mock-${id}`);
			await keys.set_refresh_token(`mock-${id}-refresh`);
			const left = { stale: -60, expiring: 120 }[id] ?? 2520;
			await keys.set_expires_at(inSeconds(left));
		}
	});
	afterAll(async () => database.cleanup());

	it('keeps the managed scopes fixed and lets a customer app pick its own', () => {
		const scopes = ['basic'];
		expect(tumblr({ authType: 'managed', scopes }).oauthConfig?.scopes).toEqual(
			['basic', 'write', 'offline_access'],
		);
		expect(tumblr({ authType: 'oauth_2', scopes }).oauthConfig?.scopes).toEqual(
			scopes,
		);
	});

	it.each(['managed', 'oauth_2'] as const)(
		'never falls back to the consumer key without a database for %s',
		async (authType) => {
			const bare = createCorsair({
				plugins: [tumblr({ authType, key: publicKey })],
			});
			// A public read, which the consumer key alone could answer.
			await expect(bare.tumblr.api.blogs.get(blog)).rejects.toThrow(
				`auth-missing:tumblr:${authType}`,
			);
			expect(calls).not.toHaveBeenCalled();
		},
	);

	it("sends the tenant's own bearer token", async () => {
		reply({ meta, response: { user: { name: 'writer' } } });
		await expect(
			tenant('writer').api.users.getCurrent({}),
		).resolves.toHaveProperty('response.user.name', 'writer');
		expect(urls()).toEqual(['https://api.tumblr.com/v2/user/info']);
		expect(bearer(0)).toBe('Bearer mock-writer');
	});

	it.each([
		['an expired token', 'stale'],
		['a token with two minutes left', 'expiring'],
	])('renews %s through Hub before the call', async (_, id) => {
		reply({
			access_token: 'renewed',
			refresh_token: 'rotated',
			expires_in: 2520,
		});
		reply({ meta, response: { user: { name: id } } });
		await tenant(id).api.users.getCurrent({});
		expect(urls()).toEqual([
			'https://hub.test/oauth/refresh',
			'https://api.tumblr.com/v2/user/info',
		]);
		expect(JSON.parse(String(calls.mock.calls[0]?.[1]?.body))).toEqual({
			plugin: 'tumblr',
			tenantId: id,
			refresh_token: `mock-${id}-refresh`,
		});
		expect(bearer(1)).toBe('Bearer renewed');
		expect(await tenant(id).keys.get_refresh_token()).toBe('rotated');
	});

	it('never replays a write after a 401', async () => {
		reply({ meta: { status: 401, msg: 'Unauthorized' }, response: [] }, 401);
		await expect(
			tenant('writer').api.users.follow({ url: 'https://staff.tumblr.com/' }),
		).rejects.toMatchObject({ status: 401 });
		expect(urls()).toEqual(['https://api.tumblr.com/v2/user/follow']);
	});

	it('renews after a 401 and retries the read with the Bearer scheme', async () => {
		reply({ meta: { status: 401, msg: 'Unauthorized' }, response: [] }, 401);
		reply({
			access_token: 'retried',
			refresh_token: 'rotated-again',
			expires_in: 2520,
		});
		reply({ meta, response: { user: { name: 'writer' } } });
		await tenant('writer').api.users.getCurrent({});
		expect(urls()).toEqual([
			'https://api.tumblr.com/v2/user/info',
			'https://hub.test/oauth/refresh',
			'https://api.tumblr.com/v2/user/info',
		]);
		expect(bearer(2)).toBe('Bearer retried');
	});

	it('passes through the reconnect link when Tumblr refuses the renewal', async () => {
		const reconnect = {
			plugin: 'tumblr',
			tenantId: 'revoked',
			reason: 'revoked',
			connectUrl: 'https://hub.test/connect/mock',
		};
		reply({ meta: { status: 401, msg: 'Unauthorized' }, response: [] }, 401);
		reply({ errorType: 'reconnect_required', ...reconnect }, 401);
		await expect(
			tenant('revoked').api.users.getCurrent({}),
		).rejects.toMatchObject(reconnect);
		expect(urls()).toEqual([
			'https://api.tumblr.com/v2/user/info',
			'https://hub.test/oauth/refresh',
		]);
	});

	it.each([
		['managed', 'managed'],
		['oauth_2', 'byo'],
	] as const)(
		'asks a tenant with no token to connect with the %s app',
		async (authType, mode) => {
			const instance = createCorsair({
				...config,
				plugins: [tumblr({ authType, key: publicKey })],
			});
			reply({
				connectUrl: 'https://hub.test/connect/mock',
				token: 'mock-session',
				projectId: 'mock-project',
			});
			await expect(
				instance.withTenant('default').tumblr.api.users.getCurrent({}),
			).rejects.toMatchObject({
				authType,
				tenantId: 'default',
				connectUrl: 'https://hub.test/connect/mock',
			});
			expect(urls()).toEqual(['https://hub.test/connect/sessions']);
			expect(JSON.parse(String(calls.mock.lastCall?.[1]?.body))).toMatchObject({
				tenantId: 'default',
				plugins: [{ plugin: 'tumblr', oauthMode: mode }],
			});
		},
	);

	it('uses the grant Hub delivers for a new sign-in', async () => {
		await processManagedOAuthDelivery(client, {
			plugin: 'tumblr',
			tenantId: 'fresh',
			accessToken: 'mock-delivered',
			refreshToken: 'mock-delivered-refresh',
			expiresIn: 2520,
		});
		reply({ meta, response: { user: { name: 'fresh' } } });
		await tenant('fresh').api.users.getCurrent({});
		expect(bearer(0)).toBe('Bearer mock-delivered');
	});
});
