import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { partnerstack, partnerstackEndpointSchemas as schemas } from './index';

type Id = keyof typeof schemas;
// The fixtures span different operations. Each uses its own schema below.
type Sample = {
	id: Id;
	// Every operation takes its own fields. Its input schema checks them when the test calls it.
	args: Record<string, unknown>;
	// Every operation has its own reply, which its output schema checks.
	response: unknown;
	// What the caller gets, where the plugin leaves a part of the reply out. Its shape differs per operation too.
	expected?: unknown;
	url: string;
	method: string;
	status: number;
	risk: string;
	sent?: string;
	type?: string | null;
	accept?: string;
	file?: string;
	form?: Record<string, string>;
};
const wire: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const opts = { key: 'fixture', secretKey: 'secret' };
const plugin = partnerstack({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.partnerstack.api as unknown as Record<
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
it.each(wire)('$id sends the documented request', async (t) => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		t.file
			? new Response(Buffer.from(t.file, 'base64'), { status: t.status })
			: t.response === null
				? new Response(null, { status: t.status })
				: Response.json(t.response, { status: t.status }),
	);
	const result = await call(t.id, t.args);
	expect(result).toEqual(t.expected === undefined ? t.response : t.expected);
	expect(endpointMeta[t.id].riskLevel).toBe(t.risk);
	const [url, init] = mock.mock.calls.at(-1)!;
	expect(String(url)).toBe(t.url);
	expect(init).toMatchObject({ method: t.method, redirect: 'error' });
	const headers = new Headers(init?.headers);
	expect(headers.get('accept')).toBe(t.accept ?? 'application/json');
	expect(headers.get('content-type')).toBe(
		t.type !== undefined
			? t.type
			: t.args.body === undefined
				? null
				: 'application/json',
	);
	expect(headers.get('authorization')).toBe('Basic Zml4dHVyZTpzZWNyZXQ=');
	if (t.form) {
		if (!(init?.body instanceof FormData)) throw new Error('Expected a form');
		expect(
			Object.fromEntries(
				[...init.body].map(([k, v]) => [
					k,
					typeof v === 'string' ? v : v.name + ' ' + v.type + ' ' + v.size,
				]),
			),
		).toEqual(t.form);
	} else if (t.sent !== undefined) expect(String(init?.body)).toBe(t.sent);
	else
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			t.args.body,
		);
});
const first = wire.find((t) => t.id === 'groups.list')!;
it('does not turn malformed lists into empty accounts', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(first.id, {})).rejects.toThrow();
});
it('keeps the status and retry delay without echoing the error body', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ message: 'private', status: 429, code: 'slow_down' },
			{ status: 429, headers: { 'Retry-After': '90' } },
		),
	);
	const e = await call(first.id, {}).catch((err) => err);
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
		get_secret_key: async () => null,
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

