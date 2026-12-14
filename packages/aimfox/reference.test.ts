import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { downloadPublicFile } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { aimfoxEndpointsNested } from './endpoints/catalog';
import { getAimfoxOutputSchema } from './endpoints/openapi-schema';
import eventFixtures from './event-fixtures.json';
import type { AimfoxContext } from './index';
import { aimfox } from './index';
import responseFixtures from './response-fixtures.json';
import wireFixtures from './wire-fixtures.json';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	downloadPublicFile: jest.fn(),
}));

const origin = 'https://api.aimfox.com';
const key = 'mock-aimfox-key';
const webhookSecret = 'mock-aimfox-webhook';
const workspaceId = '3f7aafe5-533b-40d4-b0c2-a7fecc237db7';
const configured = createCorsair({
	plugins: [aimfox({ key, webhookSecret, webhookWorkspaceId: workspaceId })],
});
const webhookHeader = 'x-aimfox-webhook-secret';
const campaignId = '5c9098ed-d7df-402f-85e0-f7a635c35c86';

function reply(
	body: unknown,
	status = 200,
	headers: Record<string, string> = {},
) {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json', ...headers },
	});
}

function endpoint(id: string) {
	let candidate: unknown = aimfoxEndpointsNested;
	for (const part of id.split('.'))
		candidate = (candidate as Record<string, unknown>)[part];
	expect(typeof candidate).toBe('function');
	return candidate as (ctx: AimfoxContext, args: unknown) => Promise<unknown>;
}

it.each(wireFixtures)(
	'$id sends the method, path and fields from the reference',
	async (fixture) => {
		const transport = jest.spyOn(globalThis, 'fetch');
		const csv = 'full_name,occupation\nJane Doe,Engineering\n';
		if (fixture.id === 'accounts.downloadFile') {
			transport.mockResolvedValueOnce(
				new Response('PDF', { headers: { 'content-type': 'application/pdf' } }),
			);
		} else if (fixture.id === 'campaigns.exportTargets') {
			const url =
				'https://aimfox.s3.us-east-1.amazonaws.com/targets.csv?X-Amz-Signature=mock';
			transport.mockResolvedValueOnce(reply({ status: 'ok', url }));
			jest.mocked(downloadPublicFile).mockResolvedValueOnce({
				bytes: new TextEncoder().encode(csv),
				url,
				contentType: 'text/csv',
			});
		} else transport.mockResolvedValueOnce(reply(fixture.response));
		const connection = JSON.stringify({ apiKey: key, webhookSecret });
		await expect(
			endpoint(fixture.id)(
				{ key: connection, options: {} } as AimfoxContext,
				fixture.args,
			),
		).resolves.toBeDefined();
		expect(transport).toHaveBeenCalledTimes(1);
		const [input, init] = transport.mock.calls[0] ?? [];
		const url = new URL(String(input));
		expect(url.origin).toBe(origin);
		expect(url.pathname).toBe(fixture.route);
		expect(Object.fromEntries(url.searchParams)).toEqual(
			Object.fromEntries(
				Object.entries(fixture.query).map(([name, value]) => [
					name,
					String(value),
				]),
			),
		);
		expect(init?.method).toBe(fixture.method);
		expect(new Headers(init?.headers).get('authorization')).toBe(
			`Bearer ${key}`,
		);
		if (init?.body instanceof FormData) {
			const form = init.body;
			expect(form.get('file')).toBeInstanceOf(Blob);
			for (const [name, value] of Object.entries(fixture.request ?? {})) {
				if (name !== 'file')
					expect(form.getAll(name)).toEqual(
						(Array.isArray(value) ? value : [value]).map(String),
					);
			}
		} else {
			expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(
				fixture.request,
			);
		}
	},
);

it.each(Object.entries(responseFixtures))(
	'parses every documented success example for %s',
	(id, examples) => {
		expect(examples.length).toBeGreaterThan(0);
		for (const sample of examples)
			expect(getAimfoxOutputSchema(id).safeParse(sample).success).toBe(true);
	},
);

