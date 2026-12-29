// BATCH-Y Y97/Y98: Outreach's own docs host and support address survive the scrub even when the caller
// sent the same word, and amounts or coordinates are not scrubbed as if they were ids.
import { ApiError } from 'corsair/http';
import { OUTREACH_API_BASE, withoutRequestData } from './client';

/** The error body Outreach documents, carrying `reason`. */
const answer = (reason: string) => ({
	errors: [
		{ id: 'validationError', title: 'Validation Error', detail: reason },
	],
});

function rebuilt(body: Record<string, unknown>, reason: string): ApiError {
	return withoutRequestData(
		new ApiError(
			{ method: 'POST', url: `${OUTREACH_API_BASE}/prospects`, body },
			{
				url: `${OUTREACH_API_BASE}/prospects`,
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
		`Name ${name} is taken; see https://developer.outreach.io/docs or write to support@outreach.io. Amount must be under 40,000 at 40.7`;
	const error = rebuilt(
		{ name: 'outreach', amount: 40, latitude: 40.7, contact_id: 7 },
		reason('outreach'),
	);
	expect(error.body).toEqual(answer(reason('[REDACTED]')));
});

it('still scrubs a person at the vendor domain and an id the call sent', () => {
	const error = rebuilt(
		{ contact_id: 7 },
		'Record 7 belongs to pat.lee@outreach.io',
	);
	expect(error.body).toEqual(answer('Record [REDACTED] belongs to [email]'));
});

// Y117: the guard keeps only the vendor's exact span; the rest of an overlapping sent value goes.
it.each([
	[
		'a name sent with the support address',
		'Private Client support@outreach.io',
		'Owner Private Client support@outreach.io is not allowed',
		'Owner [REDACTED] support@outreach.io is not allowed',
	],
	[
		'a host that only starts with the vendor domain',
		'Northwind.outreach.io.evil.net',
		'Website Northwind.outreach.io.evil.net is not allowed',
		'Website [REDACTED] is not allowed',
	],
	[
		'an address at a look-alike domain',
		'bob@notoutreach.io',
		'Owner bob@notoutreach.io is not allowed',
		'Owner [email] is not allowed',
	],
])('scrubs %s', (_name, value, said, kept) => {
	expect(rebuilt({ owner: value }, said).body).toEqual(answer(kept));
});
