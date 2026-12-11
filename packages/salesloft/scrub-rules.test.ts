// BATCH-Y Y97/Y98: Salesloft's own docs host and support address survive the scrub even when the caller
// sent the same word, and amounts or coordinates are not scrubbed as if they were ids.
import { ApiError } from 'corsair/http';
import { SALESLOFT_API_BASE, withoutRequestData } from './client';

/** The error body Salesloft documents, carrying `reason`. */
const answer = (reason: string) => ({ errors: { base: [reason] } });

function rebuilt(body: Record<string, unknown>, reason: string): ApiError {
	return withoutRequestData(
		new ApiError(
			{ method: 'POST', url: `${SALESLOFT_API_BASE}/people`, body },
			{
				url: `${SALESLOFT_API_BASE}/people`,
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: answer(reason),
			},
			'Bad Request',
		),
	);
}

it('keeps the vendor host, its support address and plain numbers in a reason', () => {
	const reason = (name: string) =>
		`Name ${name} is taken; see https://developer.salesloft.com/docs or write to support@salesloft.com. Amount must be under 40,000 at 40.7`;
	const error = rebuilt(
		{ name: 'salesloft', amount: 40, latitude: 40.7, contact_id: 7 },
		reason('salesloft'),
	);
	expect(error.body).toEqual(answer(reason('[REDACTED]')));
});

it('still scrubs a person at the vendor domain and an id the call sent', () => {
	const error = rebuilt(
		{ contact_id: 7 },
		'Record 7 belongs to pat.lee@salesloft.com',
	);
	expect(error.body).toEqual(answer('Record [REDACTED] belongs to [email]'));
});

// Y117: the guard keeps only the vendor's exact span; the rest of an overlapping sent value goes.
it.each([
	[
		'a name sent with the support address',
		'Private Client support@salesloft.com',
		'Owner Private Client support@salesloft.com is not allowed',
		'Owner [REDACTED] support@salesloft.com is not allowed',
	],
	[
		'a host that only starts with the vendor domain',
		'Northwind.salesloft.com.evil.net',
		'Website Northwind.salesloft.com.evil.net is not allowed',
		'Website [REDACTED] is not allowed',
	],
	[
		'an address at a look-alike domain',
		'bob@notsalesloft.com',
		'Owner bob@notsalesloft.com is not allowed',
		'Owner [email] is not allowed',
	],
])('scrubs %s', (_name, value, said, kept) => {
	expect(rebuilt({ owner: value }, said).body).toEqual(answer(kept));
});
