import { ApiError } from 'corsair/http';
import {
	PYLON_RATE_LIMIT_CONFIG,
	pylonRetryWaitMs,
	withoutRequestData,
} from './client';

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

	it('drops an echoed body_html that holds an email under any key, and the query of a signed link', () => {
		const bodyHtml =
			'<p>Contact jane@northwind.example about the private acquisition.</p>';
		const error = withoutRequestData(
			failed(
				{ method: 'POST', url: '/issues', body: { body_html: bodyHtml } },
				{
					message: `body_html "${bodyHtml}" is invalid; ask ops@northwind.example`,
					detail: {
						got: bodyHtml,
						link: 'https://files.usepylon.com/a/b?sig=abc123',
					},
				},
			),
			'key-7d1e9c',
			'https://api.example',
		);
		const text = `${error.message} ${JSON.stringify(error.body)}`;
		expect(text).not.toContain('private acquisition');
		expect(text).not.toContain('jane@northwind.example');
		expect(text).not.toContain('ops@northwind.example');
		expect(text).not.toContain('sig=abc123');
		expect(text).toContain('https://files.usepylon.com/a/b?[REDACTED]');
		expect(error.message).toContain('is invalid; ask [email]');
	});

	it('treats every field and file name of an upload as sent', () => {
		const form = new FormData();
		form.append('note', 'Knee rehab intake for Maya');
		form.append('file', new Blob(['%PDF-1.7']), 'maya-okafor-intake.pdf');
		const error = withoutRequestData(
			failed(
				{ method: 'POST', url: '/contacts', body: form },
				{
					message:
						'maya-okafor-intake.pdf is too large; note "Knee rehab intake for Maya" kept',
				},
			),
			'key-7d1e9c',
			'https://api.example',
		);
		expect(error.message).not.toContain('maya-okafor-intake.pdf');
		expect(error.message).not.toContain('Knee rehab intake for Maya');
		expect(error.message).toContain('is too large');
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
		expect(PYLON_RATE_LIMIT_CONFIG.maxRetries).toBe(0);
	});

	it('waits a short Retry-After, else 1, 2 and 4 seconds, three times at most', () => {
		expect(pylonRetryWaitMs(limited(12_000), 1)).toBe(12_000);
		expect(pylonRetryWaitMs(limited(), 1)).toBe(1000);
		expect(pylonRetryWaitMs(limited(), 2)).toBe(2000);
		expect(pylonRetryWaitMs(limited(), 3)).toBe(4000);
		expect(pylonRetryWaitMs(limited(), 4)).toBeUndefined();
	});

	it('fails at once when the reset is more than a minute away', () => {
		expect(pylonRetryWaitMs(limited(60_000), 1)).toBe(60_000);
		expect(pylonRetryWaitMs(limited(60_001), 1)).toBeUndefined();
		expect(pylonRetryWaitMs(limited(3_600_000), 1)).toBeUndefined();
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
		expect(pylonRetryWaitMs(notFound, 1)).toBeUndefined();
	});
});
