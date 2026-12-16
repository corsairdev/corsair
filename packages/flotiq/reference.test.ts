import type { KeyBuilderContext } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import type { FlotiqPluginOptions, flotiqAuthConfig } from './index';
import { flotiq } from './index';

const key = 'mock-flotiq-api';
const name = 'blogposts';
const id = 'blogposts-456712';
const content = {
	id,
	title: 'My blog post',
	postContent: 'My first post content',
};
const api = () => createCorsair({ plugins: [flotiq({ key })] }).flotiq.api;

function check(
	fetcher: jest.SpiedFunction<typeof fetch>,
	n: number,
	method: string,
	path: string,
) {
	const [url, request] = fetcher.mock.calls[n] ?? [];
	expect(String(url)).toBe(`https://api.flotiq.com${path}`);
	expect(request?.method).toBe(method);
	expect(new Headers(request?.headers).get('X-AUTH-TOKEN')).toBe(key);
	expect(request?.redirect).toBe('error');
	return request;
}

test('paginates content objects without dropping the JSON filter', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				data: [content],
				total_pages: 2,
				current_page: 1,
				total_count: 2,
				count: 1,
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				data: [],
				total_pages: 2,
				current_page: 2,
				total_count: 2,
				count: 0,
			}),
		);
	const client = api();
	const query = {
		name,
		limit: 1,
		filters: { title: { type: 'equals', filter: 'My blog post' } },
	};
	const first = await client.objects.list({ ...query, page: 1 });
	expect(first).toHaveProperty('data.0.title', 'My blog post');
	if (!('current_page' in first) || !first.current_page)
		throw new Error('Missing page');
	await expect(
		client.objects.list({ ...query, page: first.current_page + 1 }),
	).resolves.toHaveProperty('current_page', 2);
	const url = new URL(String(fetcher.mock.calls[0]?.[0]));
	expect(url.pathname).toBe('/api/v1/content/blogposts');
	expect(url.searchParams.get('filters')).toBe(JSON.stringify(query.filters));
	expect(url.searchParams.get('page')).toBe('1');
	expect(String(fetcher.mock.calls[1]?.[0])).toContain('page=2');
	expect(
		new Headers(fetcher.mock.calls[0]?.[1]?.headers).get('X-AUTH-TOKEN'),
	).toBe(key);
});

test('uses separate JSON bodies for create and partial update, then deletes with a literal path', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(content, { status: 201 }))
		.mockResolvedValueOnce(
			Response.json({ ...content, title: 'Object with changed title' }),
		)
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const client = api();
	const data = { title: content.title, postContent: content.postContent };
	await expect(client.objects.create({ name, data })).resolves.toHaveProperty(
		'id',
		id,
	);
	expect(
		JSON.parse(
			String(check(fetcher, 0, 'POST', '/api/v1/content/blogposts')?.body),
		),
	).toEqual(data);
	const patch = { title: 'Object with changed title' };
	await expect(
		client.objects.update({ name, id, data: patch }),
	).resolves.toHaveProperty('title', patch.title);
	expect(
		JSON.parse(
			String(
				check(fetcher, 1, 'PATCH', '/api/v1/content/blogposts/blogposts-456712')
					?.body,
			),
		),
	).toEqual(patch);
	await expect(client.objects.delete({ name, id })).resolves.toEqual({
		ok: true,
		status: 204,
	});
	check(fetcher, 2, 'DELETE', '/api/v1/content/blogposts/blogposts-456712');
});

test('sends batch objects and delete IDs as bare arrays', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json([content]))
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	const client = api();
	const data = [{ title: 'New blog post', postContent: 'A second post' }];
	await expect(
		client.objects.createMany({ name, data, updateExisting: true }),
	).resolves.toHaveProperty('0.id', id);
	expect(
		JSON.parse(
			String(
				check(
					fetcher,
					0,
					'POST',
					'/api/v1/content/blogposts/batch?updateExisting=true',
				)?.body,
			),
		),
	).toEqual(data);
	const ids = ['blogposts-1', 'blogposts-2'];
	await expect(client.objects.deleteMany({ name, ids })).resolves.toEqual({
		ok: true,
		status: 200,
	});
	expect(
		JSON.parse(
			String(
				check(fetcher, 1, 'POST', '/api/v1/content/blogposts/batch-delete')
					?.body,
			),
		),
	).toEqual(ids);
});

