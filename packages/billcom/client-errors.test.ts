import { ApiError } from 'corsair/http';
import {
	BILLCOM_RATE_LIMIT_CONFIG,
	billcomRetryWaitMs,
	withoutRequestData,
} from './client';

function failed(
	request: ConstructorParameters<typeof ApiError>[0],
	body: unknown,
) {
	return new ApiError(
		request,
		{
			url: 'https://gateway.prod.bill.com/connect/v3/vendors',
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
				{ method: 'GET', url: '/connect/v3/vendors' },
				{
					message:
						'Duplicate of Harbor Coffee Roasters (+1 415-555-0142, (415) 555-0199, 415.555.0123, 415 555 0177); retry in 30 seconds on 2026-12-08',
				},
			),
			'key-7d1e9c',
			'https://gateway.prod.bill.com',
		);
		expect(error.message).not.toMatch(/555/);
		expect(error.message).toContain('[phone]');
		expect(error.message).toContain('retry in 30 seconds on 2026-12-08');
	});

	it('drops a sent value whole when it holds an email', () => {
		const note = 'Call ap@harborcoffee.co about invoice INV-20871';
		const error = withoutRequestData(
			failed(
				{ method: 'POST', url: '/connect/v3/vendors', body: { note } },
				{ message: `note "${note}" is too long` },
			),
			'key-7d1e9c',
			'https://gateway.prod.bill.com',
		);
		expect(error.message).not.toContain('INV-20871');
		expect(error.message).not.toContain('ap@harborcoffee.co');
		expect(error.message).toContain('is too long');
	});

	it('drops an email the call never sent whole when it holds a sent value', () => {
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: '/connect/v3/vendors',
					body: { company: 'Northwind' },
				},
				{ message: 'jane.doe@Northwind.example is already a member' },
			),
			'key-7d1e9c',
			'https://gateway.prod.bill.com',
		);
		expect(error.message).not.toContain('jane.doe');
		expect(error.message).not.toContain('Northwind');
		expect(error.message).toContain('[email] is already a member');
	});
});

describe('429 retries (core would sleep any Retry-After in full)', () => {
	function limited(
		retryAfter?: number,
		body: unknown = [
			{
				timestamp: '2026-12-25T00:00:00.000+00:00',
				code: 'BDC_1322',
				severity: 'ERROR',
				category: 'DOWNSTREAM',
				message: 'Max number of concurrent requests per organization reached.',
			},
		],
	) {
		return new ApiError(
			{ method: 'GET', url: '/connect/v3/vendors' },
			{
				url: 'https://gateway.prod.bill.com/connect/v3/vendors',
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
		expect(BILLCOM_RATE_LIMIT_CONFIG.maxRetries).toBe(0);
	});

	it('waits a short Retry-After, else 1, 2 and 4 seconds, three times at most', () => {
		expect(billcomRetryWaitMs(limited(12_000), 1)).toBe(12_000);
		expect(billcomRetryWaitMs(limited(), 1)).toBe(1000);
		expect(billcomRetryWaitMs(limited(), 2)).toBe(2000);
		expect(billcomRetryWaitMs(limited(), 3)).toBe(4000);
		expect(billcomRetryWaitMs(limited(), 4)).toBeUndefined();
	});

	it('fails at once when the reset is more than a minute away', () => {
		expect(billcomRetryWaitMs(limited(60_000), 1)).toBe(60_000);
		expect(billcomRetryWaitMs(limited(60_001), 1)).toBeUndefined();
		expect(billcomRetryWaitMs(limited(3_600_000), 1)).toBeUndefined();
	});

	it('never retries another status', () => {
		const notFound = new ApiError(
			{ method: 'GET', url: '/connect/v3/vendors' },
			{
				url: 'https://gateway.prod.bill.com/connect/v3/vendors',
				ok: false,
				status: 404,
				statusText: 'Not Found',
				body: {},
			},
			'Not Found',
		);
		expect(billcomRetryWaitMs(notFound, 1)).toBeUndefined();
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
					url: '/connect/v3/vendors',
					body: { password: '', accountId: '', note: '' },
					path: { id: '' },
				},
				{ message },
			),
			'key-7d1e9c',
			'https://gateway.prod.bill.com',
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
					url: '/connect/v3/vendors',
					path: { country: 'US', region: 'CA', id: 'q7' },
				},
				{ message: 'No tax region CA in US for record q7.' },
			),
			'key-7d1e9c',
			'https://gateway.prod.bill.com',
		);
		expect(error.message).toContain(
			'No tax region CA in US for record [REDACTED].',
		);
	});
});
