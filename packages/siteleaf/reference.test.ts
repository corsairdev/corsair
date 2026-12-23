import type { KeyBuilderContext } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import type { SiteleafPluginOptions, siteleafAuthConfig } from './index';
import { siteleaf, siteleafEndpointSchemas } from './index';

const siteId = '5697cc7b16d5640c40000002';
const pageId = '5697cc7b16d5640c40000003';
const documentId = '5697cc7b16d5640c40000005';
const jobId = 'b9982d904c02307bafadd2a6';
const key = 'mock-siteleaf-api';
const apiSecret = 'mock-siteleaf-secret';
const fixtures = require('./reference-fixtures.json') as Array<{
	id: keyof typeof siteleafEndpointSchemas;
	response: unknown;
}>;
const api = () =>
	createCorsair({ plugins: [siteleaf({ key, apiSecret })] }).siteleaf.api;

function wire(
	fetcher: jest.SpiedFunction<typeof fetch>,
	index: number,
	method: string,
	path: string,
) {
	const [url, options] = fetcher.mock.calls[index] ?? [];
	expect(String(url)).toBe(`https://api.siteleaf.com${path}`);
	expect(options?.method).toBe(method);
	expect(options?.redirect).toBe('error');
	expect(new Headers(options?.headers).get('Authorization')).toBe(
		`Basic ${Buffer.from(`${key}:${apiSecret}`).toString('base64')}`,
	);
	return options;
}

test.each(fixtures)(
	'$id parses the documented response',
	({ id, response }) => {
		expect(siteleafEndpointSchemas[id].output.safeParse(response).success).toBe(
			true,
		);
	},
);

test('continues to the next page using Link page metadata on the same route', async () => {
	const model = {
		id: siteId,
		title: 'Test site',
		domain: 'testsitev2.siteleaf.net',
	};
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json([model], {
				headers: {
					Link: '<https://api.siteleaf.com/v2/sites?page=2&per_page=1>; rel="next", <https://api.siteleaf.com/v2/sites?page=9>; rel="last"',
				},
			}),
		)
		.mockResolvedValueOnce(
			Response.json([], {
				headers: { Link: '<https://example.net/v2/sites?page=3>; rel="next"' },
			}),
		);
	const client = api();
	const first = await client.sites.list({ per_page: 1 });
	expect(first).toEqual({ data: [model], nextPage: 2, lastPage: 9 });
	if (!('nextPage' in first) || !first.nextPage)
		throw new Error('Missing next page');
	await expect(
		client.sites.list({ page: first.nextPage, per_page: 1 }),
	).resolves.toEqual({ data: [] });
	wire(fetcher, 0, 'GET', '/v2/sites?per_page=1');
	wire(fetcher, 1, 'GET', '/v2/sites?page=2&per_page=1');
});

test('writes a document with the documented JSON and deletes it by its ID', async () => {
	const doc = {
		id: documentId,
		title: 'The Great Gatsby',
		tags: ['required reading'],
	};
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(doc, { status: 201 }))
		.mockResolvedValueOnce(Response.json({ id: documentId, deleted: true }));
	const client = api();
	const args = {
		title: 'The Great Gatsby',
		tags: ['required reading'],
		metadata: { author: 'F. Scott Fitzgerald' },
	};
	await expect(
		client.documents.create({ site_id: siteId, path: 'books', ...args }),
	).resolves.toMatchObject(doc);
	expect(
		JSON.parse(
			String(
				wire(
					fetcher,
					0,
					'POST',
					`/v2/sites/${siteId}/collections/books/documents`,
				)?.body,
			),
		),
	).toEqual(args);
	await expect(
		client.documents.delete({ document_id: documentId }),
	).resolves.toEqual({ id: documentId, deleted: true });
	wire(fetcher, 1, 'DELETE', `/v2/documents/${documentId}`);
});

