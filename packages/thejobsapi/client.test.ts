import { AuthMissingError } from 'corsair/core';
import { request } from 'corsair/http';
import { makeThejobsapiRequest } from './client';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = jest.mocked(request);

describe('The Jobs API client', () => {
	beforeEach(() => {
		jest.clearAllMocks();
		mockRequest.mockResolvedValue({});
	});

	it('sends a GET to api.thejobsapi.com with the key as a Bearer token', async () => {
		await makeThejobsapiRequest('/v1/jobs', 'k', { country: 'CA', limit: 5 });
		const [config, options, extra] = mockRequest.mock.calls[0] ?? [];
		expect(config?.BASE).toBe('https://api.thejobsapi.com');
		expect(config?.TOKEN).toBe('k');
		expect(config?.WITH_CREDENTIALS).toBe(false);
		expect(options).toMatchObject({
			method: 'GET',
			url: '/v1/jobs',
			query: { country: 'CA', limit: 5 },
			includeServerRetryAfter: true,
		});
		// The key travels in the header only.
		expect(JSON.stringify(options)).not.toContain('"k"');
		expect(JSON.stringify(config?.HEADERS)).not.toContain('"k"');
		// The transport's 429 loop is off: the error handlers own the retry.
		expect(extra?.rateLimitConfig?.maxRetries).toBe(0);
	});

	it('trims the key', async () => {
		await makeThejobsapiRequest('/v1/stats', '  k\n');
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBe('k');
	});

	it('refuses an empty key without sending anything, and says where to get one', async () => {
		for (const key of ['', '   ']) {
			const call = makeThejobsapiRequest('/v1/stats', key);
			await expect(call).rejects.toBeInstanceOf(AuthMissingError);
			await expect(call).rejects.toThrow(
				'https://thejobsapi.com/dashboard/keys',
			);
		}
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('refuses a key with a control character without repeating it', async () => {
		const call = makeThejobsapiRequest('/v1/stats', 'secret\u0000value');
		await expect(call).rejects.toThrow('control character');
		await expect(call).rejects.not.toThrow('secret');
		expect(mockRequest).not.toHaveBeenCalled();
	});
});
