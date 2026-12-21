import { ApiError } from 'corsair/http';
import {
	MAX_RATE_LIMIT_WAIT_MS,
	withCappedRateLimitWaits,
	withoutRequestData,
} from './client';
import { safeOutput } from './privacy';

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
			url: 'https://app.getleads.io/x',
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
		const filler = 'a'.repeat(80_000);
		const started = Date.now();
		const clean = withoutRequestData(
			failed(400, undefined, { error: { message: filler } }),
		);
		expect(Date.now() - started).toBeLessThan(process.env.CI ? 10_000 : 100);
		expect(clean.status).toBe(400);
	});
});

it('scans a 320,000-character adjacent URL run in linear time', () => {
	// Long enough that a quadratic scan takes several seconds.
	const input = 'https://example.org,'.repeat(16_000);
	const started = performance.now();
	expect(safeOutput(input)).toBe(input);
	expect(performance.now() - started).toBeLessThan(1_000);
});

it('scrubs a webhook URL after another URL in the same text run', () => {
	const callback = 'https://hooks.slack.com/services/example-fixture';
	expect(safeOutput(`https://example.org,${callback}`)).toBe('[REDACTED]');
});

it.each(['25', '?!-', 'a.b'])(
	'masks short literal keys only at token boundaries',
	(key) => {
		expect(
			safeOutput(
				{ message: `Key ${key} was used. x${key}z`, balance: 25 },
				key,
			),
		).toEqual({
			message: `Key [REDACTED] was used. x${key}z`,
			balance: 25,
		});
	},
);
