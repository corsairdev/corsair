import type { BrevoContext } from './index';
import { brevo, brevoEndpointSchemas } from './index';
import { SPEC_EXAMPLES } from './spec-examples-fixtures';

/**
 * Runs operations through the real HTTP client with only `fetch` replaced, so
 * the method, URL, query string and body are the ones Brevo would receive.
 */

// Inputs, bodies and replies are plain JSON here. Each case compares them whole,
// so naming their types would only repeat the schemas under test.
type Json = Record<string, unknown>;
type Path = keyof typeof brevoEndpointSchemas;

const ctx = {
	key: 'test-api-key',
	$getAccountId: async () => 'test-account',
} as unknown as BrevoContext;

function reply(status: number, body?: unknown) {
	const mock = jest.fn(
		async (_url: string, _init: RequestInit) =>
			new Response(body === undefined ? null : JSON.stringify(body), {
				status,
				headers:
					body === undefined ? {} : { 'content-type': 'application/json' },
			}),
	);
	global.fetch = mock as unknown as typeof fetch;
	return mock;
}

async function run(path: Path, input: unknown): Promise<Json> {
	const [group, name] = path.split('.') as [string, string];
	const endpoints = brevo({ key: 'test-api-key' })
		.endpoints as unknown as Record<
		string,
		Record<string, (ctx: BrevoContext, input: unknown) => Promise<Json>>
	>;
	const endpoint = endpoints[group]?.[name];
	if (!endpoint) throw new Error(`no operation ${path}`);
	return endpoint(ctx, input);
}

function sent(mock: ReturnType<typeof reply>) {
	const [url, init] = mock.mock.calls[0] as [string, RequestInit];
	return {
		request: `${init.method} ${url.replace('https://api.brevo.com/v3', '')}`,
		body: init.body ? JSON.parse(String(init.body)) : undefined,
	};
}

const triggers = [{ type: 'added_to_lists', lists: [{ id: 7, name: 'News' }] }];
const steps = [
	{
		id: 'wait',
		type: 'time_delay',
		time_delay: { duration: 'P1D' },
		next: 'mail',
	},
	{
		id: 'mail',
		type: 'send_email',
		send_email: { template_id: 12 },
		next: null,
	},
];
const storedSteps = [
	{ id: 3, type: 'time_delay', time_delay: { duration: 'P2D' }, next: 'mail' },
	steps[1],
];
const workflow = { name: 'Welcome', triggers, steps };

type Case = [
	path: Path,
	input: unknown,
	request: string,
	body: unknown,
	status: number,
	response?: unknown,
];