it('pages with the key of the last record', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json({
			data: { has_more: false, items: [] },
			message: 'OK',
			status: 200,
		}),
	);
	expect(
		await call('customers.list', { starting_after: 'cus_9', limit: 250 }),
	).toMatchObject({ data: { items: [], has_more: false } });
	expect(String(mock.mock.calls.at(-1)![0])).toBe(
		'https://api.partnerstack.com/api/v2/customers?limit=250&starting_after=cus_9',
	);
});
it('never emails a partner from partnerships.create', async () => {
	await expect(
		call('partnerships.create', {
			body: { email: 'jane@example.com', notify_by_email: true },
		}),
	).rejects.toThrow('Invalid PartnerStack');
});
it('asks for approval where money, email or stored details are at stake', async () => {
	for (const id of [
		'leads.changeStatus',
		'deals.changeStage',
		'leads.setDetails',
		'deals.setDetails',
		'customers.setDetails',
		'tiers.replaceContent',
		'applications.create',
		'rewards.create',
		'actions.create',
		'transactions.create',
	] as const)
		expect(endpointMeta[id].riskLevel).toBe('destructive');
	const lead = {
		external_key: 'l',
		partner_key: 'p',
		meta: { first_name: 'a', last_name: 'b', company: 'c' },
	};
	const reward = {
		amount: 5000,
		description: 'Bonus',
		target: { type: 'customer', key: 'c1' },
	};
	const refused: [Id, object][] = [
		['leads.update', { lead_key: 'l1', body: { status: 'closed won' } }],
		['leads.update', { lead_key: 'l1', body: { approved: true } }],
		['leads.update', { lead_key: 'l1', body: { meta: { a: 1 } } }],
		['deals.update', { deal_key: 'd1', body: { stage: 'closed won' } }],
		['deals.update', { deal_key: 'd1', body: { meta: { a: 1 } } }],
		['customers.update', { customer_key: 'c1', body: { meta: { a: 1 } } }],
		['leads.create', { body: lead }],
		['rewards.create', { body: reward }],
		[
			'rewards.create',
			{
				body: {
					...reward,
					currency: 'USD',
					target: { type: 'manual', key: 'x' },
				},
			},
		],
		[
			'actions.create',
			{
				body: {
					type: 'demo',
					target_type: 'customer',
					target_key: 'c1',
					value: 0,
				},
			},
		],
		['tiers.replaceContent', { tier_key: 't1', body: { criteria: [] } }],
		[
			'webhooks.create',
			{
				body: {
					events: ['deal.created'],
					target_url: 'http://example.com/hook',
				},
			},
		],
	];
	for (const [id, args] of refused)
		await expect(call(id, args)).rejects.toThrow('Invalid PartnerStack');
});
it('wants exactly one way to name the customer of a transaction', async () => {
	const body = { amount: 100, currency: 'USD' };
	for (const who of [
		{},
		{ customer_key: 'c', customer_email: 'a@example.com' },
	])
		await expect(
			call('transactions.create', { body: { ...body, ...who } }),
		).rejects.toThrow('Invalid PartnerStack');
});
it('masks secrets in webhook addresses and refuses to save the mask', async () => {
	const mock = intercept();
	const hook = {
		key: 'h1',
		events: ['deal.created'],
		target_url: 'https://me:pa@ss@example.com/hook?token=abc',
	};
	mock
		.mockResolvedValueOnce(Response.json({ data: hook, status: 200 }))
		.mockResolvedValueOnce(
			Response.json({ data: { has_more: false, items: [hook] }, status: 200 }),
		);
	const masked = 'https://example.com/***';
	expect(await call('webhooks.get', { webhook_key: 'h1' })).toMatchObject({
		data: { target_url: masked },
	});
	expect(await call('webhooks.list', {})).toMatchObject({
		data: { items: [{ target_url: masked }] },
	});
	await expect(
		call('webhooks.update', {
			webhook_key: 'h1',
			body: { target_url: masked },
		}),
	).rejects.toThrow('target_url');
});
it('masks the callback address of an export and leaves its download link alone', async () => {
	const mock = intercept();
	const data = {
		key: 'e1',
		file_url: 'https://files.example.com/a.csv?signature=abc',
		webhook_target_url: 'https://me:pass@example.com/hook?token=abc',
	};
	for (const [id, args] of [
		['reports.getExport', { vendor_report_export_key: 'e1' }],
		['reports.export', { vendor_report_configuration_key: 'r1', body: {} }],
		['reports.exportRecords', { body: { member_email: 'sam@example.com' } }],
	] as const) {
		mock.mockResolvedValueOnce(Response.json({ data, status: 200 }));
		expect(await call(id, args)).toMatchObject({
			data: {
				file_url: data.file_url,
				webhook_target_url: 'https://example.com/***',
			},
		});
	}
});
it('keeps custom data whole, whatever its keys are called', async () => {
	const meta = {
		secret: 's',
		token: 't',
		webhook_url: 'https://example.com/?token=1',
	};
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json({ data: { key: 'l1', meta }, status: 200 }),
	);
	expect(await call('leads.get', { lead_key: 'l1' })).toMatchObject({
		data: { meta },
	});
});
it('sees a refusal inside a success reply', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json({ message: 'private', status: 400 }),
	);
	await expect(
		call('rewards.create', {
			body: {
				amount: 100,
				currency: 'USD',
				description: 'Bonus',
				target: { type: 'customer', key: 'c1' },
			},
		}),
	).rejects.toMatchObject({ status: 400 });
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'groups.list')!;
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ message: 'Missing Authentication', status: 401 },
			{ status: 401 },
		),
	);
	await expect(call(check.id, check.args)).rejects.toMatchObject({
		status: 401,
	});
	mock.mockResolvedValueOnce(new Response('', { status: 200 }));
	await expect(call(check.id, check.args)).rejects.toThrow('unreadable');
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
		(t) => !schemas[t.id].output.safeParse([[]]).success,
	))
		await expect(reply(t, '[[]]')).rejects.toThrow(
			/ accepted .+Check the outcome before retrying/,
		);
});

it('refuses an ID that could reach another address, whatever way it is written', async () => {
	const mock = intercept();
	const before = mock.mock.calls.length;
	let checked = 0;
	for (const t of wire)
		for (const [, name] of routes[t.id].path.matchAll(/\{([\w-]+)\}/g)) {
			checked++;
			for (const bad of [
				'',
				'.',
				'..',
				'%2e%2e',
				'%252e%252e',
				'%2E.',
				'a/b',
				'../a',
				'a\\b',
				'a%2Fb',
				'a%252Fb',
				'a%5Cb',
				'a?b=1',
				'a#b',
				' ',
				'a\tb',
				'a\nb',
				' a',
			])
				await expect(call(t.id, { ...t.args, [name!]: bad })).rejects.toThrow(
					'Invalid ',
				);
		}
	expect(checked).toBeGreaterThan(0);
	expect(mock.mock.calls).toHaveLength(before);
});
