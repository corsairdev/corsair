import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { productive, productiveEndpointSchemas as schemas } from './index';

type Id = keyof typeof schemas;
// The fixtures span different operations. Each uses its own schema below.
type Sample = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	url: string;
	method: string;
	status: number;
	risk: string;
	// Fixtures hold whatever the vendor's example holds, so their type is open.
	sent?: unknown;
};
const wire: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const opts = { key: 'fixture', organizationId: '42' };
const plugin = productive({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.productive.api as unknown as Record<
	string,
	Record<string, (args: object) => Promise<unknown>>
>;
function call(id: Id, args: object) {
	const [g, v] = id.split('.');
	return api[g!]![v!]!(args);
}
function intercept() {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected request'));

	return mock;
}
it('covers each registered operation once', () =>
	expect(wire.map((t) => t.id).sort()).toEqual(Object.keys(schemas).sort()));
// The document Productive should get. An action without fields still names its record.
const sent = (t: Sample) =>
	t.sent ??
	('data' in routes[t.id]
		? {
				data: {
					type: (routes[t.id] as { data: string }).data,
					...(t.args.id === undefined ? {} : { id: t.args.id }),
				},
			}
		: undefined);
it.each(wire)('$id sends the documented request', async (t) => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		t.response === null
			? new Response(null, { status: t.status })
			: Response.json(t.response, { status: t.status }),
	);
	const result = await call(t.id, t.args);
	expect(result).toEqual(t.response);
	expect(endpointMeta[t.id].riskLevel).toBe(t.risk);
	const [url, init] = mock.mock.calls.at(-1)!;
	expect(String(url)).toBe(t.url);
	expect(init).toMatchObject({ method: t.method, redirect: 'error' });
	const headers = new Headers(init?.headers);
	expect(headers.get('accept')).toBe('application/vnd.api+json');
	expect(headers.get('content-type')).toBe(
		t.method === 'GET' ? null : 'application/vnd.api+json',
	);
	expect(headers.get('x-auth-token')).toBe('fixture');
	expect(headers.get('x-organization-id')).toBe('42');
	expect(headers.get('authorization')).toBeNull();
	expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
		sent(t),
	);
});
const first = wire.find((t) => t.id === 'organizationMemberships.list')!;
it('does not turn malformed lists into empty accounts', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(first.id, {})).rejects.toThrow();
});
it('keeps the status and retry delay without echoing the error body', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{
				errors: [
					{
						status: '429',
						code: 'slow_down',
						title: 'private',
						detail: 'private',
					},
				],
			},
			{ status: 429, headers: { 'Retry-After': '90' } },
		),
	);
	// A rejection can be anything, so it stays unknown until the check that follows.
	const e: unknown = await call(first.id, {}).catch((err: unknown) => err);
	if (!(e instanceof ApiError)) throw new Error('Expected an ApiError');
	expect(e).toMatchObject({ status: 429, retryAfter: 90000 });
	expect(e.message).toContain('slow_down');
	expect(e.message).not.toContain('private');
});
it('does not replay or expose an ambiguous change', async () => {
	const mock = intercept();
	const t = wire.find((x) => x.risk !== 'read')!;
	mock.mockRejectedValueOnce(new Error('private'));
	await expect(call(t.id, t.args)).rejects.toThrow(
		/check the outcome before retrying/i,
	);
	expect(mock.mock.calls.filter(([url]) => String(url) === t.url)).toHaveLength(
		1,
	);
});
it('honors stored fields and permits per-field fallback only in confirmed default scope', async () => {
	const build = plugin.keyBuilder!;
	const keys = {
		get_api_key: async () => 'stored',
		get_organization_id: async () => null,
	};
	const ctx = {
		tenantId: 'default',
		hasExplicitAccount: false,
		keys,
		authType: 'api_key',
	};
	expect(JSON.parse(await build(ctx as never, 'endpoint'))).toMatchObject({
		...opts,
		key: 'stored',
	});
	for (const c of [
		{ tenantId: 'default' },
		{ tenantId: 'default', hasExplicitAccount: true },
		{ tenantId: 'other', hasExplicitAccount: false },
	]) {
		await expect(build(c as never, 'endpoint')).rejects.toThrow();
	}
	for (const key of ['', '\nprivate', 'é', 'has space']) {
		await expect(
			build(
				{ ...ctx, keys: { ...keys, get_api_key: async () => key } } as never,
				'endpoint',
			),
		).rejects.toThrow();
	}
});
const reply = (...responses: Response[]) => {
	const mock = intercept();
	for (const r of responses) mock.mockResolvedValueOnce(r);
	return mock;
};
const query = (mock: ReturnType<typeof reply>) =>
	Object.fromEntries(new URL(String(mock.mock.calls.at(-1)![0])).searchParams);
