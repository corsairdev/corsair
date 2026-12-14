import { request } from 'corsair/http';
import { makeIp2locationBulkRequest, makeIp2locationRequest } from './client';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = jest.mocked(request);

describe('IP2Location.io client', () => {
	beforeEach(() => {
		jest.clearAllMocks();
		mockRequest.mockResolvedValue({});
	});

	it('sends a keyed lookup to api.ip2location.io with a Bearer token', async () => {
		await makeIp2locationRequest('k', { ip: '8.8.8.8' });
		const [config, options, extra] = mockRequest.mock.calls[0] ?? [];
		expect(config?.BASE).toBe('https://api.ip2location.io');
		expect(config?.TOKEN).toBe('k');
		expect(options).toMatchObject({
			method: 'GET',
			url: '/',
			query: { format: 'json', ip: '8.8.8.8' },
		});
		expect(JSON.stringify(options)).not.toContain('"key"');
		expect(extra?.rateLimitConfig?.maxRetries).toBe(0);
	});

	it('sends no token for an empty key', async () => {
		await makeIp2locationRequest('', {});
		expect(mockRequest.mock.calls[0]?.[0]?.TOKEN).toBeUndefined();
	});

	it('sends a bulk lookup to bulk.ip2location.io as a JSON array', async () => {
		await makeIp2locationBulkRequest('k', ['1.1.1.1']);
		const [config, options, extra] = mockRequest.mock.calls[0] ?? [];
		expect(config?.BASE).toBe('https://bulk.ip2location.io');
		expect(config?.TOKEN).toBe('k');
		expect(options).toMatchObject({
			method: 'POST',
			url: '/',
			body: ['1.1.1.1'],
			mediaType: 'application/json',
		});
		expect(extra?.rateLimitConfig?.maxRetries).toBe(0);
	});
});
