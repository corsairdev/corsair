import { createHmac } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { quicknode, verifyQuickNodeSignature } from './index';
import { quicknodeWebhooks } from './webhooks';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

// Deliveries as QuickNode's docs show them: X-QN-Nonce, X-QN-Timestamp and
// X-QN-Signature (hex HMAC-SHA256 of nonce + timestamp + body, keyed with the
// destination's security token), plus the Stream-* and Batch-* metadata
// headers (https://www.quicknode.com/docs/streams/data-sources#stream-metadata).

const SECRET = 'whsec-4f8a1c9e2b7d3a6f0e5c8b1d4a7f2e9c';
const STREAM = 'f6ad6459-b5ad-4183-b370-1c1388e47e83';
const NONCE = '6c1f3b2a9e8d4c7f';

const blockBatch = {
	data: [{ number: '0x12609a0', hash: '0x5c50…', transactions: [] }],
	metadata: {
		stream_id: STREAM,
		stream_name: 'corsair-plugin-test',
		stream_region: 'usa_east',
		network: 'ethereum-mainnet',
		dataset: 'block',
		batch_start_range: 19271200,
		batch_end_range: 19271200,
		data_size_bytes: 48230,
		reorgs: null,
		blocks_reorged: null,
	},
};

function signed(
	body: string,
	secret = SECRET,
	timestamp = String(Math.floor(Date.now() / 1000)),
	extra: Record<string, string> = {},
) {
	return {
		'content-type': 'application/json',
		'x-qn-nonce': NONCE,
		'x-qn-timestamp': timestamp,
		'x-qn-signature': createHmac('sha256', secret)
			.update(NONCE + timestamp + body)
			.digest('hex'),
		...extra,
	};
}

const streamHeaders = {
	'stream-id': STREAM,
	'stream-name': 'corsair-plugin-test',
	'stream-network': 'ethereum-mainnet',
	'stream-dataset': 'block',
	'batch-start-range': '19271200',
	'batch-end-range': '19271200',
};

// Core's processWebhook answers only { success }, so what an event carries is
// checked on the handler itself.
const handle = (headers: Record<string, string>, rawBody: string | Buffer) =>
	quicknodeWebhooks.deliveries.received.handler(
		{ key: SECRET } as never,
		{ headers, rawBody, payload: undefined } as never,
	);

const single = (options: Record<string, unknown> = { webhookSecret: SECRET }) =>
	createCorsair({ plugins: [quicknode(options)] });

afterEach(() => jest.restoreAllMocks());

describe('QuickNode deliveries', () => {
	it('accepts a signed Streams delivery and names its stream', async () => {
		const body = JSON.stringify(blockBatch);
		const headers = signed(body, SECRET, undefined, streamHeaders);
		await expect(
			processWebhook(single(), headers, body),
		).resolves.toMatchObject({
			plugin: 'quicknode',
			action: 'deliveries.received',
			response: { success: true },
		});
		await expect(handle(headers, body)).resolves.toEqual({
			success: true,
			data: {
				streamId: STREAM,
				streamName: 'corsair-plugin-test',
				network: 'ethereum-mainnet',
				dataset: 'block',
				batchStartRange: 19271200,
				batchEndRange: 19271200,
				payload: blockBatch,
			},
		});
	});

	it("accepts a Webhooks template delivery (a filter's output, here a list)", async () => {
		const matches = [
			{
				hash: '0x9a1f…',
				from: '0xd8da6bf26964af9d7eed9e03e53415d37aa96045',
				value: '0x0',
			},
		];
		const body = JSON.stringify(matches);
		await expect(
			processWebhook(single(), signed(body), body),
		).resolves.toMatchObject({
			action: 'deliveries.received',
			response: { success: true },
		});
		await expect(handle(signed(body), body)).resolves.toEqual({
			success: true,
			data: { payload: matches },
		});
	});

	it('verifies the uncompressed JSON of a delivery that still arrives gzipped', async () => {
		const body = JSON.stringify(blockBatch);
		const headers = signed(body, SECRET, undefined, {
			'content-encoding': 'gzip',
		});
		await expect(handle(headers, gzipSync(body))).resolves.toMatchObject({
			success: true,
			data: { payload: blockBatch },
		});
	});

	it('accepts the old secret while a new one is stored next to it', async () => {
		const body = JSON.stringify(blockBatch);
		const result = await processWebhook(
			single({ webhookSecret: `whsec-new-9e2b7d3a6f0e5c8b1d4a7f2e ${SECRET}` }),
			signed(body),
			body,
		);
		expect(result).toMatchObject({ response: { success: true } });
	});

	it('refuses a delivery signed with another secret', async () => {
		const body = JSON.stringify(blockBatch);
		const result = await processWebhook(
			single(),
			signed(body, 'whsec-someone-else-000000000000000000'),
			body,
		);
		expect(result).toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	});

	it('refuses a body changed after signing', async () => {
		const body = JSON.stringify(blockBatch);
		const headers = signed(body);
		const result = await processWebhook(
			single(),
			headers,
			body.replace('19271200', '19271201'),
		);
		expect(result).toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	});

	it('refuses a replayed delivery signed over an hour ago', async () => {
		const body = JSON.stringify(blockBatch);
		const old = String(Math.floor(Date.now() / 1000) - 2 * 60 * 60);
		const result = await processWebhook(
			single(),
			signed(body, SECRET, old),
			body,
		);
		expect(result).toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	});

	it('checks signatures with the helper the plugin exports', () => {
		const body = JSON.stringify(blockBatch);
		const headers = signed(body);
		expect(
			verifyQuickNodeSignature(
				body,
				{
					nonce: headers['x-qn-nonce'],
					timestamp: headers['x-qn-timestamp'],
					signature: headers['x-qn-signature'],
				},
				SECRET,
			),
		).toBe(true);
		expect(
			verifyQuickNodeSignature(
				body,
				{ nonce: NONCE, timestamp: headers['x-qn-timestamp'] },
				SECRET,
			),
		).toBe(false);
	});
});