test('uses bracket arrays for search and removes duplicate JSON-in-string object data', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			total_count: 1,
			count: 1,
			total_pages: 1,
			current_page: 1,
			data: [
				{
					item: {
						id: 'post-900923',
						title: 'Your content, your way!',
						object_data: '{"api_key":"mock-duplicated-secret"}',
					},
				},
			],
		}),
	);
	const result = await api().search.query({
		q: 'Flotiq',
		content_type: ['post', 'blogposts'],
		mode: 'preview',
	});
	expect(result).toHaveProperty('data.0.item.id', 'post-900923');
	expect(JSON.stringify(result)).not.toContain('mock-duplicated-secret');
	const request = check(
		fetcher,
		0,
		'GET',
		'/api/v1/search?q=Flotiq&content_type%5B%5D=post&content_type%5B%5D=blogposts',
	);
	expect(new Headers(request?.headers).get('X-MODE')).toBe('preview');
});

test('uploads the documented file and type multipart fields', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id: '_media-456456',
			type: 'image',
			width: 150,
			height: 300,
		}),
	);
	await expect(
		api().media.upload({
			type: 'image',
			file: {
				base64: 'dGVzdA==',
				filename: 'hero.jpg',
				contentType: 'image/jpeg',
			},
		}),
	).resolves.toHaveProperty('id', '_media-456456');
	const request = check(fetcher, 0, 'POST', '/api/media');
	expect(new Headers(request?.headers).has('Content-Type')).toBe(false);
	const form = request?.body as FormData;
	expect(form.get('type')).toBe('image');
	expect((form.get('file') as File).name).toBe('hero.jpg');
});

test('preserves the documented unauthorized error and masks punctuation secrets', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ code: 401, message: 'Unauthorized ***' },
				{ status: 401 },
			),
		);
	const client = createCorsair({ plugins: [flotiq({ key: '***' })] }).flotiq
		.api;
	await expect(
		client.objects.update({ name, id, data: { title: '', password: '' } }),
	).rejects.toThrow('Flotiq API 401: Unauthorized [REDACTED]');
	expect(fetcher).toHaveBeenCalledTimes(1);
});

test('uses saved API and webhook credentials before falling back on the default tenant', async () => {
	const plugin = flotiq({ key, webhookSecret: 'default-mock-secret' });
	type Context = KeyBuilderContext<
		FlotiqPluginOptions,
		typeof flotiqAuthConfig
	>;
	const build = plugin.keyBuilder as
		| ((ctx: Context, source: 'endpoint' | 'webhook') => Promise<string>)
		| undefined;
	if (!build) throw new Error('Missing key builder');
	const ctx = (tenantId: string, value: string | null) =>
		({
			tenantId,
			keys: {
				get_api_key: async () => value,
				get_webhook_secret: async () => value,
			},
		}) as unknown as Context;
	await expect(build(ctx('default', null), 'endpoint')).resolves.toBe(key);
	await expect(build(ctx('default', null), 'webhook')).resolves.toBe(
		'default-mock-secret',
	);
	await expect(
		build(ctx('named', 'stored-mock-value'), 'endpoint'),
	).resolves.toBe('stored-mock-value');
	await expect(build(ctx('named', null), 'webhook')).resolves.toBe('');
});

