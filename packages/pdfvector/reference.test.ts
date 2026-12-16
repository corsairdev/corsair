import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { pdfvector } from './index';

const key = 'pdfvector-test-credential';
const api = () =>
	createCorsair({ plugins: [pdfvector({ key })] }).pdfvector.api;
const parsed = {
	markdown: '# Annual report',
	model: 'max',
	pageCount: 1,
	credits: 8,
	requestId: 456,
};

afterEach(() => jest.restoreAllMocks());

it('sends a hosted document URL and document correlation header', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(parsed));
	expect(
		await api().documents.parse({
			url: 'https://example.com/annual-report.pdf',
			model: 'max',
			includePages: true,
			documentId: 'my-doc-123',
		}),
	).toEqual(parsed);
	const [url, init] = fetch.mock.calls[0]!;
	expect(url).toBe('https://global.pdfvector.com/api/document/parse');
	expect(init?.method).toBe('POST');
	const headers = new Headers(init?.headers);
	expect(headers.get('authorization')).toBe(`Bearer ${key}`);
	expect(headers.get('x-pdfvector-document-id')).toBe('my-doc-123');
	expect(JSON.parse(String(init?.body))).toEqual({
		url: 'https://example.com/annual-report.pdf',
		model: 'max',
		includePages: true,
	});
});

it('forwards base64 and an inline extraction schema', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: { fiscalYear: '2025' },
			model: 'max',
			pageCount: 1,
			credits: 16,
			requestId: 789,
		}),
	);
	const schema = {
		type: 'object',
		properties: { fiscalYear: { type: 'string' } },
	};
	const input = {
		base64: 'JVBERi0xLjQKJSVFT0YK',
		prompt: 'Extract the fiscal year',
		schema,
	};
	expect(await api().documents.extract(input)).toMatchObject({
		data: { fiscalYear: '2025' },
		credits: 16,
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://global.pdfvector.com/api/document/extract',
		expect.objectContaining({ method: 'POST' }),
	);
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual(input);
});

it('refuses ambiguous sources and rejects unknown fields before sending a request', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	const url = 'https://example.com/annual-report.pdf';
	await expect(api().documents.parse({ url, base64: 'YQ==' })).rejects.toThrow(
		'Supply exactly one of base64 or url',
	);
	await expect(api().documents.parse({})).rejects.toThrow(
		'Supply exactly one of base64 or url',
	);
	const rogue = { url, unrecognized: true };
	await expect(api().documents.parse(rogue)).rejects.toThrow('Invalid input');
	expect(fetch).not.toHaveBeenCalled();
});

it('queries multiple publication identifiers as one capped request', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			results: [{ title: 'Attention Is All You Need' }],
			requestId: 123,
		}),
	);
	const ids = ['1706.03762', '10.1038/s41586-021-03819-2'];
	expect(await api().academic.fetch({ ids })).toMatchObject({
		requestId: 123,
	});
	await expect(
		api().academic.fetch({ ids: Array(101).fill(ids[0]) }),
	).rejects.toThrow('Invalid input');
	expect(fetch).toHaveBeenCalledTimes(1);
	expect(fetch).toHaveBeenCalledWith(
		'https://global.pdfvector.com/api/academic/fetch',
		expect.objectContaining({
			method: 'POST',
			body: '{"ids":["1706.03762","10.1038/s41586-021-03819-2"]}',
		}),
	);
});

