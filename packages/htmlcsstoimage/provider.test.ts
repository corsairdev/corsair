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

function mockFetch() {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(
			new Error('Unexpected HTML/CSS to Image request in a mocked test'),
		);
}

afterEach(() => jest.restoreAllMocks());

it.each(
	Object.entries(examples).flatMap(([id, cases]) =>
		cases.map((value) => ({ id, value })),
	),
)('parses the published $id response', ({ id, value }) =>
	expect(getHtmlCssToImageOutputSchema(id).safeParse(value).success).toBe(true),
);

it('creates an image with Basic auth and returns the provider’s credit counters', async () => {
	const fetch = mockFetch().mockResolvedValueOnce(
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
	const fetch = mockFetch().mockResolvedValueOnce(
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
	const fetch = mockFetch().mockResolvedValueOnce(Response.json(recording));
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
	const fetch = mockFetch().mockResolvedValueOnce(
		Response.json(status, { status: 202 }),
	);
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
		const fetch = mockFetch().mockResolvedValueOnce(
			Response.json({ id, asset_path: 'brand/logo.svg' }),
		);
		const file = {
			filename: 'logo.svg',
			mimeType: 'image/svg+xml',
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
	},
);

it('caps bulk inputs and rejects unknown nested setting names before fetch', async () => {
	const fetch = mockFetch();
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
	const fetch = mockFetch().mockResolvedValueOnce(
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
	const fetch = mockFetch().mockResolvedValueOnce(
		Response.json(examples['images.createBatch'][0]),
	);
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
	const fetch = mockFetch().mockResolvedValueOnce(Response.json(recording));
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
	const fetch = mockFetch().mockResolvedValue(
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
