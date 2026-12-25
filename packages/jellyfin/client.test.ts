import { send, server } from './client';
import type { routes } from './endpoints/routes';
import { jellyfinEndpointInputSchemas as inputs } from './index';

const ORIGIN = 'https://jellyfin.example.org';
const options = JSON.stringify({ baseUrl: ORIGIN, key: 'fixture' });
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: { method?: string; url: string; body: unknown }[];
let replies: Response[];
// Some replies are broken on purpose.
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status });
const done = () => new Response(null, { status: 204 });
const failure = async (call: Promise<unknown>): Promise<Error> =>
	call.then(
		() => {
			throw new Error('The call was expected to fail');
		},
		(error) => error,
	);
const run = (id: Id, args: object) => send(options, id, { ...args });

beforeEach(() => {
	calls = [];
	replies = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		const { body } = init ?? {};
		let read: unknown = body;
		if (typeof body === 'string')
			try {
				read = JSON.parse(body);
			} catch {}
		calls.push({
			method: init?.method,
			url: String(url).replace(ORIGIN, ''),
			body: read,
		});
		return replies.shift() ?? Promise.reject(new Error('offline'));
	});
});
afterEach(() => jest.restoreAllMocks());

const ID = 'f27caa37e5142225cceded48f6553502';
const DASHED = 'f27caa37-e514-2225-cced-ed48f6553502';

test.each([
	['https://jellyfin.example.org', 'https://jellyfin.example.org'],
	['jellyfin.example.org/', 'https://jellyfin.example.org'],
	['https://jellyfin.example.org/web/#/home', 'https://jellyfin.example.org'],
	[
		'https://jellyfin.example.org/web/index.html#/home.html',
		'https://jellyfin.example.org',
	],
	[
		'https://example.org/jellyfin/web/#/dashboard/keys',
		'https://example.org/jellyfin',
	],
	['http://localhost:8096', 'http://localhost:8096'],
])('reads the server address %s', (raw, expected) => {
	expect(server(raw)).toBe(expected);
});

