import { ApiError } from 'corsair/http';
import { providerError } from './client';
import type { Echo } from './privacy';
import { collectEcho, scrubText } from './privacy';

it.each(['acme.jibble.io', 'workspace.prod.jibble.io', '!@#'])(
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
