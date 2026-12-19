// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomUUID } from 'node:crypto';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { operations } from './endpoints';
import { examples } from './examples';
import { unbounce } from './index';

const key = randomUUID();
const plugin = unbounce({ key });
const {
	unbounce: { api },
} = createCorsair({ plugins: [plugin] });
const mock = () =>
	jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected request'));
afterEach(() => jest.restoreAllMocks());
const pageId = 'abc-123',
	leadId = 'lead-7';
const pair = { pageId, leadId };
const submission = {
	conversion: true,
	visitor_id: 'visitor-1',
	form_submission: {
		variant_id: 'a',
		submitter_ip: '192.0.2.1',
		form_data: { first_name: 'Alex' },
	},
};
const from = '2026-06-01T00:00:00Z';
const to = '2026-06-02T00:00:00Z';
const cases: [keyof typeof operations, () => Promise<unknown>, string][] = [
	[
		'accounts.list',
		() => api.accounts.list({ sort_order: 'desc' }),
		'accounts?sort_order=desc',
	],
	['accounts.get', () => api.accounts.get({ accountId: '42' }), 'accounts/42'],
	[
		'subAccounts.list',
		() => api.subAccounts.list({ accountId: '42', offset: 50, limit: 25 }),
		'accounts/42/sub_accounts?offset=50&limit=25',
	],
	[
		'subAccounts.get',
		() => api.subAccounts.get({ subAccountId: '73' }),
		'sub_accounts/73',
	],
	[
		'domains.list',
		() => api.domains.list({ subAccountId: '73', limit: 5 }),
		'sub_accounts/73/domains?limit=5',
	],
	['domains.get', () => api.domains.get({ domainId: '3' }), 'domains/3'],
	[
		'pageGroups.list',
		() => api.pageGroups.list({ subAccountId: '73', count: false }),
		'sub_accounts/73/page_groups?count=false',
	],
	[
		'pages.list',
		() =>
			api.pages.list({
				with_stats: true,
				role: 'author',
				limit: 1000,
				offset: 0,
			}),
		'pages?offset=0&limit=1000&with_stats=true&role=author',
	],
	[
		'pages.listForAccount',
		() => api.pages.listForAccount({ accountId: '42', limit: 5 }),
		'accounts/42/pages?limit=5',
	],
	[
		'pages.listForSubAccount',
		() => api.pages.listForSubAccount({ subAccountId: '73', offset: 10 }),
		'sub_accounts/73/pages?offset=10',
	],
	[
		'pages.listForGroup',
		() => api.pages.listForGroup({ pageGroupId: '7', sort_order: 'asc' }),
		'page_groups/7/pages?sort_order=asc',
	],
	[
		'pages.listForDomain',
		() => api.pages.listForDomain({ domainId: '3' }),
		'domains/3/pages',
	],
	['pages.get', () => api.pages.get({ pageId }), 'pages/abc-123'],
	[
		'pages.listFormFields',
		() => api.pages.listFormFields({ pageId, include_sub_pages: true }),
		'pages/abc-123/form_fields?include_sub_pages=true',
	],
	[
		'leads.list',
		() => api.leads.list({ pageId, from, to, limit: 2 }),
		'pages/abc-123/leads?from=2026-06-01T00%3A00%3A00Z&to=2026-06-02T00%3A00%3A00Z&limit=2',
	],
	['leads.get', () => api.leads.get({ leadId }), 'leads/lead-7'],
	[
		'leads.getForPage',
		() => api.leads.getForPage(pair),
		'pages/abc-123/leads/lead-7',
	],
	[
		'leads.create',
		() => api.leads.create({ pageId, ...submission }),
		'pages/abc-123/leads',
	],
	[
		'deletions.get',
		() => api.deletions.get({ pageId, requestId: 'x-34' }),
		'pages/abc-123/lead_deletion_request/x-34',
	],
	['users.me', () => api.users.me({}), 'users/self'],
	['users.get', () => api.users.get({ userId: '29' }), 'users/29'],
];
it('covers every operation including OAuth-only deletions', () =>
	expect(
		[...cases.map(([id]) => id), 'leads.delete', 'deletions.create'].sort(),
	).toEqual(Object.keys(operations).sort()));
