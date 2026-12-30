// Google Health API webhooks (https://developers.google.com/health/notifications):
// the Authorization secret, the Tink ECDSA P-256 signature of the raw body,
// the endpoint verification handshake, Hub retries and tenant routing by
// healthUserId. Google publishes no signed sample, so the signature tests
// sign with a P-256 key made here, packed the way Google's keyset packs its
// own (Tink EcdsaPublicKey: params 08 03 10 02 18 02, then x and y), and the
// real keyset is parsed to prove the reader takes Google's format.
import { generateKeyPairSync, sign } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import googleKeyset from './__fixtures__/webhooks-public-keyset.json';
import { fitbit } from './index';
import {
	FITBIT_WEBHOOK_KEYSET_URL,
	fitbitKeysFromKeyset,
	fitbitWebhooksNested,
	matchFitbitTenantWebhook,
	resetFitbitKeysetCache,
	verifyFitbitSignature,
} from './webhooks';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const SECRET = 'Bearer R4nd0m5tr1ng123';
const KEY_ID = 1234567890;
const { privateKey, publicKey } = generateKeyPairSync('ec', {
	namedCurve: 'P-256',
});

/** Length-delimited protobuf field. */
function field(tag: number, bytes: Buffer): Buffer {
	return Buffer.concat([Buffer.from([(tag << 3) | 2, bytes.length]), bytes]);
}

/** Our public key as a Tink JSON keyset entry, x and y with the leading zero Google's carry. */
function keyset(prefix: 'TINK' | 'LEGACY' = 'TINK') {
	const jwk = publicKey.export({ format: 'jwk' }) as { x: string; y: string };
	const point = (value: string) =>
		Buffer.concat([Buffer.from([0]), Buffer.from(value, 'base64url')]);
	const value = Buffer.concat([
		field(2, Buffer.from([0x08, 0x03, 0x10, 0x02, 0x18, 0x02])),
		field(3, point(jwk.x)),
		field(4, point(jwk.y)),
	]).toString('base64');
	return {
		primaryKeyId: KEY_ID,
		key: [
			{
				keyData: {
					typeUrl: 'type.googleapis.com/google.crypto.tink.EcdsaPublicKey',
					value,
					keyMaterialType: 'ASYMMETRIC_PUBLIC',
				},
				status: 'ENABLED',
				keyId: KEY_ID,
				outputPrefixType: prefix,
			},
		],
	};
}

function signature(body: string, prefix: 'TINK' | 'LEGACY' = 'TINK'): string {
	const head = Buffer.alloc(5);
	head[0] = prefix === 'TINK' ? 0x01 : 0x00;
	head.writeUInt32BE(KEY_ID, 1);
	const data =
		prefix === 'TINK'
			? Buffer.from(body)
			: Buffer.concat([Buffer.from(body), Buffer.from([0])]);
	const der = sign('sha256', data, { key: privateKey, dsaEncoding: 'der' });
	return Buffer.concat([head, der]).toString('base64');
}

/** The documented upsert notification (notifications#upsert-time-series-data). */
function batch(...users: string[]): string {
	return JSON.stringify(
		users.map((healthUserId) => ({
			data: {
				version: '1',
				clientProvidedSubscriptionName: 'subscription-name',
				healthUserId,
				operation: 'UPSERT',
				dataType: 'steps',
				intervals: [
					{
						physicalTimeInterval: {
							startTime: '2026-03-08T01:29:00Z',
							endTime: '2026-03-08T01:34:00Z',
						},
						civilIso8601TimeInterval: {
							startTime: '2026-03-07T17:29:00',
							endTime: '2026-03-07T17:34:00',
						},
					},
				],
			},
		})),
	);
}

function headers(body: string, authorization = SECRET) {
	return {
		'content-type': 'application/json',
		authorization,
		'google-health-api-signature': signature(body),
		'user-agent': 'Google-Health-API-Webhooks',
	};
}

/** Answers the keyset fetch (once per queued answer) on top of the reject-by-default fetch. */
function serveKeyset(set: unknown = keyset()) {
	const urls: string[] = [];
	jest.mocked(globalThis.fetch).mockImplementationOnce(async (input) => {
		urls.push(String(input));
		return new Response(JSON.stringify(set), { status: 200 });
	});
	return urls;
}

beforeEach(() => resetFitbitKeysetCache());

