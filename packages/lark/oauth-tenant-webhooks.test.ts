import { createCipheriv, createHash } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { lark, matchLarkTenant } from './index';

// Two people sign in through the same Lark app (oauth_2), so every event
// carries the same `header.app_id`. Each account stores its user's `open_id`
// (read at sign-in); a calendar watch's event names its users in
// `user_id_list`, and only the tenant whose user it names gets it (Y96, Y104,
// X30, X55). The integration holds the app's Verification Token.

const KEK = '0123456789abcdef0123456789abcdef';
const APP_ID = 'cli_a5f0c2e9d4b81013';
const TOKEN = 'vt-corsair-app-7c41e0b2d9a3f658';
const ENCRYPT_KEY = 'ek-corsair-app-0b9d4e6a2c71f385';

const USERS = {
	ada: 'ou_84aad35d084aa403a838cf73ee18467',
	grace: 'ou_7d8a6e6df7621556ce0d21922b676706',
} as const;

type User = keyof typeof USERS;

function idOf(openId: string) {
	return {
		union_id: 'on_8ed6aa67826108097d9ee143816345',
		user_id: 'e33ggbyz',
		open_id: openId,
	};
}

/** calendar.calendar.event.changed_v4 (its documented example) for these users. */
function eventChangedFor(openIds: string[], token = TOKEN) {
	return {
		schema: '2.0',
		header: {
			event_id: `5e3702a84e847582be8db7fb73283c02-${openIds.length}`,
			event_type: 'calendar.calendar.event.changed_v4',
			create_time: '1733803200000',
			token,
			app_id: APP_ID,
			tenant_key: '736588c9260f175e',
		},
		event: {
			calendar_id: 'larksuite.com_xxxxxxxxxx@group.calendar.larksuite.com',
			user_id_list: openIds.map(idOf),
			calendar_event_id: 'efa67a98-06a8-4df5-8559-746c8f4477ef_0',
			change_type: 'create',
		},
	};
}

/** im.chat.disbanded_v1: an app-level event that names no user list. */
function appEvent() {
	return {
		schema: '2.0',
		header: {
			event_id: 'f8a7cd2e9b2c4e8d8e7f5d1a3c9b0a11',
			event_type: 'im.chat.disbanded_v1',
			create_time: '1733803200000',
			token: TOKEN,
			app_id: APP_ID,
			tenant_key: '736588c9260f175e',
		},
		event: {
			chat_id: 'oc_413871d3a0ef3d6c7f9a3b6c5e0f5c6a',
			operator_id: idOf(USERS.ada),
			external: false,
			operator_tenant_key: '736588c9260f175e',
		},
	};
}

/** The body Lark sends with an Encrypt Key set, and its signature headers. */
function encrypted(event: Record<string, unknown>) {
	const iv = Buffer.alloc(16, 7);
	const key = createHash('sha256').update(ENCRYPT_KEY).digest();
	const cipher = createCipheriv('aes-256-cbc', key, iv);
	const sealed = Buffer.concat([
		iv,
		cipher.update(JSON.stringify(event), 'utf8'),
		cipher.final(),
	]).toString('base64');
	const body = JSON.stringify({ encrypt: sealed });
	const timestamp = '1733803200';
	const nonce = 'n0nce-4b1e';
	const signature = createHash('sha256')
		.update(timestamp + nonce + ENCRYPT_KEY + body)
		.digest('hex');
	return {
		body,
		headers: {
			'content-type': 'application/json',
			'x-lark-request-timestamp': timestamp,
			'x-lark-request-nonce': nonce,
			'x-lark-signature': signature,
		},
	};
}

const HEADERS = { 'content-type': 'application/json' };

type Seen = { tenant: string | undefined; data: unknown };

async function twoUsers() {
	const seen: Seen[] = [];
	const record = async (
		ctx: { tenantId?: string },
		response: { data?: unknown },
	) => {
		seen.push({ tenant: ctx.tenantId, data: response.data });
	};
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'lark', 'ada');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'lark-account-grace',
			created_at: now,
			updated_at: now,
			tenant_id: 'grace',
			integration_id: 'lark-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [
			lark({
				authType: 'oauth_2',
				webhookHooks: {
					calendars: { eventChanged: { after: record } },
					chats: { disbanded: { after: record } },
					events: { encrypted: { after: record } },
				},
			}),
		],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	// `as never`: the integration key manager's setters are typed per plugin.
	const integration = (
		corsair as unknown as {
			keys: { lark: Record<string, (value?: string) => Promise<void>> };
		}
	).keys.lark;
	await integration.issue_new_dek?.();
	await integration.set_webhook_secret?.(`${TOKEN}\n${ENCRYPT_KEY}`);
	for (const [tenantId, openId] of Object.entries(USERS)) {
		const keys = corsair.withTenant(tenantId).lark.keys;
		await keys.issue_new_dek();
		await keys.set_open_id(openId);
	}
	return { corsair, testDb, seen };
}

