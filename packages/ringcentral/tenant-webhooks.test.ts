import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { ringcentral } from './index';

// Two tenants share one webhook endpoint (as on Hub). Each tenant's subscription was created
// with its own `verificationToken` (stored as webhook_signature); RingCentral sends it back as
// the `Verification-Token` header ("Creating webhooks" guide). A delivery is checked with the
// token of the tenant its URL names (?tenantId=), never with another tenant's.

const KEK = '0123456789abcdef0123456789abcdef';
const TOKENS = {
	harbor: 'rc-verify-harbor-5e1d9a7c3b28',
	northside: 'rc-verify-northside-2c6f0b84d7e1',
} as const;

// An instant SMS notification: the envelope of the "Receiving webhooks" guide with the
// InstantMessageEvent body of the API reference.
const SMS = JSON.stringify({
	uuid: '1925586916443766542',
	event:
		'/restapi/v1.0/account/37439510/extension/256440016/message-store/instant?type=SMS',
	timestamp: '2026-12-09T18:40:12.351Z',
	subscriptionId: 'a2f8c1d4-7e3b-4a9c-b1d0-5e6f7a8b9c0d',
	ownerId: '256440016',
	body: {
		id: '1724099032020',
		to: [{ phoneNumber: '+16505550100' }],
		from: { phoneNumber: '+14155550123' },
		type: 'SMS',
		creationTime: '2026-12-09T18:40:11.000Z',
		direction: 'Inbound',
		subject: 'Is the 3 PM slot still free?',
		messageStatus: 'Received',
		ownerId: '256440016',
	},
});

function headers(token: string) {
	return {
		'content-type': 'application/json',
		'verification-token': token,
	};
}

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'ringcentral', 'harbor');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'ringcentral-account-northside',
			created_at: now,
			updated_at: now,
			tenant_id: 'northside',
			integration_id: 'ringcentral-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [ringcentral()],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const [tenantId, token] of Object.entries(TOKENS)) {
		const scoped = corsair.withTenant(tenantId);
		await scoped.ringcentral.keys.issue_new_dek();
		await scoped.ringcentral.keys.set_webhook_signature(token);
	}
	return { corsair, testDb };
}

it("routes each delivery by ?tenantId= and checks it with that tenant's token", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		for (const [tenantId, token] of Object.entries(TOKENS)) {
			await expect(
				processWebhook(corsair, headers(token), SMS, { tenantId }),
			).resolves.toMatchObject({
				plugin: 'ringcentral',
				action: 'messages.instant',
				response: { success: true },
			});
		}
	} finally {
		testDb.cleanup();
	}
});

it("refuses one tenant's delivery sent to the other tenant's URL", async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		await expect(
			processWebhook(corsair, headers(TOKENS.northside), SMS, {
				tenantId: 'harbor',
			}),
		).resolves.toMatchObject({
			plugin: 'ringcentral',
			response: { success: false, statusCode: 401 },
		});
		await expect(
			processWebhook(corsair, headers(TOKENS.harbor), SMS, {
				tenantId: 'northside',
			}),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		// Without ?tenantId= and with no account storing this ownerId, it runs as
		// the default tenant, which has no token.
		await expect(
			processWebhook(corsair, headers(TOKENS.harbor), SMS),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	} finally {
		testDb.cleanup();
	}
});

// Hub-style routing without ?tenantId=: each account stores the extension its
// credential belongs to (owner_id, which RingCentral returns with every token),
// and the plugin's tenant matcher reads `ownerId` from the delivery. The real
// keyBuilder then checks the token of the tenant that link picked.
const OWNERS = { harbor: '256440016', northside: '318702245' } as const;

function smsFor(ownerId: string) {
	const event = JSON.parse(SMS) as {
		event: string;
		ownerId: string;
		body: { ownerId: string };
	};
	event.event = `/restapi/v1.0/account/37439510/extension/${ownerId}/message-store/instant?type=SMS`;
	event.ownerId = ownerId;
	event.body.ownerId = ownerId;
	return JSON.stringify(event);
}

