import { randomBytes } from 'node:crypto';
import { createCorsair, processWebhook } from 'corsair';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { ownerrez } from './index';

const secret = 'a long: random password';
const plugin = ownerrez({ webhookSecret: secret });
const contract = plugin.webhookContract!;
// The example of the reference: https://api.ownerrez.com/help/guides/api-webhooks
const documented = {
	id: '3f6e2a8c-1b7d-4c55-9e0a-6d2f8b1c4a70',
	user_id: 56789,
	action: 'entity_update',
	entity_type: 'property',
	entity_id: 12345,
	categories: ['descriptions'],
	entity: { property: 'private value' },
};
const delivery = (value: object, password = secret) => ({
	rawBody: JSON.stringify(value),
	query: {},
	url: 'https://hooks.example.org/a',
	headers: {
		'content-type': 'application/json',
		authorization: `Basic ${Buffer.from(`hook-user:${password}`).toString('base64')}`,
	},
});

test('takes the documented delivery and passes on the ids only', async () => {
	const request = delivery(documented);
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBe('property.updated');
	const seen = jest.fn();
	const corsair = createCorsair({
		plugins: [
			ownerrez({
				webhookSecret: secret,
				webhookHooks: {
					property: {
						updated: {
							before: (ctx, args) => {
								seen(args.payload);
								return { ctx, args };
							},
						},
					},
				},
			}),
		],
	});
	const result = await processWebhook(
		corsair,
		request.headers,
		request.rawBody,
	);
	expect(result).toMatchObject({
		plugin: 'ownerrez',
		action: 'property.updated',
		response: { success: true },
	});
	expect(seen).toHaveBeenCalledWith({
		event: 'property.entity_update',
		deliveryId: documented.id,
		userId: 56789,
		entityId: 12345,
		categories: ['descriptions'],
	});
	expect(
		plugin.webhookSchemas!['property.updated']!.payload!.safeParse(
			seen.mock.calls[0]![0],
		).success,
	).toBe(true);
});

test.each([
	...[
		'booking',
		'guest',
		'inquiry',
		'property',
		'quote',
		'surcharge',
		'task',
		'expense',
		'review',
		'note',
		'thread',
	].map((type) => [type, type]),
	['thread_message', 'message'],
])('names every change of a %s', (entity_type, group) => {
	for (const [action, verb] of [
		['entity_create', 'created'],
		['entity_update', 'updated'],
		['entity_delete', 'deleted'],
	])
		expect(
			contract.eventName(delivery({ ...documented, entity_type, action })),
		).toBe(`${group}.${verb}`);
});

test('reads a removed app and the test delivery, and nothing else', () => {
	expect(
		contract.eventName(
			delivery({
				id: 'a',
				user_id: 1,
				action: 'application_authorization_revoked',
			}),
		),
	).toBe('application.revoked');
	// The delivery of "Send a Test Webhook" in the reference.
	expect(
		contract.eventName(
			delivery({
				...documented,
				action: 'webhook_test',
				entity_type: 'api_application',
			}),
		),
	).toBe('application.tested');
	for (const other of [
		{ ...documented, entity_type: 'constructor' },
		{ ...documented, id: undefined },
	])
		expect(contract.eventName(delivery(other))).toBeNull();
	for (const rawBody of ['', '[]', 'x'])
		expect(contract.eventName({ ...delivery({}), rawBody })).toBeNull();
});

test('refuses a delivery without the right password', async () => {
	const good = delivery(documented);
	for (const bad of [
		delivery(documented, 'another password'),
		delivery(documented, ''),
		{ ...good, headers: {} },
		{ ...good, headers: { authorization: 'Basic' } },
		{ ...good, headers: { authorization: `Bearer ${secret}` } },
		{
			...good,
			headers: {
				authorization: `Basic ${Buffer.from(secret.replace(':', '')).toString('base64')}`,
			},
		},
	])
		expect(await contract.verify(bad, secret)).toBe(false);
	expect(await contract.verify(delivery(documented, ''), ' ')).toBe(false);
});

describe('one app with several accounts', () => {
	async function connected(
		run: (client: ReturnType<typeof make>, seen: jest.Mock) => Promise<void>,
	) {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'ownerrez', 'west');
			const first = await db
				.selectFrom('corsair_accounts')
				.selectAll()
				.executeTakeFirstOrThrow();
			for (const tenant_id of ['east', 'default'])
				await db
					.insertInto('corsair_accounts')
					.values({ ...first, id: `${tenant_id}-account`, tenant_id })
					.execute();
			const seen = jest.fn();
			const client = make(db, seen);
			await client.keys.ownerrez.issue_new_dek();
			await client.keys.ownerrez.set_webhook_secret(secret);
			for (const [tenant, user] of [
				['west', '1'],
				['east', '2'],
				['default', undefined],
			] as const) {
				const { keys } = client.withTenant(tenant).ownerrez;
				await keys.issue_new_dek();
				if (user) await keys.set_ownerrez_user_id(user);
			}
			await run(client, seen);
		} finally {
			cleanup();
		}
	}
	const make = (
		database: ReturnType<typeof createTestDatabase>['db'],
		seen: jest.Mock,
	) =>
		createCorsair({
			database,
			kek: randomBytes(32).toString('base64'),
			multiTenancy: true,
			plugins: [
				ownerrez({
					authType: 'oauth_2',
					webhookHooks: {
						property: {
							updated: {
								before: (ctx, args) => {
									seen(ctx.tenantId, args.payload.userId);
									return { ctx, args };
								},
							},
						},
					},
				}),
			],
		});
	const send = (
		client: ReturnType<typeof make>,
		user_id: number,
		query?: { tenantId: string },
	) => {
		const { headers, rawBody } = delivery({ ...documented, user_id });
		return processWebhook(client, headers, rawBody, query);
	};

	it('gives each event to the account that signed in', async () => {
		await connected(async (client, seen) => {
			for (const user of [1, 2])
				expect((await send(client, user)).response?.success).toBe(true);
			expect(seen.mock.calls).toEqual([
				['west', 1],
				['east', 2],
			]);
		});
	});

	it('gives an event of an unknown or another account to nobody', async () => {
		await connected(async (client, seen) => {
			jest.spyOn(console, 'error').mockImplementation(() => undefined);
			expect((await send(client, 3)).response?.success).toBe(false);
			expect(
				(await send(client, 2, { tenantId: 'west' })).response,
			).toMatchObject({ success: false, statusCode: 403 });
			expect(seen).not.toHaveBeenCalled();
		});
	});

	it('links an account by the user in the token reply', async () => {
		const link = plugin.oauthWebhookTenantLinkResolver!;
		expect(await link({ access_token: 'a', user_id: 56789 })).toEqual({
			linkType: 'ownerrez_user_id',
			externalId: '56789',
		});
		expect(await link({ access_token: 'a' })).toBeNull();
	});
});
