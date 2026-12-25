import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { inngest, inngestEndpointSchemas as schemas } from './index';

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
	// What the vendor sends, where the reply leaves a credential out.
	raw?: unknown;
	// Set where a call sends or returns something other than one JSON value.
	accept?: string;
	type?: string;
	sent?: string;
	said?: string;
	saidType?: string;
};
const wire: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const examples: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'examples.json'), 'utf8'),
);
const opts = { key: 'fixture' };
const plugin = inngest({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.inngest.api as unknown as Record<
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
		t.said !== undefined
			? new Response(t.said, {
					status: t.status,
					headers: { 'Content-Type': t.saidType! },
				})
			: t.response === null
				? new Response(null, { status: t.status })
				: Response.json(t.raw ?? t.response, { status: t.status }),
	);
	const result = await call(t.id, t.args);
	expect(result).toEqual(t.response);
	expect(endpointMeta[t.id].riskLevel).toBe(t.risk);
	const [url, init] = mock.mock.calls.at(-1)!;
	expect(String(url)).toBe(t.url);
	expect(init).toMatchObject({ method: t.method, redirect: 'error' });
	const headers = new Headers(init?.headers);
	expect(headers.get('accept')).toBe(t.accept ?? 'application/json');
	expect(headers.get('content-type')).toBe(
		t.type ?? (t.args.body === undefined ? null : 'application/json'),
	);
	expect(headers.get('authorization')).toBe('Bearer fixture');
	if (t.sent !== undefined)
		expect(
			typeof init?.body === 'string'
				? init.body
				: Buffer.from(init?.body as ArrayBuffer).toString(),
		).toBe(t.sent);
	else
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
const first = wire.find((t) => t.id === 'apps.list')!;
it('does not turn malformed lists into empty accounts', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(first.id, {})).rejects.toThrow();
});
it('keeps the status and retry delay without echoing the error body', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ errors: [{ code: 'slow_down', message: 'private' }] },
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

