import { ApiError, request } from 'corsair/http';
import { llmwhisperer, llmwhispererEndpointMeta } from '.';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = request as jest.MockedFunction<typeof request>;
const HASH = 'abc12345hash';

function ctx(baseUrl?: string) {
	return {
		key: 'test-key',
		options: baseUrl ? { baseUrl } : {},
	} as never;
}

function calls() {
	const plugin = llmwhisperer({ key: 'test-key' });
	if (!plugin.endpoints) throw new Error('missing endpoints');
	return plugin.endpoints;
}

function sent() {
	const config = mockRequest.mock.calls[0]?.[0];
	const options = mockRequest.mock.calls[0]?.[1];
	return { config, options };
}

beforeEach(() => {
	mockRequest.mockReset();
});

describe('llmwhisperer endpoints', () => {
	it('reads usage with the unstract-key header', async () => {
		mockRequest.mockResolvedValue({
			subscription_plan: 'growth',
			monthly_quota: 1000,
			current_page_count: 12,
		});
		const result = await calls().usage.get(ctx(), {});
		expect(result).toEqual({
			subscription_plan: 'growth',
			monthly_quota: 1000,
			current_page_count: 12,
		});
		const { config, options } = sent();
		expect(config).toMatchObject({
			BASE: 'https://llmwhisperer-api.us-central.unstract.com',
			HEADERS: { Accept: 'application/json', 'unstract-key': 'test-key' },
		});
		expect(config?.TOKEN).toBeUndefined();
		expect(options).toMatchObject({
			method: 'GET',
			url: '/api/v2/get-usage-info',
		});
	});

	it('starts extraction from a document url and returns only the hash', async () => {
		mockRequest.mockResolvedValue({
			whisper_hash: HASH,
			status: 'processing',
			result_text: 'secret page',
		});
		const result = await calls().whisper.start(ctx(), {
			url: 'https://example.com/invoice.pdf',
			mode: 'form',
		});
		expect(result).toEqual({ whisper_hash: HASH, status: 'processing' });
		expect(sent().options).toMatchObject({
			method: 'POST',
			url: '/api/v2/whisper',
			query: { url_in_post: 'true', mode: 'form' },
			body: 'https://example.com/invoice.pdf',
			mediaType: 'text/plain',
		});
	});

	it('returns extracted text without confidence metadata', async () => {
		mockRequest.mockResolvedValue({
			result_text: 'Invoice 100',
			confidence_metadata: [{ text: 'Invoice 100' }],
		});
		const result = await calls().whisper.text(ctx(), {
			whisper_hash: HASH,
		});
		expect(result).toEqual({ text: 'Invoice 100' });
		expect(sent().options).toMatchObject({
			method: 'GET',
			url: '/api/v2/whisper-retrieve',
			query: { whisper_hash: HASH },
		});
	});

	it('reads detail page counts', async () => {
		mockRequest.mockResolvedValue({
			whisper_hash: HASH,
			mode: 'form',
			processed_pages: 1,
			total_pages: 4,
			upload_file_size_in_kb: 618,
		});
		const result = await calls().whisper.detail(ctx(), {
			whisper_hash: HASH,
		});
		expect(result).toEqual({
			whisper_hash: HASH,
			mode: 'form',
			processed_pages: 1,
			total_pages: 4,
		});
		expect(sent().options?.url).toBe('/api/v2/whisper-detail');
	});

	it('keeps highlight line numbers and drops raw boxes', async () => {
		mockRequest.mockResolvedValue({
			'1': { page: 0, base_y: 10, height: 12, raw: [1, 2, 3] },
		});
		const result = await calls().highlights.get(ctx(), {
			whisper_hash: HASH,
			lines: '1-2',
		});
		expect(result).toEqual({ lines: [{ line: '1', page: 0, height: 12 }] });
	});

	it('does not return a webhook auth token', async () => {
		mockRequest.mockResolvedValue({
			webhook_name: 'ready',
			url: 'https://example.com/hook',
			auth_token: 'secret-token',
		});
		const result = await calls().webhooks.get(ctx(), {
			webhook_name: 'ready',
		});
		expect(result).toEqual({
			webhook_name: 'ready',
			url: 'https://example.com/hook',
		});
	});

	it('uses a caller unstract host', async () => {
		mockRequest.mockResolvedValue({ status: 'processed' });
		await calls().whisper.status(
			ctx('https://llmwhisperer-api.eu-west.unstract.com'),
			{ whisper_hash: HASH },
		);
		expect(sent().config?.BASE).toBe(
			'https://llmwhisperer-api.eu-west.unstract.com',
		);
	});

	it('rejects a base url outside unstract', async () => {
		await expect(
			calls().usage.get(ctx('https://evil.example'), {}),
		).rejects.toThrow('invalid baseUrl');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('rejects a non-https document url', async () => {
		await expect(
			calls().whisper.start(ctx(), {
				url: 'http://example.com/a.pdf',
			}),
		).rejects.toThrow('invalid document url');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('strips secrets from api errors', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'GET',
					url: 'https://llmwhisperer-api.us-central.unstract.com/api/v2/get-usage-info?unstract-key=test-key',
				},
				{
					url: 'https://llmwhisperer-api.us-central.unstract.com/api/v2/get-usage-info',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { message: 'bad key test-key' },
				},
				'nope',
			),
		);
		const error = await calls()
			.usage.get(ctx(), {})
			.then(
				() => {
					throw new Error('expected an api error');
				},
				(caught: unknown) => caught,
			);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(401);
		expect(api.message).toBe('LLMWhisperer HTTP 401');
		expect(api.url).toBe('');
		expect(api.body).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain('test-key');
	});
});

describe('llmwhisperer risk levels', () => {
	it('marks billed conversions and one-time text reads destructive', () => {
		expect(llmwhispererEndpointMeta['whisper.start'].riskLevel).toBe(
			'destructive',
		);
		expect(llmwhispererEndpointMeta['whisper.text'].riskLevel).toBe(
			'destructive',
		);
	});
});
