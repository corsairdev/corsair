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

describe('contact details in errors', () => {
	it('cuts emails and phone numbers the call did not send', () => {
		const clean = withoutRequestData(
			failed(400, undefined, {
				message:
					'Owner erin@example.org (+34 666 666 666, (415) 555-0100) has no access',
			}),
		);
		const text = `${clean.message} ${JSON.stringify(clean.body)}`;
		expect(text).not.toContain('erin@example.org');
		expect(text).not.toContain('666 666 666');
		expect(text).not.toContain('555-0100');
		expect(text).toContain('has no access');
	});

	it('scans a long error body in linear time', () => {
		const filler = 'a'.repeat(200_000);
		const started = Date.now();
		const clean = withoutRequestData(
			failed(400, undefined, { detail: `${filler}@ ${filler} x@y` }),
		);
		expect(Date.now() - started).toBeLessThan(process.env.CI ? 10_000 : 2_000);
		expect(JSON.stringify(clean.body)).toContain('x@y');
	});
});

it('drops provider visitor identifiers from diagnostic fields and messages', () => {
	const error = withoutRequestData(
		failed(400, undefined, {
			visitorId: 'visitor-secret-42',
			message: 'Visitor visitor-secret-42 does not exist',
			detail: [{ loc: ['body', 'visitor-secret-42'], msg: 'not found' }],
		}),
	);
	expect(error.message).toContain('not found');
	expect(JSON.stringify(error.body)).toContain('does not exist');
	expect(`${error.message} ${JSON.stringify(error.body)}`).not.toContain(
		'visitor-secret-42',
	);
});

it('omits diagnostics for bulk input beyond the echo scrub budget', () => {
	const raw = new ApiError(
		{
			method: 'POST',
			url: '/api/v1/segment/account/upload',
			body: {
				accountIds: Array.from(
					{ length: 1_000 },
					(_, i) => `account-private-${i}`,
				),
			},
		},
		{
			url: 'https://app.eu.pendo.io/api/v1/segment/account/upload',
			ok: false,
			status: 400,
			statusText: 'Invalid account-private-999',
			body: { message: 'account-private-999 could not be added' },
		},
		'Account segment failed',
	);
	const error = withoutRequestData(raw);
	expect(error.status).toBe(400);
	expect(error.body).toBeUndefined();
	expect(error.message).not.toContain('account-private-999');
});