it('pages conversations using a millisecond timestamp in the request body', async () => {
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			reply({
				status: 'ok',
				conversations: [{ last_message: { created_at: 1748945687000 } }],
			}),
		)
		.mockResolvedValueOnce(reply({ status: 'ok', conversations: [] }));
	await configured.aimfox.api.messages.listConversations({
		account_ids: ['1033744867'],
		count: 15,
	});
	await configured.aimfox.api.messages.listConversations({
		account_ids: ['1033744867'],
		before: 1748945687000,
	});
	expect(String(transport.mock.calls[0]?.[0])).toBe(
		`${origin}/api/v3/conversations`,
	);
	expect(transport.mock.calls[0]?.[1]?.method).toBe('POST');
	expect(JSON.parse(String(transport.mock.calls[1]?.[1]?.body))).toEqual({
		account_ids: ['1033744867'],
		before: 1748945687000,
	});
});

it('adds a workspace label and deletes the selected label', async () => {
	const id = '8d6aa0ac-8770-4c9d-9e6f-7d204869158c';
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			reply(
				{ status: 'ok', label: { id, name: 'Important', color: 'quaternary' } },
				201,
			),
		)
		.mockResolvedValueOnce(reply({ status: 'ok' }));
	await configured.aimfox.api.labels.create({
		name: 'Important',
		color: 'quaternary',
	});
	await configured.aimfox.api.labels.delete({ label_id: id });
	expect(String(transport.mock.calls[0]?.[0])).toBe(`${origin}/api/v3/labels`);
	expect(JSON.parse(String(transport.mock.calls[0]?.[1]?.body))).toEqual({
		name: 'Important',
		color: 'quaternary',
	});
	expect(
		new Headers(transport.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe(`Bearer ${key}`);
	expect(String(transport.mock.calls[1]?.[0])).toBe(
		`${origin}/api/v3/labels/${id}`,
	);
	expect(transport.mock.calls[1]?.[1]?.method).toBe('DELETE');
});

it('encodes a LinkedIn attachment URL once', async () => {
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response('file', { headers: { 'content-type': 'application/pdf' } }),
		);
	const url = 'https://www.linkedin.com/dms/prv/image/v2/D4D03AQ/file?m=1&ne=1';
	await configured.aimfox.api.accounts.downloadFile({
		account_id: '964178669',
		url,
	});
	expect(String(transport.mock.calls[0]?.[0])).toBe(
		`${origin}/api/v3/accounts/964178669/file?url=https%3A%2F%2Fwww.linkedin.com%2Fdms%2Fprv%2Fimage%2Fv2%2FD4D03AQ%2Ffile%3Fm%3D1%26ne%3D1`,
	);
});

it('rejects empty campaign target filters before contacting Aimfox', async () => {
	await expect(
		configured.aimfox.api.campaigns.deleteTargets({ campaign_id: campaignId }),
	).rejects.toThrow('Supply target URNs or a non-empty campaign filter');
});

it.each(['', '...'])(
	'preserves the reason with empty and punctuation-only values',
	async (keywords) => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			reply(
				{
					status: 'fail',
					error: {
						status: 400,
						type: 'InvalidFilterError',
						message: 'Invalid filter. Use an account ID, then try again.',
					},
				},
				400,
			),
		);
		await expect(
			configured.aimfox.api.leads.search({ keywords }),
		).rejects.toThrow(
			'Invalid filter. Use an account ID, then try again. (InvalidFilterError)',
		);
	},
);

it('masks stored webhook credentials even when the vendor echoes the nested header', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		reply(
			{
				status: 'fail',
				error: {
					status: 422,
					type: 'InvalidHeaderError',
					message: `Invalid header: ${webhookSecret}`,
				},
			},
			422,
		),
	);
	await expect(
		configured.aimfox.api.webhooks.create({
			url: 'https://example.com/aimfox-events',
			events: ['account_logged_in'],
		}),
	).rejects.toThrow('Invalid header: [REDACTED] (InvalidHeaderError)');
});

