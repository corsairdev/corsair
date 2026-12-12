import { createCorsair } from 'corsair/core';
import { resolveFileInput } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { contentdrips, contentdripsEndpointSchemas } from './index';
import { cleanVendorOutput, errorRedactor } from './privacy';

const key = 'unit-render-credential';
const jobId = 'a1b2c3d4-e5f6-7890-abcd-ef1234567890';
const graphic = {
	template_id: '123456',
	canvas_background: { type: 'fill' as const, color: '#f0f9ff' },
	output: 'png' as const,
	content_update: [
		{
			type: 'textbox' as const,
			label: 'quote',
			value: 'Your inspiring quote goes here',
			fontSize: '48',
			fontColor: '#333333',
			textboxMaxHeight: 300,
		},
		{
			type: 'image' as const,
			label: 'background',
			value: 'https://example.com/image.jpg',
			opacity: 0.8,
		},
		{ type: 'shape' as const, label: 'glitter', fill: '#f00000', opacity: 0.8 },
	],
};
const queued = {
	job_id: jobId,
	status: 'queued',
	message: 'Job has been queued for processing',
	check_status_url: '/job/a1b2c3d4-e5f6-7890-abcd-ef1234567890/status',
};
const status = {
	job_id: jobId,
	status: 'completed',
	completedAt: '2024-01-15T10:35:00.000Z',
};
const failed = { job_id: jobId, status: 'failed', error: 'Template not found' };
const results = [
	{
		date: '2024-01-15T10:35:00.000Z',
		type: 'normal',
		export_url: 'https://bucket.s3.amazonaws.com/graphics/image.png',
	},
	{
		date: '2024-01-15T10:35:00.000Z',
		type: 'carousel',
		export_url: [
			'https://bucket.s3.amazonaws.com/graphics/frame-0.png',
			'https://bucket.s3.amazonaws.com/graphics/frame-1.png',
		],
	},
	{
		date: '2024-01-15T10:35:00.000Z',
		type: 'carousel',
		export_url:
			'https://your-bucket.s3.amazonaws.com/graphics/carousel-output.pdf',
	},
];

const app = () =>
	createCorsair({ plugins: [contentdrips({ key })] }).contentdrips;
const mockFetch = () => jest.mocked(fetch);

function wire(method: string, url: string, body?: unknown, expectedKey = key) {
	const call = mockFetch().mock.lastCall;
	expect(call).toBeDefined();
	expect(String(call?.[0])).toBe(url);
	expect(call?.[1]?.method).toBe(method);
	expect(call?.[1]?.redirect).toBe('manual');
	const headers = new Headers(call?.[1]?.headers);
	expect(headers.get('authorization')).toBe(`Bearer ${expectedKey}`);
	expect(headers.get('content-type')).toBe('application/json');
	if (body === undefined) expect(call?.[1]?.body).toBeUndefined();
	else expect(JSON.parse(String(call?.[1]?.body))).toEqual(body);
}

it('queues a single graphic with the documented layer variants', async () => {
	mockFetch().mockResolvedValueOnce(Response.json(queued, { status: 202 }));
	expect(await app().api.renders.createGraphic({ body: graphic })).toEqual(
		queued,
	);
	wire('POST', 'https://generate.contentdrips.com/render', graphic);
});

it('queues a carousel with named element slots', async () => {
	const body = {
		template_id: '126149',
		output: 'png' as const,
		carousel_content: {
			intro_slide: {
				elements: {
					heading: {
						type: 'text' as const,
						value: 'Three ways to grow your personal brand',
					},
				},
			},
			slides: [
				{
					elements: {
						description: {
							type: 'text' as const,
							value: 'Craft your unique identity and showcase your expertise',
						},
					},
				},
			],
			ending_slide: {
				elements: {
					heading: {
						type: 'text' as const,
						value: 'Share your thoughts in comments below',
					},
				},
			},
		},
	};
	mockFetch().mockResolvedValueOnce(Response.json(queued, { status: 202 }));
	expect(await app().api.renders.createCarousel({ body })).toHaveProperty(
		'job_id',
		jobId,
	);
	wire(
		'POST',
		'https://generate.contentdrips.com/render?tool=carousel-maker',
		body,
	);
});

