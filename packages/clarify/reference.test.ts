import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { clarify } from './index';

const key = 'mock-clarify-key';
const base = 'https://api.clarify.ai/v1';
const workspace = 'fixture-workspace';
const route = base + '/workspaces/' + workspace;

function api() {
	return createCorsair({
		plugins: [clarify({ key, workspace, permissions: { mode: 'open' } })],
	}).clarify.api;
}
afterEach(() => jest.restoreAllMocks());

it('uses the documented workspace route, auth scheme, version and nested pagination', async () => {
	const list = api().resources.list;
	const next = route + '/objects/person/resources?page%5Boffset%5D=1';
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				data: [
					{
						type: 'person',
						id: 'fixture-person',
						attributes: { name: 'Casey', secret: 'Workspace field' },
					},
				],
				links: { next, prev: null },
			}),
		)
		.mockResolvedValueOnce(
			Response.json({ data: [], links: { next: null, prev: null } }),
		);
	const page = { limit: 1, offset: 0 };
	const first = await list({
		object: 'person',
		page,
		filter: { name: 'Casey & Kay' },
	});
	expect(first).toMatchObject({
		data: [{ type: 'person', attributes: { secret: 'Workspace field' } }],
		links: { next },
	});
	await list({
		object: 'person',
		page: { ...page, offset: 1 },
		filter: { name: 'Casey & Kay' },
	});
	expect(
		mock.mock.calls.map(([target, init]) => {
			const url = new URL(String(target));
			const headers = new Headers(init?.headers);
			return [
				url.origin + url.pathname,
				url.searchParams.get('page[offset]'),
				url.searchParams.get('page[limit]'),
				url.searchParams.get('filter[name]'),
				headers.get('authorization'),
				headers.get('clarify-version'),
			];
		}),
	).toEqual([
		[
			route + '/objects/person/resources',
			'0',
			'1',
			'Casey & Kay',
			'api-key ' + key,
			'2026-10',
		],
		[
			route + '/objects/person/resources',
			'1',
			'1',
			'Casey & Kay',
			'api-key ' + key,
			'2026-10',
		],
	]);
});

it.each([undefined, { autofill: undefined, triggers: undefined }])(
	'disables autofill and workflow triggers for omitted options %j and requires a budget',
	async (meta) => {
		const records = api().records;
		const data = { type: 'person', attributes: { name: 'Casey' } };
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ data: { id: 'fixture-person', ...data } },
					{ status: 201 },
				),
			)
			.mockResolvedValueOnce(
				Response.json({
					meta: { credits: 2, fields: [], enrichment_records: 0 },
				}),
			);
		// JavaScript callers may send explicit undefined in the meta map.
		await records.create({ object: 'person', data, meta: meta as never });
		expect(mock.mock.calls[0]?.[0]).toBe(route + '/objects/person/records');
		expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body))).toEqual({
			data,
			meta: { autofill: false, triggers: false },
		});
		const uncapped = {
			object: 'person',
			data: {
				type: 'autofill',
				attributes: { record_ids: ['fixture-person'] },
			},
		} as Parameters<typeof records.autofill>[0];
		for (const option of [true, ['ai'], ['enrichment'], { job_title: false }]) {
			// Deliberately bypass the public input type to exercise runtime validation.
			await expect(
				records.create({
					object: 'person',
					data,
					meta: { autofill: option as never },
				}),
			).rejects.toThrow(/Invalid input/);
		}
		await expect(records.autofill(uncapped)).rejects.toThrow(/Invalid input/);
		expect(mock).toHaveBeenCalledTimes(1);
		await records.autofill({
			...uncapped,
			data: {
				...uncapped.data,
				attributes: { ...uncapped.data.attributes, max_credits: 5 },
			},
		});
		expect(mock.mock.calls[1]?.[0]).toBe(
			route + '/objects/person/records/autofill',
		);
		expect(
			JSON.parse(String(mock.mock.calls[1]?.[1]?.body)).data.attributes
				.max_credits,
		).toBe(5);
	},
);

it('allows formula-only autofill and preserves its field merge strategies', async () => {
	const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: { type: 'person', id: 'fixture-person', attributes: {} },
		}),
	);
	await api().records.update({
		object: 'person',
		id: 'fixture-person',
		data: {
			type: 'person',
			id: 'fixture-person',
			attributes: { tags: ['sample'] },
		},
		meta: { autofill: ['computation'], tags: { array: 'append' } },
	});
	expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body)).meta).toEqual({
		autofill: ['computation'],
		triggers: false,
		tags: { array: 'append' },
	});
});

it('preserves user-defined query columns and strips provider credential fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: [{ secret: 'Casey' }],
			links: { next: null, prev: null },
			meta: { total_records: 1, total_pages: 1, offset: 0, limit: 1 },
			access_token: 'mock-provider-token',
		}),
	);
	const result = await api().query.run({
		sql: 'SELECT name AS secret FROM person',
	});
	expect(result).toMatchObject({ data: [{ secret: 'Casey' }] });
	expect(result).not.toHaveProperty('access_token');
});

