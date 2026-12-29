import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { withoutRequestData } from './client';
import { maximizer } from './index';

const harbor = '11111111-1111-4111-8111-111111111111';
const north = '22222222-2222-4222-8222-222222222222';
const eventId = '33333333-3333-4333-8333-333333333333';
function lead(workspaceid: string) {
	return {
		id: eventId,
		workspaceid,
		timestamp: '2026-01-01T12:00:00.1234567Z',
		entity: 'Lead',
		data: {
			op: 'update',
			version: '0.8',
			new: { Key: 'TGVhZA==', CompanyName: 'Example Co.' },
		},
	};
}
function corsairForTests() {
	return createCorsair({
		plugins: [
			maximizer({
				key: 'unit-token',
				webhookWorkspaceId: harbor,
				webhookSecret: 'fixture-secret',
			}),
		],
	});
}
afterEach(() => jest.restoreAllMocks());

it('routes to two named workspace accounts and refuses the other tenant’s secret', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'maximizer', 'harbor');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'maximizer-account-northside',
				tenant_id: 'northside',
				integration_id: 'maximizer-integration',
				config: {},
				created_at: now,
				updated_at: now,
			} as never)
			.execute();
		const seen: string[] = [];
		const corsair = createCorsair({
			plugins: [
				maximizer({
					webhookHooks: {
						leads: {
							changed: {
								after: async (ctx) => {
									seen.push(ctx.tenantId ?? 'default');
								},
							},
						},
					},
				}),
			],
			database: db.db,
			kek: Buffer.alloc(32, 18).toString('base64'),
			multiTenancy: true,
		});
		await corsair.keys.maximizer.issue_new_dek();
		for (const [tenant, id, secret] of [
			['harbor', harbor, 'first webhook secret'],
			['northside', north, 'second webhook secret'],
		] as const) {
			const keys = corsair.withTenant(tenant).maximizer.keys;
			await keys.issue_new_dek();
			await keys.set_workspace_id(id);
			await keys.set_webhook_secret(secret);
			await expect(
				processWebhook(
					corsair,
					{ 'X-Maximizer-Webhook-Secret': secret },
					lead(id),
				),
			).resolves.toMatchObject({
				plugin: 'maximizer',
				response: { success: true },
			});
		}
		await expect(
			processWebhook(
				corsair,
				{ 'x-maximizer-webhook-secret': 'first webhook secret' },
				lead(north),
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		expect(seen).toEqual(['harbor', 'northside']);
	} finally {
		db.cleanup();
	}
});

const opportunityCreate = {
	// Opportunity Create in the vendor's WebhooksPayloads.json Postman collection.
	id: '6a92c6d2-3909-489e-bb11-2136879dd376',
	workspaceid: '4fd85b1c-491c-49f2-8a83-1ede1d7ef34a',
	timestamp: '2023-09-08T22:28:35.1672899Z',
	entity: 'opportunity',
	data: { op: 'create', version: 0.1, new: { Objective: null } },
};

const opportunityStageChange = [
	{
		// Opportunity Stage Change in https://developer.maximizer.com/docs/webhooks.
		Id: 'd81f9d6e-8afc-4fa4-9052-2af207494e5d',
		WorkspaceId: '108F314C-6787-4EE6-BE49-C0E0C651F039',
		Timestamp: '2024-09-20T00:01:29.5149836Z',
		Entity: 'Opportunity',
		Data: {
			Op: 'Update',
			Original: { SalesStageSetupName: 'Qualified' },
			New: { SalesStageSetupName: 'Presentation' },
			Version: '1.1',
		},
	},
];