test.each([
	'http://jellyfin.example.org',
	'https://user:pass@jellyfin.example.org',
	'https://jellyfin.example.org\\@evil.example',
	'ftp://jellyfin.example.org',
	'https://',
])('refuses the server address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

const item = {
	Id: ID,
	Name: 'Paper Boats',
	Overview: 'Boats of paper.',
	ProductionYear: 2019,
	LockData: true,
	LockedFields: ['Name'],
	ProviderIds: { Tmdb: '603', Imdb: 'tt0133093' },
	Genres: ['Drama'],
	People: [{ Name: 'Ada Example', Type: 'Actor', PrimaryImageTag: 'x' }],
	UserData: { Played: true },
};

test('a change of metadata sends back what the server would empty', async () => {
	replies = [json({ Items: [item] }), done()];
	await run('metadata.update', { itemId: DASHED, Overview: 'New.' });
	expect(calls[0]).toMatchObject({ method: 'GET' });
	expect(calls[0]!.url).toContain(`/Items?ids=${DASHED}&fields=Settings`);
	expect(calls[1]).toEqual({
		method: 'POST',
		url: `/Items/${DASHED}`,
		body: {
			Name: 'Paper Boats',
			Overview: 'New.',
			ProductionYear: 2019,
			LockData: true,
			LockedFields: ['Name'],
		},
	});
});

test('ids of other databases are added, and an empty one is removed', async () => {
	replies = [json({ Items: [item] }), done()];
	await run('metadata.update', {
		itemId: ID,
		ProductionYear: null,
		Studios: ['Made Up Pictures'],
		ProviderIds: { Imdb: '', Tvdb: '77' },
	});
	expect(calls[1]!.body).toMatchObject({
		ProductionYear: null,
		Studios: [{ Name: 'Made Up Pictures' }],
		ProviderIds: { Tmdb: '603', Tvdb: '77' },
	});
	expect(calls[1]!.body).not.toHaveProperty('ProviderIds.Imdb');
});

test.each([
	['no item', { Items: [] }],
	[
		'another item',
		{ Items: [{ ...item, Id: '0b1c2d3e4f5061728394a5b6c7d8e9f0' }] },
	],
	['an item without a name', { Items: [{ Id: ID }] }],
	['no list', {}],
	['nothing', null],
])('changes no metadata after reading %s', async (_, reply) => {
	replies = [json(reply), done()];
	const error = await failure(
		run('metadata.update', { itemId: ID, Overview: 'x' }),
	);
	expect(error.message).toContain('nothing was changed');
	expect(calls).toHaveLength(1);
});

test('a change of rights keeps the other rights', async () => {
	const Policy = {
		IsAdministrator: false,
		EnableAllFolders: true,
		BlockedTags: ['a'],
		AuthenticationProviderId: 'x',
	};
	replies = [json({ Id: ID, Policy }), done()];
	await run('users.setAccess', {
		userId: ID,
		EnableAllFolders: false,
		EnabledFolders: undefined,
	});
	expect(calls[1]).toEqual({
		method: 'POST',
		url: `/Users/${ID}/Policy`,
		body: { ...Policy, EnableAllFolders: false },
	});
	replies = [json({ Id: ID }), done()];
	calls = [];
	await failure(run('users.setAccess', { userId: ID, IsDisabled: true }));
	expect(calls).toHaveLength(1);
	expect(
		inputs['users.setAccess'].safeParse({ userId: ID, IsAdministrator: true })
			.success,
	).toBe(false);
	expect(inputs['users.create'].safeParse({ Name: 'kim' }).success).toBe(false);
});

test('a recording starts with what the server suggests, and a change keeps the rest', async () => {
	const timer = {
		ProgramId: ID,
		ServiceName: 'Emby',
		ChannelId: ID,
		PrePaddingSeconds: 0,
	};
	replies = [json(timer), done()];
	await run('liveTv.recordProgram', { ProgramId: ID, PostPaddingSeconds: 300 });
	expect(calls.map(({ method, url }) => `${method} ${url}`)).toEqual([
		`GET /LiveTv/Timers/Defaults?programId=${ID}`,
		'POST /LiveTv/Timers',
	]);
	expect(calls[1]!.body).toEqual({ ...timer, PostPaddingSeconds: 300 });
	calls = [];
	replies = [json(timer), done()];
	await run('liveTv.recordSeries', { ProgramId: ID, RecordNewOnly: true });
	expect(calls[1]).toMatchObject({
		url: '/LiveTv/SeriesTimers',
		body: { ...timer, RecordNewOnly: true },
	});
	for (const [id, path] of [
		['liveTv.updateTimer', 'Timers'],
		['liveTv.updateSeriesTimer', 'SeriesTimers'],
	] as const) {
		calls = [];
		replies = [json({ ...timer, Id: 'abc' }), done()];
		await run(id, { timerId: 'abc', PrePaddingSeconds: 60 });
		expect(calls[0]).toMatchObject({
			method: 'GET',
			url: `/LiveTv/${path}/abc`,
		});
		expect(calls[1]).toEqual({
			method: 'POST',
			url: `/LiveTv/${path}/abc`,
			body: { ...timer, Id: 'abc', PrePaddingSeconds: 60 },
		});
	}
	calls = [];
	replies = [json({}), done()];
	await failure(run('liveTv.recordProgram', { ProgramId: ID }));
	expect(calls).toHaveLength(1);
});

test('a picture goes as base64 text with its own type', async () => {
	replies = [done()];
	await run('images.upload', {
		itemId: ID,
		imageType: 'Primary',
		image: { base64: 'SGVsbG8=', filename: 'a.png', contentType: 'image/png' },
	});
	expect(calls[0]).toEqual({
		method: 'POST',
		url: `/Items/${ID}/Images/Primary`,
		body: 'SGVsbG8=',
	});
	const [, init] = jest.mocked(fetch).mock.calls[0]!;
	expect(new Headers(init?.headers).get('Content-Type')).toBe('image/png');
});

test('a list without a limit asks for a page, not for everything', async () => {
	replies = [json({ Items: [] }), json({ Items: [] }), json({ Items: [] })];
	await run('items.search', { recursive: true });
	await run('people.list', {});
	await run('items.search', { limit: 5 });
	expect(calls.map(({ url }) => url)).toEqual([
		'/Items?limit=100&recursive=true',
		'/Persons?limit=100',
		'/Items?limit=5',
	]);
});

test('the sign-in tokens of devices stay out', async () => {
	replies = [
		json({ Items: [{ Id: 'a', Name: 'TV', AccessToken: 'private' }] }),
	];
	expect(await run('devices.list', {})).toEqual({
		Items: [{ Id: 'a', Name: 'TV' }],
	});
});

test('the root folder and odd ids do not pass', () => {
	for (const itemId of [
		'',
		'0'.repeat(32),
		'00000000-0000-0000-0000-000000000000',
		'abc',
		`${ID}/..`,
		`${ID}?x=1`,
	])
		expect(inputs['items.delete'].safeParse({ itemId }).success).toBe(false);
	for (const itemId of [ID, DASHED])
		expect(inputs['items.delete'].safeParse({ itemId }).success).toBe(true);
	expect(
		inputs['images.delete'].safeParse({ itemId: ID, imageType: 'Backdrop' })
			.success,
	).toBe(false);
	expect(
		inputs['sessions.control'].safeParse({ sessionId: 'a', command: 'Seek' })
			.success,
	).toBe(false);
	expect(inputs['metadata.replace'].safeParse({ itemId: ID }).success).toBe(
		false,
	);
});

test.each([
	[401, null, 'credentials were refused'],
	[
		400,
		{
			title: 'One or more validation errors occurred.',
			errors: { newName: ['private words'] },
		},
		'Check newName.',
	],
	[409, 'The media library already exists at /private', 'exists already'],
	[403, 'Administrators cannot be disabled.', 'cannot be disabled'],
])('explains a %i', async (status, body, words) => {
	replies = [json(body, status)];
	const error = await failure(
		run('libraries.rename', { name: 'a', newName: 'b' }),
	);
	expect(error).toMatchObject({ status });
	expect(error.message).toContain(words);
	expect(error.message).not.toContain('private');
});

test('finds the type of a picture that comes without one, and refuses anything else', async () => {
	replies = [done()];
	const at = { itemId: ID, imageType: 'Primary' };
	await run('images.upload', {
		...at,
		image: {
			base64:
				'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGOonmcPAALwAVlPd+gmAAAAAElFTkSuQmCC',
			filename: 'cover.png',
		},
	});
	const [, init] = jest.mocked(fetch).mock.calls[0]!;
	expect(new Headers(init?.headers).get('Content-Type')).toBe('image/png');
	const error = await failure(
		run('images.upload', {
			...at,
			image: { base64: 'SGVsbG8=', filename: 'note.txt' },
		}),
	);
	expect(error.message).toContain('Nothing was changed');
	expect(calls).toHaveLength(1);
});

test('two changes of one user wait for each other, also after a failure', async () => {
	const Policy = { IsAdministrator: false };
	replies = [
		json({ Id: ID }),
		json({ Id: ID, Policy }),
		done(),
		json({ Id: ID, Policy }),
		done(),
	];
	const change = (more: object) =>
		run('users.setAccess', { userId: ID, ...more });
	const first = failure(change({ IsHidden: true }));
	await Promise.all([
		first,
		change({ IsHidden: true }),
		change({ IsDisabled: true }),
	]);
	expect(calls.map(({ method }) => method)).toEqual([
		'GET',
		'GET',
		'POST',
		'GET',
		'POST',
	]);
});

const player = {
	Id: 'a1b2',
	SupportsRemoteControl: true,
	SupportedCommands: ['Mute', 'DisplayMessage'],
};
const remote: [Id, object, string, unknown][] = [
	[
		'sessions.play',
		{ playCommand: 'PlayNow', itemIds: [ID] },
		`/Sessions/a1b2/Playing?playCommand=PlayNow&itemIds=${ID}`,
		undefined,
	],
	[
		'sessions.control',
		{ command: 'Pause' },
		'/Sessions/a1b2/Playing/Pause',
		undefined,
	],
	[
		'sessions.sendCommand',
		{ command: 'Mute' },
		'/Sessions/a1b2/Command/Mute',
		undefined,
	],
	[
		'sessions.sendMessage',
		{ Text: 'Dinner' },
		'/Sessions/a1b2/Message',
		{ Text: 'Dinner' },
	],
];
test.each(remote)(
	'%s goes only to a player that listens',
	async (id, more, url, body) => {
		const args = { sessionId: 'a1b2', ...more };
		expect(inputs[id].safeParse(args).error).toBeUndefined();
		replies = [json([{ Id: 'other' }, player]), done()];
		expect(await run(id, args)).toBeNull();
		expect(calls).toEqual([
			{ method: 'GET', url: '/Sessions', body: undefined },
			{ method: 'POST', url, body },
		]);
		const quiet = /send/.test(id)
			? [
					[{ ...player, SupportedCommands: ['Unmute'] }],
					[{ ...player, SupportedCommands: undefined }],
				]
			: [];
		for (const reply of [
			[],
			null,
			{},
			[{ ...player, Id: 'other' }],
			[{ ...player, SupportsRemoteControl: false }],
			...quiet,
		]) {
			calls = [];
			replies = [json(reply), done()];
			expect((await failure(run(id, args))).message).toContain(
				'Nothing was changed',
			);
			expect(calls).toHaveLength(1);
		}
	},
);

test('a task is started or stopped only when that changes something', async () => {
	const list = (State: string) =>
		json([
			{ Id: 'other', State: 'Idle' },
			{ Id: ID, State },
		]);
	for (const [id, from, method] of [
		['tasks.start', 'Idle', 'POST'],
		['tasks.stop', 'Running', 'DELETE'],
	] as const) {
		calls = [];
		replies = [list(from), done()];
		expect(await run(id, { taskId: ID })).toEqual({ changed: true });
		expect(calls).toEqual([
			{ method: 'GET', url: '/ScheduledTasks', body: undefined },
			{ method, url: `/ScheduledTasks/Running/${ID}`, body: undefined },
		]);
		calls = [];
		replies = [list(from === 'Idle' ? 'Running' : 'Idle')];
		expect(await run(id, { taskId: ID })).toEqual({ changed: false });
		for (const reply of [json([]), json({})]) {
			replies = [reply, done()];
			expect((await failure(run(id, { taskId: ID }))).message).toContain(
				'Nothing was changed',
			);
		}
		expect(calls).toHaveLength(3);
		replies = [list(from), json({ message: 'Not saved' })];
		expect((await failure(run(id, { taskId: ID }))).message).toContain(
			'Check the outcome before retrying',
		);
	}
	calls = [];
	replies = [list('Cancelling'), done()];
	expect((await failure(run('tasks.start', { taskId: ID }))).message).toContain(
		'being stopped right now',
	);
	replies = [list('Cancelling')];
	expect(await run('tasks.stop', { taskId: ID })).toEqual({ changed: false });
	expect(calls).toHaveLength(2);
});

test('an id with dashes and one without are the same user', async () => {
	const Policy = { IsAdministrator: false };
	replies = [
		json({ Id: ID, Policy }),
		done(),
		json({ Id: ID, Policy }),
		done(),
	];
	await Promise.all(
		[ID, DASHED.toUpperCase()].map((userId) =>
			run('users.setAccess', { userId, IsHidden: true }),
		),
	);
	expect(calls.map(({ method }) => method)).toEqual([
		'GET',
		'POST',
		'GET',
		'POST',
	]);
});