const CASES: Case[] = [
	[
		'contacts.createDoubleOptIn',
		{
			email: 'a@example.com',
			templateId: 5,
			includeListIds: [7],
			redirectionUrl: 'https://example.com/thanks',
		},
		'POST /contacts/doubleOptinConfirmation',
		{
			email: 'a@example.com',
			templateId: 5,
			includeListIds: [7],
			redirectionUrl: 'https://example.com/thanks',
		},
		201,
	],
	[
		'contacts.import',
		{ jsonBody: [{ email: 'a@example.com' }], listIds: [7] },
		'POST /contacts/import',
		{ jsonBody: [{ email: 'a@example.com' }], listIds: [7] },
		202,
		{ processId: 78 },
	],
	[
		'processes.get',
		{ processId: 78 },
		'GET /processes/78',
		undefined,
		200,
		{
			id: 78,
			name: 'IMPORTUSER',
			status: 'completed',
			info: { import: { invalid_emails: null } },
		},
	],
	[
		'lists.list',
		{ limit: 50, offset: 50, sort: 'asc' },
		'GET /contacts/lists?limit=50&offset=50&sort=asc',
		undefined,
		200,
		{ count: 0, lists: [] },
	],
	[
		'lists.get',
		{ listId: 7 },
		'GET /contacts/lists/7',
		undefined,
		200,
		{ id: 7, name: 'News', folderId: 1, campaignStats: null },
	],
	[
		'lists.create',
		{ name: 'News', folderId: 1 },
		'POST /contacts/lists',
		{ name: 'News', folderId: 1 },
		201,
		{ id: 7 },
	],
	[
		'lists.update',
		{ listId: 7, name: 'Letters' },
		'PUT /contacts/lists/7',
		{ name: 'Letters' },
		204,
	],
	['lists.delete', { listId: 7 }, 'DELETE /contacts/lists/7', undefined, 204],
	[
		'lists.listContacts',
		{ listId: 7, limit: 500 },
		'GET /contacts/lists/7/contacts?limit=500',
		undefined,
		200,
		{ count: 1, contacts: [{ id: 1, listUnsubscribed: null }] },
	],
	[
		'lists.addContacts',
		{ listId: 7, emails: ['a@example.com'] },
		'POST /contacts/lists/7/contacts/add',
		{ emails: ['a@example.com'] },
		201,
		{ contacts: { success: ['a@example.com'], failure: [] } },
	],
	[
		'lists.removeContacts',
		{ listId: 7, all: true },
		'POST /contacts/lists/7/contacts/remove',
		{ all: true },
		201,
		{ contacts: { processId: 9, total: 3 } },
	],
	[
		'folders.list',
		{},
		'GET /contacts/folders',
		undefined,
		200,
		{ count: 0, folders: [] },
	],
	[
		'folders.get',
		{ folderId: 1 },
		'GET /contacts/folders/1',
		undefined,
		200,
		{ id: 1, name: 'Main' },
	],
	[
		'folders.create',
		{ name: 'Main' },
		'POST /contacts/folders',
		{ name: 'Main' },
		201,
		{ id: 1 },
	],
	[
		'folders.update',
		{ folderId: 1, name: 'All' },
		'PUT /contacts/folders/1',
		{ name: 'All' },
		204,
	],
	[
		'folders.delete',
		{ folderId: 1 },
		'DELETE /contacts/folders/1',
		undefined,
		204,
	],
	[
		'folders.listLists',
		{ folderId: 1, limit: 5 },
		'GET /contacts/folders/1/lists?limit=5',
		undefined,
		200,
		{ count: 0, lists: [] },
	],
	[
		'attributes.list',
		{},
		'GET /contacts/attributes',
		undefined,
		200,
		{ attributes: [] },
	],
	[
		'attributes.create',
		{ category: 'normal', name: 'FAVOURITE COLOUR', type: 'text' },
		'POST /contacts/attributes/normal/FAVOURITE%20COLOUR',
		{ type: 'text' },
		201,
	],
	[
		'attributes.update',
		{
			category: 'category',
			name: 'TIER',
			enumeration: [{ value: 1, label: 'Gold' }],
		},
		'PUT /contacts/attributes/category/TIER',
		{ enumeration: [{ value: 1, label: 'Gold' }] },
		204,
	],
	[
		'attributes.delete',
		{ category: 'normal', name: 'A/B' },
		'DELETE /contacts/attributes/normal/A%2FB',
		undefined,
		204,
	],
	[
		'segments.list',
		{ limit: 10 },
		'GET /contacts/segments?limit=10',
		undefined,
		200,
		{ count: 0, segments: [] },
	],
	[
		'senders.list',
		{ domain: 'example.com' },
		'GET /senders?domain=example.com',
		undefined,
		200,
		{ senders: [] },
	],
	[
		'emailTemplates.list',
		{ templateStatus: true },
		'GET /smtp/templates?templateStatus=true',
		undefined,
		200,
		{ count: 0, templates: [] },
	],
	[
		'emailTemplates.get',
		{ templateId: 12 },
		'GET /smtp/templates/12',
		undefined,
		200,
		{ id: 12, name: 'Welcome', doiTemplate: false },
	],
	[
		'emailTemplates.create',
		{
			templateName: 'Welcome',
			subject: 'Hi',
			sender: { id: 2 },
			htmlContent: '<p>Welcome</p>',
			isActive: true,
		},
		'POST /smtp/templates',
		{
			templateName: 'Welcome',
			subject: 'Hi',
			sender: { id: 2 },
			htmlContent: '<p>Welcome</p>',
			isActive: true,
		},
		201,
		{ id: 12 },
	],
	[
		'emailTemplates.update',
		{ templateId: 12, isActive: false },
		'PUT /smtp/templates/12',
		{ isActive: false },
		204,
	],
	[
		'emailTemplates.delete',
		{ templateId: 12 },
		'DELETE /smtp/templates/12',
		undefined,
		204,
	],
	[
		'automations.getCatalog',
		{ category: 'email' },
		'GET /automation/catalog?category=email',
		undefined,
		200,
		{
			triggers: [{ type: 'added_to_lists' }],
			unavailable_triggers: [],
			steps: [{ type: 'send_email' }],
		},
	],
	[
		'automations.getStepSchema',
		{ type: 'send_email' },
		'GET /automation/catalog/send_email/schema',
		undefined,
		200,
		{ title: 'send_email', properties: {}, required: ['template_id'] },
	],
	[
		'automations.list',
		{ status: 'active' },
		'GET /automation/workflows?status=active',
		undefined,
		200,
		{
			workflows: [{ id: 4, name: 'Welcome', status: 'active' }],
			total_workflows_count: 1,
		},
	],
	[
		'automations.get',
		{ workflow_id: 4, format: 'request' },
		'GET /automation/workflows/4?format=request',
		undefined,
		200,
		{
			version: 'v1',
			request: {},
			templates: {},
			unsupported: [],
			preserved: {},
		},
	],
	[
		'automations.validate',
		workflow,
		'POST /automation/workflows/validate',
		workflow,
		200,
		{
			valid: false,
			errors: [
				{
					path: 'steps[1].send_email.template_id',
					code: 'template_not_found',
					message: 'No such template',
				},
			],
			warnings: [],
		},
	],
	[
		'automations.validate',
		{ ...workflow, workflow_id: 4, version: 'v1', steps: storedSteps },
		'POST /automation/workflows/validate?workflow_id=4',
		{ ...workflow, version: 'v1', steps: storedSteps },
		200,
		{ valid: true, errors: [], warnings: [] },
	],
	[
		'automations.create',
		workflow,
		'POST /automation/workflows',
		workflow,
		201,
		{ id: 4, status: 'inactive', warnings: [] },
	],
	[
		'automations.update',
		{ ...workflow, workflow_id: 4, version: 'v1', steps: storedSteps },
		'PUT /automation/workflows/4',
		{ ...workflow, version: 'v1', steps: storedSteps },
		200,
		{ id: 4, status: 'inactive', version: 'v2' },
	],
	[
		'automations.updateStatus',
		{ workflow_id: 4, status: 'active' },
		'PUT /automation/workflows/4/status',
		{ status: 'active' },
		200,
		{ status: true },
	],
	[
		'automations.getMetrics',
		{ workflow_id: 4, date_range: 'last_7_days', include: 'steps' },
		'GET /automation/workflows/4/metrics?date_range=last_7_days&include=steps',
		undefined,
		200,
		{ id: 4, conversions: null, steps: [{ id: 1, metrics: null }] },
	],
];

