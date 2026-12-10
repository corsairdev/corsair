import { createCorsair } from 'corsair/core';
import type { HtmlCssToImageEndpointInputs } from './index';
import {
	getHtmlCssToImageInputSchema,
	getHtmlCssToImageOutputSchema,
	htmlcsstoimage,
} from './index';
import examples from './response-examples.json';

const key = Buffer.from('mock-api-id:mock-api-key').toString('base64');
const api = () =>
	createCorsair({ plugins: [htmlcsstoimage({ key })] }).htmlcsstoimage.api;
const image = examples['images.create'][0]!;
const recording = examples['recordings.create'][0]!;

afterEach(() => jest.restoreAllMocks());

it.each(
	Object.entries(examples).flatMap(([id, cases]) =>
		cases.map((value) => ({ id, value })),
	),
)('parses the published $id response', ({ id, value }) =>
	expect(getHtmlCssToImageOutputSchema(id).safeParse(value).success).toBe(true),
);

it('creates an image with Basic auth and returns the provider’s credit counters', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(image, {
			headers: {
				'x-renders-consumed': '2',
				'x-renders-used': '59',
				'x-renders-allowed': '100',
			},
		}),
	);
	const result = await api().images.create({
		html: '<div>Your content</div>',
		ms_delay: 8000,
	});
	const [url, init] = fetch.mock.calls[0]!;
	expect(url).toBe('https://hcti.io/v1/image');
	expect(init?.method).toBe('POST');
	expect(new Headers(init?.headers).get('Authorization')).toBe(`Basic ${key}`);
	expect(JSON.parse(String(init?.body))).toEqual({
		html: '<div>Your content</div>',
		ms_delay: 8000,
	});
	expect(result).toMatchObject({
		id: image.id,
		creditsConsumed: 2,
		creditsUsed: 59,
		creditsAllowed: 100,
	});
});

it('sends templated variations and their nested variables as JSON', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(examples['images.createTemplateBatch'][0]),
		);
	const input: HtmlCssToImageEndpointInputs['images.createTemplateBatch'] = {
		default_options: {
			template_id: 't-product-card',
			template_values: { brand: { name: 'Acme' }, tags: ['New'] },
		},
		variations: [
			{ template_values: { title: 'First product' } },
			{ template_values: { subtitle: null } },
		],
	};
	const result = await api().images.createTemplateBatch(input);
	const [url, init] = fetch.mock.calls[0]!;
	expect(url).toBe('https://hcti.io/v1/image/batch/templated');
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual(input);
	expect(result.images?.[0]?.id).toBeDefined();
});

it('sends recording duration and actions in the documented JSON body', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(recording));
	const input = {
		url: 'https://example.com/',
		viewport_width: 1280,
		viewport_height: 720,
		duration_ms: 10_000,
		actions: [{ type: 'simple_scroll' as const }],
		output: { format: 'mp4' as const },
	};
	const result = await api().recordings.create(input);
	expect(fetch.mock.calls[0]?.[0]).toBe('https://hcti.io/v1/recording');
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual(input);
	expect(result.id).toBe('01a1b2c3-d4e5-7f60-8a9b-0c1d2e3f4a5b');
});

it('supports a pending HTTP 202 poll and removes media links', async () => {
	const status = examples['recordings.status'][0]!;
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(status, { status: 202 }));
	const result = await api().recordings.status({ id: status.id });
	expect(fetch.mock.calls[0]?.[0]).toBe(
		`https://hcti.io/v1/recordings/${status.id}/status`,
	);
	expect(result.status).toBe(status.status);
	expect(result).not.toHaveProperty('recording_url');
});