it.each(cases)('%s uses the v0.4 route and schema', async (id, call, path) => {
	const data =
		id === 'leads.create'
			? null
			: id === 'leads.getForPage'
				? examples['leads.get']
				: examples[id as keyof typeof examples];
	const wire = mock().mockResolvedValueOnce(
		data ? Response.json(data) : new Response(null, { status: 201 }),
	);
	expect(await call()).toEqual(data);
	expect(wire).toHaveBeenCalledTimes(1);
	const [url, init] = wire.mock.calls[0]!;
	expect(String(url)).toBe('https://api.unbounce.com/' + path);
	expect(init).toMatchObject({
		method: id === 'leads.create' ? 'POST' : 'GET',
		redirect: 'manual',
		credentials: 'omit',
	});
	const headers = new Headers(init?.headers);
	expect(
		headers.get('Authorization') ===
			'Basic ' + Buffer.from(key + ':').toString('base64'),
	).toBe(true);
	expect(headers.get('Accept')).toBe('application/vnd.unbounce.api.v0.4+json');
	if (id === 'leads.create')
		expect(JSON.parse(String(init?.body))).toEqual(submission);
	else expect(init?.body).toBeUndefined();
});
it('accepts count-only envelopes only when requested', async () => {
	const data = { metadata: { count: 5 } };
	mock()
		.mockResolvedValueOnce(Response.json(data))
		.mockResolvedValueOnce(Response.json(data));
	expect(await api.pages.list({ count: true })).toEqual(data);
	await expect(api.pages.list({})).rejects.toThrow('Unexpected');
});
it('rejects unsafe path elements, bad paging and API-key deletions before transport', async () => {
	const wire = mock();
	await expect(api.pages.get({ pageId: '..' })).rejects.toThrow();
	await expect(api.leads.get({ leadId: '?query' })).rejects.toThrow();
	await expect(api.leads.list({ pageId, limit: 1001 })).rejects.toThrow();
	await expect(api.leads.delete(pair)).rejects.toThrow('owner OAuth');
	await expect(
		api.deletions.create({ pageId, lead_ids: [leadId] }),
	).rejects.toThrow('owner OAuth');
	await expect(api.deletions.create({ pageId, lead_ids: [] })).rejects.toThrow(
		'Invalid',
	);
	await expect(
		api.deletions.create({ pageId, all_leads: true, from }),
	).rejects.toThrow('Invalid');
	await expect(
		api.deletions.create({ pageId, all_leads: true, from: to, to: from }),
	).rejects.toThrow('Invalid');
	expect(wire).not.toHaveBeenCalled();
});
it('redacts remote diagnostics and credential echoes while preserving rate limits', async () => {
	const wire = mock()
		.mockResolvedValueOnce(
			new Response(key, { status: 429, headers: { 'Retry-After': '8' } }),
		)
		.mockResolvedValueOnce(
			Response.json({ ...examples['users.me'], access_token: key, extra: key }),
		);
	const error = await api.accounts.list({}).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({ status: 429, retryAfter: 8000 });
	expect(JSON.stringify(error).includes(key)).toBe(false);
	expect(await api.users.me({})).toEqual(examples['users.me']);
	expect(wire).toHaveBeenCalledTimes(2);
});
it('does not replay or follow a lead write on redirect, bad JSON, bad schema, network failure or 5xx', async () => {
	const wire = mock()
		.mockResolvedValueOnce(new Response(null, { status: 307 }))
		.mockResolvedValueOnce(new Response('<html>'))
		.mockResolvedValueOnce(Response.json({}))
		.mockRejectedValueOnce(new Error(key))
		.mockResolvedValueOnce(Response.json({}, { status: 500 }));
	for (let i = 0; i < 5; i++)
		await expect(api.leads.create({ pageId, ...submission })).rejects.toThrow();
	expect(wire).toHaveBeenCalledTimes(5);
});
it('cannot fall back across accounts or tenants', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'unbounce', 'north');
		const app = createCorsair({
			database: db,
			kek: Buffer.alloc(32, 7).toString('base64'),
			multiTenancy: true,
			plugins: [plugin],
		});
		const north = app.withTenant('north').unbounce;
		const wire = mock().mockResolvedValueOnce(
			Response.json(examples['accounts.list']),
		);
		await expect(north.api.accounts.list({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		await expect(
			app
				.withTenant('default', { accounts: { unbounce: 'other' } })
				.unbounce.api.accounts.list({}),
		).rejects.toThrow();
		expect(wire).not.toHaveBeenCalled();
		const saved = randomUUID();
		await north.keys.issue_new_dek();
		await north.keys.set_api_key(saved);
		await north.api.accounts.list({});
		expect(
			new Headers(wire.mock.calls[0]?.[1]?.headers).get('authorization') ===
				'Basic ' + Buffer.from(saved + ':').toString('base64'),
		).toBe(true);
	} finally {
		cleanup();
	}
});

it('preserves submitted field names on single, listed and created leads while filtering credentials and cookies', async () => {
	const form_data = {
		webhook_url: ['https://example.org/inquiry'],
		cookies: ['accepted'],
		nested: { authorization: 'requested' },
	};
	const clean = {
		id: leadId,
		page_id: pageId,
		form_data,
		extra_data: { request_id: 'request' },
	};
	const wire = {
		...clean,
		form_data: { ...form_data, echo: key },
		webhook_url: 'private',
		extra_data: {
			...clean.extra_data,
			cookies: { session: key },
			request_headers: { authorization: 'private' },
		},
	};
	const metadata = { count: 1 };
	mock()
		.mockResolvedValueOnce(Response.json({ leads: [wire], metadata }))
		.mockResolvedValueOnce(Response.json(wire))
		.mockResolvedValueOnce(Response.json(wire))
		.mockResolvedValueOnce(Response.json(wire));
	await expect(api.leads.list({ pageId })).resolves.toEqual({
		leads: [clean],
		metadata,
	});
	await expect(api.leads.get({ leadId })).resolves.toEqual(clean);
	await expect(api.leads.getForPage(pair)).resolves.toEqual(clean);
	await expect(api.leads.create({ pageId, ...submission })).resolves.toEqual(
		clean,
	);
});
