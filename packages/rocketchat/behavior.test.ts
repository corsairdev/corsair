import { createCorsair } from 'corsair/core';
import { server } from './client';
import { endpointMeta } from './endpoints';
import { rocketchat } from './index';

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
