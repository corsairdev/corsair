// Error bodies follow RingCentral's "Errors" guide (developers.ringcentral.com/guide/basics/errors):
// `errorCode` + `message`, an `errors` list, and the code tables' messages with their
// `${...}` placeholders filled in. Retry waits follow the "Rate limits" guide
// (developers.ringcentral.com/guide/basics/rate-limits): Retry-After, else the penalty interval.
import { ApiError } from 'corsair/http';
import {
	RINGCENTRAL_API_BASE,
	RINGCENTRAL_MAX_TOTAL_WAIT_MS,
	RINGCENTRAL_RATE_LIMIT_CONFIG,
	ringCentralRetryWaitMs,
	withoutRequestData,
} from './client';

const KEY = 'U1BCMDFUMDRKV1MwMXxzLFSvXdw5PHMsVLEn_MrtcyxUsw';

function failed(
	request: ConstructorParameters<typeof ApiError>[0],
	status: number,
	body: unknown,
) {
	return new ApiError(
		request,
		{
			url: `${RINGCENTRAL_API_BASE}${request.url}`,
			ok: false,
			status,
			statusText: 'Bad Request',
			body,
		},
		'Bad Request',
	);
}

describe('rebuilt errors', () => {
	it('drops phone numbers whether or not the call sent them (MSG-290)', () => {
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: '/restapi/v1.0/account/~/extension/~/sms',
					body: { text: 'Pickup is ready' },
				},
				503,
				{
					errorCode: 'MSG-290',
					message: 'Sending SMS to +1 415-555-0142 failed. Please try later.',
				},
			),
			KEY,
		);
		expect(error.message).not.toMatch(/555/);
		expect(error.message).toBe(
			'RingCentral 503: MSG-290 Sending SMS to [phone] failed. Please try later.',
		);
	});

	it('drops a sent value whole when it holds an email (CMN-406)', () => {
		const email = 'dana.whitfield@acme-dental.example';
		const error = withoutRequestData(
			failed(
				{
					method: 'PUT',
					url: '/restapi/v1.0/account/~/extension/~',
					body: { contact: { email } },
				},
				400,
				{
					errorCode: 'CMN-406',
					message: `Duplicate value for parameter contact.email: ${email} found in request`,
				},
			),
			KEY,
		);
		expect(error.message).not.toContain('dana.whitfield');
		expect(error.message).toContain(
			'Duplicate value for parameter contact.email:',
		);
		expect(error.message).toContain('found in request');
	});

	it("treats an upload's file names and request.json values as sent", () => {
		const form = new FormData();
		form.append(
			'request.json',
			new Blob([JSON.stringify({ coverPageText: 'Lease for unit 4B' })], {
				type: 'application/json',
			}),
			'request.json',
		);
		form.append('attachment', new Blob(['%PDF-1.7']), 'lease-unit-4b.pdf');
		const error = withoutRequestData(
			failed(
				{
					method: 'POST',
					url: '/restapi/v1.0/account/~/extension/~/fax',
					body: form,
				},
				400,
				{
					errorCode: 'CMN-406',
					message:
						'Duplicate value for parameter attachment: lease-unit-4b.pdf found in request',
					errors: [
						{
							errorCode: 'CMN-406',
							message:
								'Duplicate value for parameter attachment: lease-unit-4b.pdf found in request',
							parameterName: 'attachment',
						},
						{
							errorCode: 'CMN-406',
							message:
								'Duplicate value for parameter coverPageText: Lease for unit 4B found in request',
							parameterName: 'coverPageText',
						},
					],
				},
			),
			KEY,
			RINGCENTRAL_API_BASE,
			// What operations.ts passes for the request.json part.
			['Lease for unit 4B'],
		);
		expect(error.message).not.toContain('lease-unit-4b.pdf');
		expect(error.message).not.toContain('Lease for unit 4B');
		expect(JSON.stringify(error.body)).not.toContain('Lease for unit 4B');
		expect(error.message).toMatch(
			/^RingCentral 400: CMN-406 Duplicate value for parameter attachment: .+ found in request; CMN-406 Duplicate value for parameter coverPageText: .+ found in request$/,
		);
	});
});

