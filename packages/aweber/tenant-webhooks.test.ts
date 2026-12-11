import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { aweber } from './index';

// Y53: the plugin's real keyBuilder and core's tenant lookup. Each tenant
// stores its AWeber account UUID (`account_uuid`, set after sign-in); the
// Verification Key and client id belong to the AWeber app, so they sit on the
// integration and every tenant's deliveries are checked against them (Y37).
// processWebhook runs without a tenantId: the delivery's `account` picks it.

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

type Example = { headers: Record<string, string>; body: string };
const examples = require('./webhook-examples.json') as Record<
	| 'empty'
	| 'subscriber.added'
	| 'subscriber.subscribed'
	| 'subscriber.unsubscribed',
	Example
>;

const KEK = '0123456789abcdef0123456789abcdef';
const APP_KEY = Buffer.from('acme-and-globex-app-key').toString('base64');
const OTHER_APP_KEY = Buffer.from('some-other-app-key').toString('base64');
const CLIENT_ID = 'EmfELYyHkpYQMioIs7WidJf73csfev3b';
const UUIDS = {
	acme: 'c6501188-693a-472d-b426-296833f7e0ac',
	globex: '0b7f2c4e-5a1d-4e8b-9c3f-2d6a8e1f4b70',
} as const;

function deliveryFor(tenant: keyof typeof UUIDS, key = APP_KEY) {
	const added = examples['subscriber.added'] as {
		headers: Record<string, string>;
		body: string;
	};
	const body = added.body.replaceAll(UUIDS.acme, UUIDS[tenant]);
	const date = added.headers.Date as string;
	const message = `date:${date}\n${body}`.replace(/[ \t\n\r\v\f]+$/, '');
	const signature = createHmac('sha256', Buffer.from(key, 'base64'))
		.update(message)
		.digest('hex');
	return {
		headers: {
			'content-type': 'application/vnd.aweber.webhook+json; version=1.0',
			date,
			'aweber-delivery-id': added.headers['AWeber-Delivery-ID'] as string,
			'aweber-signature': `sha256=${signature}`,
		},
		body,
	};
}

async function twoTenants(seen: string[]) {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'aweber', 'acme');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'aweber-account-globex',
			created_at: now,
			updated_at: now,
			tenant_id: 'globex',
			integration_id: 'aweber-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [
			aweber({
				webhookHooks: {
					subscribers: {
						events: {
							after: async (ctx: unknown) => {
								seen.push(String((ctx as { tenantId?: string }).tenantId));
							},
						},
					},
				},
			}),
		],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	// The keys API is typed per plugin set; these are AWeber's own setters.
	type Setter = (value?: string) => Promise<void>;
	type IntegrationKeys = Record<
		| 'issue_new_dek'
		| 'set_client_id'
		| 'set_client_secret'
		| 'set_webhook_secret',
		Setter
	>;
	type AccountKeys = Record<'issue_new_dek' | 'set_account_uuid', Setter>;
	const keys = (corsair as unknown as { keys: { aweber: IntegrationKeys } })
		.keys.aweber;
	await keys.issue_new_dek();
	await keys.set_client_id(CLIENT_ID);
	await keys.set_client_secret('aweber-client-secret-test');
	await keys.set_webhook_secret(APP_KEY);
	for (const [tenantId, uuid] of Object.entries(UUIDS)) {
		const scoped = corsair.withTenant(tenantId) as unknown as {
			aweber: { keys: AccountKeys };
		};
		await scoped.aweber.keys.issue_new_dek();
		await scoped.aweber.keys.set_account_uuid(uuid);
	}
	return { corsair, testDb };
}

