import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { cloudtalk, cloudtalkWebhookSchemas } from './index';

const signingKey = Buffer.from('fixture-only-signing-key');
const secret = 'whsec_' + signingKey.toString('base64');
const payload = {
	event_id: '3f9a2b4c-8d1e-8a2b-9c3d-4e5f60718293',
	type: 'contact.created',
	version: 'v1',
	occurred_at: '2026-08-17T09:34:21.512Z',
	company_id: '123456',
	data: { id: '44210', name: 'Jane Doe', created_at: '2026-08-17T09:34:21Z' },
};
function sign(
	body: string,
	key = signingKey,
	stamp = Math.floor(Date.now() / 1000),
) {
	const delivery = 'msg_demo_fixture';
	return {
		'svix-id': delivery,
		'svix-timestamp': String(stamp),
		'svix-signature':
			'v1,' +
			createHmac('sha256', key)
				.update(`${delivery}.${stamp}.${body}`)
				.digest('base64'),
	};
}

it('validates each published event envelope and dispatches it with the signed body', async () => {
	const app = createCorsair({
		plugins: [
			cloudtalk({ companyId: payload.company_id, signingSecret: secret }),
		],
	});
	const expectedNames = Object.keys(cloudtalkWebhookSchemas);
	expect(expectedNames).toHaveLength(34);
	for (const template of expectedNames) {
		const name = template as keyof typeof cloudtalkWebhookSchemas;
		const type = name.replace(/[A-Z]/g, (letter) => '_' + letter.toLowerCase());
		const delivery = { ...payload, type };
		const body = JSON.stringify(delivery, null, 2);
		expect(
			cloudtalkWebhookSchemas[name].response.parse(delivery),
		).toMatchObject({ type });
		await expect(processWebhook(app, sign(body), body)).resolves.toMatchObject({
			action: name,
			response: { success: true },
		});
	}
});

it('accepts multiple Svix signing candidates and rejects changed bodies, stale attempts and malformed timestamps', async () => {
	const app = createCorsair({
		plugins: [
			cloudtalk({ companyId: payload.company_id, signingSecret: secret }),
		],
	});
	const body = JSON.stringify(payload, null, 2);
	const headers = sign(body);
	const first = sign(body, Buffer.from('a-different-test-key'))[
		'svix-signature'
	];
	await expect(
		processWebhook(
			app,
			{ ...headers, 'svix-signature': first + ' ' + headers['svix-signature'] },
			body,
		),
	).resolves.toMatchObject({ response: { success: true } });
	await expect(
		processWebhook(app, headers, JSON.stringify(payload)),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
	await expect(
		processWebhook(
			app,
			sign(body, signingKey, Math.floor(Date.now() / 1000) - 301),
			body,
		),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
	await expect(
		processWebhook(app, { ...headers, 'svix-timestamp': 'NaN' }, body),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
});

it('looks up a public company ID before selecting its signing secret', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'cloudtalk', 'west');
		const time = new Date();
		await db
			.insertInto('corsair_accounts')
			.values({
				id: 'cloudtalk-account-east',
				created_at: time,
				updated_at: time,
				tenant_id: 'east',
				integration_id: 'cloudtalk-integration',
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const seen: string[] = [];
		const app = createCorsair({
			plugins: [
				cloudtalk({
					webhookHooks: {
						contact: {
							created: {
								after: async (ctx) => {
									seen.push(ctx.tenantId ?? 'default');
								},
							},
						},
					},
				}),
			],
			database: db,
			kek: Buffer.alloc(32, 8).toString('base64'),
			multiTenancy: true,
		});
		await app.keys.cloudtalk.issue_new_dek();
		for (const [tenant, id] of [
			['west', '831'],
			['east', '832'],
		] as const) {
			const keys = app.withTenant(tenant).cloudtalk.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_company_id(id);
			const material = Buffer.from('unit-' + tenant);
			await keys.set_webhook_signing_secret(
				'whsec_' + material.toString('base64'),
			);
			const body = JSON.stringify({ ...payload, company_id: id });
			await expect(
				processWebhook(app, sign(body, material), body),
			).resolves.toMatchObject({ response: { success: true } });
			await expect(
				processWebhook(app, sign(body, signingKey), body),
			).resolves.toMatchObject({ response: { statusCode: 401 } });
		}
		expect(seen).toEqual(['west', 'east']);
	} finally {
		cleanup();
	}
});

it('ignores unrelated Svix events without a CloudTalk company ID', async () => {
	const app = createCorsair({
		plugins: [
			cloudtalk({ companyId: payload.company_id, signingSecret: secret }),
		],
	});
	const raw = JSON.stringify({
		type: 'contact.created',
		created_at: '2026-10-01',
		data: { id: 'sample' },
	});
	await expect(processWebhook(app, sign(raw), raw)).resolves.toMatchObject({
		plugin: null,
	});
});

it('requires a contact ID in a signed deletion', async () => {
	const app = createCorsair({
		plugins: [
			cloudtalk({ companyId: payload.company_id, signingSecret: secret }),
		],
	});
	const raw = JSON.stringify({
		...payload,
		type: 'contact.deleted',
		data: { id: [] },
	});
	await expect(processWebhook(app, sign(raw), raw)).resolves.toMatchObject({
		response: { statusCode: 400 },
	});
});
