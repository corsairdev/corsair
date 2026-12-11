import { ApiError } from 'corsair/http';
import {
	isSecretKey,
	MOLLIE_RATE_LIMIT_CONFIG,
	mollieRetryWaitMs,
	withoutRequestData,
} from './client';
import { plainSentValues } from './endpoints/openapi-schema';
import { LINKS_TOO_DEEP, withoutAnyLinkCredentials } from './links';

function failed(
	request: ConstructorParameters<typeof ApiError>[0],
	body: unknown,
) {
	return new ApiError(
		request,
		{
			url: 'https://api.example/contacts',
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
				{ method: 'GET', url: '/contacts' },
				{
					message:
						'Duplicate of Maya Okafor (+1 415-555-0142, (415) 555-0199, 415.555.0123, 415 555 0177); retry in 30 seconds on 2026-12-08',
				},
			),
			'key-7d1e9c',
			'https://api.example',
		);
		expect(error.message).not.toMatch(/555/);
		expect(error.message).toContain('[phone]');
		expect(error.message).toContain('retry in 30 seconds on 2026-12-08');
	});

	it('drops a sent value whole when it holds an email', () => {
		const note = 'Call jane@northwind.example about Dana Whitfield';
		const error = withoutRequestData(
			failed(
				{ method: 'POST', url: '/contacts', body: { note } },
				{ message: `note "${note}" is too long` },
			),
			'key-7d1e9c',
			'https://api.example',
		);
		expect(error.message).not.toContain('Dana Whitfield');
		expect(error.message).not.toContain('jane@northwind.example');
		expect(error.message).toContain('is too long');
	});

	it('drops an email the call never sent whole when it holds a sent value', () => {
		const error = withoutRequestData(
			failed(
				{ method: 'POST', url: '/contacts', body: { company: 'Northwind' } },
				{ message: 'jane.doe@Northwind.example is already a member' },
			),
			'key-7d1e9c',
			'https://api.example',
		);
		expect(error.message).not.toContain('jane.doe');
		expect(error.message).not.toContain('Northwind');
		expect(error.message).toContain('[email] is already a member');
	});
});

describe('429 retries (core would sleep any Retry-After in full)', () => {
	function limited(
		retryAfter?: number,
		body: unknown = { message: 'Too Many Requests' },
	) {
		return new ApiError(
			{ method: 'GET', url: '/ping' },
			{
				url: 'https://api.example/ping',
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
		expect(MOLLIE_RATE_LIMIT_CONFIG.maxRetries).toBe(0);
	});

	it('waits a short Retry-After, else 1, 2 and 4 seconds, three times at most', () => {
		expect(mollieRetryWaitMs(limited(12_000), 1)).toBe(12_000);
		expect(mollieRetryWaitMs(limited(), 1)).toBe(1000);
		expect(mollieRetryWaitMs(limited(), 2)).toBe(2000);
		expect(mollieRetryWaitMs(limited(), 3)).toBe(4000);
		expect(mollieRetryWaitMs(limited(), 4)).toBeUndefined();
	});

	it('fails at once when the reset is more than a minute away', () => {
		expect(mollieRetryWaitMs(limited(60_000), 1)).toBe(60_000);
		expect(mollieRetryWaitMs(limited(60_001), 1)).toBeUndefined();
		expect(mollieRetryWaitMs(limited(3_600_000), 1)).toBeUndefined();
	});

	it('never retries another status', () => {
		const notFound = new ApiError(
			{ method: 'GET', url: '/ping' },
			{
				url: 'https://api.example/ping',
				ok: false,
				status: 404,
				statusText: 'Not Found',
				body: {},
			},
			'Not Found',
		);
		expect(mollieRetryWaitMs(notFound, 1)).toBeUndefined();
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
					url: '/contacts',
					body: { password: '', accountId: '', note: '' },
					path: { id: '' },
				},
				{ message },
			),
			'key-7d1e9c',
			'https://api.example',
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
					url: '/contacts',
					path: { country: 'US', region: 'CA', id: 'q7' },
				},
				{ message: 'No tax region CA in US for record q7.' },
			),
			'key-7d1e9c',
			'https://api.example',
		);
		expect(error.message).toContain(
			'No tax region CA in US for record [REDACTED].',
		);
	});
});

