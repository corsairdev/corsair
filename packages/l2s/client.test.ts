import type { ApiRequestOptions, ApiResult } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import {
	L2S_API_BASE,
	L2sAPIError,
	makeL2sRequest,
	tryGetStoredKey,
} from './client';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = jest.mocked(request);

const SUCCESS = {
	ok: true,
	response: { message: 'Operation successful', data: { id: 'abc' } },
};

function apiError(status: number): ApiError {
	const requestOptions = { method: 'GET', url: '/url' } as ApiRequestOptions;
	const response = {
		url: `${L2S_API_BASE}/url`,
		status,
		statusText: 'error',
		body: { message: 'nope' },
		ok: false,
	} as ApiResult;
	return new ApiError(requestOptions, response, 'request failed');
}

describe('tryGetStoredKey', () => {
	it('returns the stored key', async () => {
		await expect(tryGetStoredKey(async () => 'stored-key')).resolves.toBe(
			'stored-key',
		);
	});

	it('returns undefined when the account has no DEK', async () => {
		await expect(
			tryGetStoredKey(async () => {
				throw new Error(
					'No DEK found for account (tenant: "default", integration: "l2s")',
				);
			}),
		).resolves.toBeUndefined();
	});

	it('rethrows errors that are not a missing DEK', async () => {
		await expect(
			tryGetStoredKey(async () => {
				throw new Error('decryption failed');
			}),
		).rejects.toThrow('decryption failed');
	});
});

describe('makeL2sRequest', () => {
	beforeEach(() => {
		mockRequest.mockReset();
	});

	it('sends the API key as a bearer token to the production host', async () => {
		mockRequest.mockResolvedValue(SUCCESS);

		await makeL2sRequest('/user/setting', 'secret-key');

		expect(mockRequest).toHaveBeenCalledWith(
			expect.objectContaining({
				BASE: L2S_API_BASE,
				TOKEN: 'secret-key',
			}),
			expect.objectContaining({
				method: 'GET',
				url: '/user/setting',
			}),
		);
	});

	it('rethrows ApiError so status and retryAfter stay intact', async () => {
		const error = apiError(429);
		mockRequest.mockRejectedValue(error);

		await expect(makeL2sRequest('/url', 'secret-key')).rejects.toBe(error);
	});

	it('turns an ok:false body into L2sAPIError without calling it a transport failure', async () => {
		mockRequest.mockResolvedValue({
			ok: false,
			response: { message: 'Invalid url', field: 'url' },
		});

		await expect(
			makeL2sRequest('/url', 'secret-key', {
				method: 'POST',
				body: { url: 'https://example.com' },
			}),
		).rejects.toMatchObject({
			name: 'L2sAPIError',
			message: 'Invalid url',
			field: 'url',
		});
		await expect(makeL2sRequest('/url', 'secret-key')).rejects.toBeInstanceOf(
			L2sAPIError,
		);
	});
});
