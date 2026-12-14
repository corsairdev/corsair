import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import { makeNozbeTeamsRequest, NOZBETEAMS_API_BASE } from './client';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockedRequest = jest.mocked(request);

function apiError(status: number, message: string, retryAfter?: number) {
	return new ApiError(
		{
			method: 'POST',
			url: '/tasks',
			body: { name: 'private task title' },
		},
		{
			url: `${NOZBETEAMS_API_BASE}/tasks`,
			ok: false,
			status,
			statusText: message,
			body: { message: 'private task title' },
		},
		message,
		retryAfter === undefined ? undefined : { retryAfter },
	);
}

beforeEach(() => {
	mockedRequest.mockReset();
});

describe('makeNozbeTeamsRequest', () => {
	it('uses the v1 API host and the exact documented API-key authorization scheme', async () => {
		mockedRequest.mockResolvedValue([]);

		await makeNozbeTeamsRequest('/teams', 'test-token', {
			method: 'GET',
			query: { limit: 10, offset: 0 },
		});

		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toMatchObject({
			BASE: 'https://api4.nozbe.com/v1/api',
			VERSION: '1.0.0',
			WITH_CREDENTIALS: false,
			CREDENTIALS: 'omit',
			HEADERS: {
				Authorization: 'apikey test-token',
				'Content-Type': 'application/json',
			},
		});
		expect(mockedRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'GET',
			url: '/teams',
			query: { limit: 10, offset: 0 },
		});
	});

	it('uses encoded path parameters and JSON bodies on write operations', async () => {
		mockedRequest.mockResolvedValue({ id: '0123456789ABCDEF' });

		await makeNozbeTeamsRequest('/tasks/{id}', 'test-token', {
			method: 'PUT',
			path: { id: '0123456789ABCDEF' },
			body: { name: 'Updated' },
		});

		const config = mockedRequest.mock.calls[0]?.[0];
		const requestOptions = mockedRequest.mock.calls[0]?.[1];
		expect(config?.ENCODE_PATH).toBe(encodeURIComponent);
		expect(requestOptions).toMatchObject({
			method: 'PUT',
			url: '/tasks/{id}',
			path: { id: '0123456789ABCDEF' },
			body: { name: 'Updated' },
			mediaType: 'application/json; charset=utf-8',
		});
	});

	it('sends multipart fields without setting a JSON content type', async () => {
		const file = new File(['name\n'], 'tasks.csv', { type: 'text/csv' });
		mockedRequest.mockResolvedValue([]);

		await makeNozbeTeamsRequest('/csv', 'test-token', {
			method: 'POST',
			formData: { tasks: file },
		});

		const config = mockedRequest.mock.calls[0]?.[0];
		const requestOptions = mockedRequest.mock.calls[0]?.[1];
		expect(config?.HEADERS).not.toHaveProperty('Content-Type');
		expect(requestOptions?.formData).toEqual({ tasks: file });
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.mediaType).toBeUndefined();
	});

	it('fails on an explicitly empty key before network I/O', async () => {
		await expect(makeNozbeTeamsRequest('/teams', '')).rejects.toThrow(
			AuthMissingError,
		);
		expect(mockedRequest).not.toHaveBeenCalled();
	});

	it('sanitizes propagated API errors while preserving status and retry metadata', async () => {
		mockedRequest.mockRejectedValue(apiError(429, 'private task title', 4_000));

		const caught = await makeNozbeTeamsRequest('/tasks', 'test-token', {
			method: 'POST',
			body: { name: 'private task title' },
		}).catch((error: unknown) => {
			// A rejected transport value has no static type; the assertion below narrows it.
			return error;
		});

		expect(caught).toBeInstanceOf(ApiError);
		if (!(caught instanceof ApiError)) throw new Error('Expected ApiError');
		expect(caught.status).toBe(429);
		expect(caught.retryAfter).toBe(4_000);
		expect(caught.request.body).toBeUndefined();
		expect(caught.body).toEqual({});
		expect(caught.message).not.toContain('private task title');
	});

	it('does not expose raw network error messages', async () => {
		mockedRequest.mockRejectedValue(
			new Error('private task title in transport'),
		);

		await expect(makeNozbeTeamsRequest('/tasks', 'test-token')).rejects.toThrow(
			'Nozbe Teams API request failed',
		);
	});

	it('extracts Retry-After through the real shared transport without another handler retry', async () => {
		const actualHttp =
			jest.requireActual<typeof import('corsair/http')>('corsair/http');
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(null, {
				status: 429,
				headers: { 'Retry-After': '4' },
			}),
		);
		const config: OpenAPIConfig = {
			BASE: NOZBETEAMS_API_BASE,
			VERSION: '1.0.0',
			WITH_CREDENTIALS: false,
			CREDENTIALS: 'omit',
			HEADERS: { Authorization: 'apikey test-token' },
		};
		const requestOptions: ApiRequestOptions = {
			method: 'GET',
			url: '/teams',
		};

		jest.useFakeTimers();
		try {
			// The shared transport response is untrusted; this test only inspects its rate-limit error.
			const requestPromise = actualHttp
				.request<unknown>(config, requestOptions)
				.catch((error: unknown) => {
					// The real transport rejects with ApiError after its retries finish.
					return error;
				});
			await jest.runAllTimersAsync();
			const caught = await requestPromise;
			expect(caught).toBeInstanceOf(ApiError);
			if (!(caught instanceof ApiError)) throw new Error('Expected ApiError');
			expect(caught.retryAfter).toBe(4_000);
			expect(fetchMock).toHaveBeenCalledTimes(4);
		} finally {
			jest.useRealTimers();
			fetchMock.mockRestore();
		}
	});
});