describe('two AWeber accounts on one webhook URL (Y53)', () => {
	it("routes each delivery to the tenant whose account UUID it names, checked with the app's key", async () => {
		const seen: string[] = [];
		const { corsair, testDb } = await twoTenants(seen);
		try {
			for (const tenant of ['globex', 'acme'] as const) {
				const { headers, body } = deliveryFor(tenant);
				await expect(
					processWebhook(corsair, headers, body),
				).resolves.toMatchObject({
					plugin: 'aweber',
					action: 'subscribers.events',
					response: { success: true },
				});
			}
			expect(seen).toEqual(['globex', 'acme']);
		} finally {
			testDb.cleanup();
		}
	});

	it("refuses a delivery for a tenant's account signed with another app's key", async () => {
		const seen: string[] = [];
		const { corsair, testDb } = await twoTenants(seen);
		try {
			const { headers, body } = deliveryFor('globex', OTHER_APP_KEY);
			await expect(
				processWebhook(corsair, headers, body),
			).resolves.toMatchObject({
				plugin: 'aweber',
				action: 'subscribers.events',
				response: { success: false, statusCode: 401 },
			});
			expect(seen).toEqual([]);
		} finally {
			testDb.cleanup();
		}
	});

	it("refuses a delivery whose client_id is not the integration's app", async () => {
		const seen: string[] = [];
		const { corsair, testDb } = await twoTenants(seen);
		try {
			const { headers } = deliveryFor('acme');
			const added = examples['subscriber.added'] as { body: string };
			const body = added.body.replace(
				CLIENT_ID,
				'AnotherAppsClientId0000000000000',
			);
			const date = headers.date;
			const message = `date:${date}\n${body}`.replace(/[ \t\n\r\v\f]+$/, '');
			headers['aweber-signature'] = `sha256=${createHmac(
				'sha256',
				Buffer.from(APP_KEY, 'base64'),
			)
				.update(message)
				.digest('hex')}`;
			await expect(
				processWebhook(corsair, headers, body),
			).resolves.toMatchObject({
				response: {
					success: false,
					statusCode: 401,
					error: 'AWeber delivery for another app',
				},
			});
			expect(seen).toEqual([]);
		} finally {
			testDb.cleanup();
		}
	});

	it("parks a delivery sent to a tenant (`?tenantId=`) for another tenant's account: 200, no hook (Y104)", async () => {
		const seen: string[] = [];
		const { corsair, testDb } = await twoTenants(seen);
		try {
			const globex = deliveryFor('globex');
			await expect(
				processWebhook(corsair, globex.headers, globex.body, {
					tenantId: 'acme',
				}),
			).resolves.toMatchObject({
				response: {
					success: false,
					statusCode: 200,
					error: expect.stringContaining('Unrouted AWeber delivery'),
				},
			});
			const acme = deliveryFor('acme');
			await expect(
				processWebhook(corsair, acme.headers, acme.body, { tenantId: 'acme' }),
			).resolves.toMatchObject({ response: { success: true } });
			expect(seen).toEqual(['acme']);
		} finally {
			testDb.cleanup();
		}
	});
});

describe('deliveries no tenant stored (Y104)', () => {
	const STRANGER = '9a3e1f20-7b6c-4d2e-8f10-5c4b3a291e07';

	function deliveryForAccount(uuid: string) {
		const { headers, body } = deliveryFor('acme');
		const other = body.replaceAll(UUIDS.acme, uuid);
		const message = `date:${headers.date}\n${other}`.replace(
			/[ \t\n\r\v\f]+$/,
			'',
		);
		headers['aweber-signature'] = `sha256=${createHmac(
			'sha256',
			Buffer.from(APP_KEY, 'base64'),
		)
			.update(message)
			.digest('hex')}`;
		return { headers, body: other };
	}

	it('parks a signed delivery for an account no tenant stored: it falls to the default tenant, which takes nothing (200, no hook)', async () => {
		const seen: string[] = [];
		const { corsair, testDb } = await twoTenants(seen);
		try {
			// The default tenant exists (as after setup) and stored no account.
			const now = new Date();
			await testDb.db
				.insertInto('corsair_accounts')
				.values({
					id: 'aweber-account-default',
					created_at: now,
					updated_at: now,
					tenant_id: 'default',
					integration_id: 'aweber-integration',
					config: {},
					dek: undefined,
				} as never)
				.execute();
			const { headers, body } = deliveryForAccount(STRANGER);
			await expect(
				processWebhook(corsair, headers, body),
			).resolves.toMatchObject({
				plugin: 'aweber',
				action: 'subscribers.events',
				response: {
					success: false,
					statusCode: 200,
					error: expect.stringContaining('keys.set_account_uuid'),
				},
			});
			expect(seen).toEqual([]);
		} finally {
			testDb.cleanup();
		}
	});

	it('lets an app without a database name the default tenant account with `accountUuid`, and parks every other account', async () => {
		const seen: string[] = [];
		const after = async () => {
			seen.push('default');
		};
		const hooks = { subscribers: { events: { after } } };
		const named = createCorsair({
			plugins: [
				aweber({
					webhookSecret: APP_KEY,
					accountUuid: UUIDS.acme,
					webhookHooks: hooks,
				}),
			],
		});
		const acme = deliveryFor('acme');
		await expect(
			processWebhook(named, acme.headers, acme.body),
		).resolves.toMatchObject({
			response: { success: true },
		});
		const globex = deliveryFor('globex');
		await expect(
			processWebhook(named, globex.headers, globex.body),
		).resolves.toMatchObject({ response: { success: false, statusCode: 200 } });
		// Without the option the default tenant stored no account: nothing is handed on.
		const unnamed = createCorsair({
			plugins: [aweber({ webhookSecret: APP_KEY, webhookHooks: hooks })],
		});
		await expect(
			processWebhook(unnamed, acme.headers, acme.body),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 200 },
		});
		expect(seen).toEqual(['default']);
	});
});