type Case = [string, string, string, Record<string, unknown>];
const remaining: Case[] = [
	[
		'types.list',
		'GET',
		'/api/v1/internal/contenttype?name=blog',
		{ name: 'blog' },
	],
	['types.get', 'GET', '/api/v1/internal/contenttype/blogposts', { name }],
	[
		'types.create',
		'POST',
		'/api/v1/internal/contenttype',
		{
			name,
			label: 'Blog Posts',
			schemaDefinition: { type: 'object' },
			metaDefinition: { order: ['title'] },
		},
	],
	[
		'types.update',
		'PUT',
		'/api/v1/internal/contenttype/blogposts',
		{
			name,
			label: 'Blog Posts',
			schemaDefinition: { type: 'object' },
			metaDefinition: { order: ['title'] },
		},
	],
	[
		'types.delete',
		'DELETE',
		'/api/v1/internal/contenttype/blogposts',
		{ name },
	],
	[
		'objects.get',
		'GET',
		'/api/v1/content/blogposts/blogposts-456712?hydrate=1',
		{ name, id, hydrate: 1 },
	],
	[
		'objects.replace',
		'PUT',
		'/api/v1/content/blogposts/blogposts-456712',
		{
			name,
			id,
			data: { title: 'My blog post', postContent: 'My first post content' },
		},
	],
	[
		'objects.publish',
		'POST',
		'/api/v1/content/posts/post-1/publish',
		{ name: 'posts', id: 'post-1' },
	],
	[
		'objects.publishMany',
		'POST',
		'/api/v1/content/blogposts/batch-publish',
		{ name, ids: ['blogposts-1'] },
	],
	[
		'objects.unpublishMany',
		'POST',
		'/api/v1/content/blogposts/batch-unpublish',
		{ name, ids: ['blogposts-1'] },
	],
	[
		'objects.archiveMany',
		'POST',
		'/api/v1/content/blogposts/batch-archive',
		{ name, ids: ['blogposts-1'] },
	],
	[
		'objects.listVersions',
		'GET',
		'/api/v1/content/blogposts/blogposts-456712/version?page=1',
		{ name, id, page: 1 },
	],
	[
		'objects.getVersion',
		'GET',
		'/api/v1/content/blogposts/blogposts-456712/version/1',
		{ name, id, versionId: 1 },
	],
	['media.list', 'GET', '/api/v1/content/_media?page=1', { page: 1 }],
	[
		'media.get',
		'GET',
		'/api/v1/content/_media/_media-456456',
		{ id: '_media-456456' },
	],
	[
		'media.delete',
		'DELETE',
		'/api/v1/content/_media/_media-456456',
		{ id: '_media-456456' },
	],
	[
		'schema.get',
		'GET',
		'/api/v1/open-api-schema.json?version=3.1&user_only=true',
		{ version: '3.1', user_only: true },
	],
];
test.each(remaining)(
	'%s uses the documented route',
	async (op, method, path, args) => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 204 }));
		const [resource, action] = op.split('.');
		const endpoint = (
			api() as unknown as Record<
				string,
				Record<string, (args: Record<string, unknown>) => Promise<unknown>>
			>
		)[resource ?? '']?.[action ?? ''];
		if (!endpoint) throw new Error(`Missing operation ${op}`);
		await expect(endpoint(args)).resolves.toEqual({ ok: true, status: 204 });
		check(fetcher, 0, method, path);
	},
);

test('encodes custom object IDs and preserves user-defined content fields', async () => {
	const customId = 'sample #1';
	const result = {
		id: customId,
		email: 'reader@example.com',
		token: 'test-value',
		credentialEcho: key,
	};
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(result));
	await expect(api().objects.get({ name, id: customId })).resolves.toEqual({
		...result,
		credentialEcho: '[REDACTED]',
	});
	check(fetcher, 0, 'GET', `/api/v1/content/${name}/sample%20%231`);
});

test('preserves a field named email in an application schema definition', async () => {
	const schemaDefinition = {
		type: 'object',
		properties: { email: { type: 'string' } },
		required: ['email'],
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ name, schemaDefinition }));
	await expect(api().types.get({ name })).resolves.toHaveProperty(
		'schemaDefinition',
		schemaDefinition,
	);
});

test('sends weighted search fields and a field-keyed geo filter', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [], total_count: 0 }));
	await expect(
		api().search.query({
			q: 'local',
			fields: ['title^3'],
			geo_filters: { location: ['geo_distance', '1.50km', 40.1, -19.2] },
		}),
	).resolves.toHaveProperty('data', []);
	const [url] = fetcher.mock.calls[0] ?? [];
	expect(new URL(String(url)).searchParams.get('fields[]')).toBe('title^3');
	expect(new URL(String(url)).searchParams.get('geo_filters[location]')).toBe(
		'geo_distance,1.50km,40.1,-19.2',
	);
});

test('masks a private alphanumeric content ID in the provider error path and message', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ message: 'Private object abc123 was not found' },
				{ status: 404 },
			),
		);
	await expect(api().objects.get({ name, id: 'abc123' })).rejects.toMatchObject(
		{
			url: 'https://api.flotiq.com/api/v1/content/:name/:id',
			message: expect.stringContaining('[REDACTED]'),
		},
	);
});