describe("numbers and the vendor's own words (Y97, Y98)", () => {
	it('keeps amounts and quantities, and drops a number sent as an id', () => {
		const message =
			'Quantity is expected to be between 0 and 1000; record 48213 not found.';
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: '/contacts',
					body: { quantity: 1000, amount: 40000, lat: 47.6, recordId: 48213 },
				},
				{ message },
			),
			'key-7d1e9c',
			'https://api.example',
		);
		expect(error.message).toContain('between 0 and 1000');
		expect(error.message).toContain('record [REDACTED] not found');
	});

	it("keeps the vendor's support address when a sent value is part of it", () => {
		const vendor = 'mollie';
		const message = `Contact support@${vendor}.com; note ${vendor} was refused.`;
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: '/contacts',
					body: { note: vendor },
				},
				{ message },
			),
			'key-7d1e9c',
			'https://api.example',
		);
		expect(error.message).toContain(
			`Contact support@${vendor}.com; note [REDACTED] was refused.`,
		);
	});

	it('keeps an ISO currency or country code the caller sent', () => {
		const sent = plainSentValues(
			{
				type: 'object',
				properties: {
					currencyCode: { type: 'string' },
					country: { type: 'string' },
					note: { type: 'string' },
				},
			},
			{ currencyCode: 'USD', country: 'CAN', note: 'ABC' },
		);
		expect(sent).toEqual(expect.arrayContaining(['USD', 'CAN']));
		expect(sent).not.toContain('ABC');
	});
});

describe('selector values and deep links (Y101)', () => {
	const schema = {
		type: 'object',
		properties: {
			include: {
				type: 'string',
				description: 'Lines, Details, createdAt or dueDate.',
			},
			customerName: { type: 'string' },
		},
	};

	it('scrubs a single word under a selector key that names no field (Y101b)', () => {
		expect(plainSentValues(schema, { include: 'Rivera' })).toEqual([]);
		expect(plainSentValues(schema, { include: 'Lines,Rivera' })).toEqual([]);
		expect(plainSentValues(schema, { include: 'Lines' })).toEqual(['Lines']);
	});

	it('keeps field names sent under a selector key, and scrubs free text there', () => {
		expect(plainSentValues(schema, { include: 'Lines,Details' })).toEqual([
			'Lines,Details',
		]);
		expect(
			plainSentValues(schema, { include: '-createdAt,dueDate:asc' }),
		).toEqual(['-createdAt,dueDate:asc']);
		expect(plainSentValues(schema, { include: 'Dana Rivera' })).toEqual([]);
	});

	it('scrubs a selector value that also went out in another field', () => {
		expect(
			plainSentValues(schema, { include: 'Rivera', customerName: 'Rivera' }),
		).toEqual([]);
	});

	it('leaves out a value nested past the link check, never passing it through', () => {
		let nested: unknown = {
			link: 'https://files.example.org/a.pdf?X-Amz-Signature=abc123',
		};
		for (let level = 0; level < 40; level++) nested = { inner: nested };
		const checked = JSON.stringify(withoutAnyLinkCredentials(nested));
		expect(checked).not.toContain('X-Amz-Signature');
		expect(checked).toContain(LINKS_TOO_DEEP);
	});
});

describe("only the vendor's exact span survives (Y117)", () => {
	const scrubbed = (note: string, message: string, key = 'key-7d1e9c') =>
		withoutRequestData(
			failed({ method: 'POST', url: '/contacts', body: { note } }, { message }),
			key,
			'https://api.example',
		).message;

	it("redacts the rest of a sent value that holds the vendor's address", () => {
		const note = 'Private Client support@mollie.com';
		const message = scrubbed(note, `Payee ${note} was refused.`);
		expect(message).not.toContain('Private Client');
		expect(message).toContain('[REDACTED]support@mollie.com was refused.');
	});

	it("redacts a host that only starts with the vendor's domain", () => {
		const note = 'Northwind.mollie.com.evil.net';
		const message = scrubbed(note, `Host ${note} is not allowed.`);
		expect(message).not.toContain('Northwind');
		expect(message).not.toContain('evil.net');
		expect(message).toContain('Host [REDACTED] is not allowed.');
	});

	it("redacts a customer label before the vendor's domain", () => {
		const message = scrubbed('Northwind', 'Use Northwind.mollie.com instead.');
		expect(message).toContain('Use [REDACTED].mollie.com instead.');
	});

	it("redacts the key even inside the vendor's own host", () => {
		const message = scrubbed(
			'unrelated',
			'Proxy refused https://developer.mollie.com/ for this call.',
			'developer',
		);
		expect(message).toContain('https://[REDACTED].mollie.com/');
	});

	it("keeps role addresses only, and masks a person at the vendor's domain", () => {
		const message = scrubbed(
			'unrelated',
			'Write to help@developer.mollie.com, not jane.doe@mollie.com.',
		);
		expect(message).toContain('help@developer.mollie.com');
		expect(message).not.toContain('jane.doe');
	});
});

describe('short names (CR-names)', () => {
	it('scrubs a two-letter first and last name, and keeps short words elsewhere', () => {
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: '/contacts',
					body: { firstName: 'Li', lastName: 'Wu', country: 'US' },
				},
				{ message: 'Payee Li Wu cannot be updated in US.' },
			),
			'key-7d1e9c',
			'https://api.example',
		);
		expect(error.message).not.toMatch(/\bLi\b|\bWu\b/);
		expect(error.message).toContain('cannot be updated in US.');
	});
});
