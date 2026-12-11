import { createCorsair } from 'corsair/core';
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