it('keeps an ordinary API rate limit bounded', async () => {
	const transport = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		reply(
			{
				status: 'fail',
				error: {
					status: 429,
					type: 'TooManyRequestsError',
					message: 'Too Many Requests',
				},
			},
			429,
			{ 'retry-after': '90' },
		),
	);
	await expect(configured.aimfox.api.accounts.list({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 90_000,
	});
	expect(transport).toHaveBeenCalledTimes(1);
});

it.each(eventFixtures)(
	'verifies the documented $event_type delivery and accepts a Hub retry',
	async (fixture) => {
		const delivery = JSON.stringify({
			...fixture,
			workspace: { ...fixture.workspace, id: workspaceId },
		});
		const expected = {
			action: `events.${fixture.event_type}`,
			response: { success: true },
		};
		await expect(
			processWebhook(configured, { [webhookHeader]: webhookSecret }, delivery),
		).resolves.toMatchObject(expected);
		await expect(
			processWebhook(configured, { [webhookHeader]: 'wrong' }, delivery),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		await expect(
			processWebhook(configured, {}, delivery, undefined, {
				plugin: 'aimfox',
				hubVerified: true,
			}),
		).resolves.toMatchObject(expected);
	},
);

it('selects the tenant by the workspace identifier and rejects the other tenant credential', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'aimfox', 'alpha');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'aimfox-account-beta',
				tenant_id: 'beta',
				integration_id: 'aimfox-integration',
				created_at: now,
				updated_at: now,
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [aimfox({ key })],
			database: db.db,
			multiTenancy: true,
			kek: Buffer.alloc(32, 31).toString('base64'),
		});
		const alpha = {
			id: '3f7aafe5-533b-40d4-b0c2-a7fecc237db7',
			secret: 'mock-alpha',
		};
		const beta = {
			id: '8d6aa0ac-8770-4c9d-9e6f-7d204869158c',
			secret: 'mock-beta',
		};
		const first = eventFixtures[0];
		for (const [tenant, config] of Object.entries({ alpha, beta })) {
			const keys = corsair.withTenant(tenant).aimfox.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_workspace_id(config.id);
			await keys.set_webhook_signature(config.secret);
			const body = JSON.stringify({ ...first, workspace: { id: config.id } });
			await expect(
				processWebhook(corsair, { [webhookHeader]: config.secret }, body),
			).resolves.toMatchObject({ response: { success: true } });
			await expect(
				processWebhook(
					corsair,
					{ [webhookHeader]: tenant === 'alpha' ? beta.secret : alpha.secret },
					body,
				),
			).resolves.toMatchObject({
				response: { success: false, statusCode: 401 },
			});
		}
	} finally {
		db.cleanup();
	}
});

it('looks up stored API keys ahead of default options', async () => {
	const builder = aimfox({ key }).keyBuilder as (
		ctx: unknown,
		source: 'endpoint',
	) => Promise<string>;
	const stored = { get_api_key: async () => 'mock-stored-key' };
	const empty = { get_api_key: async () => null };
	await expect(
		builder({ tenantId: 'default', keys: stored }, 'endpoint'),
	).resolves.toBe(JSON.stringify({ apiKey: 'mock-stored-key' }));
	await expect(
		builder({ tenantId: 'default', keys: empty }, 'endpoint'),
	).resolves.toBe(JSON.stringify({ apiKey: key }));
	await expect(
		builder({ tenantId: 'named', keys: empty }, 'endpoint'),
	).rejects.toThrow();
});

