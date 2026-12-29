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
		expect(error.message).not.toContain('Maya Okafor');
		expect(error.message).toBe('Pylon 422: Unprocessable Entity');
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
		expect(error.message).toBe('Pylon 422: Unprocessable Entity');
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
		expect(error.message).toBe('Pylon 422: Unprocessable Entity');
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
		expect(text).not.toContain('files.usepylon.com');
		expect(error.message).toBe('Pylon 422: Unprocessable Entity');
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
		expect(error.message).toBe('Pylon 422: Unprocessable Entity');
	});

	it("replaces Pylon's text with what it documents for the code, keeping the ids", () => {
		const error = withoutRequestData(
			failed(
				{ method: 'POST', url: '/accounts', body: { name: 'Northwind' } },
				{
					errors: ['An account for Maya Okafor (Northwind) already exists'],
					request_id: '1867f3d2-c360-4fe3-b17b-1e94cd955227',
					code: 'duplicate_object',
					exists_id: 'acc_7a1f2c',
				},
			),
			'key-7d1e9c',
			'https://api.example',
		);
		expect(`${error.message} ${JSON.stringify(error.body)}`).not.toMatch(
			/Maya|Okafor|Northwind/,
		);
		expect(error.message).toBe(
			'Pylon 422: The object already exists; its ID is in `exists_id`.',
		);
		expect(error.body).toEqual({
			code: 'duplicate_object',
			errors: ['The object already exists; its ID is in `exists_id`.'],
			request_id: '1867f3d2-c360-4fe3-b17b-1e94cd955227',
			exists_id: 'acc_7a1f2c',
		});
	});

	it('keeps only the status for an answer without a documented code', () => {
		for (const body of [
			{ errors: ['Contact Maya Okafor is archived'], code: 'contact_archived' },
			{ errors: ['Contact Maya Okafor is archived'] },
			'Contact Maya Okafor is archived',
		]) {
			const error = withoutRequestData(
				failed({ method: 'POST', url: '/contacts' }, body),
				'key-7d1e9c',
				'https://api.example',
			);
			expect(`${error.message} ${JSON.stringify(error.body)}`).not.toContain(
				'Maya',
			);
			expect(error.message).toBe('Pylon 422: Unprocessable Entity');
		}
	});

	it('lists filter problems by code, path and field name, without their text or values', () => {
		const error = withoutRequestData(
			failed(
				{ method: 'POST', url: '/issues/search', body: { filter: {} } },
				{
					errors: ['Invalid filter field: stat. Did you mean state?'],
					code: 'invalid_filter',
					filter_errors: [
						{
							code: 'unknown_field',
							path: '$.subfilters[1]',
							message: 'Invalid filter field: stat. Did you mean state?',
							field: 'stat',
							operator: 'in',
							allowed: ['account_id', 'state'],
							suggestion: 'state',
						},
						{
							code: 'invalid_value',
							path: '$.subfilters[2]',
							message: 'Maya Okafor is not a requester',
							field: 'requester_id',
							allowed: ['maya.okafor'],
							suggestion: 'maya.okafor',
						},
					],
				},
			),
			'key-7d1e9c',
			'https://api.example',
		);
		expect(`${error.message} ${JSON.stringify(error.body)}`).not.toMatch(
			/Maya|maya|Invalid filter field/,
		);
		expect(error.message).toBe(
			"Pylon 422: The request's filter is invalid: unknown_field at $.subfilters[1] (did you mean state?); invalid_value at $.subfilters[2]",
		);
		expect(error.body).toMatchObject({
			filter_errors: [
				{
					code: 'unknown_field',
					field: 'stat',
					allowed: ['account_id', 'state'],
				},
				{ code: 'invalid_value', field: 'requester_id' },
			],
		});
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
