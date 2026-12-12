import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { eveniumEndpointMeta } from './endpoints/catalog';
import { EveniumManifestSchema, eveniumManifest } from './endpoints/manifest';
import { getEveniumOutputSchema } from './endpoints/openapi-schema';
import type { EveniumContext, EveniumOperationId } from './index';
import { createEveniumOperation, evenium } from './index';
import type { Echo } from './privacy';
import { collectEcho, maskOutput, scrubText } from './privacy';
import examples from './response-examples.json';
import fixtures from './wire-fixtures.json';

const key = 'mock-evenium-connection';
const ctx = {
	key: JSON.stringify(['https://evenium.com', key]),
} as EveniumContext;

function response(body: unknown = null, status = 200) {
	return new Response(body === null ? null : JSON.stringify(body), { status });
}

it('has a wire fixture for every operation and gates every delete', () => {
	expect(
		EveniumManifestSchema.parse(eveniumManifest).operations.map((op) => op.id),
	).toEqual(fixtures.map((fixture) => fixture.id));
	expect(
		eveniumManifest.operations
			.filter((op) => op.method === 'DELETE')
			.every(
				(op) =>
					String(eveniumEndpointMeta[op.id as EveniumOperationId].riskLevel) ===
					'destructive',
			),
	).toBe(true);
	expect(
		eveniumManifest.operations
			.filter((op) => op.method !== 'GET')
			.every(
				(op) =>
					String(eveniumEndpointMeta[op.id as EveniumOperationId].riskLevel) !==
					'read',
			),
	).toBe(true);
});

it.each(fixtures)(
	'$id sends the documented request',
	async ({ id, method, url, media, args, body, status, response: result }) => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response(result, status));
		const output = await createEveniumOperation(id as EveniumOperationId)(
			ctx,
			args as never,
		);
		expect(fetch).toHaveBeenCalledTimes(1);
		const [actual, init] = fetch.mock.calls[0] ?? [];
		expect(String(actual)).toBe(url);
		expect(init?.method).toBe(method);
		const headers = new Headers(init?.headers);
		expect(headers.get('X-Evenium-Token')).toBe(`${key}`);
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
		expect(getEveniumOutputSchema(id).safeParse(output).success).toBe(true);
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

it('uses the stored credential and uses the default option when storage is empty', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'evenium', 'default');
		const corsair = createCorsair({
			plugins: [evenium({ key })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response({ event: [] }))
			.mockResolvedValueOnce(response({ event: [] }));
		await corsair.evenium.api.events.list({});
		await corsair.evenium.keys.issue_new_dek();
		await corsair.evenium.keys.set_api_key('stored-evenium-connection');
		await corsair.evenium.api.events.list({});
		expect(
			fetch.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('X-Evenium-Token'),
			),
		).toEqual([`${key}`, 'stored-evenium-connection']);
	} finally {
		db.cleanup();
	}
});

it.each(examples)(
	'$id parses its documented success response',
	({ id, body }) => {
		expect(getEveniumOutputSchema(id).safeParse(body).success).toBe(true);
	},
);

it('uses the next offset from Evenium and preserves its paging values', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response({
				nbrResults: '100',
				maxResults: '100',
				firstResult: '0',
				first: '0',
				next: '100',
				more: 'true',
				contacts: [{ id: '147135' }],
			}),
		)
		.mockResolvedValueOnce(
			response({
				nbrResults: '1',
				maxResults: '100',
				firstResult: '100',
				more: false,
				contacts: [{ id: '147195' }],
			}),
		);
	const first = await createEveniumOperation('contacts.list')(ctx, {
		maxResults: 100,
		firstResult: 0,
	});
	expect(first).toMatchObject({ next: '100', contacts: [{ id: '147135' }] });
	await createEveniumOperation('contacts.list')(ctx, {
		maxResults: 100,
		firstResult: 100,
	});
	expect(fetch.mock.calls.map(([url]) => String(url))).toEqual([
		'https://evenium.com/api/1/contacts?maxResults=100&firstResult=0',
		'https://evenium.com/api/1/contacts?maxResults=100&firstResult=100',
	]);
});

