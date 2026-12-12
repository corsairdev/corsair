import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { hailEndpointMeta } from './endpoints/catalog';
import { HailManifestSchema, hailManifest } from './endpoints/manifest';
import { getHailOutputSchema } from './endpoints/openapi-schema';
import type { HailContext, HailOperationId } from './index';
import { createHailOperation, hail } from './index';
import type { Echo } from './privacy';
import { collectEcho, maskOutput, scrubText } from './privacy';
import fixtures from './wire-fixtures.json';

const key = 'mock-hail-connection';
const ctx = { key } as HailContext;
function mockResponse(data: unknown, status = 200) {
	return new Response(data === null ? null : JSON.stringify(data), {
		status,
	});
}
function mockFetch() {
	return jest.spyOn(globalThis, 'fetch');
}

it('declares and tests every retained operation', () => {
	expect(
		HailManifestSchema.parse(hailManifest).operations.map((op) => op.id),
	).toEqual(fixtures.map((item) => item.id));
	expect(
		hailManifest.operations
			.filter((op) => op.method === 'DELETE')
			.every(
				(op) =>
					hailEndpointMeta[op.id as HailOperationId].riskLevel ===
					'destructive',
			),
	).toBe(true);
	expect(
		hailManifest.operations
			.filter((op) => op.method !== 'GET')
			.every(
				(op) =>
					String(hailEndpointMeta[op.id as HailOperationId].riskLevel) !==
					'read',
			),
	).toBe(true);
});

it.each(fixtures)(
	'$id matches the Hail contract',
	async ({ id, method, url, content, args, body, status, response }) => {
		const binary =
			id === 'calls.downloadRecording' ||
			id === 'emails.downloadRaw' ||
			id === 'emailAttachments.download' ||
			id === 'knowledgeDocuments.download';
		const fetch = mockFetch().mockResolvedValueOnce(
			binary
				? new Response('Invoice data', {
						status,
						headers: { 'Content-Type': 'text/plain' },
					})
				: mockResponse(response, status),
		);
		const end = createHailOperation(id as HailOperationId);
		const result = await end(ctx, args as never);
		expect(fetch).toHaveBeenCalledTimes(1);
		const [actualUrl, options] = fetch.mock.calls[0] ?? [];
		expect(actualUrl).toBe(url);
		expect(options?.method).toBe(method);
		const headers = new Headers(options?.headers);
		expect(headers.get('authorization')).toBe(`Bearer ${key}`);
		if (content === 'application/json') {
			expect(headers.get('content-type')).toBe(content);
			expect(JSON.parse(String(options?.body))).toEqual(body);
		} else if (content === 'multipart/form-data') {
			const form = options?.body as FormData;
			expect(form).toBeInstanceOf(FormData);
			const part = form.get('file') as File;
			expect(part.name).toBe('invoice.txt');
			expect(await part.text()).toBe('invoice\n');
		} else {
			expect(options?.body).toBeUndefined();
		}
		expect(getHailOutputSchema(id).safeParse(result).success).toBe(true);
	},
);

it('follows the next cursor from a Hail events page', async () => {
	const first = { items: [], next_cursor: 'dXNlci0y' };
	const fetch = mockFetch()
		.mockResolvedValueOnce(mockResponse(first))
		.mockResolvedValueOnce(mockResponse({ items: [], next_cursor: null }));
	const result = await createHailOperation('events.list')(ctx, { limit: 2 });
	expect(result).toEqual(first);
	await createHailOperation('events.list')(ctx, {
		cursor: first.next_cursor,
		limit: 2,
	});
	expect(fetch.mock.calls.map((call) => [call[0], call[1]?.method])).toEqual([
		['https://api.hail.so/v1/events?limit=2', 'GET'],
		['https://api.hail.so/v1/events?cursor=dXNlci0y&limit=2', 'GET'],
	]);
});

it('sends the SMS consent, exact JSON and caller idempotency header', async () => {
	const fetch = mockFetch().mockResolvedValueOnce(
		mockResponse({ status: 'sent' }),
	);
	await createHailOperation('sms.send')(ctx, {
		recipient_consent: true,
		to: '+14155550100',
		body: 'Your appointment is confirmed.',
		idempotency_key: 'appointment-confirmation-1',
	});
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe('https://api.hail.so/v1/sms');
	expect(init?.method).toBe('POST');
	expect(new Headers(init?.headers).get('idempotency-key')).toBe(
		'appointment-confirmation-1',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		recipient_consent: true,
		to: '+14155550100',
		body: 'Your appointment is confirmed.',
	});
});

