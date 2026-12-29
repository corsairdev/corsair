import { ApiError } from 'corsair/http';
import { makeLeewouRequest, withoutRequestData } from './client';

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

it('returns an invalid-key throttle immediately and keeps Retry-After', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ error: { code: 'rate_limited', message: 'Try again later' } },
				{ status: 429, headers: { 'Retry-After': '60' } },
			),
		);
	try {
		await expect(
			makeLeewouRequest(
				{ key: 'mock-key', options: {} },
				{ method: 'GET', path: '/v1/account' },
			),
		).rejects.toMatchObject({ status: 429, retryAfter: 60_000 });
		expect(wire).toHaveBeenCalledTimes(1);
	} finally {
		wire.mockRestore();
	}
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
			failed(400, undefined, { detail: `${filler}@ ${filler} x@y` }),
		);
		expect(Date.now() - started).toBeLessThan(process.env.CI ? 10_000 : 2_000);
		expect(clean.body).toEqual({ detail: '[REDACTED]' });
	});
});
