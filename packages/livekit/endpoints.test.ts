import { routes } from './endpoints/routes';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	resolveFileInput: jest.fn(async () => ({
		bytes: new Uint8Array([1, 2, 3]),
		contentType: 'video/mp4',
		filename: 'meeting.mp4',
	})),
}));

// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError, resolveFileInput } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests'; // Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
import { endpointMeta, endpointSchemas } from './endpoints';

import { livekit } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	path: string;
	method: string;
	status: number;
	risk: string;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');

import { createHmac } from 'node:crypto';

const apiId = randomBytes(12).toString('hex');
const baseUrl = 'wss://demo.livekit.cloud/';
const plugin = livekit({
	key,
	apiId,
	baseUrl,
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).livekit.api;
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Id, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
function reply(data: unknown, status: number) {
	return new Response(
		status === 204 || data === null ? null : JSON.stringify(data),
		{ status },
	);
}
it('has an independent transport case for every operation', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
});
it.each(cases)(
	'$id validates the response, parameters, authorization and risk level',
	async (c) => {
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		const result = await call(c.id, c.args);
		if (c.id === 'egress.downloadRecording')
			expect(result).toMatchObject({ byteLength: 3, contentType: 'video/mp4' });
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			'https://demo.livekit.cloud' + c.path,
		);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const h = new Headers(init?.headers);
		const [a, b, sig] = h.get('Authorization')!.slice(7).split('.');
		expect(h.get('Authorization')).toMatch(/^Bearer /);
		expect(sig).toBe(
			createHmac('sha256', key)
				.update(a + '.' + b)
				.digest('base64url'),
		);
		expect(JSON.parse(Buffer.from(b!, 'base64url').toString())).toMatchObject({
			iss: apiId,
			...(c.id.startsWith('sip.')
				? {
						sip: c.id.endsWith('Participant')
							? { call: true }
							: { admin: true },
					}
				: {
						video: c.id.startsWith('egress.')
							? { roomRecord: true }
							: c.id.startsWith('ingress.')
								? { ingressAdmin: true }
								: c.id === 'rooms.list'
									? { roomList: true }
									: [
												'rooms.create',
												'rooms.createWithPreset',
												'rooms.remove',
											].includes(c.id)
										? { roomCreate: true }
										: { roomAdmin: true, room: c.args.room },
					}),
		});
		const grants = JSON.parse(Buffer.from(b!, 'base64url').toString());
		const desiredVideo =
			c.id === 'rooms.list'
				? { roomList: true }
				: ['rooms.create', 'rooms.createWithPreset', 'rooms.remove'].includes(
							c.id,
						)
					? { roomCreate: true }
					: c.id.startsWith('egress.')
						? { roomRecord: true }
						: c.id.startsWith('ingress.')
							? { ingressAdmin: true }
							: c.id.startsWith('sip.')
								? c.id === 'sip.transferParticipant'
									? { room: c.args.roomName, roomAdmin: true }
									: {}
								: {
										roomAdmin: true,
										room: c.args.room,
										...(c.args.destinationRoom
											? { destinationRoom: c.args.destinationRoom }
											: {}),
									};
		expect(grants.video).toStrictEqual(desiredVideo);
		expect(grants.sip).toStrictEqual(
			c.id.startsWith('sip.')
				? c.id.endsWith('Participant')
					? { call: true }
					: { admin: true }
				: undefined,
		);

		expect(url.search).toBe('');
		expect(JSON.parse(String(init?.body))).toEqual(c.args);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(new Response('invalid JSON'));
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);