afterEach(() => {
	jest.restoreAllMocks();
});

describe('matchLarkTenant', () => {
	it('routes an event that names one user by that open_id', () => {
		expect(
			matchLarkTenant({ headers: {}, body: eventChangedFor([USERS.ada]) }),
		).toEqual({ linkType: 'open_id', externalId: USERS.ada });
	});

	it('names no tenant for an event that names several users', () => {
		expect(
			matchLarkTenant({
				headers: {},
				body: eventChangedFor([USERS.ada, USERS.grace]),
			}),
		).toBeNull();
	});

	it('routes an event that names no users by its app', () => {
		expect(matchLarkTenant({ headers: {}, body: appEvent() })).toEqual({
			linkType: 'app_id',
			externalId: APP_ID,
		});
	});
});

describe('oauth_2 tenants sharing one app (Y96, Y104)', () => {
	it("delivers an event that names Ada to Ada's tenant only, with no ?tenantId=", async () => {
		const { corsair, testDb, seen } = await twoUsers();
		try {
			await expect(
				processWebhook(
					corsair,
					HEADERS,
					JSON.stringify(eventChangedFor([USERS.ada])),
				),
			).resolves.toMatchObject({
				action: 'calendars.eventChanged',
				response: { success: true },
			});
			expect(seen).toEqual([
				{
					tenant: 'ada',
					data: expect.objectContaining({
						event: expect.objectContaining({
							user_id_list: [idOf(USERS.ada)],
						}),
					}),
				},
			]);
		} finally {
			testDb.cleanup();
		}
	});

	it("gives a tenant only its own user from an event that names both, never the other's", async () => {
		const { corsair, testDb, seen } = await twoUsers();
		try {
			const both = JSON.stringify(eventChangedFor([USERS.ada, USERS.grace]));
			// Several users name no one tenant: the URL names it.
			for (const tenantId of ['ada', 'grace'] as const) {
				await processWebhook(corsair, HEADERS, both, { tenantId });
			}
			expect(seen.map((entry) => entry.tenant)).toEqual(['ada', 'grace']);
			expect(seen.map((entry) => JSON.stringify(entry.data))).toEqual([
				expect.not.stringContaining(USERS.grace),
				expect.not.stringContaining(USERS.ada),
			]);
		} finally {
			testDb.cleanup();
		}
	});

	it('acknowledges an event that names no connected user and hands it to no one, not the default tenant', async () => {
		const { corsair, testDb, seen } = await twoUsers();
		try {
			const stranger = 'ou_0000000000000000000000000000000f';
			await expect(
				processWebhook(
					corsair,
					HEADERS,
					JSON.stringify(eventChangedFor([stranger])),
				),
			).resolves.toMatchObject({ response: { success: true } });
			// Only a hook call without data: nothing of the event reached a tenant.
			expect(seen.every((entry) => entry.data === undefined)).toBe(true);
			// The same with both users named and the URL naming no tenant.
			await processWebhook(
				corsair,
				HEADERS,
				JSON.stringify(eventChangedFor([USERS.ada, USERS.grace])),
			);
			expect(seen.every((entry) => entry.data === undefined)).toBe(true);
		} finally {
			testDb.cleanup();
		}
	});

	it('gives an app-level event (no user list) to the tenant the URL names, else the default', async () => {
		const { corsair, testDb, seen } = await twoUsers();
		try {
			await processWebhook(corsair, HEADERS, JSON.stringify(appEvent()), {
				tenantId: 'grace',
			});
			expect(seen).toEqual([
				{
					tenant: 'grace',
					data: expect.objectContaining({ event: expect.anything() }),
				},
			]);
		} finally {
			testDb.cleanup();
		}
	});

	it("checks an encrypted event's users once it is decrypted", async () => {
		const { corsair, testDb, seen } = await twoUsers();
		try {
			const sealed = encrypted(eventChangedFor([USERS.ada]));
			// Routed to grace by the URL: the event names only ada.
			await expect(
				processWebhook(corsair, sealed.headers, sealed.body, {
					tenantId: 'grace',
				}),
			).resolves.toMatchObject({
				action: 'events.encrypted',
				response: { success: true },
			});
			await processWebhook(corsair, sealed.headers, sealed.body, {
				tenantId: 'ada',
			});
			expect(seen).toEqual([
				{ tenant: 'grace', data: undefined },
				{
					tenant: 'ada',
					data: expect.objectContaining({
						kind: 'event',
						webhook: 'calendars.eventChanged',
					}),
				},
			]);
		} finally {
			testDb.cleanup();
		}
	});
});
