import { randomBytes } from 'node:crypto';
import type { BoundEndpointFn } from 'corsair/core';
import { AuthMissingError, createCorsair, runReadonly } from 'corsair/core';
import { setupCorsair } from 'corsair/setup';
import { createTestDatabase } from 'corsair/tests';
import type { JSONType } from 'zod';
import { tuya, tuyaEndpointSchemas } from './index';

type Op = keyof typeof tuyaEndpointSchemas;
const { apiExamples } = require('./plugin-docs.yaml') as {
	apiExamples: Record<Op, { args: object }>;
};
const projectOps = (require('./wire-cases.json') as { op: Op }[]).map(
	(c) => c.op,
);
const KEY = 'sk-EU0123456789abcdef';
const ORIGIN = 'https://openapi.tuyaeu.com';
const E = '/v1.0/end-user';

function connect(key = KEY) {
	const plugin = tuya({ key });
	return { plugin, api: createCorsair({ plugins: [plugin] }).tuya.api };
}
// Splitting an operation path loses its argument type. The endpoint validates it at runtime.
function call(api: object, op: Op, args: object = apiExamples[op].args) {
	const [group, method] = op.split('.') as [string, string];
	return (api as Record<string, Record<string, BoundEndpointFn<object>>>)[
		group
	]![method]!(args);
}
const reply = (result: JSONType) => Response.json({ success: true, result });
const refuse = (code: number | string, status = 200) =>
	Response.json({ success: false, code, msg: 'private' }, { status });
function stub(...responses: Response[]) {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected fetch'));
	for (const response of responses) fetcher.mockResolvedValueOnce(response);
	return fetcher;
}
afterEach(() => jest.restoreAllMocks());
// A promise can reject with any value, so callers check what they got.
const caught = (error: unknown) => error;

