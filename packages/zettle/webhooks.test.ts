import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { zettle } from './index';

const organizationA = '89f9d200-fb8a-11ea-adc1-0242ac120002';
const organizationB = '78194842-5f0f-11ec-bf63-0242ac130002';

function event(organizationUuid: string) {
	return {
		eventName: 'ProductUpdated',
		organizationUuid,
		payload: JSON.stringify({
			organizationUuid,
			name: 'Coffee Mug',
			signingKey: 'mock-sensitive-field',
		}),
		timestamp: new Date().toISOString(),
	};
}

function sign(delivery: ReturnType<typeof event>, secret: string) {
	return {
		'X-iZettle-Signature': createHmac('sha256', secret)
			.update(`${delivery.timestamp}.${delivery.payload}`)
			.digest('hex'),
	};
}

it('routes from the signed organization payload and uses the matching tenant key', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'zettle', 'shop-a');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'zettle-account-b',
				tenant_id: 'shop-b',
				integration_id: 'zettle-integration',
				config: {},
				created_at: now,
				updated_at: now,
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [zettle()],
			database: db.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
		});
		for (const [tenant, organization] of [
			['shop-a', organizationA],
			['shop-b', organizationB],
		] as const) {
			const { keys } = corsair.withTenant(tenant).zettle;
			await keys.issue_new_dek();
			await keys.set_webhook_organization_id(organization);
			await keys.set_webhook_signature(`mock-${tenant}`);
			const delivery = event(organization);
			await expect(
				processWebhook(
					corsair,
					sign(delivery, `mock-${tenant}`),
					JSON.stringify(delivery),
				),
			).resolves.toMatchObject({
				action: 'products.updated',
				response: { success: true },
			});
		}
		const delivery = event(organizationB);
		await expect(
			processWebhook(
				corsair,
				sign(delivery, 'mock-shop-a'),
				JSON.stringify(delivery),
			),
		).resolves.toMatchObject({
			response: { statusCode: 401 },
		});
		await expect(
			processWebhook(
				corsair,
				sign(delivery, 'mock-shop-b'),
				JSON.stringify({
					...delivery,
					organizationUuid: organizationA,
				}),
			),
		).resolves.not.toMatchObject({ response: { success: true } });
	} finally {
		db.cleanup();
	}
});

it('matches a trusted Hub retry by its event body', async () => {
	const corsair = createCorsair({ plugins: [zettle()] });
	await expect(
		processWebhook(
			corsair,
			{},
			JSON.stringify(event(organizationA)),
			undefined,
			{
				plugin: 'zettle',
				hubVerified: true,
			},
		),
	).resolves.toMatchObject({
		action: 'products.updated',
		response: { success: true },
	});
});

it('returns masked webhook data to an SDK handler', async () => {
	const signingKey = 'mock-webhook-key';
	const corsair = createCorsair({
		plugins: [
			zettle({
				webhookSecret: signingKey,
				webhookOrganizationId: organizationA,
			}),
		],
	});
	const delivery = event(organizationA);
	const result = await corsair.zettle.webhooks.products.updated.handler({
		payload: delivery,
		headers: sign(delivery, signingKey),
		rawBody: JSON.stringify(delivery),
	});
	expect(result).toMatchObject({
		success: true,
		data: {
			organizationUuid: organizationA,
			payload: { signingKey: '[REDACTED]' },
		},
	});
});

it('uses the option organization with a stored webhook signing key', async () => {
	const db = createTestDatabase();
	const signingKey = 'mock-stored-webhook-key';
	const after = jest.fn();
	try {
		await createIntegrationAndAccount(db.db, 'zettle');
		const corsair = createCorsair({
			plugins: [
				zettle({
					webhookOrganizationId: organizationA,
					webhookHooks: { products: { updated: { after } } },
				}),
			],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await corsair.zettle.keys.issue_new_dek();
		await corsair.zettle.keys.set_webhook_signature(signingKey);
		const delivery = event(organizationA);
		await expect(
			processWebhook(
				corsair,
				sign(delivery, signingKey),
				JSON.stringify(delivery),
			),
		).resolves.toMatchObject({
			action: 'products.updated',
			response: { success: true },
		});
		expect(after).toHaveBeenCalledWith(
			expect.anything(),
			expect.objectContaining({
				data: expect.objectContaining({ organizationUuid: organizationA }),
			}),
			undefined,
		);
	} finally {
		db.cleanup();
	}
});

it('rejects a stale signed delivery on the direct webhook path', async () => {
	const signingKey = 'mock-webhook-signing-key';
	const corsair = createCorsair({
		plugins: [
			zettle({
				webhookSecret: signingKey,
				webhookOrganizationId: organizationA,
			}),
		],
	});
	const delivery = {
		...event(organizationA),
		timestamp: new Date(Date.now() - 8 * 86_400_000).toISOString(),
	};
	await expect(
		processWebhook(
			corsair,
			sign(delivery, signingKey),
			JSON.stringify(delivery),
		),
	).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
});

it('refuses a different organization before the default organization hook runs', async () => {
	const signingKey = 'mock-webhook-signing-key';
	const after = jest.fn();
	const corsair = createCorsair({
		plugins: [
			zettle({
				webhookSecret: signingKey,
				webhookOrganizationId: organizationA,
				webhookHooks: { products: { updated: { after } } },
			}),
		],
	});
	const delivery = event(organizationB);
	await expect(
		processWebhook(
			corsair,
			sign(delivery, signingKey),
			JSON.stringify(delivery),
		),
	).resolves.toMatchObject({
		response: { success: false, statusCode: 403 },
	});
	expect(after).not.toHaveBeenCalled();
});
