import { ApiError } from 'corsair/http';
import {
	AVALARA_RATE_LIMIT_CONFIG,
	avalaraRetryWaitMs,
	isSecretKey,
	withoutRequestData,
} from './client';

function failed(
	request: ConstructorParameters<typeof ApiError>[0],
	body: unknown,
) {
	return new ApiError(
		request,
		{
			url: 'https://rest.avatax.com/api/v2/companies/12345/contacts',
			ok: false,
			status: 422,
			statusText: 'Unprocessable Entity',
			body,
		},
		'Unprocessable Entity',
	);
}

describe('rebuilt errors', () => {
	it('drops phone numbers the call never sent', () => {
		const error = withoutRequestData(
			failed(
				{ method: 'GET', url: '/api/v2/companies/{companyId}/contacts' },
				{
					message:
						'Duplicate of Harbor Coffee Roasters (+1 415-555-0142, (415) 555-0199, 415.555.0123, 415 555 0177); retry in 30 seconds on 2026-12-08',
				},
			),
			'key-7d1e9c',
			'https://rest.avatax.com',
		);
		expect(error.message).not.toMatch(/555/);
		expect(error.message).toContain('[phone]');
		expect(error.message).toContain('retry in 30 seconds on 2026-12-08');
	});

	it('drops a sent value whole when it holds an email', () => {
		const note = 'Call ap@harborcoffee.co about invoice INV-1042';
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: '/api/v2/companies/{companyId}/contacts',
					body: { note },
				},
				{ message: `note "${note}" is too long` },
			),
			'key-7d1e9c',
			'https://rest.avatax.com',
		);
		expect(error.message).not.toContain('INV-1042');
		expect(error.message).not.toContain('ap@harborcoffee.co');
		expect(error.message).toContain('is too long');
	});

	it('drops an email the call never sent whole when it holds a sent value', () => {
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: '/api/v2/companies/{companyId}/contacts',
					body: { company: 'Northwind' },
				},
				{ message: 'jane.doe@Northwind.example is already a member' },
			),
			'key-7d1e9c',
			'https://rest.avatax.com',
		);
		expect(error.message).not.toContain('jane.doe');
		expect(error.message).not.toContain('Northwind');
		expect(error.message).toContain('[email] is already a member');
	});

	it('treats every field and file name of an upload as sent', () => {
		const form = new FormData();
		form.append('note', 'Resale certificate for Harbor Coffee');
		form.append('file', new Blob(['%PDF-1.7']), 'harbor-resale-2026.pdf');
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: '/api/v2/companies/{companyId}/contacts',
					body: form,
				},
				{
					message:
						'harbor-resale-2026.pdf is too large; note "Resale certificate for Harbor Coffee" kept',
				},
			),
			'key-7d1e9c',
			'https://rest.avatax.com',
		);
		expect(error.message).not.toContain('harbor-resale-2026.pdf');
		expect(error.message).not.toContain('Resale certificate for Harbor Coffee');
		expect(error.message).toContain('is too large');
	});
});

describe('429 retries (core would sleep any Retry-After in full)', () => {
	function limited(
		retryAfter?: number,
		body: unknown = {
			code: 'RateLimitExceededError',
			target: 'Unknown',
			details: [
				{
					code: 'RateLimitExceededError',
					number: 1723,
					message:
						'The request has exceeded the maximum number of concurrent transactions.',
					description:
						'The request has exceeded the maximum number of concurrent transactions.',
					faultCode: 'Client',
					helpLink:
						'http://developer.avalara.com/avatax/errors/RateLimitExceededError',
					severity: 'Error',
				},
			],
		},
	) {
		return new ApiError(
			{ method: 'GET', url: '/api/v2/utilities/ping' },
			{
				url: 'https://rest.avatax.com/api/v2/utilities/ping',
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body,
			},
			'Too Many Requests',
			retryAfter === undefined ? undefined : { retryAfter },
		);
	}

	it('sends each request once through core', () => {
		expect(AVALARA_RATE_LIMIT_CONFIG.maxRetries).toBe(0);
	});

	it('waits a short Retry-After, else 1, 2 and 4 seconds, three times at most', () => {
		expect(avalaraRetryWaitMs(limited(12_000), 1)).toBe(12_000);
		expect(avalaraRetryWaitMs(limited(), 1)).toBe(1000);
		expect(avalaraRetryWaitMs(limited(), 2)).toBe(2000);
		expect(avalaraRetryWaitMs(limited(), 3)).toBe(4000);
		expect(avalaraRetryWaitMs(limited(), 4)).toBeUndefined();
	});

	it('fails at once when the reset is more than a minute away', () => {
		expect(avalaraRetryWaitMs(limited(60_000), 1)).toBe(60_000);
		expect(avalaraRetryWaitMs(limited(60_001), 1)).toBeUndefined();
		expect(avalaraRetryWaitMs(limited(3_600_000), 1)).toBeUndefined();
	});

	it('never retries another status', () => {
		const notFound = new ApiError(
			{ method: 'GET', url: '/api/v2/utilities/ping' },
			{
				url: 'https://rest.avatax.com/api/v2/utilities/ping',
				ok: false,
				status: 404,
				statusText: 'Not Found',
				body: {},
			},
			'Not Found',
		);
		expect(avalaraRetryWaitMs(notFound, 1)).toBeUndefined();
	});
});

describe('secret-looking keys (Y78)', () => {
	it('match whole key words only', () => {
		for (const key of [
			'password',
			'accountNumber',
			'routing_number',
			'apiKey',
			'access_token',
			'otp_code',
			'phone',
			'contactEmail',
		]) {
			expect([key, isSecretKey(key)]).toEqual([key, true]);
		}
		for (const key of [
			'max_tokens',
			'pageNumber',
			'country_code',
			'keyword',
			'invoiceNumber',
			'photo',
		]) {
			expect([key, isSecretKey(key)]).toEqual([key, false]);
		}
	});
});

describe('empty sent values (Y91)', () => {
	it('keep the whole message when a secret, id or plain field is sent empty', () => {
		const message =
			'status: one of ACTIVE, BLOCKED (see the reference); amount must be > 0.';
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: '/api/v2/companies/{companyId}/contacts',
					body: { password: '', accountId: '', note: '' },
					path: { id: '' },
				},
				{ message },
			),
			'key-7d1e9c',
			'https://rest.avatax.com',
		);
		expect(error.message).toContain(message);
		expect(error.message).not.toContain('[REDACTED]');
	});
});

describe('path values (Y81)', () => {
	it('keep short codes that are not ids, and drop an id', () => {
		const error = withoutRequestData(
			failed(
				{
					method: 'GET',
					url: '/api/v2/companies/{companyId}/contacts',
					path: { country: 'US', region: 'CA', id: 'q7' },
				},
				{ message: 'No tax region CA in US for record q7.' },
			),
			'key-7d1e9c',
			'https://rest.avatax.com',
		);
		expect(error.message).toContain(
			'No tax region CA in US for record [REDACTED].',
		);
	});
});
