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
	expect(Date.now() - started).toBeLessThan(process.env.CI ? 10_000 : 2000);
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
	// One pass takes ~50 ms on a laptop and ~2.5 s on a CI shard running
	// hundreds of plugin suites at once. A pass per key takes ~3 s on a laptop
	// and far longer under that load, so each bound still catches it.
	expect(Date.now() - started).toBeLessThan(process.env.CI ? 10_000 : 2000);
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

it('drops two email addresses written side by side', () => {
	const clean = withoutRequestData(
		conflict({
			message:
				'Owners alice@acme-corp.test+bob@acme-corp.test and a@b@carol.acme-corp.test',
		}),
		undefined,
		'https://api.example.test',
	);
	const text = `${clean.message} ${JSON.stringify(clean.body)}`;
	expect(text).not.toContain('acme-corp.test');
	expect(text).toContain('Owners');
});

it('reads a long run of address characters once', () => {
	const started = Date.now();
	const clean = withoutRequestData(
		conflict({ message: `${'a@'.repeat(50_000)} ${'x.'.repeat(50_000)}@y` }),
		undefined,
		'https://api.example.test',
	);
	expect(Date.now() - started).toBeLessThan(process.env.CI ? 10_000 : 2000);
	expect(clean.status).toBe(409);
});

it('drops phone numbers split by several spaces, a tab or a no-break space', () => {
	const clean = withoutRequestData(
		conflict({
			message:
				'Call 020  7946 0958, 020\u00a07946\u00a00958, 020\t7946\t0958, (415)  555-0100 or +44\u00a020\u00a07946\u00a00959',
		}),
		undefined,
		'https://api.example.test',
	);
	const text = `${clean.message} ${JSON.stringify(clean.body)}`;
	expect(text).not.toMatch(/7946|555/);
	expect(text).toContain('Call');
});

it('keeps the ApiError when a sent value holds a lone surrogate', () => {
	const error = new ApiError(
		{
			method: 'POST',
			url: '/v1/profile',
			body: { name: 'a\uD800b', email: 'dana@acme-corp.test' },
		},
		{
			url: 'https://api.example.test/v1/profile',
			ok: false,
			status: 429,
			statusText: 'Too Many Requests',
			body: { message: 'Slow down, dana@acme-corp.test' },
		},
		'Too Many Requests',
	);
	const clean = withoutRequestData(
		error,
		undefined,
		'https://api.example.test',
	);
	expect(clean).toBeInstanceOf(ApiError);
	expect(clean.status).toBe(429);
	expect(JSON.stringify(clean.body)).not.toContain('acme-corp.test');
});

it('drops a national number whose last group starts with 0 as one number', () => {
	const clean = withoutRequestData(
		conflict({ message: 'Call 020 794609 08' }),
		undefined,
		'https://api.example.test',
	);
	expect(JSON.stringify(clean.body)).toContain('Call [REDACTED]"');
});

it('keeps every entry when both passes rename keys', () => {
	const clean = withoutRequestData(
		conflict({
			'payroll reviewers': 'invalid name',
			'other@acme-corp.test': 'already invited',
		}),
		undefined,
		'https://api.example.test',
		['payroll reviewers'],
	);
	const values = Object.values(clean.body as Record<string, unknown>);
	expect(values).toEqual(
		expect.arrayContaining(['invalid name', 'already invited']),
	);
	expect(JSON.stringify(clean.body)).not.toMatch(/payroll|acme-corp/);
});

it('drops the URL-encoded form of a value collected separately', () => {
	const clean = withoutRequestData(
		conflict({ message: 'No key payroll%20reviewers' }),
		undefined,
		'https://api.example.test',
		['payroll reviewers'],
	);
	expect(`${clean.message} ${JSON.stringify(clean.body)}`).not.toContain(
		'payroll',
	);
});

it('drops the numbers in an array under a contact key', () => {
	const clean = withoutRequestData(
		conflict({
			errors: [{ phone: [14155550100, '020 7946 0958'], code: 4091 }],
		}),
		undefined,
		'https://api.example.test',
	);
	const text = JSON.stringify(clean.body);
	expect(text).not.toMatch(/14155550100|7946/);
	expect(text).toContain('4091');
});

it('drops a whole address even when a sent value is part of it', () => {
	const clean = withoutRequestData(
		conflict({ message: 'alice@example.test is already a member' }),
		undefined,
		'https://api.example.test',
		['example'],
	);
	const text = `${clean.message} ${JSON.stringify(clean.body)}`;
	expect(text).not.toContain('alice');
	expect(text).toContain('is already a member');
});

it('drops a sent value that held a contact as a whole', () => {
	const clean = withoutRequestData(
		conflict({ message: 'Note "call +1 415 555 0100 after 5pm" is too long' }),
		undefined,
		'https://api.example.test',
		['call +1 415 555 0100 after 5pm'],
	);
	const text = `${clean.message} ${JSON.stringify(clean.body)}`;
	expect(text).not.toMatch(/415|after 5pm/);
	expect(text).toContain('is too long');
});

it('drops a sent value whole when a phone number runs past its edge', () => {
	const clean = withoutRequestData(
		conflict({ message: 'Invalid name: Alice 415 555 0100' }),
		undefined,
		'https://api.example.test',
		['Alice 415'],
	);
	const text = `${clean.message} ${JSON.stringify(clean.body)}`;
	expect(text).not.toMatch(/Alice|415|555|0100/);
	expect(text).toContain('Invalid name');
});

it('drops a sent value whole before a full stop', () => {
	const clean = withoutRequestData(
		conflict({ message: 'Unknown owner alice@example.test or 4155550100.' }),
		undefined,
		'https://api.example.test',
		['alice@example.test or 4155550100'],
	);
	const text = `${clean.message} ${JSON.stringify(clean.body)}`;
	expect(text).not.toMatch(/alice|4155550100/);
	expect(text).toContain('Unknown owner');
});

it('drops a bare phone number before a full stop but keeps a decimal', () => {
	const clean = withoutRequestData(
		conflict({ message: 'Call 4155550100. Ratio 4155550100.5 kept' }),
		undefined,
		'https://api.example.test',
	);
	const text = `${clean.message} ${JSON.stringify(clean.body)}`;
	expect(text).toContain('Call [REDACTED].');
	expect(text).toContain('4155550100.5 kept');
});

it('drops a phone number nested under a contact field and keeps its siblings', () => {
	const clean = withoutRequestData(
		conflict({
			code: 'INVALID_PHONE',
			message: 'Phone rejected',
			phone: { number: 14155550100, digits: ['4155550100'] },
		}),
		undefined,
		'https://api.example.test',
	);
	const text = `${clean.message} ${JSON.stringify(clean.body)}`;
	expect(text).not.toContain('4155550100');
	expect(clean.body).toMatchObject({
		code: 'INVALID_PHONE',
		message: 'Phone rejected',
	});
});
