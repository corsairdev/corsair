import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { alttextlab, alttextlabEndpointSchemas } from './index';
import { cleanVendorOutput, errorRedactor } from './privacy';

const key = 'unit-alttextlab-credential';
const api = () =>
	createCorsair({ plugins: [alttextlab({ key })] }).alttextlab.api;
const body = {
	imageUrl: 'https://example.com/image.jpg',
	lang: 'en' as const,
	style: 'neutral' as const,
	keywords: ['eco-friendly', 'minimalist'],
	ecommerce: { product: 'T-shirt Relaxed Fit', brand: 'Acme Co.' },
};
const response = {
	id: 'gen_abc123xyz',
	imageUrl: body.imageUrl,
	lang: 'en',
	result: 'A white ceramic mug with a minimalist design on a wooden table.',
	status: 'generated',
	style: 'neutral',
	keywords: body.keywords,
	count: 64,
	ecommerce: { ...body.ecommerce, color: null, material: null },
	customFields: { sku: 'TSHIRT-001', catalogId: 'summer-2025' },
};
const account = {
	planName: 'Free',
	isActive: true,
	credits: 25,
	nextReceiving: 'Monthly',
	nextReceivingAt: '2027-01-11',
};

function wire(method: string, path: string, body?: unknown, expectedKey = key) {
	const call = jest.mocked(fetch).mock.lastCall;
	expect(call).toBeDefined();
	expect(String(call?.[0])).toBe(`https://app.alttextlab.com/api/v1${path}`);
	expect(call?.[1]?.method).toBe(method);
	const headers = new Headers(call?.[1]?.headers);
	expect(headers.get('x-api-key')).toBe(expectedKey);
	expect(call?.[1]?.redirect).toBe('manual');
	if (body === undefined) expect(call?.[1]?.body).toBeUndefined();
	else {
		expect(headers.get('content-type')).toBe('application/json');
		expect(JSON.parse(String(call?.[1]?.body))).toEqual(body);
	}
}

it('sends the exact published URL-generation body', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(Response.json(response));
	expect(await api().altText.generate({ body })).toEqual(response);
	expect(
		alttextlabEndpointSchemas['altText.generate'].output.parse(response),
	).toEqual(response);
	wire('POST', '/alt-text/generate', body);
});

it('sends the official client imageRaw form and preserves a failed generation result', async () => {
	const body = {
		imageRaw: 'iVBORw0KGgo=',
		context: { pageTitle: 'Mugs' },
		customFields: { sku: 'TSHIRT-001' },
	};
	const failed = { id: 'gen_abc123xyz', result: null, status: 'failed' };
	jest.mocked(fetch).mockResolvedValueOnce(Response.json(failed));
	expect(await api().altText.generate({ body })).toEqual(failed);
	wire('POST', '/alt-text/generate', body);
});

it('checks account credits with the subscription read from the official client', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(
		Response.json({
			...account,
			apiKey: 'unit-returned-key',
			email: 'user@private.test',
		}),
	);
	expect(await api().account.get({})).toEqual(account);
	wire('GET', '/subscriptions/info');
});

it('keeps the vendor unauthorized reason', async () => {
	const error = {
		error: 'Unauthorized',
		message: 'Invalid or missing API key.',
	};
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json(error, { status: 401 }));
	await expect(api().altText.generate({ body })).rejects.toMatchObject({
		status: 401,
		message: 'AltTextLab HTTP 401: Unauthorized Invalid or missing API key.',
	});
});

it.each(['', '-'])(
	'keeps the documented error when a context value is empty or punctuation only (%p)',
	async (personName) => {
		jest.mocked(fetch).mockResolvedValueOnce(
			Response.json(
				{
					error: 'Validation error',
					message: 'Empty context "" for style neutral.',
				},
				{ status: 400 },
			),
		);
		await expect(
			api().altText.generate({ body: { ...body, context: { personName } } }),
		).rejects.toMatchObject({
			message:
				'AltTextLab HTTP 400: Validation error Empty context "" for style neutral.',
		});
	},
);

it('redacts punctuation-only credentials without erasing the vendor host', async () => {
	const app = createCorsair({ plugins: [alttextlab({ key: '!!!' })] });
	jest.mocked(fetch).mockResolvedValueOnce(
		Response.json(
			{
				error: 'Unauthorized',
				message: 'Invalid key !!!. Contact support@alttextlab.com.',
			},
			{ status: 401 },
		),
	);
	await expect(app.alttextlab.api.account.get({})).rejects.toMatchObject({
		message:
			'AltTextLab HTTP 401: Unauthorized Invalid key [REDACTED]. Contact support@alttextlab.com.',
	});
});

