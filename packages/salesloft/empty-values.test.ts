// BATCH-Y Y91: an empty string the call sent never reaches the echo scrub. `indexOf('')` matches
// at every index, so one empty value under a secret-named key (or a custom field labelled
// "Footprint") once looped until Node ran out of memory.
import { ApiError } from 'corsair/http';
import { SALESLOFT_API_BASE, withoutRequestData } from './client';

const REASON =
	'Bad request: see https://docs.example.com/errors#422, (code 7); a note is too long.';

function rebuilt(body: Record<string, unknown>): ApiError {
	return withoutRequestData(
		new ApiError(
			{ method: 'POST', url: `${SALESLOFT_API_BASE}/records`, body },
			{
				url: `${SALESLOFT_API_BASE}/records`,
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: { message: REASON, error: REASON },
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
])('keeps the reason whole when %s is sent empty', (_name, body) => {
	const started = Date.now();
	const error = rebuilt(body);
	expect(Date.now() - started).toBeLessThan(1000);
	expect(error.body).toEqual({ message: REASON, error: REASON });
});

it('reads a custom field label as a label, not as a credential name', () => {
	// "a" under the label "Footprint" is a short value, kept like any other: no "[REDACTED]"
	// lands inside the words of the reason.
	const error = rebuilt({ custom_fields: { Footprint: 'a' } });
	expect(error.body).toEqual({ message: REASON, error: REASON });
});