it('invites an existing contact with exactly the documented nested body', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response({ contactId: 12563697 }));
	await createEveniumOperation('guests.create')(ctx, {
		eventId: 'ext:MD-1325239',
		guest: { contactId: 12563697, status: 'UNANSWERED' },
	});
	const [url, req] = fetch.mock.calls[0] ?? [];
	expect(String(url)).toBe(
		'https://evenium.com/api/1/events/ext%3AMD-1325239/guests',
	);
	expect(req?.method).toBe('POST');
	expect(JSON.parse(String(req?.body))).toEqual({
		contactId: 12563697,
		status: 'UNANSWERED',
	});
});

it('maps the documented 401 envelope without leaking the request credential', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response(
			{
				code: 'AUTHENTICATION_REQUIRED',
				message:
					'Authentification required - please login and provide a valid access token',
			},
			401,
		),
	);
	await expect(
		createEveniumOperation('events.list')(ctx, {}),
	).rejects.toMatchObject({
		status: 401,
		message:
			'Evenium HTTP 401: AUTHENTICATION_REQUIRED: Authentification required - please login and provide a valid access token',
		request: { method: 'GET', url: '/api/1/events' },
	});
});

it('deletes a contact at the documented route', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(null, 204));
	await expect(
		createEveniumOperation('contacts.delete')(ctx, { contactId: '147135' }),
	).resolves.toMatchObject({ success: true, status: 204 });
	expect(fetch).toHaveBeenCalledWith(
		'https://evenium.com/api/1/contacts/147135',
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it('uses the default organizer host option independently of the stored key and honors a named tenant origin', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'evenium', 'default');
		const corsair = createCorsair({
			plugins: [evenium({ key, apiOrigin: 'https://evenium.net' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response({ event: [] }))
			.mockResolvedValueOnce(response({ event: [] }));
		const defaults = corsair.withTenant('default').evenium;
		await defaults.keys.issue_new_dek();
		await defaults.keys.set_api_key('mock-default-api-key');
		await defaults.api.events.list({});
		const named = corsair.withTenant('paris').evenium;
		await named.keys.issue_new_dek();
		await named.keys.set_api_key('mock-paris-api-key');
		await named.keys.set_api_origin('https://evenium.com');
		await named.api.events.list({});
		expect(
			fetch.mock.calls.map(([url, req]) => [
				String(url),
				new Headers(req?.headers).get('x-evenium-token'),
			]),
		).toEqual([
			['https://evenium.net/api/1/events', 'mock-default-api-key'],
			['https://evenium.com/api/1/events', 'mock-paris-api-key'],
		]);
	} finally {
		db.cleanup();
	}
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

it.each([
	'2010-01-01Z',
	'2010-02-14+01:00',
	'2010-05-10-00:05',
	'2010-01-01T00:00:00Z',
])('sends the documented %s date filter unchanged', async (since) => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response({ contacts: [] }));
	await createEveniumOperation('contacts.list')(ctx, { since });
	expect(
		new URL(String(fetch.mock.calls[0]?.[0])).searchParams.get('since'),
	).toBe(since);
});

it.each([null, { ok: true, status: 200 }])(
	'rejects invalid hotel response %p',
	async (body) => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(response(body));
		await expect(
			createEveniumOperation('hotels.list')(ctx, { eventId: '12458' }),
		).rejects.toThrow('Evenium hotels.list response did not match');
	},
);

it('rejects a successful contact-create HTTP status without contact data', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response({ unexpected: true }));
	await expect(
		createEveniumOperation('contacts.create')(ctx, { firstName: 'Sam' }),
	).rejects.toThrow('Evenium contacts.create response did not match');
});

it('reports a failed provider response stream during a write', async () => {
	const stream = new ReadableStream({
		start(controller) {
			controller.error(new Error('stream interrupted'));
		},
	});
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(new Response(stream));
	await expect(
		createEveniumOperation('guests.update')(ctx, {
			eventId: '12458',
			contactId: '147135',
			firstName: 'Sam',
		}),
	).rejects.toThrow('Could not read Evenium guests.update response');
});
