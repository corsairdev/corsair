import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { withoutRequestData } from './client';
import { podium } from './index';

const scopeA = '11111111-1111-4111-8111-111111111111';
const scopeB = '22222222-2222-4222-8222-222222222222';
const KEK = Buffer.alloc(32, 29).toString('base64');

function event(scope: string) {
	return JSON.stringify(
		{
			data: { location: { uid: scope }, body: 'Hello' },
			metadata: { event_type: 'message.received', version: '2021.04.01' },
		},
		null,
		1,
	);
}

function signed(raw: string, secret: string, timestamp = String(Date.now())) {
	return {
		'Content-Type': 'application/json',
		'Podium-Timestamp': timestamp,
		'Podium-Signature': createHmac('sha256', secret)
			.update(timestamp + '.' + raw)
			.digest('hex'),
	};
}

afterEach(() => jest.restoreAllMocks());

it('routes direct deliveries to two named tenants and rejects the other tenant’s secret', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'podium', 'harbor');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'podium-account-northside',
				tenant_id: 'northside',
				integration_id: 'podium-integration',
				config: {},
				created_at: now,
				updated_at: now,
			} as never)
			.execute();
		const seen: string[] = [];
		const corsair = createCorsair({
			plugins: [
				podium({
					webhookHooks: {
						messages: {
							delivery: {
								after: async (ctx) => {
									seen.push(ctx.tenantId ?? 'default');
								},
							},
						},
					},
				}),
			],
			database: db.db,
			kek: KEK,
			multiTenancy: true,
		});
		await corsair.keys.podium.issue_new_dek();
		for (const [tenant, scope, secret] of [
			['harbor', scopeA, 'harbor signing secret'],
			['northside', scopeB, 'northside signing secret'],
		] as const) {
			const keys = corsair.withTenant(tenant).podium.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_scope_uid(scope);
			await keys.set_webhook_secret(secret);
			const raw = event(scope);
			await expect(
				processWebhook(corsair, signed(raw, secret), raw),
			).resolves.toMatchObject({
				plugin: 'podium',
				response: { success: true },
			});
			expect(seen.at(-1)).toBe(tenant);
		}
		const raw = event(scopeB);
		for (const headers of [
			signed(raw, 'harbor signing secret'),
			signed(raw, 'northside signing secret', String(Date.now() - 301_000)),
			signed(raw.trimStart() + ' ', 'northside signing secret'),
		]) {
			await expect(
				processWebhook(corsair, headers, raw),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
		}
		expect(seen).toEqual(['harbor', 'northside']);
		const app = corsair.keys.podium;
		await app.set_client_id('unit-client');
		await app.set_client_secret('unit-secret');
		const account = corsair.withTenant('harbor').podium;
		await account.keys.set_access_token('unit-expired');
		await account.keys.set_refresh_token('unit-refresh');
		await account.keys.set_expires_at(new Date(0).toISOString());
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ access_token: 'unit-fresh', expires_in: 36_000 }),
			)
			.mockResolvedValueOnce(Response.json({ data: [] }));
		await expect(account.api.locations.list({})).resolves.toEqual({ data: [] });
		expect(String(mock.mock.calls[0]?.[0])).toBe(
			'https://api.podium.com/oauth/token',
		);
		expect(
			new Headers(mock.mock.calls[0]?.[1]?.headers).get('content-type'),
		).toBe('application/json');
		expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body))).toEqual({
			client_id: 'unit-client',
			client_secret: 'unit-secret',
			grant_type: 'refresh_token',
			refresh_token: 'unit-refresh',
		});
		expect(
			new Headers(mock.mock.calls[1]?.[1]?.headers).get('authorization'),
		).toBe('Bearer unit-fresh');
		expect(await account.keys.get_access_token()).toBe('unit-fresh');
	} finally {
		db.cleanup();
	}
});

