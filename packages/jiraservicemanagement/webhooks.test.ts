import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { jiraservicemanagement } from './index';

const secret = randomBytes(32).toString('hex');
const contract = jiraservicemanagement().webhookContract!;
const url = 'https://example.org/hooks/jiraservicemanagement';
function signed(name: string) {
	const rawBody = JSON.stringify({
		webhookEvent: name,
		issue: { id: '10001', key: 'IT-5', fields: { summary: 'sensitive' } },
	});
	const headers = {
		'x-hub-signature':
			'sha256=' + createHmac('sha256', secret).update(rawBody).digest('hex'),
	};

	return { url, headers, rawBody, query: {} };
}
it.each(
	Object.entries({
		'jira:issue_created': 'issues.created',
		'jira:issue_updated': 'issues.updated',
		'jira:issue_deleted': 'issues.deleted',
	}),
)('authenticates and routes %s', async (name, path) => {
	const request = signed(name);
	expect(await contract.verify(request, secret)).toBe(true);
	expect(contract.eventName(request)).toBe(path);
	expect(
		await contract.verify(
			{ ...request, rawBody: request.rawBody + ' ' },
			secret,
		),
	).toBe(false);
	expect(await contract.verify(request, '')).toBe(false);
	expect(await contract.verify(request, randomBytes(32).toString('hex'))).toBe(
		false,
	);
	const [group, action] = path.split('.');
	if (!group || !action) throw new Error('Bad event name');
	const after = jest.fn();
	const before = jest.fn((ctx, args) => ({ ctx, args }));
	const app = createCorsair({
		plugins: [
			jiraservicemanagement({
				webhookSecret: secret,
				webhookHooks: { [group]: { [action]: { after, before } } },
			}),
		],
	});
	expect(
		jiraservicemanagement().pluginWebhookMatcher?.({
			headers: request.headers,
			body: request.rawBody,
		}),
	).toBe(true);
	const result = await processWebhook(
		app,
		request.headers,
		request.rawBody,
		undefined,
		{ plugin: 'jiraservicemanagement' },
	);
	expect(result).toMatchObject({
		plugin: 'jiraservicemanagement',
		action: path,
		response: { success: true },
	});
	expect(before).toHaveBeenCalledTimes(1);
	expect(JSON.stringify(before.mock.calls[0]?.[1].payload)).not.toContain(
		'sensitive',
	);
	expect(JSON.stringify(after.mock.calls[0]?.[1].data)).not.toContain(
		'sensitive',
	);
	await processWebhook(app, request.headers, request.rawBody + ' ', undefined, {
		plugin: 'jiraservicemanagement',
	});
	expect(before).toHaveBeenCalledTimes(1);
});

it('routes a signed delivery to the configured second account and refuses a missing account', async () => {
	const { createIntegrationAndAccount, createTestDatabase } = await import(
		'corsair/tests'
	);
	const { db, cleanup } = createTestDatabase();
	try {
		const name = 'jiraservicemanagement';
		const tenantId = 'desk-team';
		await createIntegrationAndAccount(db, name, tenantId);
		const row = await db
			.selectFrom('corsair_accounts')
			.selectAll()
			.executeTakeFirstOrThrow();
		const accountId = 'second-desk';
		await db
			.insertInto('corsair_accounts')
			.values({
				...row,
				id: accountId,
				created_at: new Date(Date.now() + 1000),
			})
			.execute();
		const after = jest.fn();
		const app = createCorsair({
			plugins: [
				jiraservicemanagement({
					webhookHooks: { issues: { created: { after } } },
				}),
			],
			multiTenancy: true,
			multiAccount: true,
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		for (const id of [row.id, accountId]) {
			const keys = app.withTenant(tenantId, {
				accounts: { jiraservicemanagement: id },
			}).jiraservicemanagement.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_signature(
				id === accountId ? secret : randomBytes(32).toString('hex'),
			);
		}
		const { headers, rawBody } = signed('jira:issue_created');
		const receive = (id: string) =>
			processWebhook(
				app,
				headers,
				rawBody,
				{ tenantId },
				{ plugin: name, accountId: id, accountRequired: true },
			);
		expect((await receive(row.id)).response).toMatchObject({
			success: false,
			statusCode: 401,
		});
		expect((await receive('missing')).response).toMatchObject({
			success: false,
			statusCode: 503,
		});
		expect(after).not.toHaveBeenCalled();
		expect((await receive(accountId)).response).toMatchObject({
			success: true,
		});
		expect(after).toHaveBeenCalledTimes(1);
	} finally {
		cleanup();
	}
});
