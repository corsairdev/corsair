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