it.each(['upload', 'replace'] as const)(
	'sends an asset %s as binary multipart',
	async (kind) => {
		const id = 'asset_01a135fb21fa70279b8270acc0e1fd16';
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json({
				id,
				asset_path: 'brand/logo.svg',
				private_url: 'https://assets.hcti.io/brand/logo.svg',
			}),
		);
		const file = {
			filename: 'logo.svg',
			contentType: 'image/svg+xml',
			base64: 'PHN2Zy8+',
		};
		const result =
			kind === 'upload'
				? await api().assets.upload({ asset_path: 'brand/logo.svg', file })
				: await api().assets.replace({ id, file });
		const [url, init] = fetch.mock.calls[0]!;
		expect(url).toBe(
			kind === 'upload'
				? 'https://hcti.io/v1/assets'
				: `https://hcti.io/v1/assets/${id}`,
		);
		expect(init?.method).toBe('POST');
		const form = init?.body;
		expect(form).toBeInstanceOf(FormData);
		if (!(form instanceof FormData)) throw new Error('Expected asset form');
		const blob = form.get('file');
		expect(blob).toBeInstanceOf(Blob);
		if (!(blob instanceof Blob)) throw new Error('Expected asset bytes');
		expect(await blob.text()).toBe('<svg/>');
		expect(result.id).toBe(id);
		expect(result.private_url).toBe('https://assets.hcti.io/brand/logo.svg');
	},
);

it('caps bulk inputs and rejects unknown nested setting names before fetch', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		api().images.createBatch({
			variations: Array.from({ length: 11 }, () => ({
				html: '<div>Image</div>',
			})),
		}),
	).rejects.toThrow('Invalid input');
	const input = {
		variations: [{ html: '<div>Image</div>', unexpectedOption: true }],
	};
	await expect(api().images.createBatch(input)).rejects.toThrow(
		'unknown field',
	);
	expect(fetch).not.toHaveBeenCalled();
});

it('returns the plan quota error without retrying creation', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: 'Plan limit exceeded',
				statusCode: 429,
				message:
					"You've used 3055 of your 3000 image credits. Upgrade via the Dashboard: https://htmlcsstoimage.com/dashboard",
			},
			{ status: 429, headers: { 'Retry-After': '3600' } },
		),
	);
	await expect(
		api().images.create({ html: '<div>Image</div>' }),
	).rejects.toMatchObject({
		status: 429,
		message: expect.stringContaining(
			"You've used 3055 of your 3000 image credits",
		),
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('uses shared image settings for a partial batch variation', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(examples['images.createBatch'][0]));
	const input = {
		default_options: { html: '<p>Card</p>' },
		variations: [{ css: 'p { color: red }' }],
	};
	const result = await api().images.createBatch(input);
	expect(result.images?.[0]?.id).toBeDefined();
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual(input);
	await expect(
		api().images.createBatch({ variations: input.variations }),
	).rejects.toThrow('Supply HTML or a URL');
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('keeps shared audio options and rejects recording audio with two sources', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(recording));
	const audio = { asset_id: 'sound', url: null, delay_ms: 250 };
	const input = { html: '<p>Recording</p>', duration_ms: 1000, audio };
	await api().recordings.create(input);
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toMatchObject({
		audio,
	});
	const both = {
		...input,
		audio: { ...audio, url: 'https://example.com/sound.mp3' },
	};
	expect(
		getHtmlCssToImageInputSchema('recordings.create').safeParse(both).success,
	).toBe(false);
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('validates only the matching recursive action and bounds its nesting', () => {
	const schema = getHtmlCssToImageInputSchema('recordings.create');
	const action = (levels: number): unknown =>
		levels === 0
			? { type: 'click', selector: '#recording' }
			: {
					type: 'click',
					selector: '#recording',
					if_not_found: [action(levels - 1)],
				};
	const base = { html: '<p>Recording</p>', duration_ms: 1000 };
	expect(schema.safeParse({ ...base, actions: [action(16)] }).success).toBe(
		true,
	);
	expect(schema.safeParse({ ...base, actions: [action(17)] }).success).toBe(
		false,
	);
});

it('does not replay a destructive public render after a server error', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json(
			{
				error: 'Unavailable',
				message: 'Rendering service unavailable',
			},
			{ status: 503 },
		),
	);
	await expect(api().images.render({ id: image.id })).rejects.toMatchObject({
		status: 503,
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('masks stored Open Graph custom header changes in webhook event history', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			event_id: 'example_event_id',
			type: 'og_config_updated',
			schema_version: 1,
			occurred_at: '2026-10-29T14:00:00Z',
			source: { channel: 'api', user_id: 'mock-user-private', ip: '192.0.2.4' },
			data: {
				entity: { id: 'example_og_config_id', type: 'og_config' },
				changes: {
					'headers.X-Site-Token': {
						kind: 'value',
						previous_value: 'mock-old-token',
						new_value: 'mock-new-token',
					},
					name: {
						kind: 'value',
						previous_value: 'Old Name',
						new_value: 'New Name',
					},
				},
			},
			destinations: [
				{
					attempts: [
						{
							config: {
								parameters: [
									{
										location: 'header',
										key: 'Authorization',
										secret: false,
										value: 'mock-attempt-key',
									},
								],
							},
						},
					],
				},
			],
		}),
	);
	const result = await api().webhooks.getEvent({ id: 'example_event_id' });
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://hcti.io/v1/webhooks/events/example_event_id',
	);
	expect(result).toHaveProperty('data.changes.name.new_value', 'New Name');
	expect(JSON.stringify(result)).not.toMatch(
		/mock-(old|new)-token|mock-attempt-key|mock-user-private|192[.]0[.]2[.]4/,
	);
});

