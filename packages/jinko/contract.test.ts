import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { jinkoEndpointMeta } from './endpoints/catalog';
import { JinkoManifestSchema, jinkoManifest } from './endpoints/manifest';
import {
	getJinkoInputSchema,
	getJinkoOutputSchema,
} from './endpoints/openapi-schema';
import type { JinkoContext, JinkoOperationId } from './index';
import { createJinkoOperation, jinko } from './index';
import type { Echo } from './privacy';
import { collectEcho, maskOutput, scrubText } from './privacy';
import fixtures from './wire-fixtures.json';

const key = 'mock-jinko-connection';
const ctx = { key: JSON.stringify(['production', key]) } as JinkoContext;

function response(body: unknown = null, status = 200) {
	return new Response(body === null ? null : JSON.stringify(body), { status });
}

it('has a fixture for every route and gates consequential bookings', () => {
	expect(
		JinkoManifestSchema.parse(jinkoManifest).operations.map((op) => op.id),
	).toEqual(fixtures.map((fixture) => fixture.id));
	expect(jinkoEndpointMeta['trips.checkout'].riskLevel).toBe('destructive');
	expect(jinkoEndpointMeta['bookings.commitFlightRefund'].riskLevel).toBe(
		'destructive',
	);
	expect(jinkoEndpointMeta['bookings.get'].riskLevel).toBe('read');
});

it.each(fixtures)(
	'$id sends the documented request',
	async ({ id, method, url, media, args, body, status, response: result }) => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response(result, status));
		const output = await createJinkoOperation(id as JinkoOperationId)(
			ctx,
			args as never,
		);
		expect(fetch).toHaveBeenCalledTimes(1);
		const [actual, init] = fetch.mock.calls[0] ?? [];
		expect(String(actual)).toBe(url);
		expect(init?.method).toBe(method);
		const headers = new Headers(init?.headers);
		expect(headers.get('X-API-Key')).toBe(`${key}`);
		if (media === 'application/json') {
			expect(headers.get('Content-Type')).toBe(media);
			expect(JSON.parse(String(init?.body))).toEqual(body);
		} else if (
			media === 'application/x-www-form-urlencoded' &&
			body &&
			typeof body === 'object'
		) {
			expect(headers.get('Content-Type')).toBe(media);
			expect(
				Object.fromEntries(new URLSearchParams(String(init?.body))),
			).toEqual(
				Object.fromEntries(
					Object.entries(body).map(([name, value]) => [name, String(value)]),
				),
			);
		} else if (media === 'text/plain') {
			expect(headers.get('Content-Type')).toBe(media);
			expect(init?.body).toBe(body);
		} else expect(init?.body).toBeUndefined();
		expect(getJinkoOutputSchema(id).safeParse(output).success).toBe(true);
	},
);

it('scrubs credential echoes and handles blank and punctuation-only values', () => {
	const echoes: Echo[] = [];
	for (const [name, value] of [
		['password', ''],
		['name', ''],
		['name', ' '],
		['password', '--..'],
	] as const) {
		collectEcho(value, {}, name, echoes);
	}
	expect(scrubText('Bad input: --..', echoes)).toBe('Bad input: [REDACTED]');
});

it('uses the option credential with a database until a key is stored', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'jinko', 'default');
		const corsair = createCorsair({
			plugins: [jinko({ key })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response({ status: 'ok' }))
			.mockResolvedValueOnce(response({ status: 'ok' }));
		await corsair.jinko.api.account.health({});
		await corsair.jinko.keys.issue_new_dek();
		await corsair.jinko.keys.set_api_key('stored-jinko-connection');
		await corsair.jinko.api.account.health({});
		expect(
			fetch.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('X-API-Key'),
			),
		).toEqual([key, 'stored-jinko-connection']);
	} finally {
		db.cleanup();
	}
});

it('routes the environment option to the sandbox API when none is stored', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'jinko', 'default');
		const corsair = createCorsair({
			plugins: [jinko({ key, environment: 'sandbox' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response({ status: 'ok' }));
		await corsair.jinko.api.account.health({});
		expect(new URL(String(fetch.mock.calls[0]?.[0])).hostname).toBe(
			'api.sandbox.gojinko.com',
		);
	} finally {
		db.cleanup();
	}
});

it('uses the option credential in a standalone client', async () => {
	const corsair = createCorsair({ plugins: [jinko({ key })] });
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response({ status: 'ok' }));
	await corsair.jinko.api.account.health({});
	expect(new Headers(fetch.mock.calls[0]?.[1]?.headers).get('X-API-Key')).toBe(
		key,
	);
});

it('masks numeric and punctuation-only credentials while retaining unrelated values', () => {
	const echoes: Echo[] = [];
	collectEcho(862451, {}, 'PIN', echoes);
	collectEcho('--..', {}, 'password', echoes);
	expect(
		scrubText('Invalid PIN 862451 and --.. with 130000 remaining', echoes),
	).toBe('Invalid PIN [REDACTED] and [REDACTED] with 130000 remaining');
	expect(maskOutput({ diagnostic: 862451, count: 130000 }, '862451')).toEqual({
		diagnostic: '[REDACTED]',
		count: 130000,
	});
	expect(scrubText('x'.repeat(80_000) + ' private@example.com', echoes)).toBe(
		'[REDACTED]',
	);
});

it('routes a stored sandbox key to the sandbox API', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'jinko', 'default');
		const corsair = createCorsair({
			plugins: [jinko({ key })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const token = 'jnk_sandbox_t_mock';
		await corsair.jinko.keys.issue_new_dek();
		await corsair.jinko.keys.set_api_key(`  ${token}  `);
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response({ status: 'ok' }));
		await corsair.jinko.api.account.health({});
		expect(new URL(String(fetch.mock.calls[0]?.[0])).hostname).toBe(
			'api.sandbox.gojinko.com',
		);
		expect(
			new Headers(fetch.mock.calls[0]?.[1]?.headers).get('X-API-Key'),
		).toBe(token);
	} finally {
		db.cleanup();
	}
});

