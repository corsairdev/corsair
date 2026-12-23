import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { sharefile } from '../index';
import { verifySharefileSignature } from './index';

const kek = '0123456789abcdef0123456789abcdef';
const accounts = {
	first: {
		subscription: 'w123',
		id: 'a123',
		origin: 'https://mycompany.sf-api.com',
		key: Buffer.from('first-sharefile-signing-key'),
	},
	second: {
		subscription: 'w124',
		id: 'a124',
		origin: 'https://secondary.sf-api.com',
		key: Buffer.from('second-sharefile-signing-key'),
	},
};
const uploaded = {
	WebhookSubscriptionId: 'w123',
	AccountInfo: {
		AccountId: 'a123',
		Subdomain: 'mycompany',
		AppControlPlane: 'sharefile.com',
		ApiControlPlane: 'sf-api.com',
	},
	Event: {
		Timestamp: '2017-05-21T14:31:21.488137Z',
		OperationName: 'Upload',
		ResourceType: 'File',
		Resource: { Id: 'fi123', Parent: { Id: 'fo123' } },
	},
};

function delivery(
	payload: unknown,
	key: Buffer,
	channel = 'primary',
	stamp = new Date().toISOString(),
) {
	const body = JSON.stringify(payload, null, 2);
	const signature = createHmac('sha256', key)
		.update(body)
		.update(stamp)
		.digest('base64');
	return {
		headers: {
			'Content-Type': 'application/json',
			'SF-WEBHOOK-TIMESTAMP': stamp,
			[`SF-WEBHOOK-SIGNATURE-${channel.toUpperCase()}`]: signature,
		},
		body,
	};
}

it('accepts rotation keys only for their corresponding header and original payload', () => {
	const time = '2025-04-23T11:00:00.000Z';
	const key = accounts.first.key;
	const valid = delivery(uploaded, key, 'secondary', time);
	const keys = { secondary: key.toString('base64') };
	expect(
		verifySharefileSignature(valid.headers, valid.body, keys, Date.parse(time)),
	).toBe(true);
	expect(
		verifySharefileSignature(
			valid.headers,
			valid.body,
			{ primary: keys.secondary },
			Date.parse(time),
		),
	).toBe(false);
	expect(
		verifySharefileSignature(
			valid.headers,
			`${valid.body} `,
			keys,
			Date.parse(time),
		),
	).toBe(false);
	expect(
		verifySharefileSignature(
			valid.headers,
			valid.body,
			keys,
			Date.parse(time) + 900_001,
		),
	).toBe(false);
});

it('routes signed events by subscription and uses the matching tenant’s OData host and token', async () => {
	let advanceClock: (() => void) | undefined;
	const before = jest.fn(
		(
			ctx: import('../index').SharefileContext,
			args: import('corsair/core').WebhookRequest,
		) => {
			advanceClock?.();
			return { ctx, args, continue: true as const };
		},
	);

	const database = createTestDatabase();
	try {
		await createIntegrationAndAccount(database.db, 'sharefile', 'first');
		const now = new Date();
		await database.db
			.insertInto('corsair_accounts')
			.values({
				id: 'sharefile-account-second',
				tenant_id: 'second',
				integration_id: 'sharefile-integration',
				created_at: now,
				updated_at: now,
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const client = createCorsair({
			plugins: [
				sharefile({
					key: 'default-key',
					apiOrigin: accounts.first.origin,
					webhookHooks: { files: { deleted: { before } } },
				}),
			],
			database: database.db,
			kek,
			multiTenancy: true,
		});
		for (const [tenant, account] of Object.entries(accounts)) {
			const keys = client.withTenant(tenant).sharefile.keys;
			await keys.issue_new_dek();
			await keys.set_api_key(`${tenant}-account-bearer`);
			await keys.set_api_origin(account.origin);
			await keys.set_account_id(account.id);
			await keys.set_subscription_id(account.subscription);
			await keys.set_webhook_signature(account.key.toString('base64'));
		}
		const first = delivery(uploaded, accounts.first.key);
		await expect(
			processWebhook(client, first.headers, first.body),
		).resolves.toMatchObject({
			action: 'files.uploaded',
			response: { success: true },
		});
		const other = {
			...uploaded,
			WebhookSubscriptionId: 'w124',
			AccountInfo: { ...uploaded.AccountInfo, AccountId: 'a124' },
			Event: { ...uploaded.Event, OperationName: 'Delete' },
		};
		const second = delivery(other, accounts.second.key);
		await expect(
			processWebhook(client, second.headers, second.body),
		).resolves.toMatchObject({
			action: 'files.deleted',
			response: { success: true },
		});
		const wrong = delivery(other, accounts.first.key);
		await expect(
			processWebhook(client, wrong.headers, wrong.body),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		expect(before).toHaveBeenCalledTimes(1);
		const bound = client.withTenant('second').sharefile.webhooks.files.deleted;
		const unrelated = {
			...other,
			Event: { ...other.Event, OperationName: 'Upload' },
		};
		const signedUnrelated = delivery(unrelated, accounts.second.key);
		await expect(
			bound.handler({
				headers: signedUnrelated.headers,
				rawBody: signedUnrelated.body,
				payload: unrelated,
			}),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
		expect(before).toHaveBeenCalledTimes(1);
		const nowMs = Date.now();
		const clock = jest.spyOn(Date, 'now').mockReturnValue(nowMs);
		try {
			advanceClock = () => clock.mockReturnValue(nowMs + 2_000);
			const aging = delivery(
				other,
				accounts.second.key,
				'primary',
				new Date(nowMs - 899_000).toISOString(),
			);
			const incoming = {
				headers: aging.headers,
				rawBody: aging.body,
				payload: other,
			};
			await expect(bound.handler(incoming)).resolves.toMatchObject({
				success: true,
			});
			expect(before).toHaveBeenCalledTimes(2);
			await expect(bound.handler(incoming)).resolves.toMatchObject({
				success: false,
				statusCode: 401,
			});
			expect(before).toHaveBeenCalledTimes(2);
		} finally {
			clock.mockRestore();
		}

		const request = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response(JSON.stringify({ Id: 'u123' }), {
				headers: { 'content-type': 'application/json' },
			}),
		);
		await client.withTenant('second').sharefile.api.users.getCurrent({});
		expect(String(request.mock.calls[0]?.[0])).toBe(
			'https://secondary.sf-api.com/sf/v3/Users',
		);
		expect(
			new Headers(request.mock.calls[0]?.[1]?.headers).get('Authorization'),
		).toBe('Bearer second-account-bearer');
	} finally {
		database.cleanup();
	}
});

it('accepts a trusted Hub retry after the signature headers were stripped', async () => {
	const client = createCorsair({ plugins: [sharefile()] });
	await expect(
		processWebhook(
			client,
			{ 'content-type': 'application/json' },
			JSON.stringify(uploaded),
			undefined,
			{ plugin: 'sharefile', hubVerified: true },
		),
	).resolves.toMatchObject({
		action: 'files.uploaded',
		response: { success: true },
	});
});
