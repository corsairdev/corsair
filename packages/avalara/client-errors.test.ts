import { ApiError } from 'corsair/http';
import {
	AVALARA_RATE_LIMIT_CONFIG,
	avalaraRetryWaitMs,
	isSecretKey,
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
						'Duplicate of Dr. Bob Example (+1 415-555-0142, (415) 555-0199, 415.555.0123, 415 555 0177); retry in 30 seconds on 2026-12-08',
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
		const note = 'Call bob@example.org about invoice INV-1042';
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
		expect(error.message).not.toContain('bob@example.org');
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
		form.append('note', 'Resale certificate for Dr. Bob Example');
		form.append('file', new Blob(['%PDF-1.7']), 'resale-certificate-2026.pdf');
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: '/api/v2/companies/{companyId}/contacts',
					body: form,
				},
				{
					message:
						'resale-certificate-2026.pdf is too large; note "Resale certificate for Dr. Bob Example" kept',
				},
			),
			'key-7d1e9c',
			'https://rest.avatax.com',
		);
		expect(error.message).not.toContain('resale-certificate-2026.pdf');
		expect(error.message).not.toContain(
			'Resale certificate for Dr. Bob Example',
		);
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

describe("numbers and the vendor's own words (Y97, Y98)", () => {
	it('keeps amounts and quantities, and drops a number sent as an id', () => {
		const message =
			'Quantity is expected to be between 0 and 1000; record 48213 not found.';
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: '/api/v2/companies/{companyId}/contacts',
					body: { quantity: 1000, amount: 40000, lat: 47.6, recordId: 48213 },
				},
				{ message },
			),
			'key-7d1e9c',
			'https://rest.avatax.com',
		);
		expect(error.message).toContain('between 0 and 1000');
		expect(error.message).toContain('record [REDACTED] not found');
	});

	it("keeps the vendor's support address when a sent value is part of it", () => {
		const vendor = 'avalara';
		const message = `Contact support@${vendor}.com; note ${vendor} was refused.`;
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: '/api/v2/companies/{companyId}/contacts',
					body: { note: vendor },
				},
				{ message },
			),
			'key-7d1e9c',
			'https://rest.avatax.com',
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
			failed(
				{
					method: 'POST',
					url: '/api/v2/companies/{companyId}/contacts',
					body: { note },
				},
				{ message },
			),
			key,
			'https://rest.avatax.com',
		).message;

	it("redacts the rest of a sent value that holds the vendor's address", () => {
		const note = 'Private Client support@avalara.com';
		const message = scrubbed(note, `Payee ${note} was refused.`);
		expect(message).not.toContain('Private Client');
		expect(message).toContain('[REDACTED]support@avalara.com was refused.');
	});

	it("redacts a host that only starts with the vendor's domain", () => {
		const note = 'Northwind.avalara.com.evil.net';
		const message = scrubbed(note, `Host ${note} is not allowed.`);
		expect(message).not.toContain('Northwind');
		expect(message).not.toContain('evil.net');
		expect(message).toContain('Host [REDACTED] is not allowed.');
	});

	it("redacts a customer label before the vendor's domain", () => {
		const message = scrubbed('Northwind', 'Use Northwind.avalara.com instead.');
		expect(message).toContain('Use [REDACTED].avalara.com instead.');
	});

	it("redacts the key even inside the vendor's own host", () => {
		const message = scrubbed(
			'unrelated',
			'Proxy refused https://developer.avalara.com/ for this call.',
			'developer',
		);
		expect(message).toContain('https://[REDACTED].avalara.com/');
	});

	it("keeps role addresses only, and masks a person at the vendor's domain", () => {
		const message = scrubbed(
			'unrelated',
			'Write to help@developer.avalara.com, not jane.doe@avalara.com.',
		);
		expect(message).toContain('help@developer.avalara.com');
		expect(message).not.toContain('jane.doe');
	});
});
