import { createCorsair } from 'corsair/core';
import type { Unchecked } from './client';
import { server } from './client';
import { endpointMeta } from './endpoints';
import { matrix } from './index';

const connect = (baseUrl: string) =>
	createCorsair({
		plugins: [matrix({ key: 'token', baseUrl, permissions: { mode: 'open' } })],
	}).matrix.api;
const api = connect('https://matrix.example.com');
const roomId = '!abc:example.com';
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const reply = (body: object, status = 200, headers = {}) =>
	mock.mockResolvedValueOnce(Response.json(body, { status, headers }));
const plainRoom = () => reply({ errcode: 'M_NOT_FOUND', error: 'none' }, 404);
const sent = (n = 0) => {
	const [url, init] = mock.mock.calls[n]!;
	return { url: new URL(String(url)), init, body: init?.body };
};
const json = (n = 0) => JSON.parse(String(sent(n).body));

it.each([
	['matrix.org', 'https://matrix.org'],
	['https://matrix-client.matrix.org/', 'https://matrix-client.matrix.org'],
	['https://example.com/_matrix/client/versions?a=1#x', 'https://example.com'],
	[
		'https://example.com/chat/_matrix/client/v3/sync',
		'https://example.com/chat',
	],
	['http://localhost:8008', 'http://localhost:8008'],
])('reads the homeserver address %s', (given, expected) => {
	expect(server(given)).toBe(expected);
});

