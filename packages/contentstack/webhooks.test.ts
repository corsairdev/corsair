import { constants, createHmac, generateKeyPairSync, sign } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { contentstack } from './index';

const stackKey = 'blt-test-stack';
const secret = 'test signing secret';
const headers = { 'content-type': 'application/json' };

function entryUpdate(key = stackKey) {
	return {
		module: 'entry',
		event: 'update',
		api_key: key,
		triggered_at: new Date().toISOString(),
		data: {
			entry: {
				title: 'Webhook Entry',
				url: '/webhook-entry',
				locale: 'en-us',
				uid: 'blt00000000000000a9',
				tags: [],
				_version: 2,
			},
			content_type: { title: 'Webhook created', uid: 'webhookcreated' },
		},
	};
}

function signed(
	raw: string,
	key = secret,
	timestamp = Math.floor(Date.now() / 1000),
) {
	const signature = createHmac('sha256', key)
		.update(`${timestamp}.${raw}`)
		.digest('hex');
	return {
		...headers,
		'x-contentstack-hmac-signature': `t=${timestamp},v1=${'0'.repeat(64)},v1=${signature}`,
	};
}

it('verifies a rotated HMAC on the exact raw bytes and strips the stack key', async () => {
	const after = jest.fn();
	const corsair = createCorsair({
		plugins: [
			contentstack({
				stackKey,
				webhookSecret: secret,
				webhookHooks: { entry: { updated: { after } } },
			}),
		],
	});
	const raw = JSON.stringify(entryUpdate(), null, 2);
	await expect(
		processWebhook(corsair, signed(raw), raw),
	).resolves.toMatchObject({
		action: 'entry.updated',
		response: { success: true },
	});
	expect(after).toHaveBeenCalledTimes(1);
	await expect(
		processWebhook(corsair, signed(raw), JSON.stringify(entryUpdate())),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
	await expect(
		processWebhook(
			corsair,
			signed(raw, secret, Math.floor(Date.now() / 1000) - 7200),
			raw,
		),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
});

it('preserves the public asset path on a verified delivery and masks query credentials', async () => {
	const corsair = createCorsair({
		plugins: [contentstack({ stackKey, webhookSecret: secret })],
	});
	const publicUrl = `https://assets.contentstack.io/v3/assets/${stackKey}/asset-id/revision/photo.png`;
	const payload = {
		...entryUpdate(),
		module: 'asset',
		data: { asset: { url: `${publicUrl}?token=mock-access` } },
	};
	const raw = JSON.stringify(payload);
	const { data, success } =
		await corsair.contentstack.webhooks.asset.updated.handler({
			payload,
			rawBody: raw,
			headers: signed(raw),
		});
	expect(success).toBe(true);
	expect(data).toMatchObject({
		data: { asset: { url: `${publicUrl}?token=[REDACTED]` } },
	});
	expect(data).not.toHaveProperty('api_key');
});

it('verifies an RSA-PSS certificate signature with the regional public key', async () => {
	const pair = generateKeyPairSync('rsa', { modulusLength: 2048 });
	const publicKey = pair.publicKey.export({ type: 'pkcs1', format: 'pem' });
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json({ 'signing-key': publicKey }));
	const raw = JSON.stringify(entryUpdate());
	const sig = sign('sha256', Buffer.from(raw), {
		key: pair.privateKey,
		padding: constants.RSA_PKCS1_PSS_PADDING,
		saltLength: 32,
	}).toString('base64');
	const corsair = createCorsair({
		plugins: [contentstack({ stackKey, region: 'aws-au' })],
	});
	await expect(
		processWebhook(
			corsair,
			{ ...headers, 'x-contentstack-request-signature': `v1=${sig}` },
			raw,
		),
	).resolves.toMatchObject({
		action: 'entry.updated',
		response: { success: true },
	});
	expect(fetch).toHaveBeenCalledWith(
		'https://au-app.contentstack.com/.well-known/public-keys.json',
		expect.any(Object),
	);
	await expect(
		processWebhook(
			corsair,
			{ ...headers, 'x-contentstack-request-signature': `v1=${sig}` },
			raw.replace('Webhook Entry', 'Changed Title'),
		),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
});

it('returns a retryable 503 when the Contentstack key service is unavailable', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(new Response(null, { status: 503 }));
	const raw = JSON.stringify(entryUpdate());
	const corsair = createCorsair({
		plugins: [contentstack({ stackKey, region: 'aws-eu' })],
	});
	await expect(
		processWebhook(
			corsair,
			{ ...headers, 'x-contentstack-request-signature': 'v1=YWJj' },
			raw,
		),
	).resolves.toMatchObject({ response: { statusCode: 503 } });
});

it('matches a Hub retry by module and event after its signature header was stripped', async () => {
	const raw = JSON.stringify(entryUpdate());
	await expect(
		processWebhook(
			createCorsair({ plugins: [contentstack()] }),
			headers,
			raw,
			undefined,
			{ plugin: 'contentstack', hubVerified: true },
		),
	).resolves.toMatchObject({
		action: 'entry.updated',
		response: { success: true },
	});
	expect(fetch).not.toHaveBeenCalled();
});

it('routes two stacks through the keys API and rejects cross-stack signatures', async () => {
	const testDb = createTestDatabase();
	try {
		await createIntegrationAndAccount(testDb.db, 'contentstack', 'eu');
		const now = new Date();
		await testDb.db
			.insertInto('corsair_accounts')
			.values({
				id: 'contentstack-account-us',
				created_at: now,
				updated_at: now,
				tenant_id: 'us',
				integration_id: 'contentstack-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [
				contentstack({
					key: 'default-only',
					stackKey,
					region: 'aws-au',
					webhookSecret: 'default-only',
				}),
			],
			database: testDb.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		for (const tenant of ['eu', 'us']) {
			const { keys } = corsair.withTenant(tenant).contentstack;
			await keys.issue_new_dek();
			await keys.set_stack_key(`blt-${tenant}-stack`);
			await keys.set_region(tenant === 'eu' ? 'aws-eu' : 'aws-na');
			await keys.set_contentstack_hmac_secret(`test-${tenant}-secret`);
			await keys.set_api_key(`test-${tenant}-management`);
		}
		const eu = JSON.stringify(entryUpdate('blt-eu-stack'));
		const us = JSON.stringify(entryUpdate('blt-us-stack'));
		await expect(
			processWebhook(corsair, signed(eu, 'test-eu-secret'), eu),
		).resolves.toMatchObject({
			action: 'entry.updated',
			response: { success: true },
		});
		await expect(
			processWebhook(corsair, signed(us, 'test-eu-secret'), us),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		await expect(
			processWebhook(corsair, signed(us, 'test-us-secret'), us),
		).resolves.toMatchObject({
			action: 'entry.updated',
			response: { success: true },
		});
		const unknown = JSON.stringify(entryUpdate('blt-unknown'));
		await expect(
			processWebhook(corsair, signed(unknown, 'default-only'), unknown),
		).resolves.toMatchObject({ response: { success: false } });
		jest
			.mocked(fetch)
			.mockResolvedValueOnce(Response.json({ content_types: [] }));
		await expect(
			corsair.withTenant('eu').contentstack.api.contentTypes.list({}),
		).resolves.toEqual({ content_types: [] });
		const [url, request] = jest.mocked(fetch).mock.lastCall ?? [];
		expect(String(url)).toBe(
			'https://eu-api.contentstack.com/v3/content_types',
		);
		expect(new Headers(request?.headers).get('api_key')).toBe('blt-eu-stack');
		expect(new Headers(request?.headers).get('authorization')).toBe(
			'test-eu-management',
		);
	} finally {
		await testDb.cleanup();
	}
});