it('deletes a contact through its documented path', async () => {
	const fetch = mockFetch().mockResolvedValueOnce(mockResponse(null, 204));
	await expect(
		createHailOperation('contacts.delete')(ctx, {
			contact_id: '31559560-5f99-404d-86c3-e66399e5d83f',
		}),
	).resolves.toMatchObject({ success: true, status: 204 });
	expect(fetch).toHaveBeenCalledWith(
		'https://api.hail.so/v1/contacts/31559560-5f99-404d-86c3-e66399e5d83f',
		expect.objectContaining({ method: 'DELETE' }),
	);
});

it('keeps the vendor validation message while dropping reflected credentials and input', async () => {
	mockFetch().mockResolvedValueOnce(
		mockResponse(
			{
				detail: [
					{
						loc: ['body', 'name'],
						msg: `Value error, Front desk cannot be saved with ${key}`,
						type: 'value_error',
					},
				],
			},
			422,
		),
	);
	await expect(
		createHailOperation('contacts.create')(ctx, {
			name: 'Front desk',
			phone_e164: '+14155550100',
		}),
	).rejects.toMatchObject({
		status: 422,
		message:
			'Hail HTTP 422: body.name: Value error, [REDACTED] cannot be saved with [REDACTED]',
		request: { method: 'POST', url: '/v1/contacts' },
	});
});

it('refuses an unknown nested write property before fetching', async () => {
	await expect(
		createHailOperation('agents.create')(ctx, {
			name: 'Front desk',
			system_prompt: 'Confirm appointments',
			voice_config: { undocumented: true },
		} as never),
	).rejects.toThrow(
		/voice_config.*unrecognized input fields|voice_config.*Invalid input/i,
	);
});

it('safely handles empty and punctuation-only values and protects recognized vendor URLs', () => {
	const echoes: Echo[] = [];
	for (const [name, value] of [
		['password', ''],
		['name', ''],
		['name', ' '],
		['password', '--..'],
		['api_key', 'hail.so'],
	] as const)
		collectEcho(value, {}, name, echoes);
	expect(scrubText('Contact support@hail.so or retry with --..', echoes)).toBe(
		'Contact support@[REDACTED] or retry with [REDACTED]',
	);
	expect(scrubText('Contact support@hail.so for help.', [])).toBe(
		'Contact support@hail.so for help.',
	);
});

it('uses the stored key first and falls back to the default option with a database', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'hail', 'default');
		const corsair = createCorsair({
			plugins: [hail({ key })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const fetch = mockFetch()
			.mockResolvedValueOnce(
				mockResponse({
					auth_kind: 'apikey',
					organization_id: '31559560-5f99-404d-86c3-e66399e5d83f',
				}),
			)
			.mockResolvedValueOnce(
				mockResponse({
					auth_kind: 'apikey',
					organization_id: '31559560-5f99-404d-86c3-e66399e5d83f',
				}),
			);
		await corsair.hail.api.account.get({});
		await corsair.hail.keys.issue_new_dek();
		await corsair.hail.keys.set_api_key('stored-hail-connection');
		await corsair.hail.api.account.get({});
		expect(
			fetch.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('authorization'),
			),
		).toEqual([`Bearer ${key}`, 'Bearer stored-hail-connection']);
	} finally {
		await db.cleanup();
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

it('allows the SIP verification call to finish while keeping the standard timeout elsewhere', async () => {
	const deadline = jest.spyOn(AbortSignal, 'timeout');
	try {
		mockFetch()
			.mockResolvedValueOnce(mockResponse({ state: 'active' }))
			.mockResolvedValueOnce(mockResponse({ items: [], next_cursor: null }));
		await expect(
			createHailOperation('sipConnections.verifyNumber')(ctx, {
				connection_id: '31559560-5f99-404d-86c3-e66399e5d83f',
				number_id: '31559560-5f99-404d-86c3-e66399e5d83f',
			}),
		).resolves.toEqual({ state: 'active' });
		await createHailOperation('events.list')(ctx, {});
		expect(deadline.mock.calls).toEqual([[150_000], [20_000]]);
	} finally {
		deadline.mockRestore();
	}
});