it('names the environment in a header, and only when asked', async () => {
	const mock = intercept();
	mock.mockImplementation(async () =>
		Response.json({ data: [], metadata: {}, page: { hasMore: false } }),
	);
	await app.inngest.api.runs.list({ env: 'feature/new-cart' });
	await app.inngest.api.runs.list({});
	expect(
		mock.mock.calls.map(([url, init]) => [
			String(url),
			new Headers(init?.headers).get('x-inngest-env'),
		]),
	).toEqual([
		['https://api.inngest.com/v2/runs', 'feature/new-cart'],
		['https://api.inngest.com/v2/runs', null],
	]);
});
it('leaves keys and webhook addresses out of lists, and returns a new address once', async () => {
	const mock = intercept();
	const page = { hasMore: false };
	mock
		.mockResolvedValueOnce(
			Response.json({
				data: [{ id: 'k1', name: 'default', key: 'private' }],
				page,
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				data: [{ id: 'w1', name: 'Payments', url: 'https://inn.gs/e/private' }],
				page,
			}),
		)
		.mockResolvedValueOnce(
			Response.json(
				{ data: { id: 'w1', url: 'https://inn.gs/e/new' } },
				{ status: 201 },
			),
		);
	expect(await app.inngest.api.keys.listSigningKeys({})).toMatchObject({
		data: [{ id: 'k1', name: 'default' }],
	});
	expect(
		JSON.stringify(await app.inngest.api.webhooks.list({ env: 'production' })),
	).not.toContain('private');
	expect(
		await app.inngest.api.webhooks.create({
			env: 'production',
			body: { name: 'Payments' },
		}),
	).toMatchObject({ data: { url: 'https://inn.gs/e/new' } });
});
it('reads a reply without data as an empty list only when it is a real reply', async () => {
	const mock = intercept();
	mock
		.mockResolvedValueOnce(
			Response.json({
				metadata: { fetchedAt: '2026-12-25T05:48:36Z' },
				page: {},
			}),
		)
		.mockResolvedValueOnce(Response.json({ page: {} }));
	expect(await app.inngest.api.keys.listEventKeys({})).toMatchObject({
		data: [],
	});
	await expect(app.inngest.api.keys.listEventKeys({})).rejects.toThrow(
		'Invalid or empty',
	);
});
it('says a change was accepted when its receipt is missing', async () => {
	const mock = intercept();
	mock.mockImplementation(async () =>
		Response.json({
			data: {},
			metadata: { fetchedAt: '2026-12-25T05:48:36Z' },
		}),
	);
	for (const [id, args] of [
		['events.send', { body: { name: 'x' } }],
		['functions.invoke', { appId: 'a', functionId: 'f', body: {} }],
		['webhooks.create', { env: 'production', body: { name: 'x' } }],
	] as const)
		await expect(call(id, args)).rejects.toThrow('Inngest accepted ' + id);
});
it('waits longer than a minute only for commands that may take that long', async () => {
	const timeout = jest.spyOn(AbortSignal, 'timeout');
	const mock = intercept();
	mock.mockImplementation(async () => Response.json({ data: {} }));
	await call('sandboxes.exec', {
		sandboxId: 's',
		body: { command: ['true'], timeout: '5m' },
	});
	await call('sandboxes.get', { sandboxId: 's' });
	expect(timeout.mock.calls).toEqual([[330000], [60000]]);
	timeout.mockRestore();
});
it("takes Inngest's own event time as a number or text, and refuses seconds", async () => {
	const mock = intercept();
	mock.mockImplementation(async () =>
		Response.json({ data: { eventId: 'e1' }, metadata: {} }),
	);
	for (const ts of [1754496000000, '1754496000000'])
		await call('events.send', {
			body: {
				name: 'app/user.created',
				ts,
				data: { userId: 'u1' },
				id: 'user-created-1',
			},
		});
	expect(
		mock.mock.calls.map(([, init]) => JSON.parse(String(init?.body)).ts),
	).toEqual([1754496000000, '1754496000000']);
	await expect(
		call('events.send', { body: { name: 'x', ts: 1754496000 } }),
	).rejects.toThrow('Invalid Inngest events.send');
});
it('names the first run when an invoke is refused as a repeat', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ data: { runId: '01HP1ZX8M3NG9VP6QN0XK7J4CY' }, metadata: {} },
			{ status: 409 },
		),
	);
	await expect(
		call('functions.invoke', {
			appId: 'a',
			functionId: 'f',
			body: { idempotencyKey: 'k' },
		}),
	).rejects.toThrow(
		'409. The first call started run 01HP1ZX8M3NG9VP6QN0XK7J4CY',
	);
});
it('asks for what each call cannot work without', async () => {
	const mock = intercept();
	const box = { sandboxId: 's' },
		fn = { appId: 'a', functionId: 'f' },
		range = { from: '2026-12-01T00:00:00Z', until: '2026-12-02T00:00:00Z' };
	const cases: [Id, object][] = [
		['sandboxes.exec', { ...box, body: {} }],
		['sandboxes.exec', { ...box, body: { command: ['true'], timeout: '20' } }],
		['processes.start', { ...box, body: { command: [] } }],
		['processes.signal', { ...box, processId: 'p', body: {} }],
		['envs.setArchived', { id: 'e', body: {} }],
		['runs.addScores', { runId: 'r', body: [{ name: 'x' }] }],
		['sandboxes.readFile', box],
		['insights.query', { body: {} }],
		['runs.replay', { ...fn, body: { name: 'again', ...range, statuses: [] } }],
		['runs.rerun', { runId: 'r', body: { fromStep: {} } }],
		['runs.cancelMany', { ...fn, body: { ...range, if: '' } }],
		[
			'runs.cancelMany',
			{ ...fn, body: { from: '2026-12-01T00:00:00', until: range.until } },
		],
		['webhooks.update', { id: 'w', env: 'production', body: {} }],
	];
	for (const [id, args] of cases)
		await expect(call(id, args)).rejects.toThrow('Invalid Inngest ' + id);
	expect(mock).not.toHaveBeenCalled();
});
it('sends an ID that holds a slash as one path part', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({ data: { id: 'a/b' } }));
	await app.inngest.api.apps.get({ appId: 'a/b' });
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://api.inngest.com/v2/apps/a%2Fb',
	);
	await expect(call('apps.get', { appId: '..' })).rejects.toThrow(
		'Invalid Inngest',
	);
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'apps.list')!;
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{
				errors: [
					{
						code: 'authorization_header_missing',
						message: 'authorization header missing or invalid',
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
