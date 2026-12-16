import { ApiError } from 'corsair/http';
import { providerError } from './client';
import { createModMedOperation } from './endpoints';
import type { ModMedContext } from './index';
import type { Echo } from './privacy';
import { collectEcho, scrubText } from './privacy';

it.each(['acme.modmed.com', '!@#'])(
	'redacts the echoed credential %p in errors and text responses',
	(secret) => {
		const echoes: Echo[] = [];
		collectEcho(secret, {}, 'password', echoes);
		const message = `Rejected credential: ${secret}`;
		const expected = 'Rejected credential: [REDACTED]';
		const response = new Response(message, { status: 422 });
		const error = providerError('POST', '/records', response, message, echoes);

		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(422);
		expect(error.message).toContain(expected);
		expect(error.body).toEqual({ reasons: [expected] });
		expect(scrubText(message, echoes)).toBe(expected);
	},
);

it('preserves signed-link redaction when a punctuation secret overlaps the URL', () => {
	const echoes: Echo[] = [];
	collectEcho('-', {}, 'password', echoes);
	const message =
		'Rejected credential: - via https://files.example.test/item?x-amz-signature=opaqueSignature';
	const expected = 'Rejected credential: [REDACTED] via [REDACTED]';
	const response = new Response(message, { status: 422 });
	const error = providerError('POST', '/records', response, message, echoes);

	expect(error.message).toContain(expected);
	expect(error.body).toEqual({ reasons: [expected] });
	expect(scrubText(message, echoes)).toBe(expected);
});

it('redacts short and ordinary given and family names in FHIR errors', async () => {
	const ctx = {
		key: JSON.stringify([
			'sandbox',
			'demo-firm',
			'mock-api-key',
			'mock-bearer',
		]),
	} as ModMedContext;
	const message = 'Invalid patient name: Jo Ng Lee';
	const expected = 'Invalid patient name: [REDACTED] [REDACTED] [REDACTED]';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(message, { status: 422 }));

	await expect(
		createModMedOperation('patients.update')(ctx, {
			id: 'fixture-101',
			resource: {
				resourceType: 'Patient',
				name: [{ family: 'Ng', given: ['Jo', 'Lee'] }],
			},
		}),
	).rejects.toMatchObject({
		status: 422,
		message: expect.stringContaining(expected),
		body: { reasons: [expected] },
	});
});