it('accepts a Hub-verified replay and masks nested credentials', async () => {
	const delivered: unknown[] = [];
	const corsair = createCorsair({
		plugins: [
			podium({
				webhookHooks: {
					invoices: {
						changed: {
							after: async (_ctx, response) => {
								delivered.push(response.data);
							},
						},
					},
				},
			}),
		],
	});
	const raw = JSON.stringify({
		data: { locationUid: scopeA, headers: { authorization: 'hidden' } },
		metadata: { event_type: 'invoice.created', version: '2021.04.01' },
	});
	const result = await processWebhook(
		corsair,
		{ 'content-type': 'application/json' },
		raw,
		undefined,
		{ plugin: 'podium', hubVerified: true },
	);
	expect(result).toMatchObject({
		plugin: 'podium',
		response: {
			success: true,
		},
	});
	expect(delivered).toMatchObject([
		{ data: { locationUid: scopeA, headers: {} } },
	]);
	expect(JSON.stringify(delivered)).not.toContain('hidden');
});

it('preserves an error reason when a credential-named and ordinary input are empty', () => {
	const error = new ApiError(
		{
			method: 'POST',
			url: '/v4/messages',
			body: { secret: '', body: '' },
		},
		{
			url: 'https://api.podium.com/v4/messages',
			ok: false,
			status: 422,
			statusText: 'Unprocessable Entity',
			body: { message: 'Missing input: body, secret.' },
		},
		'request failed',
	);
	expect(
		withoutRequestData(error, 'unit-access', 'https://api.podium.com').message,
	).toBe('Podium 422: Missing input: body, secret.');
});

it('masks an unexpected successful write body and sends the operation only once', async () => {
	const corsair = createCorsair({ plugins: [podium({ key: 'unit-access' })] });
	const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			delivered: true,
			unexpected: {
				clientSecret: 'hidden',
				url: 'https://example.test/file?sig=hidden',
			},
		}),
	);
	await expect(
		corsair.podium.api.contacts.update({
			identifier: scopeA,
			name: 'Taylor Example',
		}),
	).resolves.toEqual({ delivered: true, unexpected: { url: '[REDACTED]' } });
	expect(mock).toHaveBeenCalledTimes(1);
});

it('preserves the contact array and documented list cursors', async () => {
	const corsair = createCorsair({ plugins: [podium({ key: 'unit-access' })] });
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: [{ uid: scopeA, name: 'Taylor Example' }],
			metadata: {
				nextCursor: 'page-two',
				previousCursor: null,
				version: '2021.04.01',
			},
		}),
	);
	await expect(corsair.podium.api.contacts.list({ limit: 1 })).resolves.toEqual(
		{
			data: [{ uid: scopeA, name: 'Taylor Example' }],
			metadata: {
				nextCursor: 'page-two',
				previousCursor: null,
				version: '2021.04.01',
			},
		},
	);
});

it('sends nested multipart fields using the provider’s documented bracket names', async () => {
	const corsair = createCorsair({ plugins: [podium({ key: 'unit-access' })] });
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: {} }));
	await corsair.podium.api.messages.sendWithAttachment({
		data: {
			locationUid: scopeA,
			body: 'Unit reminder',
			channel: { type: 'email', identifier: 'person@example.com' },
		},
		attachment: {
			base64: 'SGVsbG8=',
			contentType: 'text/plain',
			filename: 'notes.txt',
		},
	});
	const form = mock.mock.calls[0]?.[1]?.body;
	expect(form).toBeInstanceOf(FormData);
	if (!(form instanceof FormData))
		throw new Error('Expected multipart request');
	expect(form.get('data[channel][identifier]')).toBe('person@example.com');
	expect(form.get('data[channel][type]')).toBe('email');
	expect(form.get('data[locationUid]')).toBe(scopeA);
	expect(form.get('attachment')).toMatchObject({ name: 'notes.txt', size: 5 });
});