// QuickNode deliveries name no account (Streams send their stream id, Webhooks
// nothing), so a self-hosted app names the tenant in its webhook URL
// (processWebhook's tenantId). Each tenant's deliveries are checked with that
// tenant's own stored secret.
const KEK = '0123456789abcdef0123456789abcdef';
const TENANTS = {
	acme: { key: 'QN_acme_3f9a2c7e5b1d4e8fa6c02d7b9e1f', secret: SECRET },
	globex: {
		key: 'QN_globex_9e1f4a3c3f9a2c7e5b1d4e8f',
		secret: 'whsec-globex-7d3a6f0e5c8b1d4a7f2e9c4f',
	},
};

async function twoTenants() {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'quicknode', 'acme');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'quicknode-account-globex',
			created_at: now,
			updated_at: now,
			tenant_id: 'globex',
			integration_id: 'quicknode-integration',
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [quicknode()],
		database: testDb.db,
		kek: KEK,
		multiTenancy: true,
	});
	for (const [tenantId, tenant] of Object.entries(TENANTS)) {
		const scoped = corsair.withTenant(tenantId);
		await scoped.quicknode.keys.issue_new_dek();
		await scoped.quicknode.keys.set_api_key(tenant.key);
		await scoped.quicknode.keys.set_webhook_signature(tenant.secret);
	}
	return { corsair, testDb };
}

describe('two tenants', () => {
	it("checks each tenant's deliveries with its own stored secret", async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		const { corsair, testDb } = await twoTenants();
		try {
			for (const [tenantId, tenant] of Object.entries(TENANTS)) {
				const body = JSON.stringify(blockBatch);
				await expect(
					processWebhook(
						corsair,
						signed(body, tenant.secret, undefined, streamHeaders),
						body,
						{
							tenantId,
						},
					),
				).resolves.toMatchObject({
					plugin: 'quicknode',
					action: 'deliveries.received',
					response: { success: true },
				});
			}
			// Deliveries are checked with the stored secret alone: no call to QuickNode.
			expect(fetch).not.toHaveBeenCalled();
		} finally {
			testDb.cleanup();
		}
	});

	it("refuses a delivery sent to one tenant but signed with the other's secret", async () => {
		const { corsair, testDb } = await twoTenants();
		try {
			const body = JSON.stringify(blockBatch);
			await expect(
				processWebhook(corsair, signed(body, TENANTS.globex.secret), body, {
					tenantId: 'acme',
				}),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
		} finally {
			testDb.cleanup();
		}
	});
});
