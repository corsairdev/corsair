// BATCH-Y Y97/Y98: Salesloft's own docs host and support address survive the scrub even when the caller
// sent the same word, and amounts or coordinates are not scrubbed as if they were ids.
import { ApiError } from 'corsair/http';
import { SALESLOFT_API_BASE, withoutRequestData } from './client';

it('keeps the vendor host, its support address and plain numbers in a reason', () => {
	const reason = (name: string) =>
		`Name ${name} is taken; see https://developer.salesloft.com/docs or write to support@salesloft.com. Amount must be under 40,000 at 40.7`;
	const error = withoutRequestData(
		new ApiError(
			{
				method: 'POST',
				url: `${SALESLOFT_API_BASE}/records`,
				body: { name: 'salesloft', amount: 40, latitude: 40.7, contact_id: 7 },
			},
			{
				url: `${SALESLOFT_API_BASE}/records`,
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: { message: reason('salesloft') },
			},
			'Bad Request',
		),
	);
	expect(error.body).toEqual({ message: reason('[REDACTED]') });
});

it('still scrubs a person at the vendor domain and an id the call sent', () => {
	const error = withoutRequestData(
		new ApiError(
			{
				method: 'POST',
				url: `${SALESLOFT_API_BASE}/records`,
				body: { contact_id: 7 },
			},
			{
				url: `${SALESLOFT_API_BASE}/records`,
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: { message: 'Record 7 belongs to pat.lee@salesloft.com' },
			},
			'Bad Request',
		),
	);
	expect(error.body).toEqual({
		message: 'Record [REDACTED] belongs to [email]',
	});
});
