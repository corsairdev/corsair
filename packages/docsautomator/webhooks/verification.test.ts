import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { docsautomator } from '../index';
import { SECRET_HEADER, WORKSPACE_HEADER } from './index';

const alpha = 'test-only-docsautomator-alpha-secret';
const beta = 'test-only-docsautomator-beta-secret';

function message(workspace: string) {
	return JSON.stringify({
		event: 'document.created',
		documentName: 'Example document',
		logId: workspace,
		pdfUrl: 'https://files.docsautomator.co/f/document.pdf',
		signingLinks: ['https://sign.example.test/s/private'],
	});
}

it('routes by the public workspace header and rejects the other tenant’s static credential', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'docsautomator', 'alpha');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'docsautomator-account-beta',
				tenant_id: 'beta',
				integration_id: 'docsautomator-integration',
				created_at: now,
				updated_at: now,
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [docsautomator()],
			database: db.db,
			multiTenancy: true,
			kek: Buffer.alloc(32, 41).toString('base64'),
		});
		for (const [tenant, form, key] of [
			['alpha', 'aSdsa5', alpha],
			['beta', 'abcdef', beta],
		] as const) {
			const keys = corsair.withTenant(tenant).docsautomator.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_workspace_id(form);
			await keys.set_webhook_secret(key);
			await expect(
				processWebhook(
					corsair,
					{ [SECRET_HEADER]: key, [WORKSPACE_HEADER]: form },
					message(form),
				),
			).resolves.toMatchObject({
				action: 'events.notification',
				response: { success: true },
			});
		}
		await expect(
			processWebhook(
				corsair,
				{ [SECRET_HEADER]: beta, [WORKSPACE_HEADER]: 'aSdsa5' },
				message('aSdsa5'),
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
	} finally {
		db.cleanup();
	}
});

it('matches a Hub-verified replay after the secret header was stripped', async () => {
	const corsair = createCorsair({ plugins: [docsautomator()] });
	await expect(
		processWebhook(corsair, {}, message('aSdsa5'), undefined, {
			plugin: 'docsautomator',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'events.notification',
		response: { success: true },
	});
});

it.each(['esign.session_declined', 'esign.email_sent', 'esign.email_failed'])(
	'dispatches %s',
	async (event) => {
		const corsair = createCorsair({
			plugins: [docsautomator({ webhookSecret: alpha })],
		});
		const body = JSON.stringify({ event, sessionId: 'session-example' });
		const headers = {
			[SECRET_HEADER]: alpha,
			[WORKSPACE_HEADER]: 'workspace-example',
		};
		await expect(processWebhook(corsair, headers, body)).resolves.toMatchObject(
			{ action: 'events.notification', response: { success: true } },
		);
	},
);
