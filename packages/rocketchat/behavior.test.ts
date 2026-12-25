import { createCorsair } from 'corsair/core';
import type { Unchecked } from './client';
import { server } from './client';
import { endpointMeta } from './endpoints';
import { rocketchat, rocketchatEndpointSchemas } from './index';

const connect = (baseUrl: string) =>
	createCorsair({
		plugins: [
			rocketchat({
				key: 'token',
				userId: 'me',
				baseUrl,
				permissions: { mode: 'open' },
			}),
		],
	}).rocketchat.api;
const api = connect('https://chat.example.com');
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const answer = (body: object) =>
	mock.mockImplementation(async () =>
		Response.json({ success: true, ...body }),
	);
const sent = (n = 0) => {
	const [url, init] = mock.mock.calls[n]!;
	return { url: new URL(String(url)), init, body: init?.body };
};

it.each([
	['chat.example.com', 'https://chat.example.com'],
	['https://chat.example.com/', 'https://chat.example.com'],
	['https://chat.example.com/home', 'https://chat.example.com'],
	[
		'https://chat.example.com/channel/general?msg=1#x',
		'https://chat.example.com',
	],
	['https://example.com/chat/admin/users', 'https://example.com/chat'],
	['https://example.com/chat/api/v1/', 'https://example.com/chat'],
	['http://localhost:3000', 'http://localhost:3000'],
])('reads the workspace address %s', (given, expected) => {
	expect(server(given)).toBe(expected);
});

