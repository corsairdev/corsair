import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { opnform } from '../index';

const formId = 123;
const submissionId = 456;
const firstSecret = 'test-signing-secret-alpha';
const secondSecret = 'test-signing-secret-beta';

function delivery(form: number, secret: string) {
	// The fields and payload shape come from OpnForm's validating signatures guide.
	const body = JSON.stringify(
		{
			form_id: form,
			form_title: 'Contact Form',
			form_slug: 'contact-form',
			submission_id: submissionId,
			submission: { Name: 'Jane Doe' },
			data: { 'field-id': { value: 'Jane Doe', name: 'Name', type: 'text' } },
		},
		null,
		2,
	);
	return {
		body,
		headers: {
			'content-type': 'application/json',
			'x-webhook-signature': `sha256=${createHmac('sha256', secret).update(body).digest('hex')}`,
		},
	};
}

it('selects the tenant by form ID and authenticates the original bytes', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'opnform', 'alpha');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'opnform-account-beta',
				tenant_id: 'beta',
				integration_id: 'opnform-integration',
				created_at: now,
				updated_at: now,
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [opnform()],
			database: db.db,
			multiTenancy: true,
			kek: Buffer.alloc(32, 39).toString('base64'),
		});
		for (const [tenant, form, secret] of [
			['alpha', formId, firstSecret],
			['beta', 124, secondSecret],
		] as const) {
			const keys = corsair.withTenant(tenant).opnform.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_form_id(String(form));
			await keys.set_webhook_signing(JSON.stringify({ [form]: { secret } }));
			const signed = delivery(form, secret);
			await expect(
				processWebhook(corsair, signed.headers, signed.body),
			).resolves.toMatchObject({
				action: 'events.submissionCreated',
				response: { success: true },
			});
			await expect(
				processWebhook(corsair, signed.headers, signed.body + '\n'),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
		}
		const forged = delivery(formId, secondSecret);
		await expect(
			processWebhook(corsair, forged.headers, forged.body),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	} finally {
		db.cleanup();
	}
});

it('matches a Hub-verified retry using only the payload', async () => {
	const corsair = createCorsair({ plugins: [opnform()] });
	const { body } = delivery(formId, firstSecret);
	await expect(
		processWebhook(
			corsair,
			{ 'content-type': 'application/json' },
			body,
			undefined,
			{
				plugin: 'opnform',
				hubVerified: true,
			},
		),
	).resolves.toMatchObject({
		action: 'events.submissionCreated',
		response: { success: true },
	});
});

it('requires tenantId for a self-hosted form callback', async () => {
	const corsair = createCorsair({
		plugins: [
			opnform({
				apiOrigin: 'https://forms.example.test',
				webhookSigning: { [formId]: { secret: firstSecret } },
			}),
		],
	});
	const { body, headers } = delivery(formId, firstSecret);
	await expect(processWebhook(corsair, headers, body)).resolves.toMatchObject({
		response: { success: false, statusCode: 400 },
	});
	await expect(
		processWebhook(corsair, headers, body, { tenantId: 'default' }),
	).resolves.toMatchObject({ response: { success: true } });
});
