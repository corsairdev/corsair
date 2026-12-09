import { ApiError } from 'corsair/http';
import { withoutRequestData } from './client';

// X64: an error can name people the call never sent (a member, an owner): their
// emails and phone numbers are dropped from the rebuilt error all the same.
it('drops emails and phone numbers from an error the call did not send them in', () => {
	const error = new ApiError(
		{ method: 'GET', url: '/v1/members' },
		{
			url: 'https://api.example.test/v1/members',
			ok: false,
			status: 409,
			statusText: 'Conflict',
			body: {
				message:
					'ana@acme-corp.test is already invited; call +1 415 555 0100 or (415) 555-0199',
				errors: [
					{ message: 'owner jordan.lee@acme-corp.test', field: 'email' },
				],
			},
		},
		'Conflict',
	);
	const clean = withoutRequestData(
		error,
		undefined,
		'https://api.example.test',
	);
	const text = `${clean.message} ${JSON.stringify(clean.body)}`;
	expect(text).not.toContain('acme-corp.test');
	expect(text).not.toContain('415');
	expect(clean.message).toContain('is already invited');
});

function conflict(body: unknown) {
	return new ApiError(
		{ method: 'GET', url: '/v1/members' },
		{
			url: 'https://api.example.test/v1/members',
			ok: false,
			status: 409,
			statusText: 'Conflict',
			body,
		},
		'Conflict',
	);
}

it('drops national phone numbers and keeps versions, dates and short codes', () => {
	const clean = withoutRequestData(
		conflict({
			message:
				'owner 020 7946 0958, desk (020) 7946 0959, mobile 06 12 34 56 78; v0.1.4 on 2026-12-09, code 01 2026',
		}),
		undefined,
		'https://api.example.test',
	);
	const text = `${clean.message} ${JSON.stringify(clean.body)}`;
	expect(text).not.toContain('7946');
	expect(text).not.toContain('56 78');
	expect(text).toContain('v0.1.4 on 2026-12-09, code 01 2026');
});

it('reads a long error string once, not once per character', () => {
	const started = Date.now();
	const clean = withoutRequestData(
		conflict({ message: `${'a'.repeat(200_000)} ana@acme-corp.test` }),
		undefined,
		'https://api.example.test',
	);
	expect(Date.now() - started).toBeLessThan(2000);
	expect(JSON.stringify(clean.body)).not.toContain('acme-corp.test');
});