const list = () => Response.json({ data: [] });
it('writes filters, operators and either-or conditions the way Productive reads them', async () => {
	const mock = reply(list(), list());
	await app.productive.api.tasks.list({
		filter: {
			assignee_id: [1, 2],
			due_date: { lt: '2026-12-01' },
			closed: false,
		},
		sort: '-due_date',
		include: ['project', 'assignee'],
		after: '',
		pageSize: 200,
	});
	expect(query(mock)).toEqual({
		'filter[assignee_id]': '1,2',
		'filter[due_date][lt]': '2026-12-01',
		'filter[closed]': 'false',
		sort: '-due_date',
		include: 'project,assignee',
		'page[after]': '',
		'page[size]': '200',
	});
	await app.productive.api.tasks.list({
		filter: {
			$op: 'or',
			'0': { status: 1 },
			'1': { created_at: { gt: '2026-01-01' } },
		},
	});
	expect(query(mock)).toEqual({
		'filter[$op]': 'or',
		'filter[0][status]': '1',
		'filter[1][created_at][gt]': '2026-01-01',
	});
	for (const filter of [{ assignee_id: [] }, { 'a]&x=1': 1 }])
		expect(schemas['tasks.list'].input.safeParse({ filter }).success).toBe(
			false,
		);
});
it('reads the next page from the link, for the same list only', async () => {
	const mock = reply(list());
	const nextLink =
		'https://api.productive.io/api/v2/tasks?page[after]=eyJ2IjoxLCJz&page[size]=200';
	await app.productive.api.tasks.list({ nextLink });
	expect(query(mock)).toEqual({
		'page[after]': 'eyJ2IjoxLCJz',
		'page[size]': '200',
	});
	for (const bad of [
		'https://example.org/api/v2/tasks?page[after]=x',
		'https://api.productive.io/api/v2/people?page[after]=x',
		'2',
	])
		await expect(
			app.productive.api.tasks.list({ nextLink: bad }),
		).rejects.toThrow('nextLink');
	expect(mock).toHaveBeenCalledTimes(1);
});
it('splits plain fields into attributes and links, and clears a link with null', async () => {
	const mock = reply(
		Response.json({ data: { id: '1', type: 'tasks', attributes: {} } }),
	);
	await app.productive.api.tasks.update({
		id: '1',
		body: {
			title: 'New',
			assignee_id: null,
			subscriber_ids: [1, '2'],
			custom_fields: { '7': 'x' },
		},
	});
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual({
		data: {
			type: 'tasks',
			id: '1',
			attributes: { title: 'New', custom_fields: { '7': 'x' } },
			relationships: {
				assignee: { data: null },
				subscribers: {
					data: [
						{ type: 'people', id: '1' },
						{ type: 'people', id: '2' },
					],
				},
			},
		},
	});
});
it('hides keys in records and in included records, but not in custom fields', async () => {
	const custom_fields = { '1': { signature_token: 'mine', email_key: 'mine' } };
	reply(
		Response.json({
			data: {
				id: '1',
				type: 'tasks',
				attributes: { title: 'a', email_key: 'k', custom_fields },
			},
			included: [
				{
					id: '2',
					type: 'projects',
					attributes: { name: 'b', email_key: 'k' },
				},
				{ id: '3', type: 'users', attributes: { ical_token: 'k' } },
				{
					id: '4',
					type: 'proposals',
					attributes: { password: 'k', name: 'c' },
				},
			],
		}),
	);
	expect(
		await app.productive.api.tasks.get({ id: '1', include: ['project'] }),
	).toEqual({
		data: { id: '1', type: 'tasks', attributes: { title: 'a', custom_fields } },
		included: [
			{ id: '2', type: 'projects', attributes: { name: 'b' } },
			{ id: '3', type: 'users', attributes: {} },
			{ id: '4', type: 'proposals', attributes: { name: 'c' } },
		],
	});
});
it('shows a signing secret once, when the webhook is made', async () => {
	const data = () => ({
		id: '1',
		type: 'webhooks',
		attributes: {
			name: 'x',
			target_url: 'https://u:p@example.org/?t=1',
			signature_token: 'k',
			custom_headers: { Authorization: 'Bearer k' },
		},
	});
	reply(
		Response.json({ data: data() }, { status: 201 }),
		Response.json({ data: data() }),
	);
	const made = await app.productive.api.webhooks.create({
		body: { event_id: 1, target_url: 'https://example.org', type_id: 1 },
	});
	expect(made.data.attributes).toMatchObject({ signature_token: 'k' });
	expect(
		(await app.productive.api.webhooks.get({ id: '1' })).data.attributes,
	).toEqual({
		name: 'x',
		target_url: 'https://u:***@example.org/?t=***',
		custom_headers: { Authorization: '***' },
	});
});
it('hides a path that is gone once the address is read', async () => {
	for (const saved of [
		'https://example.org/private/..',
		'https://example.org/private/%2e%2e/',
		'https://example.org\\private\\..',
	]) {
		reply(
			Response.json({
				data: { id: '1', type: 'webhooks', attributes: { target_url: saved } },
			}),
		);
		const { data } = await app.productive.api.webhooks.get({ id: '1' });
		expect(data.attributes?.target_url).toBe('https://example.org/***');
	}
});
it('keeps access, billing, sending and publishing out of the plain writes', () => {
	const body = (id: Id) => wire.find((t) => t.id === id)!.args.body as object;
	const refused: [Id, string[]][] = [
		[
			'people.update',
			[
				'role_id',
				'custom_role_id',
				'company_id',
				'shared_seat',
				'time_unlocked',
				'time_unlocked_on',
				'time_unlocked_start_date',
				'time_unlocked_end_date',
				'time_tracking_policy_id',
				'timesheet_submission_disabled',
			],
		],
		['folders.update', ['hidden', 'project_id']],
		['taskLists.update', ['folder_id', 'project_id']],
		['tasks.update', ['task_list_id', 'project_id', 'parent_task_id']],
		['docs.create', ['parent_page_id', 'root_page_id']],
		['deals.update', ['rounding_method_id', 'rounding_interval_id']],
		[
			'expenses.update',
			['billable_amount', 'markup', 'paid_on', 'amount', 'tax_rate_id'],
		],
		['tasks.create', ['private']],
		['tasks.update', ['private']],
		['companies.create', ['vat', 'due_days', 'default_tax_rate_id']],
		['companies.update', ['vat', 'billing_name', 'default_document_type_id']],
		['people.create', ['email']],
		['people.update', ['email']],
		['contactEntries.create', ['billing_email']],
		['contactEntries.update', ['billing_email', 'vat']],
		['deals.create', ['client_access', 'destroy_future_bookings']],
		[
			'deals.update',
			['client_access', 'currency', 'destroy_future_bookings', 'delivered_on'],
		],
		['invoices.create', ['sent_on', 'number', 'exported']],
		['purchaseOrders.create', ['sent_on']],
		['proposals.create', ['status']],
		['comments.createDraft', ['draft']],
		['surveys.update', ['submission_access']],
	];
	for (const [id, fields] of refused) {
		const extra = id.endsWith('.update') ? { id: '1' } : {};
		expect([
			id,
			schemas[id].input.safeParse({ ...extra, body: body(id) }).success,
		]).toEqual([id, true]);
		for (const f of fields)
			expect([
				id,
				f,
				schemas[id].input
					.safeParse({
						...extra,
						body: { ...body(id), [f]: f.endsWith('_id') ? '1' : true },
					})
					.error?.issues.some((e) => e.code === 'unrecognized_keys'),
			]).toEqual([id, f, true]);
	}
});
it('waits as long as the rate limit header says', async () => {
	reply(
		Response.json(
			{ errors: [{ status: 429, title: 'Too many requests' }] },
			{ status: 429, headers: { 'X-RateLimit-Reset': '7' } },
		),
	);
	await expect(
		app.productive.api.deals.create({ body: body0() }),
	).rejects.toMatchObject({ status: 429, retryAfter: 7000 });
});
const body0 = () =>
	wire.find((t) => t.id === 'deals.create')!.args.body as Parameters<
		typeof app.productive.api.deals.create
	>[0]['body'];
