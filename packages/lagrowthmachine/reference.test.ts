import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { lagrowthmachine } from './index';

const inlineWorkspace = '64b7f0c2a1d3e4f5a6b7c8d9';
const savedWorkspace = '6650a1b2c3d4e5f6a7b8c920';
const api = () =>
	createCorsair({ plugins: [lagrowthmachine({ key: 'mock-lgm-token' })] });

it('follows skip and limit on the campaigns resource', async () => {
	const corsair = api();
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				statusCode: 200,
				campaigns: [{ id: inlineWorkspace, name: 'Outbound', status: 'READY' }],
				total: 2,
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				statusCode: 200,
				campaigns: [{ id: savedWorkspace, name: 'Referral', status: 'PAUSED' }],
				total: 2,
			}),
		);
	for (const [skip, id] of [
		[0, inlineWorkspace],
		[1, savedWorkspace],
	] as const) {
		const page = await corsair.lagrowthmachine.api.campaigns.list({
			skip,
			limit: 1,
		});
		expect(page.campaigns?.[0]?.id).toBe(id);
	}
	expect(
		mock.mock.calls.map(([url, init]) => [
			String(url),
			init?.method,
			new Headers(init?.headers).get('Authorization'),
		]),
	).toEqual([
		[
			'https://apiv2.lagrowthmachine.com/flow/campaigns?limit=1&skip=0',
			'GET',
			'Bearer mock-lgm-token',
		],
		[
			'https://apiv2.lagrowthmachine.com/flow/campaigns?limit=1&skip=1',
			'GET',
			'Bearer mock-lgm-token',
		],
	]);
});

it('writes custom attributes and deletes an inbox webhook on their own literal routes', async () => {
	const corsair = api();
	const webhookId = '1a2b3c4d-0000-4000-8000-00000000abcd';
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				statusCode: 200,
				message:
					'Lead created and added to the audience. Added to existing audience.',
				leadId: '64b7f0c2a1d3000000000006',
			}),
		)
		.mockResolvedValueOnce(Response.json({ success: true }));
	const lead = {
		firstname: 'John',
		lastname: 'Doe',
		companyName: 'Acme',
		customAttribute1: 'Met at the Acme conference',
	};
	await expect(
		corsair.lagrowthmachine.api.leads.upsert(lead),
	).resolves.toMatchObject({ leadId: '64b7f0c2a1d3000000000006' });
	await expect(
		corsair.lagrowthmachine.api.inboxWebhooks.delete({ webhookId }),
	).resolves.toEqual({ success: true });
	expect(mock.mock.calls[0]?.[0]).toBe(
		'https://apiv2.lagrowthmachine.com/flow/leads',
	);
	expect(mock.mock.calls[0]?.[1]?.method).toBe('POST');
	expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body))).toEqual(lead);
	expect(mock.mock.calls[1]?.[0]).toBe(
		'https://apiv2.lagrowthmachine.com/flow/inboxWebhooks/1a2b3c4d-0000-4000-8000-00000000abcd',
	);
	expect(mock.mock.calls[1]?.[1]?.method).toBe('DELETE');
});

it('distinguishes unexpected successful write replies from an empty acknowledgment', async () => {
	const { api: operations } = api().lagrowthmachine;
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json([{ accessToken: 'mock-private-value' }]),
		)
		.mockResolvedValueOnce(
			new Response('<html>Proxy reply</html>', {
				headers: { 'Content-Type': 'text/html' },
			}),
		)
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(new Response('', { status: 200 }));
	const args = { campaignId: inlineWorkspace };
	await expect(operations.campaigns.duplicate(args)).resolves.toEqual({
		success: true,
		unconfirmedResponse: true,
		rawResponse: [{}],
	});
	await expect(operations.campaigns.duplicate(args)).resolves.toEqual({
		success: true,
		unconfirmedResponse: true,
	});
	await expect(operations.campaigns.duplicate(args)).resolves.toEqual({
		success: true,
	});
	await expect(operations.campaigns.list({ limit: 1 })).resolves.toEqual({
		success: true,
	});
	expect(mock).toHaveBeenCalledTimes(4);
});

it('preserves the documented access denial when a name or note is blank', async () => {
	const corsair = api();
	const body = { error: 'You are not a member of the targeted workspace' };
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async () => Response.json(body, { status: 403 }))
		.mockImplementationOnce(async () => Response.json(body, { status: 403 }));
	for (const value of ['', ' ']) {
		await expect(
			corsair.lagrowthmachine.api.leads.upsert({
				leadId: '64b7f0c2a1d3000000000006',
				firstname: value,
				note: value,
			}),
		).rejects.toMatchObject({
			status: 403,
			message:
				'LaGrowthMachine 403: You are not a member of the targeted workspace',
		});
	}
	expect(mock).toHaveBeenCalledTimes(2);
});

