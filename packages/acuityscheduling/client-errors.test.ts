import { ApiError } from 'corsair/http';
import {
	ACUITYSCHEDULING_RATE_LIMIT_CONFIG,
	acuitySchedulingRetryWaitMs,
	withoutRequestData,
} from './client';

/**
 * An Acuity error answer. An object body gets a documented code unless it
 * names its own (`error: undefined` for none), so its message is kept.
 */
function failed(
	request: ConstructorParameters<typeof ApiError>[0],
	body: unknown,
) {
	const answer =
		typeof body === 'object' && body !== null && !Array.isArray(body)
			? { error: 'invalid_fields', ...body }
			: body;
	return new ApiError(
		request,
		{
			url: 'https://api.example/contacts',
			ok: false,
			status: 422,
			statusText: 'Unprocessable Entity',
			body: answer,
		},
		'Unprocessable Entity',
	);
}

describe('rebuilt errors', () => {
	it('drops phone numbers the call never sent', () => {
		const error = withoutRequestData(
			failed(
				{ method: 'GET', url: '/contacts' },
				{
					message:
						'Calendar busy (+1 415-555-0142, (415) 555-0199, 415.555.0123, 415 555 0177); retry in 30 seconds on 2026-12-08',
				},
			),
			'key-7d1e9c',
			'https://api.example',
		);
		expect(error.message).not.toMatch(/555/);
		expect(error.message).toContain('[phone]');
		expect(error.message).toContain('retry in 30 seconds on 2026-12-08');
	});

	it('drops a sent value whole when it holds an email', () => {
		const note = 'Call jane@northwind.example about Dana Whitfield';
		const error = withoutRequestData(
			failed(
				{ method: 'POST', url: '/contacts', body: { note } },
				{ message: `note "${note}" is too long` },
			),
			'key-7d1e9c',
			'https://api.example',
		);
		expect(error.message).not.toContain('Dana Whitfield');
		expect(error.message).not.toContain('jane@northwind.example');
		expect(error.message).toContain('is too long');
	});

	it('drops an email the call never sent whole when it holds a sent value', () => {
		const error = withoutRequestData(
			failed(
				{ method: 'POST', url: '/contacts', body: { company: 'Northwind' } },
				{ message: 'jane.doe@Northwind.example is already a member' },
			),
			'key-7d1e9c',
			'https://api.example',
		);
		expect(error.message).not.toContain('jane.doe');
		expect(error.message).not.toContain('Northwind');
		expect(error.message).toContain('[email] is already a member');
	});

	it('keeps only the code and status of an answer without a documented code', () => {
		for (const body of [
			{
				error: 'duplicate_client',
				message: 'Duplicate of Maya Okafor (maya@northwind.example)',
			},
			{ error: undefined, message: 'Duplicate of Maya Okafor' },
			'Duplicate of Maya Okafor',
		]) {
			const error = withoutRequestData(
				failed({ method: 'POST', url: '/clients' }, body),
				'key-7d1e9c',
				'https://api.example',
			);
			const text = `${error.message} ${JSON.stringify(error.body)}`;
			expect(text).not.toContain('Maya');
			expect(text).not.toContain('Okafor');
			expect(error.message).toBe('AcuityScheduling 422: Unprocessable Entity');
		}
		const coded = withoutRequestData(
			failed(
				{ method: 'POST', url: '/clients' },
				{
					error: 'duplicate_client',
					message: 'Duplicate of Maya Okafor',
					client: { firstName: 'Maya' },
				},
			),
			'key-7d1e9c',
			'https://api.example',
		);
		expect(coded.body).toEqual({
			status_code: 422,
			error: 'duplicate_client',
			message: 'Unprocessable Entity',
		});
	});

	it('keeps a documented reason, without the values the call sent', () => {
		const datetime = '2026-12-10T09:00:00-0500';
		const error = withoutRequestData(
			failed(
				{ method: 'POST', url: '/appointments', body: { datetime } },
				{
					error: 'not_available',
					message: `The time "${datetime}" is not an available time slot.`,
				},
			),
			'key-7d1e9c',
			'https://api.example',
		);
		expect(error.message).not.toContain(datetime);
		expect(error.message).toContain('is not an available time slot.');
		expect(error.body).toMatchObject({ error: 'not_available' });
	});
});

describe('429 retries (core would sleep any Retry-After in full)', () => {
	function limited(
		retryAfter?: number,
		body: unknown = { message: 'Too Many Requests' },
	) {
		return new ApiError(
			{ method: 'GET', url: '/ping' },
			{
				url: 'https://api.example/ping',
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body,
			},
			'Too Many Requests',
			retryAfter === undefined ? undefined : { retryAfter },
		);
	}

	it('sends each request once through core', () => {
		expect(ACUITYSCHEDULING_RATE_LIMIT_CONFIG.maxRetries).toBe(0);
	});

	it('waits a short Retry-After, else 1, 2 and 4 seconds, three times at most', () => {
		expect(acuitySchedulingRetryWaitMs(limited(12_000), 1)).toBe(12_000);
		expect(acuitySchedulingRetryWaitMs(limited(), 1)).toBe(1000);
		expect(acuitySchedulingRetryWaitMs(limited(), 2)).toBe(2000);
		expect(acuitySchedulingRetryWaitMs(limited(), 3)).toBe(4000);
		expect(acuitySchedulingRetryWaitMs(limited(), 4)).toBeUndefined();
	});

	it('fails at once when the reset is more than a minute away', () => {
		expect(acuitySchedulingRetryWaitMs(limited(60_000), 1)).toBe(60_000);
		expect(acuitySchedulingRetryWaitMs(limited(60_001), 1)).toBeUndefined();
		expect(acuitySchedulingRetryWaitMs(limited(3_600_000), 1)).toBeUndefined();
	});

	it('never retries another status', () => {
		const notFound = new ApiError(
			{ method: 'GET', url: '/ping' },
			{
				url: 'https://api.example/ping',
				ok: false,
				status: 404,
				statusText: 'Not Found',
				body: {},
			},
			'Not Found',
		);
		expect(acuitySchedulingRetryWaitMs(notFound, 1)).toBeUndefined();
	});
});