it('routes a delivery by its ownerId to the tenant that stores it, with no ?tenantId=', async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		for (const [tenantId, ownerId] of Object.entries(OWNERS)) {
			await corsair.withTenant(tenantId).ringcentral.keys.set_owner_id(ownerId);
		}
		for (const [tenantId, ownerId] of Object.entries(OWNERS)) {
			await expect(
				processWebhook(
					corsair,
					headers(TOKENS[tenantId as keyof typeof TOKENS]),
					smsFor(ownerId),
				),
			).resolves.toMatchObject({
				plugin: 'ringcentral',
				action: 'messages.instant',
				response: { success: true },
			});
		}
		// Harbor's delivery checked with northside's token: the link picked harbor.
		await expect(
			processWebhook(corsair, headers(TOKENS.northside), smsFor(OWNERS.harbor)),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		await expect(
			processWebhook(corsair, headers(TOKENS.harbor), smsFor(OWNERS.northside)),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	} finally {
		testDb.cleanup();
	}
});

// A JWT (`api_key`) account never stores owner_id by hand: the first call
// exchanges the tenant's JWT, the token answer carries owner_id, and the
// plugin stores it through the keys API. The next delivery for that extension
// then reaches the tenant with no ?tenantId= (X48).
const JWTS = {
	harbor:
		'eyJhbGciOiJSUzI1NiJ9.eyJhdWQiOiJodHRwczovL3BsYXRmb3JtLnJpbmdjZW50cmFsLmNvbSIsInN1YiI6ImhhcmJvciJ9.c2ln',
	northside:
		'eyJhbGciOiJSUzI1NiJ9.eyJhdWQiOiJodHRwczovL3BsYXRmb3JtLnJpbmdjZW50cmFsLmNvbSIsInN1YiI6Im5vcnRoIn0.c2ln',
} as const;

it('routes a JWT account by the owner_id its first token exchange stored', async () => {
	const { corsair, testDb } = await twoTenants();
	try {
		for (const [tenantId, jwt] of Object.entries(JWTS)) {
			const keys = corsair.withTenant(tenantId).ringcentral.keys;
			await keys.set_api_key(jwt);
			await keys.set_client_id('aBcDeFgHiJkLmNoPqRsTuV');
			await keys.set_client_secret('zYxWvUtSrQpOnMlKjIhGfEdCbA0123456789');
			await expect(keys.get_owner_id()).resolves.toBeNull();
		}
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
			const url = String(input instanceof Request ? input.url : input);
			if (url.endsWith('/restapi/oauth/token')) {
				const form = new URLSearchParams(String(init?.body));
				const tenant =
					form.get('assertion') === JWTS.harbor ? 'harbor' : 'northside';
				return Response.json({
					access_token: `token-${tenant}`,
					token_type: 'bearer',
					expires_in: 3600,
					owner_id: OWNERS[tenant],
				});
			}
			return Response.json({
				id: 256440016,
				extensionNumber: '101',
				type: 'User',
			});
		});
		for (const tenantId of Object.keys(JWTS)) {
			await corsair
				.withTenant(tenantId)
				.ringcentral.api.extensions.get({ accountId: '~', extensionId: '~' });
		}
		for (const [tenantId, ownerId] of Object.entries(OWNERS)) {
			await expect(
				corsair.withTenant(tenantId).ringcentral.keys.get_owner_id(),
			).resolves.toBe(ownerId);
			await expect(
				processWebhook(
					corsair,
					headers(TOKENS[tenantId as keyof typeof TOKENS]),
					smsFor(ownerId),
				),
			).resolves.toMatchObject({
				plugin: 'ringcentral',
				action: 'messages.instant',
				response: { success: true },
			});
		}
		await expect(
			processWebhook(corsair, headers(TOKENS.harbor), smsFor(OWNERS.northside)),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	} finally {
		testDb.cleanup();
	}
});
