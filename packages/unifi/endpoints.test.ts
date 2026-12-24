// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with arbitrary values. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { unifi } from './index';

type Id = keyof typeof endpointMeta;
// One fixture table covers heterogeneous operations and deliberately malformed responses.
// The selected endpoint validates the input and reply at runtime.
type FixtureValue = unknown;
type Case = {
	// Present only when the public result intentionally differs from the wire response.
	expected?: FixtureValue;
	id: Id;
	args: Record<string, FixtureValue>;
	response: FixtureValue;
	path: string;
	method: string;
	status: number;
	risk: string;
	query: [string, FixtureValue][];
	headers: Record<string, string>;
	paginated?: boolean;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const settings = {};
const plugin = unifi({
	...settings,
	key,

	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).unifi.api;
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Id, args: object): Promise<FixtureValue> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: FixtureValue = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: FixtureValue = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
function reply(data: FixtureValue, status: number) {
	return new Response(status === 204 ? null : JSON.stringify(data), { status });
}

it('covers every operation', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
});
it.each(cases)('$id sends the documented request', async (c) => {
	const media =
		c.id === 'protect.getCameraSnapshot'
			? 'image/jpeg'
			: c.id === 'innerSpace.downloadPlanAssetFile'
				? 'image/jpeg, image/png'
				: null;
	mock.mockResolvedValueOnce(
		media
			? new Response(new Uint8Array([255, 216, 255, 217]), {
					headers: { 'Content-Type': 'image/jpeg' },
				})
			: reply(c.response, c.status),
	);
	const result = await call(c.id, c.args);
	const expected = Object.hasOwn(c, 'expected') ? c.expected : c.response;
	expect(result).toEqual(expected);
	expect(mock).toHaveBeenCalledTimes(1);
	const [target, init] = mock.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.ui.com' + c.path);
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('manual');
	const headers = new Headers(init?.headers);
	expect(headers.get('X-API-KEY')).toBe('' + key);
	for (const [name, value] of Object.entries(c.headers))
		expect(headers.get(name)).toBe(String(value));
	expect(headers.get('accept')).toBe(media ?? 'application/json');
	if (c.id === 'protect.uploadDeviceAssetFile') {
		expect(headers.has('content-type')).toBe(false);
		expect((init?.body as FormData).get('file')).toBeInstanceOf(File);
		return;
	}
	expect(headers.get('content-type')).toBe(
		c.args.body === undefined ? null : 'application/json',
	);
	expect(
		init?.body === undefined ? undefined : JSON.parse(String(init.body)),
	).toEqual(c.args.body);
	const query = c.query.flatMap(([n, v]) =>
		(Array.isArray(v) ? v : [v]).map((x) => [
			n,
			typeof x === 'object' ? JSON.stringify(x) : String(x),
		]),
	);
	expect([...url.searchParams.entries()].sort()).toEqual(query.sort());
	expect(routes[c.id].riskLevel).toBe(c.risk);
});
const examples: { id: Id; input?: object; output?: FixtureValue }[] =
	JSON.parse(readFileSync(join(__dirname, 'examples.json'), 'utf8'));
