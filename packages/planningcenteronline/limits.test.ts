import { ApiError } from 'corsair/http';
import {
	MAX_RATE_LIMIT_WAIT_MS,
	withCappedRateLimitWaits,
	withoutRequestData,
} from './client';

// Rate limits (X59) and contact details in errors (X64), the same in every plugin of this batch.
const rateLimit = {
	enabled: true,
	maxRetries: 3,
	initialRetryDelay: 1,
	backoffMultiplier: 2,
	headerNames: {},
};

function failed(
	status: number,
	retryAfter?: number,
	body: unknown = {},
): ApiError {
	return new ApiError(
		{ method: 'GET', url: '/x' },
		{
			url: 'https://api.example.test/x',
			ok: false,
			status,
			statusText: 'x',
			body,
		},
		`HTTP ${status}`,
		{ retryAfter },
	);
}

describe('rate-limit waits', () => {
	it('fails at once when Retry-After is over a minute, keeping it on the error', async () => {
		const send = jest.fn().mockRejectedValue(failed(429, 3_600_000));
		const error = await withCappedRateLimitWaits(send, rateLimit).catch(
			(caught: unknown) => caught,
		);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).retryAfter).toBe(3_600_000);
		expect(send).toHaveBeenCalledTimes(1);
		expect(MAX_RATE_LIMIT_WAIT_MS).toBe(60_000);
	});

	it('waits out a short Retry-After and tries again', async () => {
		const send = jest
			.fn()
			.mockRejectedValueOnce(failed(429, 5))
			.mockResolvedValue('ok');
		await expect(withCappedRateLimitWaits(send, rateLimit)).resolves.toBe('ok');
		expect(send).toHaveBeenCalledTimes(2);
	});

	it('stops after maxRetries and never retries another status', async () => {
		const limited = jest.fn().mockRejectedValue(failed(429));
		await expect(
			withCappedRateLimitWaits(limited, rateLimit),
		).rejects.toBeInstanceOf(ApiError);
		expect(limited).toHaveBeenCalledTimes(4);
		const other = jest.fn().mockRejectedValue(failed(500));
		await expect(
			withCappedRateLimitWaits(other, rateLimit),
		).rejects.toBeInstanceOf(ApiError);
		expect(other).toHaveBeenCalledTimes(1);
	});
});

it('drops provider records from errors while preserving throttle metadata', () => {
	const clean = withoutRequestData(
		failed(429, 1500, {
			contribution: { amount: 6789 },
			email: 'private@example.test',
		}),
		'https://api.planningcenteronline.com',
	);
	expect(clean.status).toBe(429);
	expect(clean.retryAfter).toBe(1500);
	expect(clean.body).toBeUndefined();
	expect(clean.message).toBe('Planning Center Online HTTP 429: request failed');
});
