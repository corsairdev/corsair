// BATCH-Y Y91: an empty string the call sent never reaches the echo scrub. `indexOf('')` matches
// at every index, so one empty value under a secret-named key (or a custom field labelled
// "Footprint") once looped until Node ran out of memory.
import { ApiError } from 'corsair/http';
import { OUTREACH_API_BASE, withoutRequestData } from './client';

const REASON =
	'Bad request: see https://docs.example.com/errors#422, (code 7); a note is too long.';

/** The error body Outreach documents, carrying `reason`. */
const answer = (reason: string) => ({
	errors: [
		{ id: 'validationError', title: 'Validation Error', detail: reason },
	],
});

function rebuilt(body: Record<string, unknown>): ApiError {
	return withoutRequestData(
		new ApiError(
			{ method: 'POST', url: `${OUTREACH_API_BASE}/prospects`, body },
			{
				url: `${OUTREACH_API_BASE}/prospects`,
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: answer(REASON),
			},
			'Bad Request',
		),
	);
}

it.each([
	['a secret-named field', { password: '', api_key: '' }],
	['a normal field', { note: '', title: '' }],
	[
		'a custom field label',
		{ custom_fields: { Footprint: '', 'Password hint': '' } },
	],
	// Y106: a value with no letter or digit matches all over the reason (spaces, commas).
	[
		'a blank id and a blank name',
		{ contact_id: ' ', first_name: ' ', last_name: '  ' },
	],
	// `;` follows `7)` in the reason, so an identifier sent as `;` would be cut out of it.
	['punctuation only', { id: ';', name: ',', title: '""', note: '...' }],
])('keeps the reason whole when %s is sent empty', (_name, body) => {
	const started = Date.now();
	const error = rebuilt(body);
	expect(Date.now() - started).toBeLessThan(1000);
	expect(error.body).toEqual(answer(REASON));
});

it('reads a custom field label as a label, not as a credential name', () => {
	// "a" under the label "Footprint" is a short value, kept like any other: no "[REDACTED]"
	// lands inside the words of the reason.
	const error = rebuilt({ custom_fields: { Footprint: 'a' } });
	expect(error.body).toEqual(answer(REASON));
});