it.each(examples)('$id accepts the reference model', (c) => {
	const r = c.input
		? endpointSchemas[c.id].input.safeParse(c.input)
		: endpointSchemas[c.id].output.safeParse(c.output);
	if (!r.success)
		throw new Error(
			c.id +
				' ' +
				r.error.issues.map((i) => i.path.join('.') + ' ' + i.code).join(','),
		);
	expect(r.success).toBe(true);
});
const probe = cases.find((c) => c.id === 'site.listHosts')!;
it('preserves throttling but discards the response body', async () => {
	mock.mockResolvedValueOnce(
		new Response(JSON.stringify({ message: key, code: 'RATE_LIMIT' }), {
			status: 429,
			headers: { 'retry-after': '125' },
		}),
	);
	const error = await call(probe.id, probe.args).catch((e: Error) => e);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({ status: 429, retryAfter: 125000 });
	expect(JSON.stringify(error)).not.toContain(key);
});
it('refuses malformed credentials before transport', async () => {
	const bad = createCorsair({
		plugins: [unifi({ ...settings, key: key + '\nunsafe' })],
	});
	await expect(bad.unifi.api.site.listHosts({})).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it('does not replay an ambiguous write', async () => {
	const c = cases.find((c) => c.risk !== 'read')!;
	await expect(call(c.id, c.args)).rejects.toThrow(/check the outcome/i);
	expect(mock).toHaveBeenCalledTimes(1);
});
it('resolves stored fields first and isolates explicit accounts', async () => {
	const resolve = plugin.keyBuilder!;
	const base = {
		tenantId: 'default',
		hasExplicitAccount: false,
		authType: 'api_key',
	};
	const saved = randomBytes(16).toString('hex');
	const keys = { get_api_key: async () => saved };
	expect(await resolve({ ...base, keys } as never, 'endpoint')).toContain(
		saved,
	);
	for (const ctx of [
		{ tenantId: 'default' },
		{ ...base, tenantId: 'other' },
		{ ...base, hasExplicitAccount: true },
	])
		await expect(resolve(ctx as never, 'endpoint')).rejects.toThrow();
});

it('drops nested wireless credentials but preserves editable content', async () => {
	const name = 'your verification code is 123456';
	const metadata = {
		secret: 'a',
		token: 'b',
		authorization: 'c',
		webhook_url: 'd',
	};
	mock.mockResolvedValueOnce(
		Response.json({
			name,
			metadata,
			securityConfiguration: {
				passphrase: key,
				presharedKeys: [{ passphrase: key }],
			},
		}),
	);
	const row = await api.network.getWifiBroadcastDetails({
		consoleId: '1',
		siteId: '2',
		wifiBroadcastId: '3',
	});
	expect(row).toEqual({
		name,
		metadata,
		securityConfiguration: { presharedKeys: [{}] },
	});
});
it('rejects path traversal', async () => {
	await expect(
		api.network.listLocalSites({ consoleId: '..' }),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it('preserves the vendor code without the message', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ message: key, ...{ name: 'ValidationError' } },
			{ status: 400 },
		),
	);
	const e = await call(probe.id, probe.args).catch((e: Error) => e);
	expect(e).toBeInstanceOf(ApiError);
	expect(String(e)).toContain('ValidationError');
	expect(String(e)).not.toContain(key);
});
it.each([
	'protect.patchFobSettings',
	'protect.patchBridgeSettings',
	'protect.patchLinkStationSettings',
	'protect.patchAlarmHubSettings',
	'protect.patchViewerSettings',
	'network.createTrafficMatchingList',
] as const)('classifies %s as write', (id) =>
	expect(endpointMeta[id].riskLevel).toBe('write'),
);

it('returns the voucher code at creation only', async () => {
	const voucher = { id: 'guest', name: 'Visitor', code: '013459' };
	const create = cases.find((x) => x.id === 'network.generateVouchers')!;
	mock.mockResolvedValueOnce(Response.json({ vouchers: [voucher] }));
	expect(await call(create.id, create.args)).toEqual({ vouchers: [voucher] });
	mock.mockResolvedValueOnce(Response.json(voucher));
	expect(
		await call(
			'network.getVoucherDetails',
			cases.find((x) => x.id === 'network.getVoucherDetails')!.args,
		),
	).toEqual({ id: 'guest', name: 'Visitor' });
});
it.each([
	'protect.createLiveView',
	'protect.patchLiveViewConfiguration',
] as const)('blocks shared views in %s', (id) => {
	const args = cases.find((c) => c.id === id)!.args;
	expect(
		endpointSchemas[id].input.safeParse({
			...args,
			body: { ...(args.body as object), isGlobal: true },
		}).success,
	).toBe(false);
});

it('retries short throttles for reads only', async () => {
	const check = async (c: Case, wait: number) => {
		const err = new ApiError(
			{ method: c.method as 'GET', url: c.id },
			{
				status: 429,
				ok: false,
				statusText: 'limited',
				url: c.id,
				body: undefined,
			},
			'limited',
			{ retryAfter: wait },
		);
		const { errorHandlers } = await import('./error-handlers');
		return errorHandlers.RATE_LIMIT.handler(err);
	};
	expect(
		await check(
			cases.find((c) => c.risk === 'read' && c.method === 'POST') ?? probe,
			2000,
		),
	).toMatchObject({ maxRetries: 3, headersRetryAfterMs: 2000 });
	expect(await check(probe, 61000)).toMatchObject({ maxRetries: 0 });
	expect(
		await check(cases.find((c) => c.risk === 'destructive')!, 100),
	).toMatchObject({ maxRetries: 0 });
});

it.each(['base64', 'data URL'])(
	'bounds a %s device asset before uploading',
	async (form) => {
		const data = 'A'.repeat(4 * Math.ceil((25 * 1024 * 1024) / 3) + 4);
		const body =
			form === 'base64' ? { base64: data } : 'data:image/png;base64,' + data;
		const c = cases.find((c) => c.id === 'protect.uploadDeviceAssetFile')!;
		await expect(call(c.id, { ...c.args, body })).rejects.toThrow(
			/larger than.*25 MB/,
		);
		expect(mock).not.toHaveBeenCalled();
	},
);
it('identifies consoles, connected devices and workspaces', () => {
	expect(
		endpointSchemas['site.listSites'].output.safeParse({
			data: [{ hostId: 'h', siteId: {} }],
		}).success,
	).toBe(false);
	expect(
		endpointSchemas['site.listDevices'].output.safeParse({
			data: [{ hostId: 'h', devices: [{ id: false }] }],
		}).success,
	).toBe(false);
	expect(
		endpointSchemas['mobility.listWorkspaces'].output.safeParse({
			data: [{ workspace_id: [] }],
		}).success,
	).toBe(false);
});