it('sends arbitrary custom-variable names and split IDs through the documented wire maps', async () => {
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply({ status: 'ok' }))
		.mockResolvedValueOnce(reply({ status: 'ok' }));
	const splits = { 'campaign-step-a': ['A', 'B'], 'campaign-step-b': 'A' };
	const variables = [
		{
			target_urn: 'urn:li:fsd_profile:test',
			variables: { 'city-name': 'Example' },
		},
	];
	await configured.aimfox.api.campaigns.getMetrics({
		campaign_id: campaignId,
		splits,
	});
	await configured.aimfox.api.campaigns.setTargetVariables({
		campaign_id: campaignId,
		custom_variables: variables,
	});
	expect(JSON.parse(String(transport.mock.calls[0]?.[1]?.body))).toEqual({
		splits,
	});
	expect(JSON.parse(String(transport.mock.calls[1]?.[1]?.body))).toEqual({
		custom_variables: variables,
	});
});

it('accepts drip filter settings and requires the lead group before sending', async () => {
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply({ status: 'ok' }));
	const args = {
		list_id: campaignId,
		type: 'drip',
		settings: {
			keywords: 'engineer',
			lead_of: [{ id: 'account-example', name: 'Taylor' }],
			labels: [{ id: 'label', name: 'Qualified' }],
			origins: [{ id: 'origin', name: 'Search' }],
			followers_of: null,
		},
	};
	await expect(configured.aimfox.api.lists.createSource(args)).rejects.toThrow(
		'requires leads_group_id',
	);
	await expect(
		configured.aimfox.api.lists.createSource({
			...args,
			leads_group_id: 'group-example',
			settings: { keywords: 'engineer' },
		}),
	).rejects.toThrow('requires settings.lead_of');
	await expect(
		configured.aimfox.api.lists.createSource({
			...args,
			type: 'search',
			settings: { keywords: 'engineer' },
		}),
	).rejects.toThrow('keywords as an array');
	await configured.aimfox.api.lists.createSource({
		...args,
		leads_group_id: 'group-example',
	});
	expect(transport).toHaveBeenCalledTimes(1);
	expect(
		new URL(String(transport.mock.calls[0]?.[0])).searchParams.get(
			'leads_group_id',
		),
	).toBe('group-example');
	expect(JSON.parse(String(transport.mock.calls[0]?.[1]?.body))).toEqual({
		type: args.type,
		settings: args.settings,
	});
});

it('rejects a file upload acknowledgement without an attachment identifier', async () => {
	const fixture = wireFixtures.find(
		(entry) => entry.id === 'messages.uploadFile',
	);
	if (!fixture) throw new Error('Missing mocked upload request');
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(undefined));
	await expect(
		endpoint('messages.uploadFile')(
			{ key: JSON.stringify({ apiKey: key, webhookSecret }) } as AimfoxContext,
			fixture.args,
		),
	).rejects.toThrow('did not return a file identifier');
	expect(transport).toHaveBeenCalledTimes(1);
});

it('passes long message templates and masks short customer values in errors', async () => {
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply({ status: 'ok' }))
		.mockResolvedValueOnce(
			reply(
				{
					status: 'fail',
					error: { status: 400, message: 'Invalid name: Li' },
				},
				400,
			),
		);
	const message = 'Example message. '.repeat(25);
	await configured.aimfox.api.templates.create({
		type: 'MESSAGE_TEMPLATE',
		name: 'Sample',
		message,
	});
	expect(JSON.parse(String(transport.mock.calls[0]?.[1]?.body))).toMatchObject({
		message,
	});
	await expect(
		configured.aimfox.api.campaigns.create({
			name: 'Li',
			account_ids: ['account-example'],
		}),
	).rejects.toThrow('Invalid name: [REDACTED]');
});

it('rejects an empty explicit URN selector even when a filter is supplied', async () => {
	const transport = jest.spyOn(globalThis, 'fetch');
	await expect(
		configured.aimfox.api.campaigns.deleteTargets({
			campaign_id: campaignId,
			urns: [],
			keyword: 'test',
		}),
	).rejects.toThrow(/urns/i);
	expect(transport).not.toHaveBeenCalled();
});
