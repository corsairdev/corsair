import { ApiError } from 'corsair/http';
import { withoutRequestData } from './client';

// The error scrub every plugin of this kit shares: values the call sent, and
// emails and phone numbers it didn't send, never stay in an error.
const failed = (sent: unknown, body: unknown) =>
	withoutRequestData(
		new ApiError(
			{ method: 'POST', url: '/scrub-check', body: sent },
			{
				url: 'https://api.example.test/scrub-check',
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body,
			},
			'request failed',
		),
		'fixture-secret-key',
	);

describe('error scrub', () => {
	it('masks emails and phone numbers the call did not send, keys included', () => {
		const error = failed(
			{ name: 'corsair-plugin-test' },
			{
				message:
					'Contact corsair-tests@inkboxmail.com, +1 (415) 555-0100 or 415-555-0101',
				errors: {
					'corsair-tests@inkboxmail.com': 'is taken',
					'+44 20 7946 0958': 'is not valid',
				},
			},
		);
		const kept = JSON.stringify({ message: error.message, body: error.body });
		expect(kept).not.toMatch(/inkboxmail|555-010|7946/);
		expect(kept).toContain('[email]');
		expect(kept).toContain('[phone]');
	});

	it('keeps ids, timestamps and counts that are not phone numbers', () => {
		const text =
			'Item 1234567890123 failed at 2026-12-08T10:15:00+00:00 after +5 retries (code 4204)';
		const error = failed({ name: 'corsair-plugin-test' }, { message: text });
		expect(error.body).toEqual({ message: text });
	});

	it('scrubs a sent id echoed back as a number and keeps other numbers', () => {
		const error = failed(
			{ ids: ['180512345'] },
			{ id: 180512345, code: 1100, count: 250000 },
		);
		expect(error.body).toEqual({ id: '[REDACTED]', code: 1100, count: 250000 });
	});

	it('keeps literal [email]#0 and [REDACTED]#0 keys when it renames a key', () => {
		const error = failed(
			{ name: 'corsair-plugin-test-180512345' },
			{
				'[email]#0': 'first email slot',
				'[REDACTED]#0': 'first redacted slot',
				'corsair-tests@inkboxmail.com': 'keyed by an address',
				'corsair-plugin-test-180512345': 'keyed by the sent name',
			},
		);
		const body = error.body as Record<string, unknown>;
		expect(body['[email]#0']).toBe('first email slot');
		expect(body['[REDACTED]#0']).toBe('first redacted slot');
		expect(Object.values(body).sort()).toEqual(
			[
				'first email slot',
				'first redacted slot',
				'keyed by an address',
				'keyed by the sent name',
			].sort(),
		);
		expect(JSON.stringify(body)).not.toMatch(/inkboxmail|180512345/);
	});

	it('masks a phone that runs into more digits, and two emails joined by +', () => {
		const error = failed(
			{ name: 'corsair-plugin-test' },
			{
				message:
					'Contact +14155550100 4155550101, +1 415 555 0100 (12345) or a@example.com+b@example.org',
			},
		);
		expect(JSON.stringify(error.body)).not.toMatch(/555|example\.(com|org)/);
	});

	it('masks a phone before scrubbing a short sent value inside it', () => {
		const error = failed(
			{ title: '415' },
			{ message: 'Call +1 (415) 555-0100' },
		);
		expect(JSON.stringify(error.body)).not.toMatch(/555|0100/);
	});

	it('scrubs the reason phrase like the body', () => {
		const error = withoutRequestData(
			new ApiError(
				{ method: 'POST', url: '/scrub-check', body: { key: 'kept-out' } },
				{
					url: 'https://api.example.test/scrub-check',
					ok: false,
					status: 400,
					statusText: 'Bad corsair-tests@inkboxmail.com kept-out',
					body: '',
				},
				'request failed',
			),
			'fixture-secret-key',
		);
		expect(`${error.message} ${error.statusText}`).not.toMatch(
			/inkboxmail|kept-out/,
		);
	});

	it('scrubs echoed ids past 2^53, numeric id fields and query list parts', () => {
		expect(
			failed(
				{ creation_id: '18051234567890123' },
				JSON.parse('{"details":{"id":18051234567890123}}'),
			).body,
		).toEqual({ details: { id: '[REDACTED]' } });
		expect(
			failed({ draft_id: 180512345 }, { id: 180512345, count: 250000 }).body,
		).toEqual({ id: '[REDACTED]', count: 250000 });
		const listed = withoutRequestData(
			new ApiError(
				{
					method: 'GET',
					url: '/scrub-check',
					query: { payment_ids: '180512345,180512346' },
				},
				{
					url: 'https://api.example.test/scrub-check',
					ok: false,
					status: 404,
					statusText: 'Not Found',
					body: { id: 180512346 },
				},
				'request failed',
			),
			'fixture-secret-key',
		);
		expect(listed.body).toEqual({ id: '[REDACTED]' });
	});

	it('scrubs a whole sent value that carries an email or phone', () => {
		const error = failed(
			{
				name: 'Private launch kept-out a@example.com',
				title: 'Call Dana kept-out +1 (415) 555-0100',
			},
			{
				message:
					'Bad name Private launch kept-out a@example.com; bad title Call Dana kept-out +1 (415) 555-0100',
			},
		);
		expect(`${error.message} ${JSON.stringify(error.body)}`).not.toMatch(
			/kept-out|Private|Dana|example\.com|555/,
		);
	});

	it('scrubs the key with surrounding whitespace trimmed', () => {
		const error = withoutRequestData(
			new ApiError(
				{ method: 'GET', url: '/scrub-check' },
				{
					url: 'https://api.example.test/scrub-check',
					ok: false,
					status: 401,
					statusText: 'Unauthorized',
					body: { message: 'Bad token fixture-secret-key' },
				},
				'request failed',
			),
			'  fixture-secret-key\t',
		);
		expect(JSON.stringify(error.body)).not.toContain('fixture-secret-key');
	});

	it('scans a long run of + once', () => {
		const run = 'a+'.repeat(2_000);
		const started = Date.now();
		failed({ name: 'corsair-plugin-test' }, { message: run });
		expect(Date.now() - started).toBeLessThan(250);
	});
});
