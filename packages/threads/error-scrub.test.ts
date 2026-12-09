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
});