it('uses workspace and key options when storage is empty and prefers saved credentials', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'lagrowthmachine', 'default');
		const corsair = createCorsair({
			plugins: [
				lagrowthmachine({ key: 'mock-inline', workspaceId: inlineWorkspace }),
			],
			database: db.db,
			kek: Buffer.alloc(32, 42).toString('base64'),
		});
		await corsair.keys.lagrowthmachine.issue_new_dek();
		const account = corsair.lagrowthmachine;
		await account.keys.issue_new_dek();
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () =>
				Response.json({ statusCode: 200, members: [] }),
			);
		await account.api.members.list({});
		await account.keys.set_api_key('mock-saved');
		await account.api.members.list({});
		await account.keys.set_workspace_id(savedWorkspace);
		await account.api.members.list({});
		expect(
			mock.mock.calls.map(([, init]) => {
				const headers = new Headers(init?.headers);
				return [headers.get('authorization'), headers.get('x-lgm-workspace')];
			}),
		).toEqual([
			['Bearer mock-inline', inlineWorkspace],
			['Bearer mock-saved', inlineWorkspace],
			['Bearer mock-saved', savedWorkspace],
		]);
	} finally {
		db.cleanup();
	}
});

it('routes inbox webhooks across two stored accounts and verifies the entire token', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'lagrowthmachine', 'north');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'lagrowthmachine-account-south',
				tenant_id: 'south',
				integration_id: 'lagrowthmachine-integration',
				config: {},
				created_at: now,
				updated_at: now,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [lagrowthmachine()],
			database: db.db,
			kek: Buffer.alloc(32, 43).toString('base64'),
			multiTenancy: true,
		});
		await corsair.keys.lagrowthmachine.issue_new_dek();
		const message = {
			messageChannel: 'LINKEDIN',
			createdAt: 1767225600000,
			sent: false,
			received: true,
		};
		const event = {
			...message,
			lead: { id: '64b7f0c2a1d3000000000006' },
			messages: [message],
		};
		for (const [tenant, token] of [
			['north', 'mock-north-hook'],
			['south', 'mock-south-hook'],
		] as const) {
			const keys = corsair.withTenant(tenant).lagrowthmachine.keys;
			await keys.issue_new_dek();
			await keys.set_inbox_webhook_token(token);
			await expect(
				processWebhook(corsair, { authorization: `Bearer ${token}` }, event),
			).resolves.toMatchObject({
				plugin: 'lagrowthmachine',
				action: 'inbox.message',
				response: { success: true },
			});
		}
		await expect(
			processWebhook(
				corsair,
				{ authorization: 'Bearer mock-south-hook' },
				event,
				{ tenantId: 'north' },
			),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		await expect(
			processWebhook(corsair, {}, event, undefined, {
				plugin: 'lagrowthmachine',
				hubVerified: true,
			}),
		).resolves.toMatchObject({
			response: { success: true },
		});
	} finally {
		db.cleanup();
	}
});

it('runs the verified inbox hook with metadata and strips lead and message text', async () => {
	const after = jest.fn();
	const corsair = createCorsair({
		plugins: [
			lagrowthmachine({
				webhookHooks: { inbox: { message: { after } } },
			}),
		],
	});
	const message = {
		messageChannel: 'EMAIL',
		createdAt: 1700000000000,
		sent: true,
		received: false,
		content: 'private text',
	};
	await processWebhook(
		corsair,
		{},
		{
			...message,
			lead: { id: 'fixture-lead', email: 'private@example.test' },
			messages: [message],
		},
		undefined,
		{ plugin: 'lagrowthmachine', hubVerified: true },
	);
	expect(after).toHaveBeenCalledTimes(1);
	expect(after.mock.calls[0]?.[1]?.data).toMatchObject({
		lead: { id: 'fixture-lead' },
		sent: true,
	});
	expect(JSON.stringify(after.mock.calls[0]?.[1]?.data)).not.toContain(
		'private',
	);
});

it('sends a raw audience name and only mapped visitor fields', async () => {
	const corsair = api();
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}));
	const payload = {
		provider: 'vector' as const,
		audienceId: 'New Visitors',
		contact: { email: 'fixture@example.test', unmapped: 'unused' },
		unmapped: 'unused',
	};
	await corsair.lagrowthmachine.api.leads.importVisitor(payload);
	expect(mock.mock.calls[0]?.[0]).toBe(
		'https://apiv2.lagrowthmachine.com/flow/leads/visitors/vector/New%20Visitors',
	);
	expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body))).toEqual({
		contact: { email: 'fixture@example.test' },
	});
});