it('downloads list rows as a CSV file and sends the query body', async () => {
	const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response('name\nCasey\n', {
			headers: { 'Content-Type': 'text/csv' },
		}),
	);
	const sql = 'SELECT name FROM person';
	const result = await api().lists.exportRows({
		object: 'person',
		list: 'fixture-list',
		sql,
	});
	expect(mock.mock.calls[0]?.[0]).toBe(
		route + '/objects/person/lists/fixture-list/rows/csv',
	);
	expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body))).toEqual({ sql });
	expect(result).toMatchObject({ filename: 'clarify-lists-export-rows.csv' });
});

it('rejects a JSON export response and accepts an empty CSV with the documented media type', async () => {
	const lists = api().lists;
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ error: 'export unavailable' }))
		.mockResolvedValueOnce(
			new Response(null, {
				headers: { 'Content-Type': 'text/csv; charset=utf-8' },
			}),
		);
	const args = {
		object: 'person',
		list: 'fixture-list',
		sql: 'SELECT name FROM person',
	};
	await expect(lists.exportRows(args)).rejects.toThrow(
		/answered without a file/,
	);
	await expect(lists.exportRows(args)).resolves.toMatchObject({
		filename: 'clarify-lists-export-rows.csv',
		byteLength: 0,
	});
});

it('keeps the default options as fallback and prefers stored workspace and API key', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'clarify', 'default');
		const corsair = createCorsair({
			plugins: [clarify({ key, workspace })],
			database: db.db,
			kek: Buffer.alloc(32, 18).toString('base64'),
		});
		await corsair.keys.clarify.issue_new_dek();
		const connection = corsair.clarify;
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json({}));
		await connection.api.workspaces.get({});
		await connection.keys.issue_new_dek();
		await connection.keys.set_api_key('mock-stored-key');
		await connection.keys.set_workspace_slug('stored-workspace');
		await connection.api.workspaces.get({});
		expect(
			mock.mock.calls.map(([target, init]) => [
				target,
				new Headers(init?.headers).get('authorization'),
			]),
		).toEqual([
			[route, 'api-key ' + key],
			[base + '/workspaces/stored-workspace', 'api-key mock-stored-key'],
		]);
	} finally {
		db.cleanup();
	}
});

it('refreshes an OAuth account and sends its rotated token only to the configured workspace', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'clarify', 'harbor');
		const corsair = createCorsair({
			plugins: [clarify({ authType: 'oauth_2', workspace })],
			database: db.db,
			kek: Buffer.alloc(32, 19).toString('base64'),
			multiTenancy: true,
		});
		const integration = corsair.keys.clarify;
		await integration.issue_new_dek();
		await integration.set_client_id('mock-client-id');
		await integration.set_client_secret('mock-client-secret');
		const account = corsair.withTenant('harbor').clarify;
		await account.keys.issue_new_dek();
		await account.keys.set_workspace_slug('harbor-workspace');
		await account.keys.set_access_token('mock-expired');
		await account.keys.set_refresh_token('mock-refresh');
		await account.keys.set_expires_at('2020-01-01T00:00:00Z');
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({
					access_token: 'mock-renewed',
					refresh_token: 'mock-rotated',
					token_type: 'bearer',
					expires_in: 3600,
				}),
			)
			.mockResolvedValueOnce(Response.json({}));
		await account.api.workspaces.get({});
		expect(mock.mock.calls[0]?.[0]).toBe(
			'https://auth1.clarify.ai/oauth2/token',
		);
		expect(
			Object.fromEntries(
				new URLSearchParams(String(mock.mock.calls[0]?.[1]?.body)),
			),
		).toEqual({
			grant_type: 'refresh_token',
			client_id: 'mock-client-id',
			client_secret: 'mock-client-secret',
			refresh_token: 'mock-refresh',
		});
		expect(mock.mock.calls[1]?.[0]).toBe(base + '/workspaces/harbor-workspace');
		expect(
			new Headers(mock.mock.calls[1]?.[1]?.headers).get('authorization'),
		).toBe('Bearer mock-renewed');
		expect(await account.keys.get_refresh_token()).toBe('mock-rotated');
	} finally {
		db.cleanup();
	}
});