it('retains validation paths and the reference ID from feedback errors', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				success: false,
				error: 'Invalid feedback.',
				validationErrors: [
					{
						path: '$.variations[1].duration_ms',
						message: 'Duration exceeds the allowed range.',
					},
				],
				referenceId: 'example_reference_id',
				message: 'Invalid feedback.',
				statusCode: 400,
			},
			{ status: 400 },
		),
	);
	await expect(api().images.create({ html: '<p>Example</p>' })).rejects.toThrow(
		'Invalid feedback. $.variations[1].duration_ms: Duration exceeds the allowed range. reference ID example_reference_id',
	);
});

it('starts a deferred recording through the documented store route', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	const id = '01a1b2c3-d4e5-7f60-8a9b-0c1d2e3f4a5b';
	await expect(api().recordings.store({ id })).resolves.toEqual({
		success: true,
	});
	expect(fetch).toHaveBeenCalledWith(
		`https://hcti.io/v1/recording/${id}/store`,
		expect.objectContaining({ method: 'PUT' }),
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe(`Basic ${key}`);
});

it('downloads a recording by the documented unauthenticated media URL', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(new Uint8Array([1, 2, 3]), {
			headers: { 'content-type': 'video/mp4' },
		}),
	);
	const id = '01a1b2c3-d4e5-7f60-8a9b-0c1d2e3f4a5b';
	await expect(
		api().recordings.renderFormat({ id, format: 'mp4' }),
	).resolves.toMatchObject({ contentType: 'video/mp4', byteLength: 3 });
	expect(fetch.mock.calls[0]?.[0]).toBe(
		`https://hcti.io/v1/recording/${id}.mp4`,
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).has('authorization'),
	).toBe(false);
});

it('uses distinct literal routes for image lookup, render and storage', async () => {
	const id = '01a1b2c3-d4e5-7f60-8a9b-0c1d2e3f4a5b';
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ id, url: `https://hcti.io/v1/image/${id}` }),
		)
		.mockResolvedValueOnce(
			new Response(new Uint8Array([137, 80, 78, 71]), {
				headers: { 'content-type': 'image/png' },
			}),
		)
		.mockResolvedValueOnce(
			Response.json(
				{ stored: true },
				{ headers: { 'x-renders-consumed': '1' } },
			),
		)
		.mockResolvedValueOnce(new Response(null, { status: 202 }));
	const client = api();
	expect(await client.images.get({ id })).not.toHaveProperty('url');
	await expect(client.images.render({ id })).resolves.toHaveProperty(
		'contentType',
		'image/png',
	);
	await expect(client.images.store({ id })).resolves.toHaveProperty(
		'creditsConsumed',
		1,
	);
	await expect(client.recordings.delete({ id })).resolves.toHaveProperty(
		'success',
		true,
	);
	expect(fetch.mock.calls.map(([url, init]) => [url, init?.method])).toEqual([
		[`https://hcti.io/v1/images/${id}`, 'GET'],
		[`https://hcti.io/v1/image/${id}`, 'GET'],
		[`https://hcti.io/v1/store/${id}`, 'PUT'],
		[`https://hcti.io/v1/recordings/${id}`, 'DELETE'],
	]);
});