it('retries the documented one-second rate limit and immediately returns exhausted quota', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json(
				{
					error: 'Too Many Requests',
					message: 'Rate limit exceeded. Retry after 1 second.',
				},
				{ status: 429 },
			),
		)
		.mockResolvedValueOnce(Response.json(response))
		.mockResolvedValueOnce(
			Response.json({ key: 'MONTHLY_LIMIT_EXCEEDED' }, { status: 429 }),
		);
	expect(await api().altText.generate({ body })).toEqual(response);
	await expect(api().altText.generate({ body })).rejects.toMatchObject({
		status: 429,
		message: 'AltTextLab HTTP 429: MONTHLY_LIMIT_EXCEEDED',
	});
	expect(fetch).toHaveBeenCalledTimes(3);
});

it('rejects ambiguous image sources and unknown context fields', async () => {
	await expect(
		api().altText.generate({ body: { ...body, imageRaw: 'iVBORw0KGgo=' } }),
	).rejects.toThrow('Supply exactly one');
	const context = { personName: '', typo: true };
	await expect(
		api().altText.generate({ body: { ...body, context } }),
	).rejects.toThrow(/unknown|unrecognized/i);
	expect(fetch).not.toHaveBeenCalled();
});

it('uses the factory option with an empty stored key, then the stored key when present', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'alttextlab', 'default');
		const app = createCorsair({
			plugins: [alttextlab({ key })],
			database: db.db,
			kek: Buffer.alloc(32, 7).toString('base64'),
		});
		await app.keys.alttextlab.issue_new_dek();
		await app.alttextlab.keys.issue_new_dek();
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(new Response(null, { status: 200 }))
			.mockResolvedValueOnce(Response.json(account));
		expect(await app.alttextlab.api.account.get({})).toEqual({
			ok: true,
			status: 200,
		});
		wire('GET', '/subscriptions/info');
		await app.alttextlab.keys.set_api_key('unit-stored-alttextlab');
		await app.alttextlab.api.account.get({});
		wire('GET', '/subscriptions/info', undefined, 'unit-stored-alttextlab');
	} finally {
		db.cleanup();
	}
});

it('masks a caller-controlled custom field in local validation', async () => {
	const customFields = { 'user@private.test': 42 } as unknown as Record<
		string,
		string
	>;
	await expect(
		api().altText.generate({ body: { ...body, customFields } }),
	).rejects.toThrow(/customFields\.\*.*expected string/);
	expect(fetch).not.toHaveBeenCalled();
});

it('reports interrupted reads and acknowledges already accepted writes without replay', async () => {
	const failedBody = () =>
		new Response(
			new ReadableStream({
				start(controller) {
					controller.error(new Error('fixture stream interrupted'));
				},
			}),
		);
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(failedBody())
		.mockResolvedValueOnce(failedBody());
	await expect(api().account.get({})).rejects.toThrow(
		'AltTextLab response body could not be read.',
	);
	await expect(api().altText.generate({ body })).resolves.toMatchObject({
		ok: true,
		status: 200,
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

it('returns caller custom contact data while stripping credential fields', async () => {
	const customFields = { email: 'test@example.com', phone: '+12025550125' };
	jest.mocked(fetch).mockResolvedValueOnce(
		Response.json({
			...response,
			customFields: { ...customFields, apiKey: 'placeholder-only' },
		}),
	);
	await expect(
		api().altText.generate({ body: { ...body, customFields } }),
	).resolves.toMatchObject({ customFields });
	expect(jest.mocked(fetch).mock.lastCall?.[1]?.body).toContain(
		'test@example.com',
	);
	expect(
		cleanVendorOutput(
			{ customFields: { ...customFields, apiKey: 'placeholder-only' } },
			[],
		),
	).toEqual({ customFields });
});

it('preserves query credential redaction when a submitted field matches the parameter name', () => {
	const ambiguous = errorRedactor([], { description: 'token' });
	expect(ambiguous('See https://example.com/?token=secret-value')).toBe(
		'See https://example.com/?[REDACTED]=[REDACTED]',
	);
	const encoded = errorRedactor(['!?%'], {});
	expect(encoded('Reflected %21%3f%25')).toBe('Reflected [REDACTED]');
});