it('does not expose a rejected direct event to caller hooks', async () => {
	const unexpectedBefore = jest.fn();
	const after = jest.fn();
	const webhookHooks = {
		messages: {
			delivery: {
				before: unexpectedBefore,
				after: async () => {
					after();
				},
			},
		},
	};
	const corsair = createCorsair({
		plugins: [
			podium({
				webhookScopeUid: scopeA,
				webhookSecret: 'fixture-secret',
				webhookHooks,
			}),
		],
	});
	const raw = event(scopeA);
	await expect(
		processWebhook(corsair, signed(raw, 'incorrect'), raw),
	).resolves.toMatchObject({
		response: { success: false, statusCode: 401 },
	});
	expect(unexpectedBefore).not.toHaveBeenCalled();
	expect(after).not.toHaveBeenCalled();
	await expect(
		processWebhook(corsair, signed(raw, 'fixture-secret'), raw),
	).resolves.toMatchObject({
		response: { success: true },
	});
	expect(after).toHaveBeenCalledTimes(1);
});

it('uses the inline token for an empty default account and prefers stored OAuth', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'podium', 'default');
		const corsair = createCorsair({
			plugins: [
				podium({ key: 'mock-inline', baseUrl: 'https://override.example.com' }),
			],
			database: db.db,
			kek: Buffer.alloc(32, 51).toString('base64'),
		});
		const app = corsair.keys.podium;
		await app.issue_new_dek();
		await app.set_client_id('mock-app');
		await app.set_client_secret('mock-secret');
		const account = corsair.podium;
		await account.keys.issue_new_dek();
		expect(await account.keys.get_access_token()).toBeNull();
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json({ data: [] }));

		await expect(account.api.locations.list({})).resolves.toEqual({ data: [] });
		await account.keys.set_access_token('mock-stored');
		await account.keys.set_expires_at(
			String(Math.floor(Date.now() / 1000) + 3600),
		);
		await expect(account.api.locations.list({})).resolves.toEqual({ data: [] });
		expect(
			mock.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('authorization'),
			),
		).toEqual(['Bearer mock-inline', 'Bearer mock-stored']);
		expect(
			mock.mock.calls
				.map(([url]) => new URL(String(url)))
				.map((url) => url.origin),
		).toEqual(['https://override.example.com', 'https://override.example.com']);
	} finally {
		db.cleanup();
	}
});

it('uses the inline webhook secret for a stored default scope until a secret is stored', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'podium', 'default');
		const corsair = createCorsair({
			plugins: [
				podium({ webhookScopeUid: scopeA, webhookSecret: 'mock-inline' }),
			],
			database: db.db,
			kek: Buffer.alloc(32, 52).toString('base64'),
		});
		await corsair.keys.podium.issue_new_dek();
		const keys = corsair.podium.keys;
		await keys.issue_new_dek();
		await keys.set_webhook_scope_uid(scopeA);
		expect(await keys.get_webhook_secret()).toBeNull();
		const raw = event(scopeA);
		const deliver = (secret: string) =>
			processWebhook(corsair, signed(raw, secret), raw);
		await expect(deliver('mock-inline')).resolves.toMatchObject({
			plugin: 'podium',
			response: { success: true },
		});
		await keys.set_webhook_secret('mock-stored');
		await expect(deliver('mock-inline')).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		await keys.set_webhook_scope_uid(null);
		expect(await keys.get_webhook_scope_uid()).toBeNull();
		await expect(deliver('mock-stored')).resolves.toMatchObject({
			response: { success: true },
		});
	} finally {
		db.cleanup();
	}
});

it('uses bracketed repeated location keys for review site summaries', async () => {
	const corsair = createCorsair({ plugins: [podium({ key: 'mock-access' })] });
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [] }));
	await corsair.podium.api.reviewSiteSummaries.list({
		locationUids: [scopeA, scopeB],
	});
	const url = new URL(String(mock.mock.calls[0]?.[0]));
	expect(url.searchParams.getAll('locationUids[]')).toEqual([scopeA, scopeB]);
	expect(url.searchParams.has('locationUids')).toBe(false);
});