describe('signature', () => {
	it("reads every key of Google's published keyset", () => {
		const keys = fitbitKeysFromKeyset(googleKeyset);
		expect(keys).toHaveLength(googleKeyset.key.length);
		expect(keys.every((key) => key.prefix === 'TINK')).toBe(true);
		expect(keys.map((key) => key.keyId)).toContain(googleKeyset.primaryKeyId);
	});

	it('verifies a TINK and a LEGACY signature and refuses a changed body', () => {
		const body = batch('health-user-id');
		const tink = fitbitKeysFromKeyset(keyset('TINK'));
		expect(verifyFitbitSignature(body, signature(body), tink)).toBe(true);
		expect(verifyFitbitSignature(`${body} `, signature(body), tink)).toBe(
			false,
		);
		const legacy = fitbitKeysFromKeyset(keyset('LEGACY'));
		expect(verifyFitbitSignature(body, signature(body, 'LEGACY'), legacy)).toBe(
			true,
		);
		expect(verifyFitbitSignature(body, signature(body, 'TINK'), legacy)).toBe(
			false,
		);
		// A signature from a key Google's keyset doesn't hold.
		expect(
			verifyFitbitSignature(
				body,
				signature(body),
				fitbitKeysFromKeyset(googleKeyset),
			),
		).toBe(false);
	});
});