it('keeps the hosted checkout link and removes direct payment credentials', async () => {
	const checkoutUrl = 'https://app.gojinko.com/checkout?t=hosted-test';
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response({
			quote_id: '201',
			quoted_cart_id: 201,
			checkout_url: checkoutUrl,
			session_id: 'mock-session',
			accepted_payment_types: [
				{
					type: 'card',
					authentication: 'customer_handoff',
					requires: { headers: [], fields: [] },
					submit_token: 'mock-card-submission-credential',
				},
			],
		}),
	);
	const result = await createJinkoOperation('trips.checkout')(ctx, {
		trip_id: 'trip_101',
	});
	expect(result).toEqual({
		quote_id: '201',
		quoted_cart_id: 201,
		checkout_url: checkoutUrl,
		accepted_payment_types: [
			{
				type: 'card',
				authentication: 'customer_handoff',
				requires: { headers: [], fields: [] },
			},
		],
	});
});

it('does not expose payment tokens in checkout diagnostics', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response(
			{
				message:
					'Payment refused with credential mock-card-submission-credential',
			},
			402,
		),
	);
	await expect(
		createJinkoOperation('trips.checkout')(ctx, { trip_id: 'trip_101' }),
	).rejects.toMatchObject({ status: 402, message: 'Jinko HTTP 402' });
});

it('returns only documented checkout recovery fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response(
			{
				code: 'MISSING_CUSTOMER_DETAILS',
				missing_fields: ['email', 'passport_country', 'private@example.com'],
				message: 'Payment detail mock-card-submission-credential',
			},
			422,
		),
	);
	await expect(
		createJinkoOperation('trips.checkout')(ctx, { trip_id: 'trip_101' }),
	).rejects.toMatchObject({
		status: 422,
		body: {
			code: 'MISSING_CUSTOMER_DETAILS',
			missing_fields: ['email', 'passport_country'],
		},
		message:
			'Jinko HTTP 422: MISSING_CUSTOMER_DETAILS: Required fields: email, passport_country',
	});
});

it.each([
	'bookings.commitFlightRefund',
	'bookings.commitHotelCancellation',
] as const)('%s accepts a refund amount copied from the preview', (id) => {
	const acknowledged = {
		value: 20500,
		currency: 'USD',
		decimal_places: 2,
		display: 'USD 205.00',
	};
	expect(
		getJinkoInputSchema(id).parse({ quote_id: 'svq_sample', acknowledged }),
	).toEqual({
		quote_id: 'svq_sample',
		acknowledged,
	});
});

it('redacts hotel search coordinates echoed in errors', () => {
	const echoes: Echo[] = [];
	collectEcho(48.8566, {}, 'latitude', echoes);
	collectEcho(-2.3522, {}, 'longitude', echoes);
	expect(scrubText('Coordinates 48.8566, -2.3522 are invalid', echoes)).toBe(
		'Coordinates [REDACTED], [REDACTED] are invalid',
	);
});

it('returns a safe quote drift recovery amount and handle', async () => {
	const fixture = fixtures.find(
		(item) => item.id === 'bookings.commitHotelCancellation',
	);
	if (!fixture) throw new Error('Missing hotel cancellation fixture');
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response(
			{
				code: 'quote_drift',
				requote: 'svq_updated_quote',
				current: {
					refund: {
						value: 20500,
						currency: 'USD',
						decimal_places: 2,
						password: 'mock-private',
					},
				},
			},
			409,
		),
	);
	await expect(
		createJinkoOperation('bookings.commitHotelCancellation')(
			ctx,
			fixture.args as never,
		),
	).rejects.toMatchObject({
		status: 409,
		body: {
			code: 'quote_drift',
			retry_quote_id: 'svq_updated_quote',
			current: { refund: { value: 20500, currency: 'USD', decimal_places: 2 } },
		},
	});
});

it('accepts documented mixed-case traveler values and returns safe document statuses', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response({
			trip_id: 'trip_101',
			travelers: [
				{
					identity_documents: {
						passport: {
							status: 'invalid',
							invalid_fields: ['passport_expiry'],
							number: 'mock-private-passport',
						},
						known_traveler_number: { status: 'absent' },
						redress_number: { status: 'absent' },
					},
				},
			],
		}),
	);
	const result = await createJinkoOperation('trips.update')(ctx, {
		trip_id: 'trip_101',
		upsert_travelers: {
			travelers: [
				{
					first_name: 'Sample',
					last_name: 'Traveler',
					date_of_birth: '1990-01-15',
					gender: 'male',
					traveler_type: 'Adult',
				},
			],
		},
	});
	expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toMatchObject({
		upsert_travelers: {
			travelers: [{ gender: 'male', traveler_type: 'Adult' }],
		},
	});
	expect(result.travelers?.[0]?.identity_documents?.passport).toEqual({
		status: 'invalid',
		invalid_fields: ['passport_expiry'],
	});
});

it('allows the full provider wait for best price guarantee polling', async () => {
	const fallback = fixtures.find(
		(item) => item.id === 'hotels.getPriceGuarantee',
	);
	if (!fallback) throw new Error('Missing guarantee fixture');
	const timeout = jest.spyOn(AbortSignal, 'timeout');
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(fallback.response));
	await createJinkoOperation('hotels.getPriceGuarantee')(ctx, {
		id: 'guarantee-101',
		wait_seconds: 20,
	});
	expect(timeout).toHaveBeenCalledWith(45_000);
});