describe('429 retries (core would sleep any Retry-After in full)', () => {
	function limited(retryAfter?: number) {
		return new ApiError(
			{ method: 'GET', url: '/restapi/v1.0/account/~/extension/~/call-log' },
			{
				url: `${RINGCENTRAL_API_BASE}/restapi/v1.0/account/~/extension/~/call-log`,
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body: {
					errorCode: 'CMN-301',
					message: 'Request rate exceeded',
					errors: [{ errorCode: 'CMN-301', message: 'Request rate exceeded' }],
				},
			},
			'Too Many Requests',
			retryAfter === undefined ? undefined : { retryAfter },
		);
	}

	it('sends each request once through core', () => {
		expect(RINGCENTRAL_RATE_LIMIT_CONFIG.maxRetries).toBe(0);
	});

	it('waits the Retry-After, else the 60-second penalty interval, three times at most', () => {
		expect(ringCentralRetryWaitMs(limited(30_000), 1)).toBe(30_000);
		expect(ringCentralRetryWaitMs(limited(), 1)).toBe(60_000);
		expect(
			ringCentralRetryWaitMs(limited(10_000), 2, { waitedMs: 10_000 }),
		).toBe(10_000);
		expect(
			ringCentralRetryWaitMs(limited(10_000), 3, { waitedMs: 20_000 }),
		).toBe(10_000);
		expect(
			ringCentralRetryWaitMs(limited(10_000), 4, { waitedMs: 30_000 }),
		).toBeUndefined();
	});

	it('waits a minute in all, never more (a call must not look hung)', () => {
		expect(
			ringCentralRetryWaitMs(limited(), 2, { waitedMs: 60_000 }),
		).toBeUndefined();
		expect(
			ringCentralRetryWaitMs(limited(30_000), 2, { waitedMs: 30_000 }),
		).toBe(30_000);
		expect(
			ringCentralRetryWaitMs(limited(30_000), 3, { waitedMs: 60_000 }),
		).toBeUndefined();
		expect(RINGCENTRAL_MAX_TOTAL_WAIT_MS).toBe(60_000);
	});

	it('fails at once when Retry-After is past 60 seconds', () => {
		expect(ringCentralRetryWaitMs(limited(60_001), 1)).toBeUndefined();
		expect(ringCentralRetryWaitMs(limited(3_600_000), 1)).toBeUndefined();
	});

	function unavailable(method: 'GET' | 'POST', retryAfter?: number) {
		return new ApiError(
			{ method, url: '/restapi/v1.0/account/~/extension/~/call-log' },
			{
				url: `${RINGCENTRAL_API_BASE}/restapi/v1.0/account/~/extension/~/call-log`,
				ok: false,
				status: 503,
				statusText: 'Service Unavailable',
				body: {
					errorCode: 'CMN-201',
					message: 'Service Temporary Unavailable',
				},
			},
			'Service Unavailable',
			retryAfter === undefined ? undefined : { retryAfter },
		);
	}

	it('waits a 503 Retry-After on a call that may be sent again (errors guide)', () => {
		expect(
			ringCentralRetryWaitMs(unavailable('GET', 5_000), 1, { retryable: true }),
		).toBe(5_000);
		// Past the per-wait or total limit: the 503 reaches the caller with its retryAfter.
		expect(
			ringCentralRetryWaitMs(unavailable('GET', 90_000), 1, {
				retryable: true,
			}),
		).toBeUndefined();
		// No header: left to core's backoff for reads.
		expect(
			ringCentralRetryWaitMs(unavailable('GET'), 1, { retryable: true }),
		).toBeUndefined();
	});

	it('never retries a 503 on a call that must not be sent twice', () => {
		expect(
			ringCentralRetryWaitMs(unavailable('POST', 5_000), 1, {
				retryable: false,
			}),
		).toBeUndefined();
		expect(
			ringCentralRetryWaitMs(unavailable('POST', 5_000), 1),
		).toBeUndefined();
	});

	it('never retries another status, a 503 without the retryable flag included (a send may have gone out)', () => {
		for (const status of [404, 500, 503]) {
			const error = new ApiError(
				{ method: 'POST', url: '/restapi/v1.0/account/~/extension/~/sms' },
				{
					url: `${RINGCENTRAL_API_BASE}/restapi/v1.0/account/~/extension/~/sms`,
					ok: false,
					status,
					statusText: 'Server Error',
					body: {
						errorCode: 'CMN-201',
						message: 'Service Temporary Unavailable',
					},
				},
				'Server Error',
			);
			expect(ringCentralRetryWaitMs(error, 1)).toBeUndefined();
		}
	});
});