it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'rooms.list') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	const stored = await resolve(scope, {
		get_api_key: async () => saved,
		get_api_id: async () => null,
		get_base_url: async () => null,
	});
	expect(JSON.parse(stored)).toEqual({ key: saved, apiId, baseUrl });
	for (const s of [
		{},
		{ tenantId: 'default' },
		{ ...scope, tenantId: 'other' },
		{ ...scope, hasExplicitAccount: true },
	]) {
		await expect(resolve(s)).rejects.toThrow();
		await expect(
			resolve(s, { get_api_key: async () => null }),
		).rejects.toThrow();
	}

	expect(mock).not.toHaveBeenCalled();
});
it.each([301, 401, 403, 429, 500])(
	'preserves HTTP %i, hides echoed credentials and never repeats a mutation',
	async (status) => {
		const c = (cases.find((x) => x.risk === 'destructive') ?? cases[0])!;
		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('rejects empty success bodies', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
});
it('reports an oversized response explicitly', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(
		new Response('{}', { headers: { 'Content-Length': '999999999' } }),
	);
	await expect(call(c.id, c.args)).rejects.toThrow(/too large/);
});
it('rejects missing response objects unless the API documents an empty success', () => {
	const allowed = new Set<string>([
		'rooms.performRpc',
		'agents.listDispatch',
		'egress.list',
		'ingress.list',
		'participants.forward',
		'participants.list',
		'participants.move',
		'participants.remove',
		'rooms.list',
		'rooms.remove',
		'rooms.sendData',
		'sip.listDispatchRule',
		'sip.listInboundTrunk',
		'sip.listOutboundTrunk',
		'sip.transferParticipant',
		'tracks.updateSubscriptions',
	]);
	for (const { id } of cases)
		if (!allowed.has(id))
			expect({
				id,
				accepted: endpointSchemas[id].output.safeParse({}).success,
			}).toEqual({ id, accepted: false });
});
it('warns after a write loses its connection', async () => {
	const c = cases.find((x) => x.risk !== 'read' && x.method !== 'GET')!;
	mock.mockRejectedValueOnce(new Error('connection reset'));
	await expect(call(c.id, c.args)).rejects.toThrow(
		'Check the outcome before retrying',
	);
});
it('uses the returned media page token without reformatting it', async () => {
	const token = { token: 'next-page' };
	mock
		.mockResolvedValueOnce(reply({ items: [], next_page_token: token }, 200))
		.mockResolvedValueOnce(reply({ items: [] }, 200));
	const page = await api.egress.list({});
	await api.egress.list({ pageToken: page.nextPageToken ?? undefined });
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body)).pageToken).toEqual(
		token,
	);
});
it('keeps vendor content and customer map keys while removing credential fields', async () => {
	const c = cases.find((x) => x.id === 'rooms.list')!;
	const content = {
		description: 'sample',
		request_body: 'request',
		headers: { title: 'test' },
		metadata: {
			token: 'label',
			'reset-password': 'notify',
			secret: 'preference',
		},
		flags: { authPassword: true },
	};
	mock.mockResolvedValueOnce(
		reply({ ...(c.response as object), ...content, authPassword: key }, 200),
	);
	const result = await call(c.id, c.args);
	expect(result).toMatchObject(content);
	expect(JSON.stringify(result)).not.toContain(key);
});
it('runs the Connect read with a temporary stored account', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'livekit');
		const account = createCorsair({
			plugins: [livekit()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).livekit;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_api_id(apiId);
		await account.keys.set_base_url(baseUrl);
		mock.mockResolvedValueOnce(reply(cases[0]!.response, 200));
		expect(await account.api.rooms.list({})).toBeDefined();
	} finally {
		cleanup();
	}
});
it('rejects a malformed credential without echoing it', async () => {
	const bad = key + '\ninvalid';
	const account = createCorsair({
		plugins: [livekit({ key: bad, apiId, baseUrl })],
	}).livekit;
	const error = await account.api.rooms.list({}).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
it('reports only fixed provider error codes', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(
		reply({ code: 'bad_request', message: 'private customer' }, 400),
	);
	const error = await call(c.id, c.args).catch((e: unknown) => e);
	expect(String(error)).toContain('bad_request');
	expect(String(error)).not.toMatch(/private customer|Check the outcome/);
});
it('preserves customer text verbatim, including reset templates and codes', async () => {
	const c = cases.find((v) => v.id === 'rooms.list')!;
	const text =
		'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456';
	mock.mockResolvedValueOnce(
		reply({ ...(c.response as object), detail: text }, 200),
	);
	expect(await call(c.id, c.args)).toMatchObject({ detail: text });
});

it('R8 accepts Twirp egress and SIP fields and leaves attribute keys alone', async () => {
	mock.mockResolvedValueOnce(
		reply(
			{
				items: [
					{
						egress_id: 'EG_1',
						room_name: 'room',
						started_at: '0',
						attributes: { room_name: 'custom' },
					},
				],
			},
			200,
		),
	);
	expect(await call('egress.list', {})).toMatchObject({
		items: [
			{
				egressId: 'EG_1',
				roomName: 'room',
				attributes: { room_name: 'custom' },
			},
		],
	});
});
it('R8 returns an ingress stream key once', async () => {
	mock.mockResolvedValueOnce(
		reply({ ingress_id: 'IN_1', stream_key: 'once' }, 200),
	);
	expect(await call('ingress.create', { inputType: 'WHIP_INPUT' })).toEqual({
		ingressId: 'IN_1',
		streamKey: 'once',
	});
});
it('R8 finds file_results and reports missing files clearly', async () => {
	mock.mockResolvedValueOnce(
		reply(
			{
				items: [
					{
						egress_id: 'EG_1',
						file_results: [{ location: 'https://media.example.org/room.mp4' }],
					},
				],
			},
			200,
		),
	);
	expect(
		await call('egress.downloadRecording', { egressId: 'EG_1' }),
	).toMatchObject({ byteLength: 3 });
	// The next test runs the rule itself. This one checks that the plugin asks for it.
	expect(resolveFileInput).toHaveBeenLastCalledWith(
		{ url: 'https://media.example.org/room.mp4' },
		expect.objectContaining({ httpsOnly: true }),
	);
	mock.mockResolvedValueOnce(reply({ items: [] }, 200));
	await expect(
		call('egress.downloadRecording', { egressId: 'EG_1' }),
	).rejects.toThrow('No downloadable recording');
});
it('refuses a recording that redirects to plain http', async () => {
	const { resolveFileInput: resolve } =
		jest.requireActual<typeof import('corsair/http')>('corsair/http');
	const asked: string[] = [];
	// The real resolver with the options the plugin passes. Only the network is a stand-in.
	jest.mocked(resolveFileInput).mockImplementationOnce((input, options) =>
		resolve(input, options, {
			resolve: async () => ['93.184.216.34'],
			transport: async (url) => {
				asked.push(url.toString());
				return {
					status: 302,
					headers: { location: 'http://cdn.example.org/room.mp4' },
					body: (async function* () {})(),
				};
			},
		}),
	);
	mock.mockResolvedValueOnce(
		reply(
			{
				items: [
					{
						egress_id: 'EG_1',
						file_results: [{ location: 'https://media.example.org/room.mp4' }],
					},
				],
			},
			200,
		),
	);
	await expect(
		call('egress.downloadRecording', { egressId: 'EG_1' }),
	).rejects.toThrow('Could not download this recording');
	expect(asked).toEqual(['https://media.example.org/room.mp4']);
});
it('R8 keeps TURN passwords and storage credentials private', async () => {
	mock.mockResolvedValueOnce(
		reply(
			{
				rooms: [
					{
						name: 'sale',
						turn_password: 'omit',
						access_key: 'omit',
						session_token: 'omit',
						account_key: 'omit',
						assume_role_external_id: 'omit',
					},
				],
			},
			200,
		),
	);
	expect(await call('rooms.list', {})).toEqual({ rooms: [{ name: 'sale' }] });
});
it('R8 reports the original location and size of oversized files', async () => {
	const location = 'https://media.example.org/meeting.mp4';
	mock.mockResolvedValueOnce(
		reply(
			{
				items: [
					{
						egress_id: 'EG_1',
						file_results: [{ location, size: '300000000' }],
					},
				],
			},
			200,
		),
	);
	expect(
		await call('egress.downloadRecording', { egressId: 'EG_1' }),
	).toMatchObject({
		location,
		size: 300000000,
		message: expect.stringContaining('too large'),
	});
});
it('identifies the invalid room name', async () => {
	await expect(call('rooms.create', { name: 7 })).rejects.toThrow('name');
	expect(mock).not.toHaveBeenCalled();
});
it('accepts an empty RPC result', async () => {
	const c = cases.find((x) => x.id === 'rooms.performRpc')!;
	mock.mockResolvedValueOnce(reply({}, 200));
	expect(await call(c.id, c.args)).toEqual({});
});
it('retains stream errors and status without publishing the stream URL', async () => {
	mock.mockResolvedValueOnce(
		reply(
			{
				items: [
					{
						egress_id: 'E1',
						stream_results: [
							{
								status: 'FAILED',
								error: 'busy',
								url: 'rtmps://example.org/key',
							},
						],
					},
				],
			},
			200,
		),
	);
	const result = await call('egress.list', {});
	expect(result).toMatchObject({
		items: [{ streamResults: [{ status: 'FAILED', error: 'busy' }] }],
	});
	expect(JSON.stringify(result)).not.toContain('rtmps');
});