// Replies are the examples in Tuya's reference (tuya.ai/developer/docs and tuya/tuya-openclaw-skills).
const lamp = {
	category: 'dj',
	category_name: 'Light Source',
	device_id: 'lamp',
	name: 'Ceiling light',
	online: true,
};
const plug = { ...lamp, category: 'cz', device_id: 'plug', name: 'Desk plug' };
const detail = {
	...plug,
	product_name: 'Smart Plug',
	firmware_version: '1.0.0',
	firmware_update_available: false,
	properties: { switch_1: true, countdown_1: 0 },
};
const homes: JSONType = {
	homes: [
		{ home_id: '7', name: 'Cabin', role: 'member', create_time: 1 },
		{
			home_id: '1001',
			name: 'Home',
			role: 'owner',
			create_time: 1593661208,
			latitude: { Value: '30.3' },
			longitude: { Value: '120.07' },
		},
	],
};
const model = {
	services: [
		{
			code: '',
			name: '',
			properties: [
				{
					code: 'switch_1',
					name: 'Switch',
					description: '',
					accessMode: 'rw',
					typeSpec: { type: 'bool' },
				},
			],
		},
	],
};
type Case = {
	op: Op;
	path: string;
	body?: object;
	args?: object;
	result: JSONType;
	// `unknown`: each operation returns its own type, and toEqual compares by value.
	expected?: unknown;
};
const appLamp = {
	id: 'lamp',
	name: 'Ceiling light',
	category: 'dj',
	category_name: 'Light Source',
	online: true,
};
const captured = {
	status: 'ACCEPTED',
	bucket: 'ty-us-storage30',
	image_object_key: '/path/to/photo.jpg',
	encryption_key: 'k',
	pic_slots: [
		{
			success: true,
			image_object_key: '/path/to/photo.jpg',
			encryption_key: 'k',
		},
	],
};
const cases: Case[] = [
	{
		op: 'devices.list',
		args: {},
		path: '/devices/all',
		result: { devices: [{ ...lamp, product_id: 'p1' }], total: 1 },
		expected: [
			{
				id: 'lamp',
				name: 'Ceiling light',
				category: 'dj',
				categoryName: 'Light Source',
				productId: 'p1',
				isOnline: true,
			},
		],
	},
	{
		op: 'devices.get',
		path: '/devices/plug/detail',
		result: detail,
		expected: {
			id: 'plug',
			name: 'Desk plug',
			category: 'cz',
			category_name: 'Light Source',
			product_name: 'Smart Plug',
			is_online: true,
		},
	},
	{
		op: 'devices.status',
		path: '/devices/plug/detail',
		result: detail,
		expected: [
			{ code: 'switch_1', value: true },
			{ code: 'countdown_1', value: 0 },
		],
	},
	{
		op: 'devices.properties',
		path: '/devices/plug/detail',
		result: detail,
		expected: { properties: [{ code: 'switch_1', value: true }] },
	},
	{
		op: 'devices.model',
		path: '/devices/plug/model',
		result: { model: JSON.stringify(model) },
		expected: model,
	},
	{
		op: 'devices.setProperties',
		path: '/devices/plug/shadow/properties/issue',
		body: { properties: '{"switch_1":false}' },
		result: {},
		expected: { success: true },
	},
	{
		op: 'devices.sendCommands',
		path: '/devices/plug/shadow/properties/issue',
		body: { properties: '{"switch_1":false}' },
		result: {},
		expected: true,
	},
	{
		op: 'devices.rename',
		path: '/devices/plug/attribute',
		body: { name: 'Desk plug' },
		result: { device_id: 'plug', name: 'Desk plug' },
		expected: true,
	},
	{
		op: 'homes.list',
		args: {},
		path: '/homes/all',
		result: homes,
		expected: [
			{ home_id: '7', name: 'Cabin', role: 'member' },
			{ home_id: '1001', name: 'Home', role: 'owner' },
		],
	},
	{
		op: 'homes.get',
		path: '/homes/all',
		result: homes,
		expected: { home_id: '1001', name: 'Home', role: 'owner' },
	},
	{
		op: 'homes.revealLocation',
		path: '/homes/all',
		result: homes,
		expected: { home_id: '1001', lat: '30.3', lon: '120.07' },
	},
	{
		op: 'homes.devices',
		path: '/homes/1001/devices',
		result: { devices: [{ ...lamp, room_id: '2002' }] },
		expected: [{ ...appLamp, room_id: '2002' }],
	},
	{
		op: 'rooms.list',
		path: '/homes/1001/rooms',
		result: { rooms: [{ room_id: '2002', name: 'Office' }] },
		expected: { home_id: 1001, rooms: [{ room_id: '2002', name: 'Office' }] },
	},
	{
		op: 'rooms.devices',
		path: '/homes/room/2002/devices',
		result: { devices: [lamp] },
		expected: [appLamp],
	},
	{
		op: 'weather.get',
		path: '/services/weather/recent?codes=%5B%22w.temp%22,%22w.humidity%22,%22w.condition%22,%22w.hour.3%22%5D&lat=40.7128&lon=-74.006',
		result: {
			data: { 'w.temp.0': 7, 'w.condition.0': 'clear' },
			expiration: 15,
		},
	},
	{
		op: 'notifications.sms',
		path: '/services/sms/self-send',
		body: { message: 'The front door opened.' },
		result: null,
		expected: { success: true },
	},
	{
		op: 'notifications.voice',
		path: '/services/voice/self-send',
		body: { message: 'The front door opened.' },
		result: true,
		expected: { success: true },
	},
	{
		op: 'notifications.email',
		path: '/services/mail/self-send',
		body: {
			subject: 'Device offline',
			content: 'The living room AC went offline.',
		},
		result: {},
		expected: { success: true },
	},
	{
		op: 'notifications.push',
		path: '/services/push/self-send',
		body: {
			subject: 'Security alert',
			content: 'The porch camera saw movement.',
		},
		result: {},
		expected: { success: true },
	},
	{
		op: 'statistics.available',
		path: '/statistics/hour/config',
		result: [
			{
				dev_id: 'plug',
				dp_id: 17,
				dp_code: 'ele_usage',
				statistic_type: 'SUM',
				interval: 'hour',
			},
		],
	},
	{
		op: 'statistics.hourly',
		path: '/statistics/hour/data?dev_id=plug&dp_code=ele_usage&end_time=2026122323&start_time=2026122300&statistic_type=SUM',
		result: [{ '2026122300': '123.45' }, { '2026122301': '234.56' }],
		expected: [
			{ hour: '2026122300', value: '123.45' },
			{ hour: '2026122301', value: '234.56' },
		],
	},
	{
		op: 'cameras.capture',
		path: '/ipc/camera/capture/allocate',
		body: {
			capture_json: '{"device_id":"camera","capture_type":"PIC","pic_count":1}',
		},
		result: { success: true, ...captured, upload_async_hint: 'wait' },
		expected: captured,
	},
	{
		op: 'cameras.result',
		path: '/ipc/camera/capture/resolve',
		body: {
			resolve_json:
				'{"device_id":"camera","capture_type":"PIC","bucket":"ty-us-storage30","image_object_key":"/path/to/photo.jpg","encryption_key":"key-from-capture","user_privacy_consent_accepted":true}',
		},
		result: {
			status: 'ACCEPTED',
			decrypt_image_url: 'https://example.com/photo.jpg',
			message_for_user: 'ok',
		},
	},
];