describe('campaign setup requests', () => {
	// Rows differ in length, and jest fills a missing argument with `done`.
	it.each(CASES.map((row) => ({ title: `${row[0]} ${row[2]}`, row })))(
		'$title',
		async ({ row: [path, input, request, body, status, response] }) => {
			const mock = reply(status, response);
			const result = await run(path, input);
			expect(mock).toHaveBeenCalledTimes(1);
			expect(sent(mock)).toEqual({ request, body });
			expect(result).toEqual(response ?? { success: true });
		},
	);

	it('covers every operation added here', () => {
		const older =
			/^(account|emailCampaigns)\.|^contacts\.(list|get|create|update|delete)$/;
		const added = Object.keys(brevoEndpointSchemas).filter(
			(path) => !older.test(path),
		);
		expect([...new Set(CASES.map(([path]) => path as string))].sort()).toEqual(
			added.sort(),
		);
	});

	it.each<[Path, unknown]>([
		['lists.create', { name: 'News' }],
		['lists.update', { listId: 7 }],
		['lists.update', { listId: 7, name: 'A', folderId: 2 }],
		['lists.addContacts', { listId: 7 }],
		['lists.addContacts', { listId: 7, ids: [1], emails: ['a@example.com'] }],
		['lists.removeContacts', { listId: 7, all: true, ids: [1] }],
		['contacts.import', { listIds: [7] }],
		['contacts.import', { fileBody: 'EMAIL\na@example.com' }],
		[
			'emailTemplates.create',
			{ templateName: 'A', subject: 'B', sender: { id: 1 } },
		],
		[
			'automations.create',
			{ ...workflow, steps: [{ id: 'mail', type: 'send_email' }] },
		],
		['automations.update', { ...workflow, workflow_id: 4 }],
	])('%s refuses %j without calling Brevo', async (path, input) => {
		const mock = reply(200, {});
		await expect(run(path, input)).rejects.toThrow();
		expect(mock).not.toHaveBeenCalled();
	});
});

// Types Brevo's live catalog lists and its reference doesn't (2026-12-22).
it('automations.create passes on types and fields it has no schema for', async () => {
	const body = {
		name: 'From a form',
		triggers: [
			{
				type: 'form_submitted',
				forms: [{ id: '65f0c0ffee65f0c0ffee65f0', name: 'Footer' }],
				contact_filter_ref: 'ref-1',
			},
		],
		steps: [
			{
				id: 'a',
				type: 'notify_by_email',
				notify_by_email: { to: 1 },
				next: null,
			},
		],
	};
	const mock = reply(201, { id: 5, status: 'inactive' });
	await run('automations.create', body);
	expect(sent(mock).body).toEqual(body);
});