it('queues a carousel with legacy style overrides and a brand', async () => {
	const body = {
		template_id: '126149',
		output: 'png' as const,
		branding: {
			name: 'Jane Doe',
			handle: '@janedoe',
			bio: 'Founder at Something',
			website_url: 'https://janedoe.com',
			avatar_image_url: 'https://link.com/avatar.jpg',
		},
		carousel: {
			slides: [
				{
					heading: { text: 'Feature 1', fontSize: '48', fontColor: '#3498DB' },
				},
			],
		},
	};
	mockFetch().mockResolvedValueOnce(Response.json(queued, { status: 202 }));
	expect(await app().api.renders.createCarousel({ body })).toEqual(queued);
	wire(
		'POST',
		'https://generate.contentdrips.com/render?tool=carousel-maker',
		body,
	);
});

it('submits the documented AI carousel payload without replay after a 5xx', async () => {
	const body = {
		template_id: '126149',
		output: 'png' as const,
		ai_carousel: {
			method: 'topic' as const,
			input: 'How to price your freelance services',
		},
	};
	mockFetch().mockResolvedValueOnce(
		Response.json(
			{ error: 'Server Error', message: 'Internal server error' },
			{ status: 500 },
		),
	);
	await expect(
		app().api.renders.createCarousel({ body }),
	).rejects.toMatchObject({ status: 500 });
	wire(
		'POST',
		'https://generate.contentdrips.com/render?tool=carousel-maker',
		body,
	);
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('reads job status and preserves a job failure as status data', async () => {
	mockFetch()
		.mockResolvedValueOnce(Response.json(status))
		.mockResolvedValueOnce(Response.json(failed));
	const api = app().api.jobs;
	expect(await api.getStatus({ jobId })).toEqual(status);
	wire(
		'GET',
		'https://generate.contentdrips.com/job/a1b2c3d4-e5f6-7890-abcd-ef1234567890/status',
	);
	expect(await api.getStatus({ jobId })).toEqual(failed);
});

it.each(results)(
	'returns the documented single graphic, carousel PNG, or PDF result',
	async (result) => {
		mockFetch().mockResolvedValueOnce(Response.json(result));
		expect(await app().api.jobs.getResult({ jobId })).toEqual(result);
		wire(
			'GET',
			'https://generate.contentdrips.com/job/a1b2c3d4-e5f6-7890-abcd-ef1234567890/result',
		);
	},
);

it('reads aggregate queue counts without exposing unrelated jobs', async () => {
	const queue_stats = {
		waiting: 0,
		active: 0,
		completed: 50,
		failed: 100,
		total_processed: 150,
	};
	mockFetch().mockResolvedValueOnce(
		Response.json({ queue_stats, active_jobs: [{ job_id: jobId }] }),
	);
	expect(await app().api.queue.getStats({})).toEqual({ queue_stats });
	wire('GET', 'https://generate.contentdrips.com/queue/stats');
});

it('accepts published success examples as both endpoint inputs and outputs', () => {
	const schemas = contentdripsEndpointSchemas;
	expect(
		schemas['renders.createGraphic'].input.parse({ body: graphic }),
	).toEqual({ body: graphic });
	expect(schemas['renders.createGraphic'].output.parse(queued)).toEqual(queued);
	expect(schemas['renders.createCarousel'].output.parse(queued)).toEqual(
		queued,
	);
	for (const result of results)
		expect(schemas['jobs.getResult'].output.parse(result)).toEqual(result);
	for (const sample of [status, failed])
		expect(schemas['jobs.getStatus'].output.parse(sample)).toEqual(sample);
});

it.each(['', '-'])(
	'keeps the provider error and enum value with a blank or punctuation-only input (%p)',
	async (value) => {
		mockFetch().mockResolvedValueOnce(
			Response.json(
				{
					error: 'Invalid Content Labels',
					message:
						'For textbox, "" and "-" require a template label. Contact support@contentdrips.com.',
				},
				{ status: 400 },
			),
		);
		await expect(
			app().api.renders.createGraphic({
				body: {
					...graphic,
					content_update: [{ type: 'textbox', label: 'quote', value }],
				},
			}),
		).rejects.toMatchObject({
			message:
				'ContentDrips HTTP 400: Invalid Content Labels For textbox, "" and "-" require a template label. Contact support@contentdrips.com.',
			status: 400,
		});
	},
);

it('redacts a key, another private contact and key-format value in provider errors', async () => {
	const api = createCorsair({ plugins: [contentdrips({ key: '!!!' })] })
		.contentdrips.api;
	mockFetch().mockResolvedValueOnce(
		Response.json(
			{
				error: 'Unauthorized',
				message:
					'Refused !!!, cd_live_unit-placeholder, and client@other.test. Visit https://developer.contentdrips.com.',
			},
			{ status: 401 },
		),
	);
	await expect(api.queue.getStats({})).rejects.toMatchObject({
		message:
			'ContentDrips HTTP 401: Unauthorized Refused [REDACTED], [REDACTED], and [REDACTED]. Visit https://developer.contentdrips.com.',
	});
});

it('preserves completed writes with an unexpected response without exposing credentials', async () => {
	mockFetch().mockResolvedValueOnce(
		Response.json(
			{
				job_id: 123456,
				nested: {
					token: key,
					url: 'https://bucket.s3.amazonaws.com/graphic.png?X-Amz-Signature=private-value',
				},
			},
			{ status: 202 },
		),
	);
	expect(await app().api.renders.createGraphic({ body: graphic })).toEqual({
		ok: true,
		status: 202,
		body: {
			job_id: 123456,
			nested: {
				url: 'https://bucket.s3.amazonaws.com/graphic.png?X-Amz-Signature=[REDACTED]',
			},
		},
	});
});

it('rejects an unrecognized nested input and invalid URL sources before their requests', async () => {
	const body = {
		...graphic,
		canvas_background: { type: 'fill' as const, extra: true },
	};
	await expect(app().api.renders.createGraphic({ body })).rejects.toThrow(
		/unknown|unrecognized/i,
	);
	await expect(
		app().api.renders.createCarousel({
			body: {
				template_id: '126149',
				output: 'png',
				ai_carousel: { method: 'blog', input: 'text should be a URL' },
			},
		}),
	).rejects.toThrow(/ai_carousel.*input/);
	expect(fetch).not.toHaveBeenCalled();
});

it('bounds the 429 wait and preserves the retry hint', async () => {
	mockFetch().mockResolvedValueOnce(
		Response.json(
			{ error: 'Rate Limited' },
			{ status: 429, headers: { 'Retry-After': '90' } },
		),
	);
	await expect(app().api.queue.getStats({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 90000,
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('uses a default option with an empty key context and then prefers the stored value', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'contentdrips', 'default');
		const corsair = createCorsair({
			plugins: [contentdrips({ key })],
			database: db.db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await corsair.keys.contentdrips.issue_new_dek();
		await corsair.contentdrips.keys.issue_new_dek();
		mockFetch()
			.mockResolvedValueOnce(new Response(null, { status: 200 }))
			.mockResolvedValueOnce(Response.json({ queue_stats: { waiting: 0 } }));
		expect(await corsair.contentdrips.api.queue.getStats({})).toEqual({
			ok: true,
			status: 200,
		});
		wire('GET', 'https://generate.contentdrips.com/queue/stats');
		await corsair.contentdrips.keys.set_api_key('unit-stored-contentdrips');
		await corsair.contentdrips.api.queue.getStats({});
		wire(
			'GET',
			'https://generate.contentdrips.com/queue/stats',
			undefined,
			'unit-stored-contentdrips',
		);
	} finally {
		db.cleanup();
	}
});

it('redacts a dynamic carousel element key from validation errors', async () => {
	const element = { type: 'text' as const, value: 42 as unknown as string };
	const body = {
		template_id: '126149',
		output: 'png' as const,
		carousel_content: {
			slides: [{ elements: { 'user@private.test': element } }],
		},
	};
	await expect(app().api.renders.createCarousel({ body })).rejects.toThrow(
		/elements\.\*\.value.*expected string/,
	);
	expect(fetch).not.toHaveBeenCalled();
});

it('reports unreadable responses without repeating an accepted render', async () => {
	const interrupted = (status: number) =>
		new Response(
			new ReadableStream({
				start(controller) {
					controller.error(new Error('fixture stream interrupted'));
				},
			}),
			{ status },
		);
	mockFetch()
		.mockResolvedValueOnce(interrupted(200))
		.mockResolvedValueOnce(interrupted(202));
	await expect(app().api.queue.getStats({})).rejects.toThrow(
		'ContentDrips response body could not be read.',
	);
	await expect(
		app().api.renders.createGraphic({ body: graphic }),
	).resolves.toMatchObject({
		ok: true,
		status: 202,
		body: { warning: expect.stringContaining('Check the provider') },
	});
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('redacts numeric and punctuation-only secrets from vendor text and numeric echoes', () => {
	const scrub = errorRedactor(['87654'], {
		options: { PIN: 63214, password: '!?%', limit: 42 },
	});
	expect(scrub('87654 63214 !?% %21%3F%25 42')).toBe(
		'[REDACTED] [REDACTED] [REDACTED] [REDACTED] 42',
	);
	expect(scrub('echo=' + encodeURIComponent('!?%'))).toBe('echo=[REDACTED]');
	expect(cleanVendorOutput({ result: 87654, count: 42 }, ['87654'])).toEqual({
		result: '[REDACTED]',
		count: 42,
	});
});

it('redacts the complete submitted text before rewriting URLs', () => {
	const value =
		'Appointment request for Test Person https://example.com/?token=opaque';
	const scrub = errorRedactor([], { content: value });
	expect(scrub('Invalid text: ' + value)).toBe('Invalid text: [REDACTED]');
	expect(scrub('See https://example.com/?token=opaque')).toBe(
		'See https://example.com/?token=[REDACTED]',
	);
});

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	resolveFileInput: jest.fn(),
}));

it('downloads a requested carousel page without exposing its signed URL', async () => {
	const jobId = 'cf392cd6-b1bd-4d5d-a0e4-3d0973a85708';
	const publicUrl = 'https://example.com/page-1.png';
	const signedUrl = 'https://example.com/page-2.png?X-Amz-Signature=demo-only';
	const result = { export_url: [publicUrl, signedUrl] };
	const bytes = Uint8Array.from([137, 80, 78, 71]);
	jest.mocked(resolveFileInput).mockResolvedValueOnce({
		bytes,
		contentType: 'image/png',
		filename: 'page-2.png',
		file: new File([bytes], 'page-2.png'),
	});
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json(result))
		.mockResolvedValueOnce(Response.json(result));
	const { jobs } = createCorsair({
		plugins: [contentdrips({ key: 'mock-download-key' })],
	}).contentdrips.api;
	await expect(jobs.getResult({ jobId })).resolves.toEqual({
		export_url: [publicUrl, null],
	});
	await expect(jobs.download({ jobId, page: 2 })).resolves.toMatchObject({
		contentType: 'image/png',
		contentBase64: 'iVBORw==',
	});
	expect(resolveFileInput).toHaveBeenCalledWith(
		{ url: signedUrl },
		{ maxBytes: 25 * 1024 * 1024 },
	);
});

it('preserves query credential redaction when a submitted field matches the parameter name', () => {
	const ambiguous = errorRedactor([], { description: 'token' });
	expect(ambiguous('See https://example.com/?token=secret-value')).toBe(
		'See https://example.com/?[REDACTED]=[REDACTED]',
	);
	const encoded = errorRedactor(['!?%'], {});
	expect(encoded('Reflected %21%3f%25')).toBe('Reflected [REDACTED]');
});