it.each(cases)('$op works with a personal key', async (c) => {
	const f = stub(reply(c.result));
	const { api, plugin } = connect();
	expect(await call(api, c.op, c.args)).toEqual(c.expected ?? c.result);
	// One request, with no token exchange and nothing a project signs.
	expect(f).toHaveBeenCalledTimes(1);
	const [url, init] = f.mock.calls[0]!;
	expect(url).toBe(ORIGIN + E + c.path);
	expect(init).toMatchObject({
		method: c.body ? 'POST' : 'GET',
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(Object.fromEntries(new Headers(init?.headers))).toEqual({
		authorization: 'Bearer ' + KEY,
		'content-type': 'application/json',
	});
	expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
		c.body,
	);
	if (plugin.endpointMeta?.[c.op]?.riskLevel !== 'read')
		await expect(runReadonly(() => call(api, c.op, c.args))).rejects.toThrow(
			/readonly/i,
		);
});

it('says which key every other operation needs, before a request', async () => {
	const f = stub();
	const personal = new Set(cases.map((c) => c.op));
	const { api, plugin } = connect();
	const project = createCorsair({
		plugins: [tuya({ key: 'secret', clientId: 'app', region: 'eu' })],
	}).tuya.api;
	for (const op of Object.keys(tuyaEndpointSchemas) as Op[]) {
		const says = plugin.endpointMeta?.[op]?.description ?? '';
		expect([op, /Needs a Tuya developer project\.$/.test(says)]).toEqual([
			op,
			!personal.has(op),
		]);
		expect([op, /Needs a personal key from tuya\.ai\.$/.test(says)]).toEqual([
			op,
			!projectOps.includes(op),
		]);
		if (!personal.has(op))
			await expect(call(api, op)).rejects.toThrow(/developer project/);
		if (!projectOps.includes(op))
			await expect(call(project, op)).rejects.toThrow(/personal key/);
	}
	await expect(project.homes.list({})).rejects.toThrow(/uid/);
	expect(f).not.toHaveBeenCalled();
});

it.each([
	['AY', 'openapi.tuyacn.com'],
	['AZ', 'openapi.tuyaus.com'],
	['UE', 'openapi-ueaz.tuyaus.com'],
	['EU', 'openapi.tuyaeu.com'],
	['WE', 'openapi-weaz.tuyaeu.com'],
	['IN', 'openapi.tuyain.com'],
	['SG', 'openapi-sg.iotbing.com'],
])('sends an sk-%s key only to %s', async (prefix, host) => {
	const f = stub(reply({ devices: [], total: 0 }));
	await connect('sk-' + prefix + '12').api.devices.list({});
	expect(f.mock.calls.map(([url]) => new URL(String(url)).host)).toEqual([
		host,
	]);
});

it('refuses a broken personal key without a request or repeating the key', async () => {
	const f = stub();
	for (const key of ['sk-', 'sk-ZZ12', 'sk-EU', 'sk-EU12 34', 'sk-EU1/../']) {
		const error = await connect(key).api.devices.list({}).catch(caught);
		expect(error).toBeInstanceOf(AuthMissingError);
		expect(String(error)).toMatch(/\[auth-missing:tuya/);
		if (key.length > 5) expect(String(error)).not.toContain(key);
	}
	expect(f).not.toHaveBeenCalled();
});

it('saves the key alone, and ignores what an earlier project left behind', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		const client = createCorsair({
			plugins: [tuya()],
			multiTenancy: true,
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		const save = (tenantId: string, fields: Record<string, string>) =>
			setupCorsair(client, {
				tenantId,
				caller: 'cli',
				silent: true,
				credentials: { tuya: fields },
			});
		const f = stub(
			reply({ devices: [], total: 0 }),
			reply({ devices: [], total: 0 }),
		);
		const list = (tenantId: string) =>
			client.withTenant(tenantId).tuya.api.devices.list({ page_size: 1 });
		await save('new', { api_key: ' ' + KEY + '\n' });
		await expect(list('new')).resolves.toEqual([]);
		await save('switched', { api_key: 's', client_id: 'app', region: 'us' });
		await save('switched', { api_key: KEY });
		await expect(list('switched')).resolves.toEqual([]);
		for (const [url, init] of f.mock.calls) {
			expect(url).toBe(ORIGIN + E + '/devices/all');
			expect(new Headers(init?.headers).get('client_id')).toBeNull();
		}
		await save('half', { api_key: 'project-secret' });
		await expect(list('half')).rejects.toThrow(/Access ID and data center/);
		expect(f).toHaveBeenCalledTimes(2);
	} finally {
		cleanup();
	}
});

it('pages and filters the full list Tuya returns', async () => {
	const devices = Array.from({ length: 45 }, (_, i) => ({
		...lamp,
		device_id: 'd' + i,
		category: i % 2 ? 'cz' : 'dj',
		product_id: i < 3 ? 'p1' : 'p2',
	}));
	const page = () => reply({ devices, total: 45 });
	stub(page(), page(), page(), page(), page(), page());
	const { list } = connect().api.devices;
	const seen: string[] = [];
	let last_id: string | undefined;
	for (const size of [20, 20, 5]) {
		const found = await list({ last_id });
		expect(found).toHaveLength(size);
		seen.push(...found.map((item) => item.id));
		last_id = seen.at(-1);
	}
	expect(seen).toEqual(devices.map((item) => item.device_id));
	expect(await list({ last_id })).toEqual([]);
	expect(
		(await list({ categories: ['cz'], product_ids: ['p1'] })).map((d) => d.id),
	).toEqual(['d1']);
	await expect(list({ last_id: 'gone' })).rejects.toThrow(/last_id/);
});

it('reports a missing device or home instead of an empty one', async () => {
	stub(reply(null), reply(null), reply(homes));
	const { devices, homes: api } = connect().api;
	const ref = { device_id: 'gone' };
	await expect(devices.get(ref)).rejects.toThrow(/Device not found/);
	await expect(devices.status(ref)).rejects.toThrow(/Device not found/);
	await expect(api.get({ home_id: 5 })).rejects.toThrow(/Home not found/);
});

it('rejects replies it does not recognise', async () => {
	stub(reply({}), reply({ rooms: 1 }), reply([1]), reply({ homes: [{}] }));
	const { devices, rooms, statistics, homes: api } = connect().api;
	await expect(devices.list({})).rejects.toThrow(/Unexpected Tuya/);
	await expect(rooms.list({ home_id: 1 })).rejects.toThrow(/Unexpected Tuya/);
	await expect(call({ statistics }, 'statistics.hourly')).rejects.toThrow(
		/Unexpected Tuya/,
	);
	await expect(api.list({})).rejects.toThrow(/Unexpected Tuya/);
});

it.each([
	['devices.list', 1010, 401, /new one at tuya\.ai/],
	['devices.list', 10010, 401, /new one at tuya\.ai/],
	['devices.rename', 429, 429, /Wait a few seconds/],
	['devices.setProperties', 1199, 429, /Wait a few seconds/],
	['devices.model', 40000903, 404, /no model/],
	['devices.rename', 'DEVICE_NOT_EXIST_V2', 404, /not found/],
	['devices.setProperties', 40000804, 403, /no access/],
	['statistics.hourly', 501, 502, /device ID and code/],
	['notifications.sms', 20002, 429, /daily limit/],
	['notifications.sms', 20003, 429, /just sent/],
	['notifications.email', 10011, 409, /phone number or email/],
] as const)('%s explains Tuya code %s once', async (op, code, status, says) => {
	const f = stub(refuse(code));
	const error = await call(connect().api, op).catch(caught);
	expect(error).toMatchObject({ status });
	expect(String(error)).toMatch(says);
	// The error must not carry the key or Tuya's own text, and nothing is sent twice.
	expect(String(error) + JSON.stringify(error)).not.toMatch(/sk-|private/);
	expect(f).toHaveBeenCalledTimes(1);
});

it('repeats a refused read, three tries at most', async () => {
	const f = stub(refuse(1199), refuse(429), reply({ homes: [] }));
	await expect(connect().api.homes.list({})).resolves.toEqual([]);
	expect(f).toHaveBeenCalledTimes(3);
	jest.restoreAllMocks();
	const g = stub(refuse(1199), refuse(1199), refuse(1199));
	await expect(connect().api.homes.list({})).rejects.toMatchObject({
		status: 429,
	});
	expect(g).toHaveBeenCalledTimes(3);
}, 15000);

it('repeats the camera link lookup, which Tuya takes as a POST', async () => {
	const f = stub(refuse(1199), reply({ status: 'NOT_READY' }));
	expect(await call(connect().api, 'cameras.result')).toEqual({
		status: 'NOT_READY',
	});
	expect(f).toHaveBeenCalledTimes(2);
});

it('waits as long as Tuya asks, and gives up at once when that is long', async () => {
	const busy = (seconds: string) =>
		new Response('', { status: 429, headers: { 'Retry-After': seconds } });
	stub(busy('2'), reply({ homes: [] }));
	const started = Date.now();
	await connect().api.homes.list({});
	expect(Date.now() - started).toBeGreaterThanOrEqual(1990);
	jest.restoreAllMocks();
	const f = stub(busy('60'));
	await expect(connect().api.homes.list({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 60000,
	});
	expect(f).toHaveBeenCalledTimes(1);
});

it('never repeats a command that failed', async () => {
	for (const response of [
		new Response('private', { status: 503 }),
		new Response('private', { status: 429, headers: { 'Retry-After': '6' } }),
	]) {
		const f = stub(response);
		const error = await call(connect().api, 'devices.setProperties').catch(
			caught,
		);
		expect(String(error)).toMatch(/Check device status/);
		expect(String(error)).not.toMatch(/sk-|private/);
		expect(f).toHaveBeenCalledTimes(1);
		jest.restoreAllMocks();
	}
});

it('advises on a message only when it may have been sent', async () => {
	stub(refuse(20002), new Response('', { status: 503 }));
	const { api } = connect();
	const say = () => call(api, 'notifications.sms').then(String, String);
	expect(await say()).not.toMatch(/arrived|device status/);
	expect(await say()).toMatch(/Check whether it arrived/);
});

it('checks times, places, cameras and repeated codes before a request', async () => {
	const f = stub();
	const { api } = connect();
	const hourly = apiExamples['statistics.hourly'].args;
	const result = apiExamples['cameras.result'].args;
	for (const [op, args] of [
		['statistics.hourly', { ...hourly, end_time: '2026122401' }],
		['statistics.hourly', { ...hourly, end_time: '2026122223' }],
		['statistics.hourly', { ...hourly, start_time: '2026-12-23' }],
		['weather.get', { lat: 91, lon: 0 }],
		['weather.get', { lat: '', lon: 0 }],
		['weather.get', { lat: 0, lon: 0, hours: 8 }],
		[
			'cameras.capture',
			{ device_id: 'c', capture_type: 'VIDEO', pic_count: 1 },
		],
		['cameras.result', { ...result, image_object_key: undefined }],
		['cameras.result', { ...result, capture_type: 'VIDEO' }],
	] as [Op, object][])
		await expect(call(api, op, args)).rejects.toThrow(/Invalid Tuya input/);
	const on = { code: 'switch_1', value: true };
	await expect(
		api.devices.sendCommands({ device_id: 'plug', commands: [on, on] }),
	).rejects.toThrow(/once/);
	expect(f).not.toHaveBeenCalled();
});

it('leaves a recording encrypted unless the person agreed to see it', async () => {
	const f = stub(
		reply({ status: 'NOT_READY', error_code: 'OBJECT_NOT_READY' }),
	);
	// The docs file is YAML, so its values have no types.
	const { privacy_consent, ...args } = apiExamples['cameras.result']
		.args as Record<string, unknown>;
	expect(privacy_consent).toBe(true);
	expect(await call(connect().api, 'cameras.result', args)).toEqual({
		status: 'NOT_READY',
		error_code: 'OBJECT_NOT_READY',
	});
	const body = JSON.parse(String(f.mock.calls[0]![1]?.body));
	expect(JSON.parse(body.resolve_json).user_privacy_consent_accepted).toBe(
		false,
	);
});