it('binds configured workflow credentials to the event workspace and forwards only verified metadata', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'clarify', 'harbor');
		const after = jest.fn();
		const corsair = createCorsair({
			plugins: [
				clarify({
					workspace,
					workflowSecret: 'mock-default-secret',
					webhookHooks: { workflows: { received: { after } } },
				}),
			],
			database: db.db,
			kek: Buffer.alloc(32, 20).toString('base64'),
			multiTenancy: true,
		});
		await corsair.keys.clarify.issue_new_dek();
		const keys = corsair.withTenant('harbor').clarify.keys;
		await keys.issue_new_dek();
		await keys.set_workspace_slug('harbor-workspace');
		await keys.set_workflow_secret('mock-harbor-secret');
		const event = {
			provider: 'clarify',
			workspace: 'harbor-workspace',
			event: 'deal.updated',
			resourceId: 'fixture-deal',
			resourceType: 'deal',
			private: 'private@example.test',
		};
		await expect(
			processWebhook(
				corsair,
				{ 'X-Corsair-Clarify-Token': 'mock-harbor-secret' },
				event,
			),
		).resolves.toMatchObject({
			plugin: 'clarify',
			action: 'workflows.received',
			response: { success: true },
		});
		expect(after).toHaveBeenCalledTimes(1);
		expect(after.mock.calls[0]?.[1]?.data).toEqual({
			provider: 'clarify',
			workspace: 'harbor-workspace',
			event: 'deal.updated',
			resourceId: 'fixture-deal',
			resourceType: 'deal',
		});
		await expect(
			processWebhook(
				corsair,
				{ 'X-Corsair-Clarify-Token': 'mock-default-secret' },
				event,
			),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		expect(after).toHaveBeenCalledTimes(1);
	} finally {
		db.cleanup();
	}
});

it('accepts empty success on reads and mutations and cleans unexpected successful JSON', async () => {
	const client = api();
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response('', { status: 200 }))
		.mockResolvedValueOnce(new Response('', { status: 201 }))
		.mockResolvedValueOnce(
			Response.json(
				{ data: 'queued', workflow_secret: 'mock-sensitive-secret' },
				{ status: 202 },
			),
		);
	await expect(client.workspaces.get({})).resolves.toEqual({ success: true });
	const input = {
		object: 'person',
		data: { type: 'person', attributes: { name: 'Casey' } },
	};
	await expect(client.records.create(input)).resolves.toEqual({
		success: true,
	});
	await expect(client.records.create(input)).resolves.toEqual({
		success: true,
		rawResponse: { data: 'queued' },
	});
});

it('does not leak an error body when empty user values are echoed', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(
				{ errors: [{ detail: 'echoed private fields' }] },
				{ status: 422 },
			),
		);
	const data = { type: 'person', attributes: { name: '', secret: '' } };
	await expect(
		api().records.create({ object: 'person', data }),
	).rejects.toMatchObject({
		message: 'Clarify HTTP 422: request failed',
		body: undefined,
	});
	expect(mock).toHaveBeenCalledTimes(1);
});

it('sends comma-separated engagement filters and preserves custom record attributes', async () => {
	const client = api();
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [] }))
		.mockResolvedValueOnce(
			Response.json({
				data: {
					type: 'person',
					id: 'fixture-person',
					attributes: { secret_santa_recipient: 'Casey' },
				},
			}),
		);
	await client.campaigns.listRecipients({
		campaignId: 'fixture-campaign',
		filter: { event: ['clicked', 'replied'] },
	});
	expect(
		new URL(String(mock.mock.calls[0]?.[0])).searchParams.getAll(
			'filter[event]',
		),
	).toEqual(['clicked,replied']);
	await expect(
		client.records.get({ object: 'person', id: 'fixture-person' }),
	).resolves.toMatchObject({
		data: { attributes: { secret_santa_recipient: 'Casey' } },
	});
});

it('validates the version and node type rather than accepting another layout variant', async () => {
	const client = api();
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			_id: 'app-navigation',
			tree: {
				version: 2,
				children: [
					{
						id: 'fixture-node',
						type: 'NavGroup',
						children: [],
						props: { name: 42 },
					},
				],
			},
		}),
	);
	await expect(client.layouts.get({ id: 'app-navigation' })).rejects.toThrow(
		/documented schema/,
	);
});

it('does not treat a provider success property as an acknowledgment', async () => {
	const client = api();
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			success: true,
			data: 42,
		}),
	);
	await expect(client.resources.list({ object: 'person' })).rejects.toThrow(
		/documented schema/,
	);
});

it('requires a complete sort selector and sends both sort fields to the collection', async () => {
	const client = api();
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [] }));
	const missingDirection = {
		object: 'person',
		sortOrder: { column: '_created_at' },
	};
	await expect(
		client.resources.list(missingDirection as never),
	).rejects.toThrow(/sortOrder.*dir/);
	expect(mock).not.toHaveBeenCalled();
	await client.resources.list({
		object: 'person',
		sortOrder: { column: '_created_at', dir: 'DESC' },
	});
	const query = new URL(String(mock.mock.calls[0]?.[0])).searchParams;
	expect(query.get('sortOrder[column]')).toBe('_created_at');
	expect(query.get('sortOrder[dir]')).toBe('DESC');
});
