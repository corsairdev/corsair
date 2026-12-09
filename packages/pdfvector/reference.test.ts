import { createCorsair } from 'corsair/core';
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
		message: expect.stringContaining('Rate limit exceeded'),
		body: {
			code: 'TOO_MANY_REQUESTS',
			data: { retryAfterSeconds: 3600, limit: 30 },
		},
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});