it.each([
	'http://matrix.example.com',
	'https://user:pass@matrix.example.com',
	'https://matrix.example.com\\@evil.example',
	'https://app.element.io/#/room/!abc:example.com',
	'https://matrix.to/#/@kim:example.com',
	'https://',
])('refuses the address %s', async (address) => {
	await expect(connect(address).me.get({})).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

it('sends a reply after it has seen that the room is not encrypted', async () => {
	plainRoom();
	reply({ event_id: '$new' });
	const message = {
		msgtype: 'm.text' as const,
		body: 'Yes',
		'm.mentions': { user_ids: ['@kim:example.com'] },
		'm.relates_to': { 'm.in_reply_to': { event_id: '$old' } },
	};
	await expect(
		api.messages.send({ roomId, txnId: 'one', ...message }),
	).resolves.toEqual({ event_id: '$new' });
	const room =
		'https://matrix.example.com/_matrix/client/v3/rooms/!abc%3Aexample.com';
	expect(sent().url.href).toBe(room + '/state/m.room.encryption/');
	expect(sent().init?.method).toBe('GET');
	expect(sent(1).url.href).toBe(room + '/send/m.room.message/one');
	expect(sent(1).init?.method).toBe('PUT');
	expect(new Headers(sent(1).init?.headers).get('Authorization')).toBe(
		'Bearer token',
	);
	expect(json(1)).toEqual(message);
});

it('never writes plain text into an encrypted room', async () => {
	const calls = [
		() => api.messages.send({ roomId, msgtype: 'm.text', body: 'private' }),
		() =>
			api.events.send({
				roomId,
				eventType: 'm.sticker',
				body: { body: 'private' },
			}),
		() =>
			api.delayedEvents.schedule({
				roomId,
				eventType: 'm.room.message',
				delay_ms: 1000,
				content: { body: 'private' },
			}),
		// A state key does not make a message a setting.
		() =>
			api.delayedEvents.schedule({
				roomId,
				eventType: 'm.room.message',
				state_key: '',
				delay_ms: 1000,
				content: { body: 'private' },
			}),
	];
	for (const call of calls) {
		mock.mockReset();
		reply({ algorithm: 'm.megolm.v1.aes-sha2' });
		await expect(call()).rejects.toThrow('nothing was sent');
		expect(mock).toHaveBeenCalledTimes(1);
		// An unclear answer also stops the message.
		mock.mockReset();
		reply({}, 502);
		await expect(call()).rejects.toThrow('502');
		expect(mock).toHaveBeenCalledTimes(1);
		mock.mockReset();
		reply({ message: 'No such route' }, 404);
		await expect(call()).rejects.toThrow('404');
		expect(mock).toHaveBeenCalledTimes(1);
		mock.mockReset();
		reply({ errcode: 'M_NOT_FOUND_OTHER' }, 404);
		await expect(call()).rejects.toThrow('404');
		expect(mock).toHaveBeenCalledTimes(1);
		mock.mockReset();
		reply({ errcode: 'M_FORBIDDEN' }, 403);
		await expect(call()).rejects.toThrow('403, M_FORBIDDEN');
		expect(mock).toHaveBeenCalledTimes(1);
	}
});

it('sends other events, and schedules messages and room settings', async () => {
	plainRoom();
	reply({ event_id: '$new' });
	await api.events.send({
		roomId,
		eventType: 'm.sticker',
		txnId: 'two',
		body: { body: 'Cat' },
	});
	expect(sent(1).url.pathname).toMatch(/\/send\/m\.sticker\/two$/);
	expect(json(1)).toEqual({ body: 'Cat' });
	plainRoom();
	reply({ delay_id: 'd1' });
	const later = { delay_ms: 1000, content: { msgtype: 'm.text', body: 'Now' } };
	await api.delayedEvents.schedule({
		roomId,
		eventType: 'm.room.message',
		txnId: 'three',
		...later,
	});
	expect(sent(3).url.pathname).toMatch(
		/\/delayed_event\/m\.room\.message\/three$/,
	);
	expect(json(3)).toEqual(later);
	reply({ delay_id: 'd2' });
	const topic = { state_key: '', delay_ms: 1000, content: { topic: 'New' } };
	await api.delayedEvents.schedule({
		roomId,
		eventType: 'm.room.topic',
		...topic,
	});
	expect(json(4)).toEqual(topic);
	expect(mock).toHaveBeenCalledTimes(5);
});

it('takes only emoji as reactions, and hides the text of a failed scheduled event', async () => {
	const about = { rel_type: 'm.annotation' as const, event_id: '$a' };
	for (const key of ['call me', 'Straße', ''])
		await expect(
			api.messages.react({ roomId, 'm.relates_to': { ...about, key } }),
		).rejects.toThrow('key');
	expect(mock).not.toHaveBeenCalled();
	for (const key of ['👍🏽', '👨‍👩‍👧', '🇩🇪', '1️⃣', 'ℹ️']) {
		reply({ event_id: '$1' });
		await api.messages.react({ roomId, 'm.relates_to': { ...about, key } });
	}
	const error = { errcode: 'M_FORBIDDEN', error: 'private' };
	reply({ delay_id: 'd1', finalised: { error, finalised_ts: 1 } });
	expect(await api.delayedEvents.get({ delayId: 'd1' })).toEqual({
		delay_id: 'd1',
		finalised: { error: { errcode: 'M_FORBIDDEN' }, finalised_ts: 1 },
	});
});

it('makes a new request ID for each call that has none', async () => {
	reply({ event_id: '$1' });
	reply({ event_id: '$2' });
	const again = () => api.messages.redact({ roomId, eventId: '$a/b' });
	await again();
	await again();
	const ids = [sent(0), sent(1)].map(({ url }) =>
		url.pathname.split('/').at(-1),
	);
	expect(ids[0]).toMatch(/^[\w-]{36}$/);
	expect(ids[0]).not.toBe(ids[1]);
	// Event IDs of older rooms contain slashes.
	expect(sent().url.pathname).toContain('/redact/%24a%2Fb/');
});

it('keeps an ID from reaching another path', async () => {
	for (const eventId of ['..', '../state', 'a/../b', 'a\\b'])
		await expect(api.events.get({ roomId, eventId })).rejects.toThrow(
			'eventId',
		);
	expect(mock).not.toHaveBeenCalled();
});

it('uploads a file as it is', async () => {
	reply({ content_uri: 'mxc://example.com/a' });
	const file = {
		base64: Buffer.from('The plan').toString('base64'),
		filename: 'the plan.txt',
		contentType: 'text/plain',
	};
	await expect(api.media.upload({ file })).resolves.toEqual({
		content_uri: 'mxc://example.com/a',
	});
	expect(sent().url.pathname).toBe('/_matrix/media/v3/upload');
	expect(sent().url.searchParams.get('filename')).toBe('the plan.txt');
	expect(new Headers(sent().init?.headers).get('Content-Type')).toBe(
		'text/plain',
	);
	expect(await (sent().body as File).text()).toBe('The plan');
});

it('downloads a file, also from another server, without giving away the token', async () => {
	const file = { serverName: 'example.com', mediaId: 'a1' };
	mock.mockResolvedValueOnce(
		new Response('The plan', {
			headers: {
				'Content-Type': 'text/plain',
				'Content-Disposition': 'inline; filename="plan.txt"',
			},
		}),
	);
	await expect(api.media.download(file)).resolves.toMatchObject({
		text: 'The plan',
		filename: 'plan.txt',
	});
	expect(sent().url.pathname).toBe(
		'/_matrix/client/v1/media/download/example.com/a1',
	);
	const moved = (to: string) =>
		mock.mockResolvedValueOnce(
			new Response(null, { status: 307, headers: { Location: to } }),
		);
	moved('data:image/png;base64,iVBORw0KGgo=');
	await expect(
		api.media.getThumbnail({ ...file, width: 32, height: 32, method: 'crop' }),
	).resolves.toMatchObject({ contentType: 'image/png', byteLength: 8 });
	expect(sent(1).url.search).toBe('?width=32&height=32&method=crop');
	moved('http://files.example.org/secret');
	await expect(api.media.download(file)).rejects.toThrow(
		'could not be fetched',
	);
	expect(mock).toHaveBeenCalledTimes(3);
	// A homeserver cannot point at an address inside the network.
	moved('http://127.0.0.1/secret');
	await expect(api.media.download(file)).rejects.toThrow(
		'could not be fetched',
	);
	expect(mock).toHaveBeenCalledTimes(4);
});

it('creates rooms without members and shows only error codes of the known form', async () => {
	// Neither people nor open doors can come in through the starting settings.
	for (const type of [
		'm.room.member',
		'm.room.join_rules',
		'm.room.history_visibility',
	])
		await expect(
			api.rooms.create({
				initial_state: [{ type, state_key: '', content: {} }],
			}),
		).rejects.toThrow('initial_state');
	expect(mock).not.toHaveBeenCalled();
	reply({ errcode: 'token_abc123', error: 'private' }, 400);
	const refused = api.me.get({});
	await expect(refused).rejects.toThrow('(400)');
	await expect(refused).rejects.not.toThrow('token_abc123');
});

it('keeps encryption secrets out of settings and syncs', async () => {
	const userId = '@me:example.com';
	for (const type of [
		'm.secret_storage.key.a',
		'm.cross_signing.master',
		'm.megolm_backup.v1',
	]) {
		await expect(api.accountData.get({ userId, type })).rejects.toThrow('type');
		await expect(
			api.accountData.set({ userId, type, body: {} }),
		).rejects.toThrow('type');
	}
	expect(mock).not.toHaveBeenCalled();
	const kept = { type: 'm.direct', content: { '@kim:example.com': [roomId] } };
	reply({
		next_batch: 's2',
		to_device: {
			events: [{ type: 'm.room_key', content: { session_key: 'secret' } }],
		},
		account_data: {
			events: [
				kept,
				{ type: 'm.cross_signing.master', content: { encrypted: 'secret' } },
			],
		},
	});
	await expect(api.sync.get({ since: 's1' })).resolves.toEqual({
		next_batch: 's2',
		account_data: { events: [kept] },
	});
	// Reading must not show the person as online.
	expect(sent().url.searchParams.get('set_presence')).toBe('offline');
	reply({ pushers: [{ app_id: 'a', pushkey: 'secret' }] });
	await expect(api.pushers.list({})).resolves.toEqual({
		pushers: [{ app_id: 'a' }],
	});
});

it('has no quiet way to invite people or list a room in public', async () => {
	const given = {
		name: 'x',
		invite: ['@kim:example.com'],
		visibility: 'public',
	};
	await expect(api.rooms.create(given)).rejects.toThrow('invite');
	expect(mock).not.toHaveBeenCalled();
	for (const id of [
		'messages.send',
		'rooms.createDirect',
		'rooms.invite',
		'rooms.setState',
		'directory.setVisibility',
	] as const)
		expect(endpointMeta[id].riskLevel).toBe('destructive');
});

it('waits as long as the server says before it reads again', async () => {
	reply({ errcode: 'M_LIMIT_EXCEEDED', retry_after_ms: 20 }, 429);
	reply({ joined_rooms: [roomId] });
	await expect(api.rooms.listJoined({})).resolves.toEqual({
		joined_rooms: [roomId],
	});
	expect(mock).toHaveBeenCalledTimes(2);
	reply({ errcode: 'M_LIMIT_EXCEEDED' }, 429, { 'Retry-After': '1' });
	await expect(
		api.rooms.invite({ roomId, user_id: '@kim:example.com' }),
	).rejects.toThrow('(429, M_LIMIT_EXCEEDED)');
	expect(mock).toHaveBeenCalledTimes(3);
});

it('gives nobody else rights when it creates a room', async () => {
	const refused: Record<string, Unchecked> = {
		creation_content: { additional_creators: ['@kim:example.com'] },
		power_level_content_override: {
			users: { '@kim:example.com': 100 },
			users_default: 100,
		},
		initial_state: [
			{
				type: 'm.room.power_levels',
				state_key: '',
				content: { users_default: 100 },
			},
		],
		preset: 'trusted_private_chat',
	};
	for (const [name, value] of Object.entries(refused))
		await expect(
			api.rooms.create({ name: 'x', [name]: value }),
		).rejects.toThrow(name);
	const invite = ['@kim:example.com'];
	const trusted = { invite, preset: 'trusted_private_chat' };
	await expect(api.rooms.createDirect(trusted)).rejects.toThrow('preset');
	expect(mock).not.toHaveBeenCalled();
	reply({ room_id: roomId });
	await api.rooms.create({ name: 'x', creation_content: { type: 'm.space' } });
	expect(json(0)).toEqual({
		preset: 'private_chat',
		name: 'x',
		creation_content: { type: 'm.space' },
	});
	reply({ room_id: roomId });
	await api.rooms.createDirect({ invite });
	expect(json(1)).toEqual({ is_direct: true, preset: 'private_chat', invite });
	reply({ room_id: roomId });
	await api.rooms.createDirectWithAdmins({ invite });
	expect(json(2).preset).toBe('trusted_private_chat');
	reply({ event_id: '$1' });
	await api.rooms.setPowerLevels({ roomId, users: { '@me:example.com': 100 } });
	expect(sent(3).url.pathname).toContain('/state/m.room.power_levels');
	for (const id of [
		'rooms.createDirectWithAdmins',
		'rooms.setPowerLevels',
		'pushRules.set',
	] as const)
		expect([id, endpointMeta[id].riskLevel]).toEqual([id, 'destructive']);
});

it('never lists a room in public because a value was left out', async () => {
	const forgotten = { roomId } as { roomId: string; visibility: 'private' };
	await expect(api.directory.setVisibility(forgotten)).rejects.toThrow(
		'visibility',
	);
	expect(mock).not.toHaveBeenCalled();
});

it('says that a message was not sent when the check for encryption fails', async () => {
	reply({ errcode: 'M_FORBIDDEN' }, 403);
	const message = api.messages.send({ roomId, msgtype: 'm.text', body: 'Hi' });
	await expect(message).rejects.toThrow('Nothing was sent');
	await expect(message).rejects.toMatchObject({ status: 403 });
	expect(mock).toHaveBeenCalledTimes(1);
});

it('edits pictures and places with their new address, details and position', async () => {
	const change = { rel_type: 'm.replace' as const, event_id: '$old' };
	const edits = [
		{
			msgtype: 'm.image' as const,
			body: 'The new plan',
			filename: 'plan.png',
			url: 'mxc://example.com/new',
			info: { mimetype: 'image/png', w: 640, h: 480 },
		},
		{
			msgtype: 'm.location' as const,
			body: 'New place',
			geo_uri: 'geo:51.5,0.12',
		},
	];
	for (const content of edits) {
		mock.mockReset();
		plainRoom();
		reply({ event_id: '$new' });
		const edit = {
			...content,
			body: '* ' + content.body,
			'm.new_content': content,
			'm.relates_to': change,
		};
		await api.messages.send({ roomId, txnId: 'one', ...edit });
		expect(json(1)).toEqual(edit);
	}
});

it('reads saved data that has a field called errcode', async () => {
	const saved = { errcode: 'M_FORBIDDEN', last_checked: 1 };
	const userId = '@kim:example.com';
	for (const read of [
		() => api.accountData.get({ userId, type: 'org.example.sync' }),
		() =>
			api.accountData.getForRoom({ userId, roomId, type: 'org.example.sync' }),
		() => api.rooms.getState({ roomId, eventType: 'org.example.sync' }),
		() => api.profile.getField({ userId, keyName: 'org.example.sync' }),
		() => api.profile.get({ userId }),
	]) {
		reply(saved);
		expect(await read()).toEqual(saved);
		// A real refusal has an error status.
		reply(saved, 403);
		await expect(read()).rejects.toThrow('(403, M_FORBIDDEN)');
	}
	// Any other answer with a code is a refusal, whatever its status.
	reply(saved);
	await expect(api.rooms.listJoined({})).rejects.toThrow('M_FORBIDDEN');
});