it('uses the documented Basic pair and retries proxy reads on the management throttle', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{
					error: 'Too Many Requests',
					message:
						'Rate limit exceeded. The proxy:read operation group allows 100 requests per minute per organization. If you need a higher limit, contact us at support@htmlcsstoimage.com.',
					statusCode: 429,
				},
				{ status: 429, headers: { 'Retry-After': '0' } },
			),
		)
		.mockResolvedValueOnce(Response.json({ items: [], next_page_token: '' }));
	const client = createCorsair({
		plugins: [htmlcsstoimage({ key: 'mock-api-id:mock-api-key' })],
	}).htmlcsstoimage.api;
	await expect(client.proxies.list({})).resolves.toMatchObject({
		next_page_token: '',
	});
	expect(
		fetch.mock.calls.map(([url, init]) => [
			url,
			new Headers(init?.headers).get('Authorization'),
		]),
	).toEqual([
		['https://hcti.io/v1/proxies', `Basic ${key}`],
		['https://hcti.io/v1/proxies', `Basic ${key}`],
	]);
});

it('does not return a proxy JSON envelope as a rendered recording', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ error: 'Not ready' }));
	await expect(
		api().recordings.renderFormat({
			id: '01a1b2c3-d4e5-7f60-8a9b-0c1d2e3f4a5b',
			format: 'mp4',
		}),
	).rejects.toThrow('answered without a file');
});

it('redacts values under schema-shaped template inputs without losing the support ID', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				statusCode: 400,
				message: 'Invalid render for synthetic-private-token',
				referenceId: { message: 'example-reference', toString: 'invalid' },
			},
			{ status: 400 },
		),
	);
	await expect(
		api().images.create({
			html: '<p>Example template</p>',
			template_values: {
				schema: { schema: {}, token: 'synthetic-private-token' },
			},
		}),
	).rejects.toThrow(
		'Invalid render for [REDACTED] reference ID example-reference',
	);
});

it('keeps the source page in recording lists and removes the media and status URLs', async () => {
	const page = {
		recordings: [
			{
				id: '01a1b2c3-d4e5-7f60-8a9b-0c1d2e3f4a5b',
				created_at: '2026-11-16T15:03:58Z',
				status: 'ready',
				status_entered_at: '2026-11-16T15:04:12Z',
				attempt_count: 1,
				url: 'https://example.com/source',
				recording_url:
					'https://example.com/video.mp4?signature=mock-signed-url',
				status_url: 'https://hcti.io/v1/recordings/example/status',
			},
		],
		next_page_token: '',
	};
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(page));
	const result = await api().recordings.list({});
	expect(result.recordings?.[0]).toMatchObject({
		url: 'https://example.com/source',
		status: 'ready',
	});
	expect(result.recordings?.[0]).not.toHaveProperty('recording_url');
	expect(result.recordings?.[0]).not.toHaveProperty('status_url');
});

it('preserves the requested recording format in the complete error', async () => {
	const message =
		'This recording was captured as mp4. Request mp4 instead of gif.';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ message }, { status: 400 }));
	await expect(
		api().recordings.renderFormat({ id: 'fixture-recording-1', format: 'gif' }),
	).rejects.toHaveProperty('message', `HtmlCssToImage 400: ${message}`);
});