it('names the fault without the sentence, which can quote the caller', async () => {
	reply(
		Response.json(
			{
				errors: [
					{
						status: 400,
						title: 'Unsupported Filter',
						detail: "Filter 'private' is not supported",
					},
				],
			},
			{ status: 400 },
		),
	);
	await expect(
		app.productive.api.tasks.list({ filter: { private: 1 } }),
	).rejects.toThrow(
		'Productive tasks.list invalid request 400 (unsupported_filter). This list does not take that filter field.',
	);
});
it('asks for approval where a change opens, publishes or delivers something, and says what', () => {
	const said: [Id, RegExp][] = [
		[
			'projects.archive',
			/open budgets as delivered and removes its future bookings/,
		],
		['people.updateAccess', /role/],
		['folders.setVisibility', /to clients/],
		['tasks.move', /[Cc]lients/],
		['docs.appendMarkdown', /published/],
		['docs.appendHtml', /published/],
		['docs.createUnder', /published/],
		['docs.copy', /published/],
		['docs.move', /members/],
		['deals.updateFinancials', /rounded/],
		['expenses.updateAmounts', /billed/],
		['taskLists.move', /removed as assignees/],
		['folders.move', /removed as assignees/],
	];
	for (const [id, text] of said)
		expect([
			id,
			endpointMeta[id].riskLevel,
			endpointMeta[id].description,
		]).toEqual([id, 'destructive', expect.stringMatching(text)]);
});
it('asks for the fields Productive needs, and refuses an address a reply hid', () => {
	const without = (id: Id, field: string) => {
		const args = wire.find((t) => t.id === id)!.args;
		return schemas[id].input.safeParse({
			...args,
			body: { ...(args.body as object), [field]: undefined },
		}).success;
	};
	for (const [id, field] of [
		['tasks.copy', 'private'],
		['projects.create', 'project_manager_id'],
		['projects.create', 'workflow_id'],
		['taskLists.create', 'folder_id'],
		['taskLists.create', 'project_id'],
		['milestones.create', 'project_id'],
		['docs.createUnder', 'parent_page_id'],
	] as [Id, string][])
		expect([id, field, without(id, field)]).toEqual([id, field, false]);
	for (const target_url of [
		'https://example.org/?t=***',
		'https://example.org/?percent=100%25&t=***',
		'https://u:***@example.org/',
	])
		expect(
			schemas['webhooks.update'].input.safeParse({
				id: '1',
				body: { target_url },
			}).success,
		).toBe(false);
	expect(
		schemas['webhooks.update'].input.safeParse({
			id: '1',
			body: { target_url: 'https://example.org/?t=real' },
		}).success,
	).toBe(true);
});
it('keeps a saved link when its field is undefined, and clears it only with null', async () => {
	const mock = reply(
		...[1, 2, 3].map(() =>
			Response.json({ data: { id: '1', type: 'tasks', attributes: {} } }),
		),
	);
	const sent = (n: number) => JSON.parse(String(mock.mock.calls[n]![1]?.body));
	await app.productive.api.tasks.update({
		id: '1',
		body: { title: 'New', assignee_id: undefined, subscriber_ids: undefined },
	});
	expect(sent(0)).toEqual({
		data: { type: 'tasks', id: '1', attributes: { title: 'New' } },
	});
	await app.productive.api.tasks.update({
		id: '1',
		body: { assignee_id: null },
	});
	expect(sent(1)).toEqual({
		data: {
			type: 'tasks',
			id: '1',
			relationships: { assignee: { data: null } },
		},
	});
	// Plain JavaScript can send an undefined filter, which the types refuse.
	await call('tasks.list', {
		filter: { status: 1, project_id: undefined },
	}).catch(() => {});
	expect(String(mock.mock.calls[2]![0])).not.toContain('undefined');
});
it('says which record a copy starts from, and moves a task together with its status', () => {
	for (const id of [
		'docs.copy',
		'tasks.copy',
		'projects.copy',
		'taskLists.copy',
	] as const)
		expect([
			id,
			schemas[id].input.shape.body.shape.template_id.description,
		]).toEqual([
			id,
			expect.stringMatching(
				/^ID of the (doc|task|project|task list) to copy\.$/,
			),
		]);
	expect(
		schemas['tasks.move'].input.safeParse({
			id: '1',
			body: { project_id: '2', task_list_id: '3', workflow_status_id: '4' },
		}).success,
	).toBe(true);
	expect(
		schemas['services.update'].input.safeParse({
			id: '1',
			body: { discount: null },
		}).success,
	).toBe(true);
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'organizationMemberships.list')!;
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{
				errors: [
					{
						status: '401',
						code: 'invalid_auth_token',
						title: 'Unauthenticated',
						detail: 'You are not authenticated',
					},
				],
			},
			{ status: 401 },
		),
	);
	await expect(call(check.id, check.args)).rejects.toMatchObject({
		status: 401,
	});
	mock.mockResolvedValueOnce(new Response('', { status: 200 }));
	await expect(call(check.id, check.args)).rejects.toThrow('unreadable');
});
it('names an unexpected field in an error, but never an address or a sentence', async () => {
	const check = wire.find((t) => t.id === 'organizationMemberships.list')!;
	const said = (extra: object) =>
		call(check.id, { ...check.args, ...extra }).then(
			() => '',
			(e: Error) => e.message,
		);
	expect(await said({ pageCount: 1 })).toContain('pageCount');
	expect(await said({ 'jane@example.org': 1 })).toMatch(/^Invalid /);
	for (const key of ['jane@example.org', 'Call Jane Doe'])
		expect(await said({ [key]: 1 })).not.toContain(key);
});