test('uploads a multipart source file and preserves directory delimiters', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ name: 'index.html', type: 'page' }));
	await expect(
		api().source.putFile({
			site_id: siteId,
			name: 'projects/index.html',
			file: {
				base64: 'SGVsbG8=',
				filename: 'index.html',
				contentType: 'text/html',
			},
		}),
	).resolves.toHaveProperty('name', 'index.html');
	const options = wire(
		fetcher,
		0,
		'PUT',
		`/v2/sites/${siteId}/source/projects/index.html`,
	);
	expect(new Headers(options?.headers).has('Content-Type')).toBe(false);
	const part = (options?.body as FormData).get('file') as File;
	expect(part.name).toBe('index.html');
	expect(await part.text()).toBe('Hello');
});

test('starts a publish, reads documented job status events, and cancels a job', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ job_id: jobId }, { status: 202 }))
		.mockResolvedValueOnce(
			new Response(
				'event:status\ndata:{"status":"working","message":"Working...","updated_at":"1452890740"}\n\nevent:status\ndata:{"status":"complete","message":"Done!","updated_at":"1452890745"}\n\n',
				{ headers: { 'Content-Type': 'text/event-stream' } },
			),
		)
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	const client = api();
	await expect(
		client.sites.publish({ site_id: siteId }),
	).resolves.toHaveProperty('job_id', jobId);
	await expect(client.jobs.get({ job_id: jobId })).resolves.toHaveProperty(
		'events.1.status',
		'complete',
	);
	await expect(client.jobs.cancel({ job_id: jobId })).resolves.toEqual({
		ok: true,
		status: 200,
	});
	wire(fetcher, 0, 'POST', `/v2/sites/${siteId}/publish`);
	expect(
		new Headers(wire(fetcher, 1, 'GET', `/v2/jobs/${jobId}`)?.headers).get(
			'Accept',
		),
	).toBe('text/event-stream');
	wire(fetcher, 2, 'DELETE', `/v2/jobs/${jobId}`);
});

test('reads saved credentials first and falls back to factory credentials with a default-tenant keyring', async () => {
	const plugin = siteleaf({ key, apiSecret });
	type Context = KeyBuilderContext<
		SiteleafPluginOptions,
		typeof siteleafAuthConfig
	>;
	const build = plugin.keyBuilder as
		| ((ctx: Context, source: 'endpoint') => Promise<string>)
		| undefined;
	if (!build) throw new Error('Missing key builder');
	const make = (
		tenantId: string,
		savedKey: string | null,
		savedSecret: string | null,
	) =>
		({
			tenantId,
			keys: {
				get_api_key: async () => savedKey,
				get_api_secret: async () => savedSecret,
			},
		}) as unknown as Context;
	await expect(build(make('default', null, null), 'endpoint')).resolves.toBe(
		`${key}:${apiSecret}`,
	);
	await expect(
		build(make('named', 'stored-key', 'stored-secret'), 'endpoint'),
	).resolves.toBe('stored-key:stored-secret');
	await expect(build(make('named', null, null), 'endpoint')).rejects.toThrow();
	await expect(
		build(make('default', 'saved-key', null), 'endpoint'),
	).rejects.toThrow();
	await expect(
		build(make('default', null, 'saved-secret'), 'endpoint'),
	).rejects.toThrow();
});

test('keeps the 403 reason and redacts blank inputs and punctuation-only API secrets', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ message: 'Forbidden. ***' }, { status: 403 }),
		);
	const client = createCorsair({
		plugins: [siteleaf({ key, apiSecret: '***' })],
	}).siteleaf.api;
	await expect(
		client.pages.update({ page_id: pageId, body: '' }),
	).rejects.toThrow('Siteleaf API 403: Forbidden. [REDACTED]');
	expect(fetcher).toHaveBeenCalledTimes(1);
});

test('refuses source traversal and an unknown JSON write field', async () => {
	const client = api();
	await expect(
		client.source.get({ site_id: siteId, name: '../index.html' }),
	).rejects.toThrow('relative source path');
	await expect(
		client.pages.update({ page_id: pageId, arbitrary: true } as never),
	).rejects.toThrow('contains unknown fields');
});

