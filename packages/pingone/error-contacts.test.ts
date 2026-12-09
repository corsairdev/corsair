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

it('drops both of two national numbers written side by side', () => {
	const clean = withoutRequestData(
		conflict({
			message:
				'Call 020 7946 0958 020 7946 0959 or 06 12 34 56 78 06 98 76 54 32 (ref 01 2026)',
		}),
		undefined,
		'https://api.example.test',
	);
	const text = `${clean.message} ${JSON.stringify(clean.body)}`;
	expect(text).not.toContain('7946');
	expect(text).not.toContain('0958');
	expect(text).not.toContain('0959');
	expect(text).not.toContain('56 78');
	expect(text).not.toContain('54 32');
	expect(text).toContain('(ref 01 2026)');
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

it('drops a phone number or email stored under a contact key, whatever its type', () => {
	const clean = withoutRequestData(
		conflict({
			errors: [
				{ phone: 14155550100, owner_email: 'x', code: 4091, status: 409 },
			],
		}),
		undefined,
		'https://api.example.test',
	);
	const text = JSON.stringify(clean.body);
	expect(text).not.toContain('14155550100');
	expect(text).toContain('4091');
	expect(text).toContain('409');
});

it('renames many redacted keys in one pass', () => {
	const body: Record<string, string> = {};
	for (let i = 0; i < 20_000; i += 1) body[`user${i}@acme-corp.test`] = 'taken';
	const started = Date.now();
	const clean = withoutRequestData(
		conflict(body),
		undefined,
		'https://api.example.test',
	);
	expect(Date.now() - started).toBeLessThan(2000);
	expect(Object.keys(clean.body as object)).toHaveLength(20_000);
	expect(JSON.stringify(clean.body)).not.toContain('acme-corp.test');
});

it('drops the URL-encoded form of a sent value the error quotes', () => {
	const error = new ApiError(
		{
			method: 'GET',
			url: '/v1/lists/{key}',
			path: { key: 'payroll reviewers' },
		},
		{
			url: 'https://api.example.test/v1/lists/payroll%20reviewers',
			ok: false,
			status: 404,
			statusText: 'Not Found',
			body: {
				message: 'No list at /v1/lists/payroll%20reviewers (payroll reviewers)',
			},
		},
		'Not Found',
	);
	const clean = withoutRequestData(
		error,
		undefined,
		'https://api.example.test',
	);
	const text = `${clean.message} ${JSON.stringify(clean.body)}`;
	expect(text).not.toContain('payroll');
});