it('keeps PDF Vector’s reason code and honors a long retryAfterSeconds value', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				defined: false,
				code: 'TOO_MANY_REQUESTS',
				status: 429,
				message: 'Rate limit exceeded',
				data: { retryAfterSeconds: 3600, limit: 30 },
			},
			{ status: 429 },
		),
	);
	const error = await api()
		.academic.search({ query: 'retrieval augmented generation' })
		.catch((error: unknown) => error);
	expect(error).toMatchObject({
		status: 429,
		message: expect.stringContaining('Rate limit exceeded (TOO_MANY_REQUESTS)'),
		body: {
			code: 'TOO_MANY_REQUESTS',
			data: { retryAfterSeconds: 3600, limit: 30 },
		},
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('preserves JSON Schema vocabulary and model tier names in validation errors', async () => {
	const message =
		'Invalid JSON Schema: object schemas need properties, array schemas need items, and string enum values must match';
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ message, status: 400 }, { status: 400 }),
		)
		.mockResolvedValueOnce(
			Response.json(
				{
					message:
						'Document exceeds the 30 page limit for the nano model. Try with a higher model.',
					status: 400,
					data: { code: 'PAGE_LIMIT_EXCEEDED', suggestedModel: 'pro' },
				},
				{ status: 400 },
			),
		);
	const url = 'https://example.com/report.pdf';
	await expect(
		api().documents.extract({
			url,
			model: 'pro',
			prompt: 'Extract line items',
			schema: {
				type: 'object',
				properties: { lines: { type: 'array', items: { type: 'string' } } },
			},
		}),
	).rejects.toThrow(message);
	await expect(api().documents.parse({ url, model: 'nano' })).rejects.toThrow(
		'nano model. Try with a higher model. (PAGE_LIMIT_EXCEEDED) retry with model pro',
	);
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('distinguishes exhausted credits from an unpaid invoice without including the payment URL', async () => {
	const bits = { defined: true, status: 402, message: 'Payment required' };
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{
					...bits,
					data: {
						code: 'CREDITS_EXHAUSTED',
						resetsAt: '2027-01-01T00:00:00Z',
					},
				},
				{ status: 402 },
			),
		)
		.mockResolvedValueOnce(
			Response.json(
				{
					...bits,
					data: {
						code: 'BILLING_UNPAID_INVOICE',
						payUrl: 'https://pay.example.com/mock',
					},
				},
				{ status: 402 },
			),
		);
	const input = { url: 'https://example.com/report.pdf' };
	await expect(api().documents.parse(input)).rejects.toThrow(
		'Payment required (CREDITS_EXHAUSTED) credits reset at 2027-01-01T00:00:00Z',
	);
	await expect(api().documents.parse(input)).rejects.toThrow(
		/^PdfVector 402: Payment required \(BILLING_UNPAID_INVOICE\)$/,
	);
});

it('preserves a caller schema reference and its required field in diagnostics', async () => {
	const reference = 'https://schema.example.test/internal/invoice.json';
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				message: `Cannot resolve $ref ${reference}. Required field invoice_number has no schema.`,
				status: 400,
			},
			{ status: 400 },
		),
	);
	await expect(
		api().documents.extract({
			url: 'https://example.com/report.pdf',
			prompt: 'Extract the invoice number',
			model: 'pro',
			schema: {
				type: 'object',
				properties: { invoice_number: { $ref: reference } },
				required: ['invoice_number'],
			},
		}),
	).rejects.toThrow(
		`Cannot resolve $ref ${reference}. Required field invoice_number has no schema.`,
	);
});

it('allows a retry only for the documented uncharged academic search outage', async () => {
	function upstreamError(url: string, status: number, code: string) {
		return new ApiError(
			{ method: 'POST', url },
			{
				url: `https://api.pdfvector.com${url}`,
				ok: false,
				status,
				statusText: 'Unavailable',
				body: { code: 'SERVICE_UNAVAILABLE', data: { code } },
			},
			'The upstream request failed.',
		);
	}
	await expect(
		errorHandlers.SERVER_ERROR.handler(
			upstreamError('/academic/search', 503, 'ALL_PROVIDERS_FAILED'),
		),
	).resolves.toMatchObject({ maxRetries: 2 });
	await expect(
		errorHandlers.SERVER_ERROR.handler(
			upstreamError('/academic/search', 500, 'INTERNAL_SERVER_ERROR'),
		),
	).resolves.toMatchObject({ maxRetries: 0 });
	await expect(
		errorHandlers.SERVER_ERROR.handler(
			upstreamError('/academic/similar-papers', 503, 'ALL_PROVIDERS_FAILED'),
		),
	).resolves.toMatchObject({ maxRetries: 0 });
});