const wireFixtures = require('./wire-fixtures.json') as Array<{
	id: string;
	args: Record<string, unknown>;
	method: string;
	route: string;
	file: boolean;
	body: unknown;
	response: unknown;
}>;
test.each(wireFixtures)(
	'$id sends the published request shape',
	async (fixture) => {
		const client = api();
		const [group, action] = fixture.id.split('.');
		const endpoint = (
			client as unknown as Record<
				string,
				Record<string, (args: Record<string, unknown>) => Promise<unknown>>
			>
		)[group ?? '']?.[action ?? ''];
		if (!endpoint) throw new Error(`No route for ${fixture.id}`);
		const response =
			fixture.id === 'jobs.get'
				? new Response(
						'event:status\ndata:{"status":"complete","message":"Done!"}\n\n',
					)
				: fixture.response === null
					? new Response(null, { status: 200 })
					: Response.json(fixture.response);
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response);
		await endpoint(fixture.args);
		const options = wire(fetcher, 0, fixture.method, fixture.route);
		if (fixture.file)
			expect((options?.body as FormData).get('file')).toBeInstanceOf(File);
		else if (fixture.body !== null)
			expect(JSON.parse(String(options?.body))).toEqual(fixture.body);
		else expect(options?.body).toBeUndefined();
	},
);

test('retains completed Siteleaf stream frames if the response ends unexpectedly', async () => {
	const encoder = new TextEncoder();
	let chunk = 0;
	const body = new ReadableStream(
		{
			pull(controller) {
				if (chunk++ === 0) {
					controller.enqueue(
						encoder.encode('event:status\ndata:{"status":"working"}\n\n'),
					);
				} else controller.error(new DOMException('Timed out', 'TimeoutError'));
			},
		},
		{ highWaterMark: 0 },
	);
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(body, { headers: { 'Content-Type': 'text/event-stream' } }),
		);
	await expect(
		api().jobs.get({ job_id: jobId, wait_seconds: 120 }),
	).resolves.toEqual({ events: [{ status: 'working' }], partial: true });
});

test('keeps collection metadata and masks actual credential values', async () => {
	const metadata = {
		foo: 42,
		signature: 'sample-public-value',
		keyEcho: apiSecret,
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ id: siteId, metadata }));
	await expect(
		api().collections.get({ site_id: siteId, path: 'books' }),
	).resolves.toHaveProperty('metadata', { ...metadata, keyEcho: '[REDACTED]' });
});

test('keeps private source paths out of provider errors', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ message: 'File draft.html was not found' },
				{ status: 404 },
			),
		);
	await expect(
		api().source.get({ site_id: siteId, name: 'draft.html' }),
	).rejects.toMatchObject({
		url: 'https://api.siteleaf.com/v2/sites/:site_id/source/:name',
		status: 404,
		message: expect.stringContaining('[REDACTED]'),
	});
});

test('marks a publish without a job ID as accepted and unverified', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	await expect(api().sites.publish({ site_id: siteId })).resolves.toEqual({
		ok: true,
		status: 202,
		responseVerified: false,
	});
});

test('recognizes a streaming event delimiter split across chunks after a large event', async () => {
	const message = 'x'.repeat(500_000);
	const prefix = `data:{"status":"working","message":"${message}"}`;
	const pieces = [...(prefix.match(/.{1,1024}/g) ?? [])];
	pieces.push('\r', '\n', '\r', '\ndata:{"status":"complete"}\n', '\n');
	const encoder = new TextEncoder();
	const stream = new ReadableStream(
		{
			pull(controller) {
				const text = pieces.shift();
				if (text === undefined) controller.close();
				else controller.enqueue(encoder.encode(text));
			},
		},
		{ highWaterMark: 0 },
	);
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(stream));
	await expect(api().jobs.get({ job_id: jobId })).resolves.toEqual({
		events: [{ status: 'working', message }, { status: 'complete' }],
	});
});

test('redacts a short source name echoed by Siteleaf', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ message: 'File ab was not found' }, { status: 404 }),
		);
	await expect(
		api().source.get({ site_id: siteId, name: 'ab' }),
	).rejects.toThrow('File [REDACTED] was not found');
});