describe('processWebhook', () => {
	const corsair = () =>
		createCorsair({
			plugins: [
				fitbit({ webhookSecret: SECRET, healthUserId: 'health-user-id' }),
			],
		});

	it('accepts a signed notification batch with the secret', async () => {
		const body = batch('health-user-id');
		const urls = serveKeyset();
		await expect(
			processWebhook(corsair(), headers(body), body),
		).resolves.toMatchObject({
			plugin: 'fitbit',
			action: 'notifications.received',
			response: { success: true },
		});
		expect(urls).toEqual([FITBIT_WEBHOOK_KEYSET_URL]);
	});

	it('hands the parsed notifications to the handler result', async () => {
		const body = batch('health-user-id');
		serveKeyset();
		const result = await fitbitWebhooksNested.notifications.received.handler(
			{
				key: SECRET,
				options: {},
				keys: { get_health_user_id: async () => 'health-user-id' },
			} as never,
			{
				headers: headers(body),
				body: JSON.parse(body),
				rawBody: body,
				payload: JSON.parse(body),
			} as never,
		);
		expect(result).toMatchObject({
			success: true,
			data: [
				{
					data: {
						healthUserId: 'health-user-id',
						dataType: 'steps',
						operation: 'UPSERT',
					},
				},
			],
		});
	});

	it('refuses a wrong Authorization, a missing signature and a bad signature', async () => {
		const body = batch('health-user-id');
		await expect(
			processWebhook(corsair(), headers(body, 'Bearer someone-else'), body),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		const { 'google-health-api-signature': _dropped, ...unsigned } =
			headers(body);
		await expect(
			processWebhook(corsair(), unsigned, body),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		serveKeyset();
		await expect(
			processWebhook(
				corsair(),
				{
					...headers(body),
					'google-health-api-signature': signature(batch('other')),
				},
				body,
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	});

	it("answers 503 when Google's keyset can't be fetched, so Google retries (Y96)", async () => {
		const body = batch('health-user-id');
		jest
			.mocked(globalThis.fetch)
			.mockImplementationOnce(
				async () => new Response('unavailable', { status: 503 }),
			);
		await expect(
			processWebhook(corsair(), headers(body), body),
		).resolves.toMatchObject({
			response: {
				success: false,
				statusCode: 503,
				error:
					"Google Health's signing keyset could not be fetched; retry later",
			},
		});
		jest.mocked(globalThis.fetch).mockImplementationOnce(async () => {
			throw new TypeError('fetch failed');
		});
		await expect(
			processWebhook(corsair(), headers(body), body),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 503 },
		});
		// A signature that is actually bad still gets 401: Google drops that batch.
		serveKeyset();
		await expect(
			processWebhook(
				corsair(),
				{
					...headers(body),
					'google-health-api-signature': signature(batch('other')),
				},
				body,
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	});

	it('answers the endpoint handshake: 200 with the secret, 401 without', async () => {
		const body = JSON.stringify({ type: 'verification' });
		const base = {
			'content-type': 'application/json',
			'user-agent': 'Google-Health-API-Webhooks',
		};
		await expect(
			processWebhook(corsair(), { ...base, authorization: SECRET }, body),
		).resolves.toMatchObject({
			plugin: 'fitbit',
			action: 'endpoint.verification',
			response: { success: true },
		});
		await expect(processWebhook(corsair(), base, body)).resolves.toMatchObject({
			action: 'endpoint.verification',
			response: { success: false, statusCode: 401 },
		});
	});

	it('routes a Hub retry that carries no Authorization or signature (X49, rule 21)', async () => {
		const body = batch('health-user-id');
		const HUB_UNSTORED_HEADER =
			/authorization|cookie|signature|secret|token|key/i;
		const kept = Object.fromEntries(
			Object.entries(headers(body)).filter(
				([name]) => !HUB_UNSTORED_HEADER.test(name),
			),
		);
		expect(Object.keys(kept)).toEqual(['content-type', 'user-agent']);
		await expect(
			processWebhook(
				createCorsair({ plugins: [fitbit()] }),
				kept,
				body,
				undefined,
				{
					plugin: 'fitbit',
					hubVerified: true,
				},
			),
		).resolves.toMatchObject({
			plugin: 'fitbit',
			action: 'notifications.received',
			response: { success: true },
		});
	});
});

describe('tenants', () => {
	const KEK = '0123456789abcdef0123456789abcdef';
	const USERS = {
		harbor: '111111256096816351',
		northside: '222222256096816352',
	} as const;
	let seen: string[] = [];
	let delivered: { tenant: string; users: string[] }[] = [];
	const webhookHooks = {
		notifications: {
			received: {
				after: async (
					ctx: { tenantId?: string },
					result?: { data?: { data: { healthUserId: string } }[] },
				) => {
					seen.push(ctx.tenantId ?? 'default');
					delivered.push({
						tenant: ctx.tenantId ?? 'default',
						users: (result?.data ?? []).map((item) => item.data.healthUserId),
					});
				},
			},
		},
	};

	async function twoTenants() {
		const testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'fitbit', 'harbor');
		const now = new Date();
		await testDb.db
			.insertInto('corsair_accounts')
			.values({
				id: 'fitbit-account-northside',
				created_at: now,
				updated_at: now,
				tenant_id: 'northside',
				integration_id: 'fitbit-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [
				fitbit({
					webhookSecret: 'Bearer default-tenant-only',
					webhookHooks,
				} as never),
			],
			database: testDb.db,
			kek: KEK,
			multiTenancy: true,
		});
		await corsair.keys.fitbit.issue_new_dek();
		await corsair.keys.fitbit.set_webhook_secret(SECRET);
		for (const [tenantId, user] of Object.entries(USERS)) {
			const keys = corsair.withTenant(tenantId).fitbit.keys;
			await keys.issue_new_dek();
			await keys.set_health_user_id(user);
		}
		return { corsair, testDb };
	}

	beforeEach(() => {
		seen = [];
		delivered = [];
	});

	it("routes each user's notification to the tenant that stored its healthUserId (Y53)", async () => {
		const { corsair, testDb } = await twoTenants();
		try {
			for (const [tenantId, user] of Object.entries(USERS)) {
				const body = batch(user);
				serveKeyset();
				await expect(
					processWebhook(corsair, headers(body), body),
				).resolves.toMatchObject({
					plugin: 'fitbit',
					response: { success: true },
				});
				expect(seen.at(-1)).toBe(tenantId);
				resetFitbitKeysetCache();
			}
		} finally {
			testDb.cleanup();
		}
	});

	it("refuses a named tenant's delivery that carries the default tenant's option secret", async () => {
		const { corsair, testDb } = await twoTenants();
		try {
			const body = batch(USERS.northside);
			await expect(
				processWebhook(
					corsair,
					headers(body, 'Bearer default-tenant-only'),
					body,
				),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
			expect(seen).toEqual([]);
		} finally {
			testDb.cleanup();
		}
	});

	it("never hands a tenant another tenant's users from a mixed batch (X30, X55, Y96)", async () => {
		const { corsair, testDb } = await twoTenants();
		try {
			const body = batch(USERS.harbor, USERS.northside, USERS.harbor);
			// A per-tenant subscriber (?tenantId=harbor) keeps only harbor's user.
			serveKeyset();
			await expect(
				processWebhook(corsair, headers(body), body, { tenantId: 'harbor' }),
			).resolves.toMatchObject({
				response: { success: true, kept: '2', dropped: '1' },
			});
			// The app-wide subscriber (the default tenant's secret): no single tenant, and the
			// default tenant stored no user, so nothing is kept.
			resetFitbitKeysetCache();
			serveKeyset();
			await expect(
				processWebhook(
					corsair,
					headers(body, 'Bearer default-tenant-only'),
					body,
				),
			).resolves.toMatchObject({
				response: { success: true, kept: '0', dropped: '3' },
			});
			expect(delivered).toEqual([
				{ tenant: 'harbor', users: [USERS.harbor, USERS.harbor] },
				{ tenant: 'default', users: [] },
			]);
			expect(delivered.flatMap((entry) => entry.users)).not.toContain(
				USERS.northside,
			);
		} finally {
			testDb.cleanup();
		}
	});

	it('gives a batch that names two users no single tenant', () => {
		const body = batch(USERS.harbor, USERS.northside);
		expect(
			matchFitbitTenantWebhook({ headers: {}, body: JSON.parse(body) }),
		).toBeNull();
		expect(
			matchFitbitTenantWebhook({
				headers: {},
				body: JSON.parse(batch(USERS.harbor, USERS.harbor)),
			}),
		).toEqual({ linkType: 'health_user_id', externalId: USERS.harbor });
	});
});