it.each([
	'http://chat.example.com',
	'https://user:pass@chat.example.com',
	'https://chat.example.com\\@evil.example',
	'ftp://chat.example.com',
	'https://',
])('refuses the address %s', async (address) => {
	await expect(connect(address).me.get({})).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

it('sends a workspace in a sub-folder to its own API', async () => {
	answer({ _id: 'me' });
	await connect('https://example.com/chat/home').me.get({});
	expect(sent().url.href).toBe('https://example.com/chat/api/v1/me');
});

it('uploads a file as a form, then sends it', async () => {
	answer({ file: { _id: 'f1', url: '/file-upload/f1/plan.txt' } });
	const file = {
		base64: Buffer.from('The plan').toString('base64'),
		filename: 'plan.txt',
		contentType: 'text/plain',
	};
	await api.files.upload({ rid: 'r1', file });
	expect(sent().url.pathname).toBe('/api/v1/rooms.media/r1');
	const form = sent().body as FormData;
	expect([...form.keys()]).toEqual(['file']);
	expect(await (form.get('file') as File).text()).toBe('The plan');
	expect(new Headers(sent().init?.headers).has('Content-Type')).toBe(false);
	answer({});
	await api.emoji.create({ name: 'plan', aliases: 'a,b', image: file });
	expect([...(sent(1).body as FormData).keys()].sort()).toEqual([
		'aliases',
		'emoji',
		'name',
	]);
	await api.emoji.update({ _id: 'e1', name: 'plan2' });
	expect([...(sent(2).body as FormData).keys()].sort()).toEqual([
		'_id',
		'name',
	]);
});

it('writes lists, sort orders and custom fields the way the server reads them', async () => {
	answer({ users: [] });
	await api.users.list({ sort: { name: -1 }, customFields: { team: 'A&B' } });
	expect([...sent().url.searchParams]).toEqual(
		expect.arrayContaining([
			['sort', '{"name":-1}'],
			['customFields[team]', 'A&B'],
		]),
	);
	await api.users.listByStatus({ roles: ['bot', 'user'] });
	expect(sent(1).url.searchParams.getAll('roles[]')).toEqual(['bot', 'user']);
	answer({ rooms: [] });
	await api.livechat.listRooms({ customFields: { plan: 'pro' } });
	expect(sent(2).url.searchParams.get('customFields')).toBe('{"plan":"pro"}');
});

it('removes keys and visitor tokens, and nothing else', async () => {
	const text = { token: 'my own word' };
	answer({
		integrations: [
			{ _id: 'i1', type: 'webhook-incoming', token: 'secret', name: 'token' },
		],
	});
	const { integrations } = await api.integrations.list({});
	expect(integrations?.[0]).toMatchObject({ _id: 'i1', name: 'token' });
	expect(JSON.stringify(integrations)).not.toContain('secret');
	answer({
		user: {
			_id: 'u1',
			services: { password: { bcrypt: 'secret' } },
			customFields: text,
		},
	});
	const { user } = await api.users.get({ userId: 'u1' });
	expect(user).toEqual({ _id: 'u1', customFields: text });
	answer({
		rooms: [
			{
				_id: 'r1',
				v: { _id: 'v1', token: 'secret' },
				livechatData: text,
				lastMessage: { msg: 'token', token: 'secret' },
			},
		],
	});
	const { rooms } = await api.livechat.listRooms({});
	expect(rooms).toEqual([
		{
			_id: 'r1',
			v: { _id: 'v1' },
			livechatData: text,
			lastMessage: { msg: 'token' },
		},
	]);
	// Deleted messages come back whole from these two calls.
	mock.mockResolvedValueOnce(
		Response.json({
			success: true,
			messages: {
				update: [],
				remove: [{ _id: 'm1', msg: 'token', token: 'secret' }],
			},
		}),
	);
	const changes = await api.threads.syncMessages({
		tmid: 't1',
		updatedSince: '2026-12-01T18:00:00.000Z',
	});
	expect(JSON.stringify(changes)).not.toContain('secret');
});

it('lets Rocket.Chat make the password of a new user', async () => {
	answer({ user: { _id: 'u1' } });
	await api.users.create({
		name: 'Kim',
		email: 'kim@example.com',
		username: 'kim',
	});
	expect(JSON.parse(String(sent().body))).toEqual({
		password: '',
		setRandomPassword: true,
		name: 'Kim',
		email: 'kim@example.com',
		username: 'kim',
	});
	const data = { name: 'Kim', password: 'x' };
	await expect(api.users.update({ userId: 'u1', data })).rejects.toThrow(
		'password',
	);
});

it('has no quiet way to add people or send a message', async () => {
	const members = { name: 'x', members: ['kim'] };
	await expect(api.channels.create(members)).rejects.toThrow('members');
	await expect(api.groups.create(members)).rejects.toThrow('members');
	const team = { name: 'x', type: 1 as const, members: ['u1'] };
	await expect(api.teams.create(team)).rejects.toThrow('members');
	const reply = { prid: 'r1', t_name: 'x', reply: 'hello' };
	await expect(api.rooms.createDiscussion(reply)).rejects.toThrow('reply');
	expect(mock).not.toHaveBeenCalled();
	expect(endpointMeta['messages.post'].riskLevel).toBe('destructive');
	expect(endpointMeta['messages.ignoreUser'].riskLevel).toBe('write');
});

it('finds the short code in each kind of refusal', async () => {
	const refuse = (status: number, body: object) =>
		mock.mockResolvedValueOnce(Response.json(body, { status }));
	refuse(400, {
		success: false,
		error: 'Kim is private [error-room-not-found]',
	});
	await expect(api.channels.get({ roomId: 'x' })).rejects.toThrow(
		'(400, error-room-not-found)',
	);
	refuse(400, {
		success: false,
		error: 'totp-required',
		errorType: 'totp-required',
	});
	await expect(api.users.remove({ userId: 'x' })).rejects.toThrow(
		'totp-required',
	);
	refuse(200, { success: false, error: 'Kim is private' });
	const quiet = api.channels.get({ roomId: 'x' });
	await expect(quiet).rejects.toThrow('refused (200)');
	await expect(quiet).rejects.not.toThrow('Kim');
});

it('waits for the end of a rate limit before it reads again', async () => {
	mock
		.mockResolvedValueOnce(
			Response.json(
				{
					success: false,
					error: 'Error, too many requests. [error-too-many-requests]',
				},
				{
					status: 429,
					headers: { 'X-RateLimit-Reset': String(Date.now() + 20) },
				},
			),
		)
		.mockResolvedValueOnce(Response.json({ success: true, channels: [] }));
	await expect(api.channels.list({})).resolves.toMatchObject({ channels: [] });
	expect(mock).toHaveBeenCalledTimes(2);
	mock.mockReset();
	mock.mockResolvedValue(
		Response.json(
			{ success: false },
			{
				status: 429,
				headers: { 'X-RateLimit-Reset': String(Date.now() + 20) },
			},
		),
	);
	await expect(api.messages.post({ roomId: '#a', text: 'x' })).rejects.toThrow(
		'try again later',
	);
	expect(mock).toHaveBeenCalledTimes(1);
});

it('keeps an ID from reaching another path', async () => {
	await expect(api.livechatTags.get({ tagId: '../users' })).rejects.toThrow(
		'tagId',
	);
	await expect(api.livechatTags.get({ tagId: '..' })).rejects.toThrow('tagId');
	expect(mock).not.toHaveBeenCalled();
});

it('reads replies in the form the server sends them', async () => {
	answer({ message: { _id: 'm1', starred: [{ _id: 'u1' }] } });
	const { message } = await api.messages.get({ msgId: 'm1' });
	expect(message?.starred).toEqual([{ _id: 'u1' }]);
	answer({
		integrations: [{ _id: 'i1', channel: ['#general'], token: 'private' }],
	});
	const { integrations } = await api.integrations.list({});
	expect(integrations).toEqual([{ _id: 'i1', channel: ['#general'] }]);
	answer({ _id: 'abc', rid: 'r1', days: 1, maxUses: 0, uses: 0 });
	expect(
		await api.invites.create({ rid: 'r1', days: 1, maxUses: 0 }),
	).toMatchObject({ _id: 'abc' });
	answer({ messages: [{ _id: 'm1', msg: 'Hello' }] });
	const { messages } = await api.channels.getHistory({ roomId: 'r1' });
	expect(messages?.[0]?.msg).toBe('Hello');
	answer({
		preferences: { highlights: ['launch'] },
	});
	const { preferences } = await api.me.getPreferences({});
	expect(preferences?.highlights).toEqual(['launch']);
	// Deleting an invite or a unit answers with a bare value.
	mock.mockImplementation(async () => Response.json(true));
	expect(await api.invites.remove({ _id: 'abc' })).toBe(true);
});

it('takes custom fields with any name', async () => {
	answer({});
	await api.channels.setCustomFields({
		roomId: 'r1',
		customFields: { costCenter: 'A' },
	});
	expect(JSON.parse(String(sent().body))).toEqual({
		roomId: 'r1',
		customFields: { costCenter: 'A' },
	});
});

it('never signs out its own user or adds disabled accounts by mistake', async () => {
	await expect(api.users.logOut({} as { userId: string })).rejects.toThrow();
	await expect(
		api.channels.addEveryone({
			roomId: 'r1',
			activeUsersOnly: true,
		} as { roomId: string }),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

it('reads every page of a team', async () => {
	answer({ members: [], count: 0, offset: 50, total: 50 });
	await api.teams.listMembers({ teamId: 't1', count: 50, offset: 50 });
	expect(sent().url.search).toBe('?teamId=t1&count=50&offset=50');
});

it('keeps webhook tokens and join codes out of every read', async () => {
	const room = { _id: 'r1', name: 'plans', joinCode: 'secret' };
	const entry = {
		_id: 'h1',
		event: 'sendMessage',
		url: 'https://example.com/hook',
		integration: { _id: 'i1', name: 'Orders', token: 'secret' },
		data: {
			token: 'secret',
			text: 'order 7',
			room: {
				...room,
				v: { token: 'secret' },
				lastMessage: { msg: 'hi', token: 'secret' },
			},
		},
		httpCallData: { token: 'secret', text: 'order 7' },
		httpResult: 'token taken',
	};
	answer({ history: [entry], count: 1, offset: 0, total: 1 });
	const history = await api.integrations.listHistory({ id: 'i1' });
	expect(JSON.stringify(history)).not.toContain('secret');
	expect(history.history?.[0]).toMatchObject({
		integration: { _id: 'i1', name: 'Orders' },
		httpResult: 'token taken',
	});

	// The ID of an invite is its code, and this reply is a bare list.
	const invite = {
		_id: 'secret',
		url: 'https://go.rocket.chat/invite?secret',
		rid: 'r1',
		days: 1,
		maxUses: 0,
		uses: 2,
	};
	mock.mockImplementation(async () => Response.json([invite]));
	expect(await api.invites.list({})).toEqual([
		{ rid: 'r1', days: 1, maxUses: 0, uses: 2 },
	]);

	const teamId = 't1';
	answer({ rooms: [room] });
	const replies: Unchecked[] = [
		await api.teams.listRooms({ teamId }),
		await api.teams.listRoomsOfUser({ teamId, userId: 'u1' }),
		await api.teams.addRooms({ teamId, rooms: ['r1'] }),
	];
	answer({ data: [room] });
	replies.push(await api.teams.listChildren({ teamId }));
	answer({ room });
	replies.push(
		await api.teams.updateRoom({ roomId: 'r1', isDefault: false }),
		await api.teams.removeRoom({ teamId, roomId: 'r1' }),
	);
	for (const reply of replies) {
		expect(JSON.stringify(reply)).toContain('plans');
		expect(JSON.stringify(reply)).not.toContain('secret');
	}
});

it('needs a yes to replace a list, change someone else or show something to a visitor', async () => {
	for (const id of [
		'livechat.hold',
		'livechat.requestTranscriptPdf',
		'invites.create',
		'me.setPhones',
		'me.setPreferenceLists',
		'users.setStatus',
		'users.setAvatar',
		'users.resetAvatar',
	] as const)
		expect([id, endpointMeta[id].riskLevel]).toEqual([id, 'destructive']);
	const phones = [{ number: '+15550100' }];
	await expect(
		api.me.update({ data: { phones } } as object as { data: { name: string } }),
	).rejects.toThrow('phones');
	for (const list of [
		'highlights',
		'statusVisibilityDenied',
		'sidebarCategories',
		'dontAskAgainList',
	])
		await expect(
			api.me.setPreferences({ data: { [list]: [] } }),
		).rejects.toThrow(list);
	const other = { userId: 'u2' };
	await expect(
		api.me.setPreferences({ ...other, data: {} } as { data: object }),
	).rejects.toThrow('userId');
	await expect(
		api.me.setStatus({ ...other, status: 'busy' } as { status: 'busy' }),
	).rejects.toThrow('userId');
	await expect(
		api.me.setAvatar({ ...other, avatarUrl: 'https://example.com/a.png' } as {
			avatarUrl: string;
		}),
	).rejects.toThrow('userId');
	const inTeam = { name: 'x', extraData: { teamId: 't1' } as object };
	await expect(api.channels.create(inTeam)).rejects.toThrow('teamId');
	await expect(api.groups.create(inTeam)).rejects.toThrow('teamId');
	expect(mock).not.toHaveBeenCalled();
	// Nothing under "me" takes the name or ID of someone else.
	const named = { userId: 'u2', username: 'kim', user: 'kim' };
	for (const [id, { input }] of Object.entries(rocketchatEndpointSchemas))
		if (id.startsWith('me.'))
			expect([id, input.safeParse(named).error?.issues]).toEqual([
				id,
				expect.arrayContaining([
					expect.objectContaining({
						code: 'unrecognized_keys',
						keys: Object.keys(named),
					}),
				]),
			]);
	await expect(
		api.me.resetAvatar(other as object as Record<string, never>),
	).rejects.toThrow('userId');
	expect(mock).not.toHaveBeenCalled();
	answer({});
	await api.me.resetAvatar({});
	expect(sent().body).toBe('{}');
	await api.me.setPhones({ data: { phones } });
	expect(sent(1).url.pathname).toBe('/api/v1/users.updateOwnBasicInfo');
});

it('takes only values the server takes', async () => {
	const role = { roleId: 'r1', name: 'Support' };
	// Without the scope, the server turns a room role into one for the whole workspace.
	await expect(
		api.roles.update(role as Parameters<typeof api.roles.update>[0]),
	).rejects.toThrow('scope');
	await expect(
		api.permissions.update({ permissions: [{ _id: 'edit-room' }] } as never),
	).rejects.toThrow('roles');
	const status = { name: 'Lunch', statusType: 'Away' as 'away' };
	await expect(api.userStatuses.create(status)).rejects.toThrow('statusType');
	const hook = {
		name: 'x',
		enabled: true,
		username: 'bot',
		channel: '#a',
		scriptEnabled: false,
		event: 'sendMessage',
		urls: [],
	};
	const words = 'order,refund' as Unchecked as string[];
	await expect(
		api.integrations.createOutgoing({ ...hook, triggerWords: words }),
	).rejects.toThrow('triggerWords');
	expect(mock).not.toHaveBeenCalled();
	answer({});
	await api.integrations.createOutgoing({
		name: 'Orders',
		enabled: true,
		username: 'orders.bot',
		channel: '#orders',
		scriptEnabled: false,
		event: 'sendMessage',
		urls: ['https://example.com/hook'],
		triggerWords: ['order', 'refund'],
	});
	expect(JSON.parse(String(sent().body)).triggerWords).toEqual([
		'order',
		'refund',
	]);
	await api.rooms.setNotifications({
		roomId: 'r1',
		notifications: { desktopNotifications: 'mentions', hideUnreadStatus: '1' },
	});
	expect(JSON.parse(String(sent(1).body)).notifications).toEqual({
		desktopNotifications: 'mentions',
		hideUnreadStatus: '1',
	});
	await api.livechatTriggers.save({
		name: 'Hello',
		description: '',
		enabled: true,
		runOnce: true,
		conditions: [{ name: 'chat-opened-by-visitor', value: null }],
		actions: [{ name: 'send-message', params: { sender: 'queue', msg: 'Hi' } }],
	});
	expect(JSON.parse(String(sent(2).body)).conditions[0].value).toBeNull();
});

it('sends messages with buttons and other blocks unchanged', async () => {
	const text = { type: 'plain_text' as const, text: 'Approve' };
	const button = {
		type: 'button',
		appId: 'approvals',
		blockId: 'b1',
		actionId: 'approve',
		style: 'primary' as const,
		value: 'order-42',
		text,
	};
	const options = [{ value: 'a', text }];
	const blocks = [
		{ type: 'section' as const, text, accessory: button },
		{
			type: 'actions' as const,
			blockId: 'b2',
			elements: [button, { type: 'static_select', placeholder: text, options }],
		},
		{
			type: 'context' as const,
			elements: [{ type: 'mrkdwn', text: 'Order *42*' }],
		},
		{
			type: 'image' as const,
			imageUrl: 'https://example.com/a.png',
			altText: 'Order',
		},
		{ type: 'divider' as const },
	];
	answer({ message: { _id: 'm1' }, success: true });
	await api.messages.send({ message: { rid: 'r1', blocks } });
	expect(JSON.parse(String(sent().body)).message.blocks).toEqual(blocks);
	const wrong = [{ type: 'button' as 'section' }];
	await expect(
		api.messages.send({ message: { rid: 'r1', blocks: wrong } }),
	).rejects.toThrow('blocks');
});
