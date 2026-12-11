import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { GleanContext, GleanPluginOptions } from '../index';
import { glean } from '../index';
import { gleanWebhooks, guardGleanHooks } from './index';

const kek = '0123456789abcdef0123456789abcdef';
const tenants = {
	acme: {
		triggerId: 'trigger_test_123',
		signingKey: Buffer.from('acme-jest-webhook-key'),
	},
	northwind: {
		triggerId: 'trigger_test_124',
		signingKey: Buffer.from('northwind-jest-webhook-key'),
	},
};

const document = {
	version: '1',
	trigger_id: 'trigger_test_123',
	event_type: 'DOCUMENT_CHANGE',
	datasource: 'GITHUB',
	reason: 'REVIEW_REQUESTED',
	doc_type: 'pull',
	doc_id: 'GITHUB_pull_123',
	view_url: 'https://github.com/acme/payments-api/pull/123',
	title: 'Add retry backoff to the crawler',
	event_time: '2025-04-23T11:00:00Z',
};

const schedule = {
	version: '1',
	trigger_id: 'trigger_test_124',
	event_type: 'CONTENT_SCHEDULE',
	datasource: 'GOOGLECALENDAR',
	reason: 'CONTENT_SCHEDULE',
	doc_type: 'event',
	doc_id: 'GCAL_event_123',
	view_url: 'https://calendar.google.com/event?eid=abc',
	title: 'Weekly Sync',
	event_time: '2025-04-23T12:00:00Z',
	time_offset_seconds: 1800,
};

function delivery(payload: unknown, signingKey: Buffer, sentAt = Date.now()) {
	const body = JSON.stringify(payload);
	const id = 'msg_7f8a9b0c1d2e';
	const timestamp = String(Math.floor(sentAt / 1000));
	const signature = createHmac('sha256', signingKey)
		.update(`${id}.${timestamp}.${body}`)
		.digest('base64');
	return {
		headers: {
			'content-type': 'application/json',
			'webhook-id': id,
			'webhook-timestamp': timestamp,
			'webhook-signature': `v1,${signature}`,
		},
		body,
	};
}

async function configured(webhookHooks?: GleanPluginOptions['webhookHooks']) {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, 'glean', 'acme');
	const now = new Date();
	await testDb.db
		.insertInto('corsair_accounts')
		.values({
			id: 'glean-account-northwind',
			tenant_id: 'northwind',
			integration_id: 'glean-integration',
			created_at: now,
			updated_at: now,
			config: {},
			dek: undefined,
		} as never)
		.execute();
	const corsair = createCorsair({
		plugins: [glean({ serverUrl: 'https://acme-be.glean.com', webhookHooks })],
		database: testDb.db,
		kek,
		multiTenancy: true,
	});
	for (const [tenantId, tenant] of Object.entries(tenants)) {
		const keys = corsair.withTenant(tenantId).glean.keys;
		await keys.issue_new_dek();
		await keys.set_api_key(`${tenantId}-jest-api-token`);
		await keys.set_server_url(`https://${tenantId}-be.glean.com`);
		await keys.set_trigger_id(tenant.triggerId);
		await keys.set_webhook_signature(
			`whsec_${tenant.signingKey.toString('base64')}`,
		);
	}
	return { corsair, testDb };
}

it('routes verified deliveries using stored trigger links and exposes them to hooks', async () => {
	const before = jest.fn((ctx, args) => ({
		ctx,
		args,
		continue: true as const,
	}));
	const after = jest.fn();
	const { corsair, testDb } = await configured({
		triggers: { documentChange: { before, after } },
	});
	try {
		const first = delivery(document, tenants.acme.signingKey);
		const second = delivery(schedule, tenants.northwind.signingKey);
		await expect(
			processWebhook(corsair, first.headers, first.body),
		).resolves.toMatchObject({
			plugin: 'glean',
			action: 'triggers.documentChange',
			response: { success: true },
		});
		await expect(
			processWebhook(corsair, second.headers, second.body),
		).resolves.toMatchObject({
			plugin: 'glean',
			action: 'triggers.contentSchedule',
			response: { success: true },
		});
		const wrong = delivery(document, tenants.northwind.signingKey);
		await expect(
			processWebhook(corsair, wrong.headers, wrong.body),
		).resolves.toMatchObject({
			plugin: 'glean',
			response: { success: false, statusCode: 401 },
		});
		expect(before).toHaveBeenCalledTimes(1);
		expect(after).toHaveBeenCalledTimes(1);
		expect(after.mock.calls[0]?.[1].data).toMatchObject({
			event_type: 'DOCUMENT_CHANGE',
		});
		expect(after.mock.calls[0]?.[1].data).not.toHaveProperty('view_url');
	} finally {
		testDb.cleanup();
	}
});

it('matches a Hub retry after the signature headers have been stripped', async () => {
	const corsair = createCorsair({ plugins: [glean()] });
	await expect(
		processWebhook(
			corsair,
			{ 'content-type': 'application/json' },
			JSON.stringify(document),
			undefined,
			{ plugin: 'glean', hubVerified: true },
		),
	).resolves.toMatchObject({
		plugin: 'glean',
		action: 'triggers.documentChange',
		response: { success: true },
	});
});

it('uses the named tenant backend and bearer token even when a default backend is configured', async () => {
	const { corsair, testDb } = await configured();
	try {
		const call = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response(
					JSON.stringify({ models: [], request_id: 'req_7f8a9b0c1d2e' }),
					{ headers: { 'content-type': 'application/json' } },
				),
			);
		await corsair
			.withTenant('northwind')
			.glean.api.models.list({ page_size: 20 });
		expect(String(call.mock.calls[0]?.[0])).toBe(
			'https://northwind-be.glean.com/api/models?page_size=20',
		);
		expect(
			new Headers(call.mock.calls[0]?.[1]?.headers).get('Authorization'),
		).toBe('Bearer northwind-jest-api-token');
		expect(
			new Headers(call.mock.calls[0]?.[1]?.headers).get('X-Glean-Beta'),
		).toBe('true');
	} finally {
		testDb.cleanup();
	}
});

it('uses the receive time for a delivery that arrived outside the signature window', async () => {
	const before = jest.fn((ctx, args) => ({
		ctx,
		args,
		continue: true as const,
	}));
	const hook = guardGleanHooks({ triggers: { documentChange: { before } } })
		.triggers?.documentChange?.before;
	const signingKey = tenants.acme.signingKey;
	const ctx = {
		key: JSON.stringify({
			triggerId: tenants.acme.triggerId,
			secret: `whsec_${signingKey.toString('base64')}`,
		}),
	} as GleanContext;
	const received = 1796986800000;
	const { headers, body } = delivery(document, signingKey, received + 301_000);
	const clock = jest.spyOn(Date, 'now').mockReturnValue(received);
	try {
		const guarded = await hook?.(ctx, {
			headers,
			rawBody: body,
			payload: document,
		});
		if (!guarded?.continue)
			throw new Error('Expected the request to reach the verifying handler');
		clock.mockReturnValue(received + 1_000);
		await expect(
			gleanWebhooks.triggers.documentChange.handler(ctx, guarded.args),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
		expect(before).not.toHaveBeenCalled();
	} finally {
		clock.mockRestore();
	}
});
