import { createHash, createHmac, randomBytes } from 'node:crypto';
import type { BoundEndpointFn } from 'corsair/core';
import { AuthMissingError, createCorsair, runReadonly } from 'corsair/core';
import { setupCorsair } from 'corsair/setup';
import { createTestDatabase } from 'corsair/tests';
import type { JSONType } from 'zod';
import { tuya, tuyaEndpointSchemas } from './index';

type Case = {
	op: keyof typeof tuyaEndpointSchemas;
	method: string;
	path: string;
	body?: object;
	result: JSONType;
};
const cases = require('./wire-cases.json') as Case[];
const { apiExamples } = require('./plugin-docs.yaml') as {
	apiExamples: Record<Case['op'], { args: object }>;
};
let sequence = 0;
function project(
	region = 'eu',
	key = 'example-secret',
	clientId = 'project-' + ++sequence,
) {
	const plugin = tuya({ key, region, clientId });
	return {
		api: createCorsair({ plugins: [plugin] }).tuya.api,
		plugin,
		clientId,
		key,
	};
}
function reply(result: JSONType) {
	return Response.json({ success: true, result });
}
function token(access_token = 'test-session', expire_time = 7200) {
	return reply({ access_token, expire_time });
}
function model(...actions: string[]) {
	const services = [{ code: '', actions: actions.map((code) => ({ code })) }];
	return reply({ model: JSON.stringify({ services }) });
}
function stub(...responses: Response[]) {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected fetch'));
	for (const response of responses) fetcher.mockResolvedValueOnce(response);
	return fetcher;
}
afterEach(() => jest.restoreAllMocks());

function signed(
	init: RequestInit,
	path: string,
	clientId: string,
	key: string,
	accessToken = '',
) {
	const h = new Headers(init.headers);
	expect(h.get('client_id')).toBe(clientId);
	expect(h.get('access_token')).toBe(accessToken || null);
	expect(h.get('sign_method')).toBe('HMAC-SHA256');
	expect(h.get('nonce')).toMatch(/^[a-f0-9]{32}$/);
	expect(h.get('t')).toMatch(/^\d{13}$/);
	const digest = createHash('sha256')
		.update(String(init.body ?? ''))
		.digest('hex');
	const canonical = [init.method, digest, '', path].join('\n');
	expect(h.get('sign')).toBe(
		createHmac('sha256', key)
			.update(clientId + accessToken + h.get('t') + h.get('nonce') + canonical)
			.digest('hex')
			.toUpperCase(),
	);
}

it('covers every operation in the catalog and the docs', () => {
	const paths = Object.keys(tuyaEndpointSchemas).sort();
	expect(cases.map((c) => c.op).sort()).toEqual(paths);
	expect(Object.keys(apiExamples).sort()).toEqual(paths);
});
it.each(cases)(
	'$op signs the documented example and validates the response',
	async (c) => {
		const { api, plugin, clientId, key } = project();
		// An action is sent only after the device's model lists it.
		const reads = c.op === 'devices.runAction' ? [model('set_mode')] : [];
		const fetcher = stub(token(), ...reads, reply(c.result));
		const sent = 2 + reads.length;
		const [group, method] = c.op.split('.');
		// Splitting a fixture path loses the relationship between its method
		// and argument type. The selected endpoint validates the example at runtime.
		const call = (
			api as Record<string, Record<string, BoundEndpointFn<object>>>
		)[group!]![method!]!;
		const actual = await call(apiExamples[c.op].args);
		const expected =
			c.op === 'devices.model'
				? JSON.parse((c.result as { model: string }).model)
				: [
							'devices.setProperties',
							'devices.setDesiredProperties',
							'devices.runAction',
						].includes(c.op)
					? { success: true }
					: c.result;
		expect(actual).toEqual(expected);
		expect(fetcher).toHaveBeenCalledTimes(sent);
		const [authUrl, authInit] = fetcher.mock.calls[0]!;
		const [url, init] = fetcher.mock.calls[sent - 1]!;
		const origin = 'https://openapi.tuyaeu.com';
		expect(authUrl).toBe(origin + '/v1.0/token?grant_type=1');
		expect(authInit?.method).toBe('GET');
		signed(authInit!, '/v1.0/token?grant_type=1', clientId, key);
		expect(url).toBe(origin + c.path);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			c.body,
		);
		signed(init!, c.path, clientId, key, 'test-session');
		const risk = plugin.endpointMeta?.[c.op]?.riskLevel;
		const disclosure = [
			'devices.revealLocalKey',
			'devices.revealNetworkAndLocation',
			'homes.revealLocation',
		].includes(c.op);
		expect(risk === 'read').toBe(c.method === 'GET' && !disclosure);
		if (
			disclosure ||
			c.method === 'DELETE' ||
			c.op === 'devices.sendCommands' ||
			c.op.endsWith('.setProperties')
		)
			expect(risk).toBe('destructive');
		if (risk !== 'read') {
			await expect(
				runReadonly(() => call(apiExamples[c.op].args)),
			).rejects.toThrow(/readonly/i);
			expect(fetcher).toHaveBeenCalledTimes(sent);
		}
	},
);

