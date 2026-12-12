import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { frameio } from '../index';
import { verifyFrameioSignature } from './index';

const kek = '0123456789abcdef0123456789abcdef';
const workspaces = {
	acme: {
		id: '378fcbf7-6f88-4224-8139-6a743ed940b2',
		secret: 'acme-frameio-mock-key',
	},
	northwind: {
		id: '2b014ee9-e34a-41d9-b0b7-feaddd670421',
		secret: 'northwind-frameio-mock-key',
	},
};
const ready = {
	account: { id: '6f70f1bd-7e89-4a7e-b4d3-7e576585a181' },
	project: { id: '7e46e495-4444-4555-8649-bee4d391a997' },
	resource: { id: 'd3075547-4e64-45f0-ad12-d075660eddd2', type: 'file' },
	type: 'file.ready',
	user: { id: '56556a3f-859f-4b38-b6c6-e8625b5da8a5' },
	workspace: { id: workspaces.acme.id },
};

function delivery(
	payload: unknown,
	secret: string,
	seconds = Math.floor(Date.now() / 1000),
) {
	const body = JSON.stringify(payload, null, 2);
	const signature = createHmac('sha256', secret)
		.update(`v0:${seconds}:${body}`)
		.digest('hex');
	return {
		headers: {
			'Content-Type': 'application/json',
			'X-Frameio-Signature': `v0=${signature}`,
			'X-Frameio-Request-Timestamp': String(seconds),
		},
		body,
	};
}

it('checks the exact body, timestamp and versioned signature', () => {
	const time = 1604004499;
	const request = delivery(ready, workspaces.acme.secret, time);
	expect(
		verifyFrameioSignature(
			request.headers,
			request.body,
			workspaces.acme.secret,
			time,
		),
	).toBe(true);
	expect(
		verifyFrameioSignature(
			request.headers,
			`${request.body}\n`,
			workspaces.acme.secret,
			time,
		),
	).toBe(false);
	expect(
		verifyFrameioSignature(
			request.headers,
			request.body,
			workspaces.acme.secret,
			time + 301,
		),
	).toBe(false);
	expect(
		verifyFrameioSignature(
			request.headers,
			request.body,
			workspaces.acme.secret,
			time - 301,
		),
	).toBe(false);
	expect(
		verifyFrameioSignature(
			{
				...request.headers,
				'x-frameio-signature': request.headers['X-Frameio-Signature'],
			},
			request.body,
			workspaces.acme.secret,
			time,
		),
	).toBe(false);
});

it('routes by workspace and rejects another tenant’s signing secret', async () => {
	const testDb = createTestDatabase();
	try {
		await createIntegrationAndAccount(testDb.db, 'frameio', 'acme');
		const now = new Date();
		await testDb.db
			.insertInto('corsair_accounts')
			.values({
				id: 'frameio-account-northwind',
				tenant_id: 'northwind',
				integration_id: 'frameio-integration',
				created_at: now,
				updated_at: now,
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [frameio()],
			database: testDb.db,
			kek,
			multiTenancy: true,
		});
		for (const [tenantId, workspace] of Object.entries(workspaces)) {
			const keys = corsair.withTenant(tenantId).frameio.keys;
			await keys.issue_new_dek();
			await keys.set_account_id(ready.account.id);
			await keys.set_workspace_id(workspace.id);
			await keys.set_webhook_signature(workspace.secret);
		}
		const first = delivery(ready, workspaces.acme.secret);
		const second = delivery(
			{
				...ready,
				type: 'file.upload.completed',
				workspace: { id: workspaces.northwind.id },
			},
			workspaces.northwind.secret,
		);
		await expect(
			processWebhook(corsair, first.headers, first.body),
		).resolves.toMatchObject({
			plugin: 'frameio',
			action: 'files.ready',
			response: { success: true },
		});
		await expect(
			processWebhook(corsair, second.headers, second.body),
		).resolves.toMatchObject({
			plugin: 'frameio',
			action: 'files.uploadCompleted',
			response: { success: true },
		});
		const wrong = delivery(ready, workspaces.northwind.secret);
		await expect(
			processWebhook(corsair, wrong.headers, wrong.body),
		).resolves.toMatchObject({
			plugin: 'frameio',
			response: { success: false, statusCode: 401 },
		});
		const wrongAccount = delivery(
			{ ...ready, account: { id: '251be9f0-27c5-4808-b69d-f4d2a0574124' } },
			workspaces.acme.secret,
		);
		await expect(
			processWebhook(corsair, wrongAccount.headers, wrongAccount.body),
		).resolves.toMatchObject({
			plugin: 'frameio',
			response: { success: false, statusCode: 401 },
		});
	} finally {
		testDb.cleanup();
	}
});

it('handles a trusted Hub retry with the original vendor headers removed', async () => {
	const corsair = createCorsair({ plugins: [frameio()] });
	await expect(
		processWebhook(
			corsair,
			{ 'content-type': 'application/json' },
			JSON.stringify(ready),
			undefined,
			{ plugin: 'frameio', hubVerified: true },
		),
	).resolves.toMatchObject({
		plugin: 'frameio',
		action: 'files.ready',
		response: { success: true },
	});
});