it.each([
	{
		payload: opportunityCreate,
		workspace: opportunityCreate.workspaceid,
		data: { op: 'create', version: '0.1', new: { Objective: null } },
	},
	{
		payload: opportunityStageChange,
		workspace: '108f314c-6787-4ee6-be49-c0e0c651f039',
		data: {
			op: 'Update',
			version: '1.1',
			new: { SalesStageSetupName: 'Presentation' },
		},
	},
])(
	'routes the vendor opportunity event $data.version to its workspace',
	async ({ payload, workspace, data }) => {
		const db = createTestDatabase();
		try {
			await createIntegrationAndAccount(db.db, 'maximizer', 'workspace');
			const seen = jest.fn();
			const corsair = createCorsair({
				plugins: [
					maximizer({
						webhookHooks: {
							opportunities: {
								changed: {
									after: async (ctx, result) => {
										seen(ctx.tenantId, result.data);
									},
								},
							},
						},
					}),
				],
				database: db.db,
				kek: Buffer.alloc(32, 19).toString('base64'),
				multiTenancy: true,
			});
			await corsair.keys.maximizer.issue_new_dek();
			const keys = corsair.withTenant('workspace').maximizer.keys;
			await keys.issue_new_dek();
			await keys.set_workspace_id(workspace);
			await keys.set_webhook_secret('fixture-secret');

			const delivery = JSON.stringify(payload);
			const header = 'X-Maximizer-Webhook-Secret';
			await expect(
				processWebhook(corsair, { [header]: 'wrong' }, delivery),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
			expect(seen).not.toHaveBeenCalled();
			await expect(
				processWebhook(corsair, { [header]: 'fixture-secret' }, delivery),
			).resolves.toMatchObject({
				plugin: 'maximizer',
				action: 'opportunities.changed',
				response: { success: true },
			});
			expect(seen).toHaveBeenCalledTimes(1);
			expect(seen).toHaveBeenCalledWith(
				'workspace',
				expect.objectContaining({ data: expect.objectContaining(data) }),
			);
		} finally {
			db.cleanup();
		}
	},
);

it('rejects ambiguous delivery arrays and envelope keys', async () => {
	const corsair = corsairForTests();
	const headers = { 'X-Maximizer-Webhook-Secret': 'fixture-secret' };
	const event = lead(harbor);
	for (const payload of [[event, event], { ...event, WorkspaceId: north }]) {
		await expect(
			processWebhook(corsair, headers, JSON.stringify(payload)),
		).resolves.toMatchObject({ plugin: null });
	}
});

it('matches a Hub-verified replay with only a workspace and event payload', async () => {
	const corsair = createCorsair({ plugins: [maximizer()] });
	await expect(
		processWebhook(corsair, {}, lead(harbor), undefined, {
			plugin: 'maximizer',
			hubVerified: true,
		}),
	).resolves.toMatchObject({ response: { success: true } });
});

it('wraps a scoped Octopus read and surfaces a vendor code from an HTTP 200 result', async () => {
	const corsair = corsairForTests();
	const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			Code: -11,
			Msg: ['Search expression is invalid.'],
		}),
	);
	const query = {
		Scope: { Fields: { Key: 1, CompanyName: 1 } },
		Criteria: { Top: 1 },
	};
	const returned = corsair.maximizer.api.objects.read({
		entity: 'AbEntry',
		query,
		Compatibility: { AbEntryKey: '2.0' },
	});
	await expect(returned).rejects.toMatchObject({
		message: 'Maximizer 422: Search expression is invalid. (-11)',
	});
	expect(String(mock.mock.calls[0]?.[0])).toBe(
		'https://api.maximizer.com/octopus/Read',
	);
	expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body))).toEqual({
		AbEntry: query,
		Compatibility: { AbEntryKey: '2.0' },
	});
});

it('keeps update, delete and workflow start payloads bound to their declared records', async () => {
	const corsair = corsairForTests();
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ Code: 0 }));
	await corsair.maximizer.api.objects.update({
		entity: 'AbEntry',
		data: { Key: 'QWJFbnRyeQ==', CompanyName: 'Example Co.' },
	});
	await corsair.maximizer.api.objects.delete({
		entity: 'Lead',
		key: 'TGVhZA==',
	});
	await corsair.maximizer.api.workflows.start({
		Key: 'V29ya2Zsb3c=',
		ParentKey: 'QWJFbnRyeQ==',
	});
	expect(
		mock.mock.calls.map((entry) => JSON.parse(String(entry[1]?.body))),
	).toEqual([
		{ AbEntry: { Data: { Key: 'QWJFbnRyeQ==', CompanyName: 'Example Co.' } } },
		{ Lead: { Data: { Key: 'TGVhZA==' } } },
		{ Workflow: { Data: { Key: 'V29ya2Zsb3c=', ParentKey: 'QWJFbnRyeQ==' } } },
	]);
});

it('injects the webhook credential only into the wire request and masks any returned headers', async () => {
	const corsair = corsairForTests();
	const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			Data: {
				Item: {
					Name: 'Delivery',
					Endpoint: {
						Url: 'https://example.com/maximizer',
						Headers: [
							{ Key: 'x-maximizer-webhook-secret', Value: 'fixture-secret' },
						],
					},
				},
			},
		}),
	);
	await expect(
		corsair.maximizer.api.webhookTargets.create({
			Name: 'Delivery',
			Endpoint: { Url: 'https://example.com/maximizer' },
		}),
	).resolves.toMatchObject({
		Data: { Item: { Endpoint: { Url: 'https://example.com/maximizer' } } },
	});
	const body = JSON.parse(String(mock.mock.calls[0]?.[1]?.body));
	expect(body.Endpoint.Headers).toEqual([
		{ Key: 'x-maximizer-webhook-secret', Value: 'fixture-secret' },
	]);
});

it('refuses credentials inside flexible record data before issuing a request', async () => {
	const corsair = corsairForTests();
	const mock = jest.spyOn(globalThis, 'fetch');
	await expect(
		corsair.maximizer.api.objects.create({
			entity: 'AbEntry',
			data: { Type: 'Company', Udf: { access_token: 'private' } },
		}),
	).rejects.toThrow(/credential or reserved/);
	expect(mock).not.toHaveBeenCalled();
});

it('keeps the vendor reason when a credential-named and ordinary input are empty', () => {
	const e = new ApiError(
		{
			method: 'POST',
			url: '/octopus/Create',
			body: { secret: '', CompanyName: '' },
		},
		{
			url: 'https://api.maximizer.com/octopus/Create',
			ok: false,
			status: 422,
			statusText: 'Unprocessable Entity',
			body: { Code: -1, Msg: ['Please enter the company name.'] },
		},
		'call failed',
	);
	expect(withoutRequestData(e, 'unit-token').message).toBe(
		'Maximizer 422: Please enter the company name. (-1)',
	);
});