it('treats an undefined field as left out, everywhere', async () => {
	for (const t of wire.filter(
		(t) =>
			t.risk !== 'read' &&
			t.args.body &&
			typeof t.args.body === 'object' &&
			!Array.isArray(t.args.body),
	)) {
		const plain = schemas[t.id].input.safeParse(t.args);
		const mock = intercept();
		mock.mockResolvedValue(new Response('', { status: 500 }));
		await call(t.id, {
			...t.args,
			nothing: undefined,
			body: { ...(t.args.body as object), nothing: undefined },
		}).catch(() => {});
		expect([t.id, plain.success, mock.mock.calls.length]).toEqual([
			t.id,
			true,
			1,
		]);
		expect(
			String(mock.mock.calls[0]![0]) + String(mock.mock.calls[0]![1]?.body),
		).not.toContain('nothing');
		mock.mockRestore();
	}
});

it('keeps a finished change apart from a failed one, whatever the reply looks like', async () => {
	const reply = async (t: Sample, body: string) => {
		const mock = intercept();

		mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
		return call(t.id, t.args).finally(() => mock.mockRestore());
	};
	const writes = wire.filter((t) => t.risk !== 'read');
	// Cut off or not JSON: the change may have gone through.
	for (const t of writes)
		for (const body of ['<html>', '{"id":'])
			await expect(reply(t, body)).rejects.toThrow(
				/ accepted .+, but its reply couldn't be read\. Check the outcome before retrying/,
			);
	// Readable, but not what the reference describes.
	for (const t of writes.filter(
		(t) =>
			![
				'projects.remove',
				'tasks.remove',
				'tasks.reposition',
				'taskDependencies.remove',
				'todos.remove',
				'milestones.remove',
				'workflowStatuses.remove',
				'comments.remove',
				'discussions.remove',
				'docs.remove',
				'attachments.remove',
				'timeEntries.remove',
				'timesheets.remove',
				'contactEntries.remove',
				'teams.remove',
				'teamMemberships.remove',
				'memberships.remove',
				'deals.remove',
				'services.remove',
				'serviceAssignments.remove',
				'sections.remove',
				'rateCards.remove',
				'prices.remove',
				'proposals.remove',
				'invoices.remove',
				'lineItems.remove',
				'payments.remove',
				'invoiceAttributions.remove',
				'paymentReminders.remove',
				'automaticInvoicingRules.remove',
				'expenses.remove',
				'bills.remove',
				'purchaseOrders.remove',
				'bookings.remove',
				'resourceRequests.remove',
				'entitlements.remove',
				'holidays.remove',
				'salaries.remove',
				'surveys.remove',
				'webhooks.remove',
			].includes(t.id),
	))
		await expect(reply(t, '[[]]')).rejects.toThrow(
			/ accepted .+Check the outcome before retrying/,
		);
	// No documented reply: blank or any JSON is a finished change.
	for (const t of writes.filter((t) =>
		[
			'projects.remove',
			'tasks.remove',
			'tasks.reposition',
			'taskDependencies.remove',
			'todos.remove',
			'milestones.remove',
			'workflowStatuses.remove',
			'comments.remove',
			'discussions.remove',
			'docs.remove',
			'attachments.remove',
			'timeEntries.remove',
			'timesheets.remove',
			'contactEntries.remove',
			'teams.remove',
			'teamMemberships.remove',
			'memberships.remove',
			'deals.remove',
			'services.remove',
			'serviceAssignments.remove',
			'sections.remove',
			'rateCards.remove',
			'prices.remove',
			'proposals.remove',
			'invoices.remove',
			'lineItems.remove',
			'payments.remove',
			'invoiceAttributions.remove',
			'paymentReminders.remove',
			'automaticInvoicingRules.remove',
			'expenses.remove',
			'bills.remove',
			'purchaseOrders.remove',
			'bookings.remove',
			'resourceRequests.remove',
			'entitlements.remove',
			'holidays.remove',
			'salaries.remove',
			'surveys.remove',
			'webhooks.remove',
		].includes(t.id),
	))
		for (const body of ['', '{}', 'true', '{"id":"1"}'])
			expect(await reply(t, body)).toBeNull();
});

it('does not take an error in a success reply for a finished change', async () => {
	const t = wire.find((x) => x.id === 'projects.remove')!;
	for (const body of [{ error: 'private' }, { success: false }]) {
		const mock = intercept();
		mock.mockResolvedValueOnce(Response.json(body));
		await expect(call(t.id, t.args)).rejects.toThrow();
	}
});