it.each([
	['Western America Data Center', 'openapi.tuyaus.com'],
	['us-east', 'openapi-ueaz.tuyaus.com'],
	['eu', 'openapi.tuyaeu.com'],
	['eu-west', 'openapi-weaz.tuyaeu.com'],
	['India', 'openapi.tuyain.com'],
	['sg', 'openapi-sg.iotbing.com'],
	['cn', 'openapi.tuyacn.com'],
])(
	'routes credentials only to the configured %s endpoint',
	async (region, host) => {
		const { api } = project(region);
		const f = stub(token(), reply([]));
		await api.devices.list({});
		expect(f.mock.calls.map(([url]) => new URL(String(url)).hostname)).toEqual([
			host,
			host,
		]);
	},
);
it('rejects unknown origins, malformed IDs and invalid writes before a request', async () => {
	const f = stub();
	await expect(
		project('https://example.com').api.devices.list({}),
	).rejects.toThrow(/data center/);
	const { devices } = project().api;
	await expect(devices.get({ device_id: '../other' })).rejects.toThrow();
	await expect(devices.list({ page_size: 21 })).rejects.toThrow();
	await expect(
		devices.sendCommands({ device_id: 'a', commands: [] }),
	).rejects.toThrow();
	await expect(
		devices.setProperties({ device_id: 'a', properties: {} }),
	).rejects.toThrow();
	await expect(
		devices.batchGet({ device_ids: Array(21).fill('x') }),
	).rejects.toThrow();
	expect(f).not.toHaveBeenCalled();
});
it('uses the three CLI setup fields for the selected tenant on the first device read', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		const client = createCorsair({
			plugins: [tuya()],
			multiTenancy: true,
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		const f = stub(token(), reply([]));
		const setup = (fields: Record<string, string>) =>
			setupCorsair(client, {
				tenantId: 'acme',
				caller: 'cli',
				silent: true,
				credentials: { tuya: fields },
			});
		const list = () =>
			client.withTenant('acme').tuya.api.devices.list({ page_size: 1 });
		await setup({ api_key: 'example-secret' });
		await expect(list()).rejects.toBeInstanceOf(AuthMissingError);
		await setup({
			api_key: 'example-secret',
			client_id: 'cli-project',
			region: 'sg',
		});
		expect(f).not.toHaveBeenCalled();
		await expect(list()).resolves.toEqual([]);
		const [url, init] = f.mock.calls[1]!;
		const path = '/v2.0/cloud/thing/device?page_size=1';
		expect(url).toBe('https://openapi-sg.iotbing.com' + path);
		signed(init!, path, 'cli-project', 'example-secret', 'test-session');
	} finally {
		cleanup();
	}
});
it('never borrows defaults for another account or a partially configured project', async () => {
	const plugin = tuya({
		key: 'default-secret',
		clientId: 'default-app',
		region: 'us',
	});
	const build = plugin.keyBuilder!;
	const resolve = (
		tenantId: string,
		hasExplicitAccount: boolean,
		secret = '',
		clientId = '',
		region = '',
	) =>
		build(
			{
				tenantId,
				hasExplicitAccount,
				options: plugin.options,
				authType: 'api_key',
				keys: {
					get_api_key: async () => secret,
					get_client_id: async () => clientId,
					get_region: async () => region,
				},
			} as Parameters<typeof build>[0],
			'endpoint',
		);
	await expect(resolve('another', false)).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	await expect(resolve('default', true)).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	await expect(resolve('default', false, 'partial')).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	expect(
		JSON.parse(await resolve('tenant', true, 'saved', 'app', 'sg')),
	).toEqual({ secret: 'saved', clientId: 'app', region: 'sg' });
});
it('coalesces concurrent token exchanges and isolates secrets and regions', async () => {
	const f = stub(
		token('one'),
		reply([]),
		reply([]),
		token('two'),
		reply([]),
		token('three'),
		reply([]),
	);
	const { api, clientId } = project();
	await Promise.all([api.devices.list({}), api.devices.list({})]);
	await project('eu', 'other', clientId).api.devices.list({});
	await project('us', 'other', clientId).api.devices.list({});
	expect(
		f.mock.calls.map(([, init]) =>
			new Headers(init?.headers).get('access_token'),
		),
	).toEqual([null, 'one', 'one', null, 'two', null, 'three']);
});
it('refreshes expired credentials once on reads', async () => {
	const f = stub(
		token(),
		Response.json({ success: false, code: 1010 }),
		token('new'),
		reply([]),
	);
	await expect(project().api.devices.list({})).resolves.toEqual([]);
	expect(f).toHaveBeenCalledTimes(4);
	expect(new Headers(f.mock.calls[3]![1]?.headers).get('access_token')).toBe(
		'new',
	);
});
it('allows the live empty queue response and both report log formats', async () => {
	const reports = {
		device_id: 'a',
		has_more: false,
		logs: [{ event_time: 1234, value: false }],
	};
	stub(token(), Response.json({ success: true }), reply(reports));
	const { devices } = project().api;
	await expect(
		devices.desiredProperties({ device_id: 'a' }),
	).resolves.toBeNull();
	await expect(
		devices.reportLogs({
			device_id: 'a',
			codes: ['switch_1'],
			start_time: 1,
			end_time: 2,
		}),
	).resolves.toEqual(reports);
});
it('names a device as the Tuya app does, not after its product', async () => {
	const device = { id: 'gate', name: 'Wi-Fi Curtain Switch', category: 'clkg' };
	const listed = { ...device, isOnline: true, customName: 'Garage gate' };
	const detail = { ...device, is_online: true, custom_name: 'Garage gate' };
	const unnamed = { ...device, isOnline: true, customName: '' };
	stub(
		token(),
		reply([listed, unnamed]),
		reply([listed]),
		reply(detail),
		reply([detail]),
	);
	const { devices } = project().api;
	const all = await devices.list({});
	expect(all.map((item) => item.name)).toEqual([
		'Garage gate',
		'Wi-Fi Curtain Switch',
	]);
	const [inSpace] = await devices.inSpaces({ space_ids: ['7'] });
	expect(inSpace?.name).toBe('Garage gate');
	expect((await devices.get({ device_id: 'gate' })).name).toBe('Garage gate');
	const [batched] = await devices.batchGet({ device_ids: ['gate'] });
	expect(batched?.name).toBe('Garage gate');
});
describe('device lists longer than one page', () => {
	const page = (from: number, count: number) =>
		Array.from({ length: count }, (_, i) => ({
			id: 'device-' + (from + i),
			name: 'Device ' + (from + i),
			category: 'cz',
			isOnline: true,
		}));
	const paths = (f: ReturnType<typeof stub>) =>
		f.mock.calls.slice(1).map(([url]) => {
			const { pathname, search } = new URL(String(url));
			return pathname + search;
		});

	it('returns every device when no page is asked for', async () => {
		const f = stub(token(), reply(page(1, 20)), reply(page(21, 3)));
		const found = await project().api.devices.list({ categories: ['cz'] });
		expect(found.map((item) => item.id)).toEqual(
			page(1, 23).map((item) => item.id),
		);
		expect(paths(f)).toEqual([
			'/v2.0/cloud/thing/device?categories=cz&page_size=20',
			'/v2.0/cloud/thing/device?categories=cz&last_id=device-20&page_size=20',
		]);
	});
	it('stops after an empty page when the last full page was the end', async () => {
		const f = stub(token(), reply(page(1, 20)), reply([]));
		await expect(project().api.devices.list({})).resolves.toHaveLength(20);
		expect(f).toHaveBeenCalledTimes(3);
	});
	it('reads every page of a project space', async () => {
		const f = stub(token(), reply(page(1, 20)), reply(page(21, 1)));
		await expect(
			project().api.devices.inSpaces({ space_ids: ['7'] }),
		).resolves.toHaveLength(21);
		expect(paths(f)[1]).toBe(
			'/v2.0/cloud/thing/space/device?last_id=device-20&page_size=20&space_ids=7',
		);
	});
	it('returns one page when the caller sets page_size or last_id', async () => {
		const f = stub(token(), reply(page(1, 20)), reply(page(21, 20)));
		const { devices } = project().api;
		await expect(devices.list({ page_size: 20 })).resolves.toHaveLength(20);
		await expect(devices.list({ last_id: 'device-20' })).resolves.toHaveLength(
			20,
		);
		expect(f).toHaveBeenCalledTimes(3);
	});
	it('fails instead of returning part of the list', async () => {
		stub(
			token(),
			reply(page(1, 20)),
			Response.json({ success: false, code: 500 }),
		);
		await expect(project().api.devices.list({})).rejects.toThrow(/Tuya 500/);
	});
	it('returns 1,000 devices and refuses more', async () => {
		const full = () =>
			Array.from({ length: 50 }, (_, i) => reply(page(i * 20 + 1, 20)));
		stub(token(), ...full(), reply([]), ...full(), reply(page(1001, 1)));
		const { devices } = project().api;
		await expect(devices.list({})).resolves.toHaveLength(1000);
		await expect(devices.list({})).rejects.toThrow(
			/More than 1000 Tuya devices/,
		);
	});
});
it('refuses an action the device does not have, because Tuya answers success to it', async () => {
	const f = stub(token(), model(), model('set_mode'));
	const { devices } = project().api;
	const open = { device_id: 'gate', code: 'open', input_params: {} };
	await expect(devices.runAction(open)).rejects.toMatchObject({
		status: 400,
		message: expect.stringMatching(/^Nothing was sent.*actions: none\./),
	});
	await expect(devices.runAction(open)).rejects.toThrow(/actions: set_mode\./);
	// The token and two model reads. No action left for Tuya.
	expect(f.mock.calls.slice(1).map(([, init]) => init?.method)).toEqual([
		'GET',
		'GET',
	]);
});
it('checks the arguments of an action before it reads the model', async () => {
	const f = stub(token(), model('set_mode'), reply({}));
	const { devices } = project().api;
	const action = { device_id: 'plug', code: ' set_mode ', input_params: {} };
	await expect(
		devices.runAction({ ...action, device_id: '../other' }),
	).rejects.toThrow('Invalid Tuya input. Check device_id.');
	expect(f).not.toHaveBeenCalled();
	await expect(devices.runAction(action)).resolves.toEqual({ success: true });
	expect(JSON.parse(String(f.mock.calls[2]![1]?.body)).code).toBe('set_mode');
});
it('keeps an approval when the model read before an action fails', async () => {
	const failed = (code: number) => Response.json({ success: false, code });
	const f = stub(token(), failed(500), reply({}), failed(1110));
	const { devices } = project().api;
	const action = { device_id: 'plug', code: 'set_mode', input_params: {} };
	const run = () => devices.runAction(action);
	// A server error, an unreadable model and a timeout: a 4xx, so core gives
	// the approval back. A rate limit already says so and stays a 429.
	await expect(run()).rejects.toMatchObject({
		status: 424,
		message: expect.stringMatching(/^Nothing was sent.*Tuya 500/),
	});
	await expect(run()).rejects.toMatchObject({ status: 424 });
	await expect(run()).rejects.toMatchObject({ status: 429 });
	f.mockRejectedValueOnce(new Error('timeout'));
	await expect(run()).rejects.toMatchObject({ status: 424 });
	// How long Tuya asks to wait stays on the error.
	f.mockResolvedValueOnce(
		new Response('', { status: 503, headers: { 'retry-after': '7' } }),
	);
	await expect(run()).rejects.toMatchObject({ status: 424, retryAfter: 7000 });
	expect(f.mock.calls.every(([, init]) => init?.method === 'GET')).toBe(true);
	// After the action was sent, a server error may mean that it ran.
	f.mockResolvedValueOnce(model('set_mode')).mockResolvedValueOnce(failed(500));
	await expect(run()).rejects.toMatchObject({ status: 502 });
});
it('reads a device with no history in the period as an empty list', async () => {
	// Tuya sends only the paging flag then: no device ID and no logs.
	stub(token(), reply({ hasMore: false }), reply({ hasMore: true }));
	const { devices } = project().api;
	const window = {
		device_id: 'a',
		codes: ['switch_1'],
		start_time: 1,
		end_time: 2,
	};
	await expect(devices.reportLogs(window)).resolves.toEqual({
		hasMore: false,
		logs: [],
	});
	// More pages but no logs is not an empty history.
	await expect(devices.reportLogs(window)).rejects.toThrow(
		'Unexpected Tuya response.',
	);
});
it('sends a zero cursor on both space queries and preserves it in the result', async () => {
	const page = { page_size: 20, last_row_key: 0, data: [] };
	const f = stub(token(), reply(page), reply(page));
	const { spaces } = project().api;
	await expect(spaces.list({ last_row_key: 0 })).resolves.toEqual(page);
	await expect(
		spaces.resources({ space_id: 42, last_row_key: 0 }),
	).resolves.toEqual(page);
	expect(f.mock.calls.slice(1).map(([url]) => String(url))).toEqual([
		'https://openapi.tuyaeu.com/v2.0/cloud/space/child?last_row_key=0',
		'https://openapi.tuyaeu.com/v2.0/cloud/space/42/resource?last_row_key=0',
	]);
});
it('keeps space IDs positive and rejects invalid cursors before sending a request', async () => {
	const f = stub();
	const { spaces } = project().api;
	for (const space_id of [0, '0', '00']) {
		await expect(spaces.resources({ space_id })).rejects.toThrow(/space_id/);
	}
	for (const last_row_key of [-1, 1.5, '-1', '1.5']) {
		await expect(spaces.list({ last_row_key })).rejects.toThrow(/last_row_key/);
	}
	expect(f).not.toHaveBeenCalled();
});
it('signs decoded pagination cursors but escapes them on the wire', async () => {
	const f = stub(token(), reply({ devices: [], total: 0 }));
	const { api, clientId, key } = project();
	await api.homes.linkedDevices({ last_row_key: 'ab+/==' });
	const [url, init] = f.mock.calls[1]!;
	expect(String(url)).toContain('last_row_key=ab%2B%2F%3D%3D&size=20');
	signed(
		init!,
		'/v1.0/iot-01/associated-users/devices?last_row_key=ab+/==&size=20',
		clientId,
		key,
		'test-session',
	);
});
it('rejects caller-controlled disclosure on every inventory route', async () => {
	const f = stub();
	const { api } = project();
	const args = { device_id: 'plug', include_sensitive: true };
	await expect(runReadonly(() => api.devices.get(args))).rejects.toThrow(
		/Invalid Tuya input/,
	);
	for (const path of [
		'devices.list',
		'devices.get',
		'devices.batchGet',
		'devices.inSpaces',
		'homes.linkedDevices',
		'homes.list',
		'homes.get',
		'homes.devices',
		'homes.userDevices',
		'rooms.list',
		'rooms.devices',
	] as const) {
		const example = apiExamples[path].args;
		const input = tuyaEndpointSchemas[path].input;
		expect(input.safeParse(example).success).toBe(true);
		expect(
			input.safeParse({ ...example, include_sensitive: true }).success,
		).toBe(false);
	}
	expect(f).not.toHaveBeenCalled();
});
it('removes private fields from linked devices and nested values', async () => {
	const data = {
		devices: [
			{
				id: 'plug',
				name: 'Desk plug',
				online: true,
				local_key: 'private',
				lat: '1',
				lon: '2',
				ip: 'private',
				status: [
					{
						code: 'info',
						value: { localKey: 'private', uuid: 'private', online: true },
					},
				],
			},
		],
		total: 1,
	};
	stub(token(), reply(data));
	const { api } = project();
	expect(await runReadonly(() => api.homes.linkedDevices({}))).toEqual({
		devices: [
			{
				id: 'plug',
				name: 'Desk plug',
				online: true,
				status: [{ code: 'info', value: { online: true } }],
			},
		],
		total: 1,
	});
});
it('limits each disclosure to its own fields even on the same provider response', async () => {
	const device = {
		id: 'plug',
		name: 'Desk plug',
		category: 'cz',
		is_online: true,
	};
	const network = { ip: '192.0.2.1', uuid: 'fixture', lat: 1, lon: 2 };
	const detail = { ...device, ...network, local_key: 'fixture' };
	const home = { home_id: 1001, name: 'Home' };
	const location = { geo_name: 'Office', lat: 1, lon: 2 };
	const address = { ...home, ...location };
	stub(
		token(),
		reply(detail),
		reply(detail),
		reply(detail),
		reply(address),
		reply(address),
	);
	const { api } = project();
	const ref = { device_id: device.id };
	expect(await runReadonly(() => api.devices.get(ref))).toEqual(device);
	expect(await api.devices.revealLocalKey(ref)).toEqual({
		id: device.id,
		local_key: 'fixture',
	});
	expect(await api.devices.revealNetworkAndLocation(ref)).toEqual({
		id: device.id,
		...network,
	});
	expect(await runReadonly(() => api.homes.get({ home_id: 1001 }))).toEqual(
		home,
	);
	expect(await api.homes.revealLocation({ home_id: 1001 })).toEqual({
		home_id: 1001,
		...location,
	});
});
it('lets an application deny local keys independently of network details', async () => {
	const plugin = tuya({
		key: 'fixture',
		region: 'eu',
		clientId: 'restricted',
		permissions: {
			mode: 'open',
			overrides: { 'devices.revealLocalKey': 'deny' },
		},
	});
	const { devices } = createCorsair({ plugins: [plugin] }).tuya.api;
	const f = stub(
		token(),
		reply({ id: 'plug', ip: '192.0.2.1', local_key: 'private' }),
	);
	const ref = { device_id: 'plug' };
	await expect(devices.revealLocalKey(ref)).rejects.toThrow(/blocked/);
	expect(f).not.toHaveBeenCalled();
	expect(await devices.revealNetworkAndLocation(ref)).toEqual({
		id: 'plug',
		ip: '192.0.2.1',
	});
});
it.each([302, 429, 503, 0, 1011])(
	'does not replay a write after error %s or expose credentials',
	async (status) => {
		const f = stub(token());
		if (status === 0) f.mockRejectedValueOnce(new Error('private'));
		else if (status === 1011)
			f.mockResolvedValueOnce(
				Response.json({ success: false, code: status, msg: 'private' }),
			);
		else
			f.mockResolvedValueOnce(
				new Response('private', { status, headers: { 'Retry-After': '6' } }),
			);
		const error = await project()
			.api.devices.sendCommands({
				device_id: 'private',
				commands: [{ code: 'switch_1', value: false }],
			})
			// A promise can reject with a non-Error value. Check its type below.
			.catch((e: unknown) => e);
		expect(error).toBeInstanceOf(Error);
		if (status === 429)
			expect(error).toMatchObject({ status: 429, retryAfter: 6000 });
		expect(JSON.stringify(error) + String(error)).not.toMatch(
			/private|test-session|example-secret/,
		);
		expect(f).toHaveBeenCalledTimes(2);
	},
);
it.each([
	[1004, 401],
	[1106, 403],
	[1199, 429],
	[28841104, 429],
	[2001, 409],
	[2010, 404],
])('maps Tuya code %i to status %i', async (code, status) => {
	stub(Response.json({ success: false, code, msg: 'secret' }));
	await expect(project().api.devices.list({})).rejects.toMatchObject({
		status,
		body: { code },
	});
});
it('rejects malformed results, negative acknowledgements and invalid tokens', async () => {
	stub(
		reply({}),
		token(),
		reply(false),
		reply({}),
		reply({ model: 'invalid' }),
		reply([]),
	);
	const { devices } = project().api;
	await expect(devices.list({})).rejects.toThrow(/token/);
	await expect(
		devices.sendCommands({
			device_id: 'a',
			commands: [{ code: 'switch_1', value: false }],
		}),
	).rejects.toThrow(/confirm/);
	await expect(devices.status({ device_id: 'a' })).rejects.toThrow(/response/);
	await expect(devices.model({ device_id: 'a' })).rejects.toThrow(/response/);
	await expect(devices.list({})).resolves.toEqual([]);
});

it('preserves a timestamp without inventing a signal measurement', async () => {
	stub(token(), reply({ eventTime: 0 }), reply({}));
	const { devices } = project().api;
	const args = { device_id: 'plug', device_type: 'wifi' as const };
	await expect(devices.signal(args)).resolves.toEqual({ eventTime: 0 });
	await expect(devices.signal(args)).rejects.toThrow(/response/);
});
it('rejects a name-only cloud rule update before sending it', async () => {
	const f = stub();
	const update = tuyaEndpointSchemas['rules.update'].input;
	expect(
		update.safeParse({ rule_id: 'r', space_id: '1', name: 'Evening' }).success,
	).toBe(false);
	expect(f).not.toHaveBeenCalled();
});
