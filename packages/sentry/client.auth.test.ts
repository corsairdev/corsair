import { request } from 'corsair/http';
import { makeSentryRequest } from './client';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn().mockResolvedValue({}),
}));

const mockRequest = request as jest.MockedFunction<typeof request>;

beforeEach(() => mockRequest.mockClear());

describe('makeSentryRequest auth header', () => {
	// Auth tokens and OAuth access tokens (oauth_2 and managed) take the same
	// Bearer scheme, so the client needs no auth type.
	it('sends the key as a bearer token to sentry.io', async () => {
		await makeSentryRequest('organizations/', 'token-123');
		const config = mockRequest.mock.calls[0]![0];
		expect(config.BASE).toBe('https://sentry.io/api/0');
		expect((config.HEADERS as Record<string, string>).Authorization).toBe(
			'Bearer token-123',
		);
	});
});
