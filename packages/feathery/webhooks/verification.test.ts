import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { feathery } from '../index';
import { FEATHERY_SECRET_HEADER } from './index';

const alpha = 'test-only-feathery-alpha-secret';
const beta = 'test-only-feathery-beta-secret';

function message(form: string) {
	return JSON.stringify({
		feathery_form_id: form,
		feathery_form_name: 'My Form',
		feathery_user_id: 'alice_smith_submission',
		feathery_step_id: 'Step 1',
		field_details: [
			{
				field: 'Age',
				internal_id: 'age-field',
				type: 'integer_field',
				label: 'Age',
			},
		],
		Age: 21,
	});
}

it('routes by form ID and rejects the other tenant’s static credential', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'feathery', 'alpha');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'feathery-account-beta',
				tenant_id: 'beta',
				integration_id: 'feathery-integration',
				created_at: now,
				updated_at: now,
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [feathery()],
			database: db.db,
			multiTenancy: true,
			kek: Buffer.alloc(32, 41).toString('base64'),
		});
		for (const [tenant, form, key] of [
			['alpha', 'aSdsa5', alpha],
			['beta', 'abcdef', beta],
		] as const) {
			const keys = corsair.withTenant(tenant).feathery.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_form_id(form);
			await keys.set_webhook_secrets(JSON.stringify({ [form]: key }));
			await expect(
				processWebhook(
					corsair,
					{ [FEATHERY_SECRET_HEADER]: key },
					message(form),
				),
			).resolves.toMatchObject({
				action: 'events.submissionReceived',
				response: { success: true },
			});
		}
		await expect(
			processWebhook(
				corsair,
				{ [FEATHERY_SECRET_HEADER]: beta },
				message('aSdsa5'),
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	} finally {
		db.cleanup();
	}
});

it('matches a Hub-verified replay after the secret header was stripped', async () => {
	const corsair = createCorsair({ plugins: [feathery()] });
	await expect(
		processWebhook(corsair, {}, message('aSdsa5'), undefined, {
			plugin: 'feathery',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'events.submissionReceived',
		response: { success: true },
	});
});