it('uses the inline key for an empty default account and prefers its stored key', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'maximizer', 'default');
		const corsair = createCorsair({
			plugins: [
				maximizer({
					key: 'mock-inline',
					baseUrl: 'https://override.example.com',
				}),
			],
			database: db.db,
			kek: Buffer.alloc(32, 51).toString('base64'),
		});
		await corsair.keys.maximizer.issue_new_dek();
		const account = corsair.maximizer;
		await account.keys.issue_new_dek();

		expect(await account.keys.get_api_key()).toBeNull();
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json({ Code: 0 }));
		await account.api.objects.read({
			entity: 'AbEntry',
			query: { Scope: { Fields: { Key: 1 } } },
		});
		await account.keys.set_api_key('mock-stored');
		await account.api.objects.read({
			entity: 'AbEntry',
			query: { Scope: { Fields: { Key: 1 } } },
		});
		expect(
			mock.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('authorization'),
			),
		).toEqual(['Bearer mock-inline', 'Bearer mock-stored']);
		expect(
			mock.mock.calls
				.map(([url]) => new URL(String(url)))
				.map((url) => url.origin),
		).toEqual(['https://override.example.com', 'https://override.example.com']);
	} finally {
		db.cleanup();
	}
});

it('uses the inline webhook secret for a stored default scope until a secret is stored', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'maximizer', 'default');
		const corsair = createCorsair({
			plugins: [
				maximizer({ webhookWorkspaceId: harbor, webhookSecret: 'mock-inline' }),
			],
			database: db.db,
			kek: Buffer.alloc(32, 52).toString('base64'),
		});
		await corsair.keys.maximizer.issue_new_dek();
		const keys = corsair.maximizer.keys;
		await keys.issue_new_dek();
		await keys.set_workspace_id(harbor);
		expect(await keys.get_webhook_secret()).toBeNull();
		const raw = JSON.stringify(lead(harbor));
		const deliver = (secret: string) =>
			processWebhook(corsair, { 'X-Maximizer-Webhook-Secret': secret }, raw);
		await expect(deliver('mock-inline')).resolves.toMatchObject({
			plugin: 'maximizer',
			response: { success: true },
		});
		await keys.set_webhook_secret('mock-stored');
		await expect(deliver('mock-inline')).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
		await keys.set_workspace_id(null);
		expect(await keys.get_workspace_id()).toBeNull();
		await expect(deliver('mock-stored')).resolves.toMatchObject({
			response: { success: true },
		});
	} finally {
		db.cleanup();
	}
});

it('decodes an Octopus validation JSON reply labeled as a binary response', async () => {
	const corsair = corsairForTests();
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(
				JSON.stringify({ Code: 0, Opportunity: { Status: 'Open' } }),
				{ headers: { 'Content-Type': 'application/octet-stream' } },
			),
		);
	await expect(
		corsair.maximizer.api.objects.validate({
			entity: 'Opportunity',
			data: { Objective: 'Example opportunity' },
		}),
	).resolves.toMatchObject({ Code: 0, Opportunity: { Status: 'Open' } });
});

it('scrubs credentials echoed as provider error keys', async () => {
	const corsair = corsairForTests();
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ 'unit-token': 'Invalid credential', message: 'Access denied' },
				{ status: 401 },
			),
		);
	const error = await corsair.maximizer.api.objects
		.read({
			entity: 'AbEntry',
			query: { Scope: { Fields: { Key: 1 } } },
		})
		.catch((cause: unknown) => cause);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({
		status: 401,
		body: { message: 'Access denied' },
	});
	expect(JSON.stringify(error)).not.toContain('unit-token');
});

it('sends the registered redirect URI in a local OAuth refresh', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'maximizer', 'default');
		const corsair = createCorsair({
			plugins: [maximizer({ authType: 'oauth_2' })],
			database: db.db,
			kek: Buffer.alloc(32, 53).toString('base64'),
		});
		const app = corsair.keys.maximizer;
		await app.issue_new_dek();
		await app.set_client_id('mock-client');
		await app.set_client_secret('mock-secret');
		const redirect = 'https://mock.example.com/callback';
		await app.set_redirect_url(redirect);
		const { api, keys } = corsair.maximizer;
		await keys.issue_new_dek();
		await keys.set_refresh_token('mock-refresh');
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ access_token: 'mock-refreshed', expires_in: 600 }),
			)
			.mockResolvedValueOnce(Response.json({ Code: 0 }));
		await api.objects.read({
			entity: 'AbEntry',
			query: { Scope: { Fields: { Key: 1 } } },
		});
		expect(
			new URLSearchParams(String(mock.mock.calls[0]?.[1]?.body)).get(
				'redirect_uri',
			),
		).toBe(redirect);
		expect(
			new Headers(mock.mock.calls[1]?.[1]?.headers).get('authorization'),
		).toBe('Bearer mock-refreshed');
	} finally {
		db.cleanup();
	}
});
