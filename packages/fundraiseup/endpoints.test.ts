import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { fundraiseup, fundraiseupEndpointSchemas as schemas } from './index';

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
};
const wire: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const examples: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
const opts = { key: 'fixture' };
const plugin = fundraiseup({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.fundraiseup.api as unknown as Record<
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
	expect(headers.get('accept')).toBe('application/json');
	expect(headers.get('content-type')).toBe(
		t.args.body === undefined ? null : 'application/json',
	);
	expect(headers.get('authorization')).toBe('Bearer fixture');
	expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
		t.args.body,
	);
});
it('parses the published request and response examples', () => {
	const failures: string[] = [];
	for (const t of examples) {
		const r = t.args
			? schemas[t.id].input.safeParse(t.args)
			: schemas[t.id].output.safeParse(t.response);
		if (!r.success)
			failures.push(
				t.id +
					' ' +
					(t.args ? 'input' : 'output') +
					' ' +
					r.error.issues.map((e) => e.path.join('.') + ' ' + e.code).join(','),
			);
	}
	expect(failures).toEqual([]);
});
const first = wire.find((t) => t.id === 'campaigns.list')!;
it('does not turn malformed lists into empty accounts', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(first.id, {})).rejects.toThrow();
});
it('keeps the status and retry delay without echoing the error body', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ error: { message: 'private', code: 'slow_down', parameter: 'limit' } },
			{ status: 429, headers: { 'Retry-After': '90' } },
		),
	);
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
	const keys = { get_api_key: async () => 'stored' };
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

it('says which field was refused and what to do', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{
				error: {
					message: 'private@example.org',
					code: 'parameter_required',
					parameter: 'livemode',
				},
			},
			{ status: 400 },
		),
	);
	await expect(call(first.id, {})).rejects.toThrow(
		'Fundraise Up campaigns.list invalid request 400 (parameter_required, field livemode). Add the named field.',
	);
});
it('reads live data by default and makes donations.create choose', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({ data: [], has_more: false }));
	await app.fundraiseup.api.supporters.list({});
	expect(String(mock.mock.calls.at(-1)![0])).toBe(
		'https://api.fundraiseup.com/v1/supporters?livemode=true',
	);
	const { livemode: _, ...body } = wire.find(
		(x) => x.id === 'donations.create',
	)!.args.body as Record<string, unknown>;
	expect(schemas['donations.create'].input.safeParse({ body }).success).toBe(
		false,
	);
});
it('sends the retry key as a header, never in the body', async () => {
	const keyed = wire.filter((x) => 'idempotency_key' in x.args);
	expect(keyed.map((x) => x.id).sort()).toEqual([
		'campaigns.create',
		'designations.create',
		'designations.createMany',
		'donations.create',
		'donorLinks.createForPlan',
		'donorLinks.createForSupporter',
		'donorLinks.createUpgrade',
		'fundraisers.create',
		'subaccounts.create',
	]);
	const mock = intercept();
	for (const t of keyed) {
		mock.mockResolvedValueOnce(Response.json(t.response));
		await call(t.id, t.args);
		const init = mock.mock.calls.at(-1)![1];
		expect(new Headers(init?.headers).get('idempotency-key')).toBe(
			t.args.idempotency_key,
		);
		expect(String(init?.body ?? '')).not.toContain(
			String(t.args.idempotency_key),
		);
	}
	expect(
		schemas['donations.create'].input.safeParse({
			...keyed.find((x) => x.id === 'donations.create')!.args,
			idempotency_key: 'a\nb',
		}).success,
	).toBe(false);
});
it('keeps results when only part of a batch worked', async () => {
	const mock = intercept();
	const reply = {
		status: 'partial',
		results: [
			{ id: 'EABCDEFG', success: true },
			{
				success: false,
				error: { code: 'parameter_invalid', message: 'Name is too long' },
			},
		],
	};
	mock.mockResolvedValueOnce(Response.json(reply));
	expect(
		await app.fundraiseup.api.designations.createMany({
			body: { items: [{ name: 'Books' }, { name: 'Meals' }] },
		}),
	).toEqual(reply);
});
it('refuses price, format and visibility changes in the details operation', () => {
	for (const extra of [{ settings: {} }, { formats: [] }, { end_date: null }])
		expect(
			schemas['campaigns.updateDetails'].input.safeParse({
				id: 'F1',
				body: { name: 'x', ...extra },
			}).success,
		).toBe(false);
	expect(
		schemas['subaccounts.updateDetails'].input.safeParse({
			id: 'A1',
			body: { name: 'x', use_parent_email_settings: true },
		}).success,
	).toBe(false);
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'campaigns.list')!;
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{
				error: { message: 'No valid token is provided.', code: 'unauthorized' },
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