describe('null fields', () => {
	const contact = {
		id: 1,
		email: 'a@example.com',
		emailBlacklisted: false,
		smsBlacklisted: false,
		createdAt: '2026-12-01T10:00:00.000Z',
		modifiedAt: '2026-12-01T10:00:00.000Z',
		listIds: [7],
		listUnsubscribed: null,
		attributes: {},
	};

	it('contacts.list and contacts.get accept listUnsubscribed: null', async () => {
		reply(200, { contacts: [contact], count: 1 });
		expect(await run('contacts.list', {})).toEqual({
			contacts: [contact],
			count: 1,
		});
		reply(200, contact);
		expect(await run('contacts.get', { identifier: 1 })).toEqual(contact);
	});

	// What each response can't do without. Everything else may be null.
	const NEEDED = new Set([
		'id',
		'name',
		'category',
		'type',
		'email',
		'contacts',
		'campaigns',
		'count',
		'valid',
		'enabled',
	]);

	function* withOneNull(
		value: unknown,
		path = '',
	): Generator<[string, unknown]> {
		if (Array.isArray(value)) {
			if (value.length > 0)
				for (const [at, next] of withOneNull(value[0], `${path}[0]`))
					yield [at, [next, ...value.slice(1)]];
			return;
		}
		if (typeof value !== 'object' || value === null) return;
		for (const [key, child] of Object.entries(value)) {
			const at = path ? `${path}.${key}` : key;
			if (!NEEDED.has(key)) yield [at, { ...value, [key]: null }];
			for (const [deeper, next] of withOneNull(child, at))
				yield [deeper, { ...value, [key]: next }];
		}
	}

	it.each(Object.keys(SPEC_EXAMPLES) as Path[])(
		"%s reads Brevo's examples, with any optional field null",
		(path) => {
			const { output } = brevoEndpointSchemas[path];
			for (const example of SPEC_EXAMPLES[path] ?? []) {
				expect(output.parse(example)).toEqual(example);
				const refused = [...withOneNull(example)]
					.filter(([, variant]) => !output.safeParse(variant).success)
					.map(([at]) => at);
				expect(refused).toEqual([]);
			}
		},
	);
});

describe('requests Brevo used to ignore or that failed after they worked', () => {
	it('contacts.list filters by list with listIds', async () => {
		let mock = reply(200, { contacts: [], count: 0 });
		await run('contacts.list', { listId: 7 });
		expect(sent(mock).request).toBe('GET /contacts?listIds=7');
		mock = reply(200, { contacts: [], count: 0 });
		await run('contacts.list', { listIds: [7, 8], listId: 7 });
		expect(sent(mock).request).toBe('GET /contacts?listIds=7&listIds=8');
	});

	it('contacts.create reports an existing contact that was updated', async () => {
		reply(204);
		expect(
			await run('contacts.create', {
				email: 'a@example.com',
				updateEnabled: true,
			}),
		).toEqual({ updated: true });
	});

	it('contacts.create fails on a broken 201 instead of reporting an update', async () => {
		global.fetch = jest.fn(
			async () =>
				new Response('{"id":', {
					status: 201,
					headers: { 'content-type': 'application/json' },
				}),
		) as unknown as typeof fetch;
		await expect(
			run('contacts.create', { email: 'a@example.com', updateEnabled: true }),
		).rejects.toThrow('Expected a valid JSON response');
	});

	it("passes core's ApiError through with Brevo's reason", async () => {
		reply(400, { code: 'missing_parameter', message: 'listIds are mandatory' });
		await expect(run('lists.get', { listId: 7 })).rejects.toMatchObject({
			name: 'ApiError',
			status: 400,
			message: expect.stringContaining('listIds are mandatory'),
		});
	});

	it('contacts.create still fails on an empty reply to a plain create', async () => {
		reply(204);
		await expect(
			run('contacts.create', { email: 'a@example.com' }),
		).rejects.toThrow();
	});

	const campaign = {
		name: 'Launch',
		subject: 'New',
		sender: { id: 2 },
		htmlContent: '<p>Launch</p>',
	};

	it.each([
		[{ listIds: [7], exclusionListIds: [8] }],
		[{ lists: [7], exclusionLists: [8] }],
	])(
		'emailCampaigns.create sends recipients %j as listIds',
		async (recipients) => {
			const mock = reply(201, { id: 99 });
			await run('emailCampaigns.create', { ...campaign, recipients });
			expect(sent(mock).body).toEqual({
				...campaign,
				recipients: { listIds: [7], exclusionListIds: [8] },
			});
		},
	);

	it('emailCampaigns.update sends recipients as listIds', async () => {
		const mock = reply(200, { id: 99, name: 'Launch' });
		await run('emailCampaigns.update', {
			campaignId: 99,
			recipients: { lists: [7] },
		});
		expect(sent(mock).body).toEqual({ recipients: { listIds: [7] } });
	});

	it('emailCampaigns.list filters on inProcess', async () => {
		const mock = reply(200, { campaigns: [], count: 0 });
		await run('emailCampaigns.list', { status: 'in_process' });
		expect(sent(mock).request).toBe('GET /emailCampaigns?status=inProcess');
	});
});
