import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { docuware } from './index';

const orgs = [
	'81f626d5-c5f7-4f45-8a98-346236297530',
	'0242b887-0261-473d-aa59-96eb5cd5f709',
] as const;
const document = {
	organizationId: orgs[0],
	documentId: 27,
	event: 'documentStored',
};

function sign(payload: Record<string, unknown>, key: string) {
	return {
		'X-DocuWare-Signature': createHmac('sha512', key)
			.update(JSON.stringify(payload))
			.digest('base64'),
	};
}

test.each(['stored', 'indexChanged'])(
	'rejects an unsupported before hook for %s',
	(event) => {
		const before = jest.fn();
		expect(() =>
			Reflect.apply(docuware, undefined, [
				{
					webhookHooks: {
						documents: { [event]: { before, after: jest.fn() } },
					},
				},
			]),
		).toThrow('DocuWare webhook hooks support only after callbacks');
		expect(before).not.toHaveBeenCalled();
	},
);

test('routes both signed event types through the stored tenant keyrings', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'docuware', 'north');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'docuware-account-south',
				tenant_id: 'south',
				integration_id: 'docuware-integration',
				created_at: now,
				updated_at: now,
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const after = jest.fn();
		const client = createCorsair({
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
			plugins: [
				docuware({
					webhookHooks: {
						documents: { stored: { after }, indexChanged: { after } },
					},
				}),
			],
		});
		const configs = [
			['north', orgs[0], 'documentStored', 'stored'],
			['south', orgs[1], 'indexChanged', 'indexChanged'],
		] as const;
		for (const [tenant, organizationId, event, operation] of configs) {
			const keys = client.withTenant(tenant).docuware.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_org_id(organizationId);
			await keys.set_webhook_secret(`mock-${tenant}-signature`);
			const payload = {
				organizationId: organizationId.toUpperCase(),
				event,
				documentId: '12345678901',
				email: 'billing@contoso.com',
				latitude: 42.1,
			};
			await expect(
				processWebhook(
					client,
					sign(payload, `mock-${tenant}-signature`),
					JSON.stringify(payload, null, 2),
				),
			).resolves.toMatchObject({
				action: `documents.${operation}`,
				response: { success: true },
			});
		}
		await expect(
			processWebhook(client, sign(document, 'mock-south-signature'), document),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		expect(
			after.mock.calls
				.filter(([, output]) => output.success)
				.map(([ctx]) => ctx.tenantId),
		).toEqual(['north', 'south']);
		expect(JSON.stringify(after.mock.calls[0]?.[1])).not.toContain(
			'billing@contoso.com',
		);
		expect(after.mock.calls[0]?.[1]?.data).toMatchObject({
			documentId: '12345678901',
		});
		expect(after.mock.calls[0]?.[1]?.data).not.toHaveProperty('latitude');
	} finally {
		db.cleanup();
	}
});

test('accepts the signed-event shape after Hub verification without the signature header', async () => {
	const client = createCorsair({ plugins: [docuware()] });
	await expect(
		processWebhook(client, {}, document, undefined, {
			plugin: 'docuware',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'documents.stored',
		response: { success: true },
	});
});

test.each(['123456', '01234567', 123456])(
	'rejects a signed identifier containing the webhook secret (%s) before the after hook',
	async (documentId) => {
		const after = jest.fn();
		const webhookSecret = '123456';
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'docuware');
			const client = createCorsair({
				database: db,
				kek: Buffer.alloc(32, 7).toString('base64'),
				plugins: [
					docuware({
						webhookHooks: { documents: { stored: { after } } },
					}),
				],
			});
			await client.docuware.keys.issue_new_dek();
			await client.docuware.keys.set_webhook_org_id(orgs[0]);
			await client.docuware.keys.set_webhook_secret(webhookSecret);
			const payload = { ...document, documentId };
			const result = await processWebhook(
				client,
				sign(payload, webhookSecret),
				payload,
			);
			expect(result.response).toMatchObject({
				success: false,
				statusCode: 400,
			});
			expect(JSON.stringify(result.response)).not.toContain(webhookSecret);
			expect(after).not.toHaveBeenCalled();
		} finally {
			cleanup();
		}
	},
);
