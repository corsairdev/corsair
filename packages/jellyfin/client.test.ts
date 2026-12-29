import { send, server } from './client';
import type { routes } from './endpoints/routes';
import { errorHandlers } from './error-handlers';
import { jellyfinEndpointInputSchemas as inputs } from './index';
import type { Raw } from './transport';

const ORIGIN = 'https://jellyfin.example.org';
const options = JSON.stringify({ baseUrl: ORIGIN, key: 'fixture' });
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: { method?: string; url: string; body: Raw }[];
let replies: Response[];
// Some replies are broken on purpose.
const json = (body: Raw, status = 200) =>
	new Response(JSON.stringify(body), { status });
const done = () => new Response(null, { status: 204 });
const failure = async (call: Promise<Raw>): Promise<Error> =>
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
		let read: Raw = body;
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

const ID = '6a0f4c1d9b7e42f5a83c2e7d15b90f68';
const DASHED = '6a0f4c1d-9b7e-42f5-a83c-2e7d15b90f68';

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
	['two items', { Items: [item, item] }],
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
	expect(error.message.toLowerCase()).toContain('nothing was changed');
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
	const limits = {
		EnableAllFolders: false,
		EnabledFolders: [ID],
		BlockUnratedItems: ['Movie'],
	};
	await run('users.setAccess', { userId: ID, ...limits, IsHidden: undefined });
	expect(calls[1]).toEqual({
		method: 'POST',
		url: `/Users/${ID}/Policy`,
		body: { ...Policy, ...limits },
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
const remote: [Id, object, string, Raw][] = [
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

test('a special episode keeps its place in the season', async () => {
	const special = {
		Id: ID,
		Name: 'Marie Celeste',
		AirsAfterSeasonNumber: 1,
		AirsBeforeSeasonNumber: 2,
		AirsBeforeEpisodeNumber: 3,
	};
	replies = [json({ Items: [special] }), done()];
	await run('metadata.update', {
		itemId: ID,
		Overview: 'y',
		PremiereDate: '2021-03-05T01:00:00+05:30',
	});
	expect(
		new URL(calls[0]!.url, ORIGIN).searchParams.getAll('fields'),
	).toContain('SpecialEpisodeNumbers');
	const { Id: _, ...kept } = special;
	expect(calls[1]!.body).toEqual({
		...kept,
		Overview: 'y',
		PremiereDate: '2021-03-04T19:30:00.000Z',
	});
});

test('age rating and tags have an operation of their own', async () => {
	for (const more of [{ OfficialRating: '' }, { Tags: [] }])
		expect(
			inputs['metadata.update'].safeParse({
				itemId: ID,
				Overview: 'x',
				...more,
			}).success,
		).toBe(false);
	expect(
		inputs['metadata.setRatingAndTags'].safeParse({ itemId: ID }).success,
	).toBe(false);
	replies = [json({ Items: [item] }), done()];
	await run('metadata.setRatingAndTags', {
		itemId: ID,
		OfficialRating: 'PG',
		Tags: ['rainy'],
	});
	expect(calls[1]).toMatchObject({
		method: 'POST',
		url: `/Items/${ID}`,
		body: {
			Name: 'Paper Boats',
			Overview: 'Boats of paper.',
			OfficialRating: 'PG',
			Tags: ['rainy'],
		},
	});
});

test('the people of an item can be sent back as they came', () => {
	const People = [
		{
			Name: 'Ada Example',
			Id: ID,
			Role: null,
			Type: 'Unknown',
			PrimaryImageTag: 'x',
			ImageBlurHashes: {},
		},
	];
	const { data } = inputs['metadata.update'].safeParse({ itemId: ID, People });
	expect(data).toEqual({
		itemId: ID,
		People: [{ Name: 'Ada Example', Role: null, Type: 'Unknown' }],
	});
	expect(
		inputs['metadata.update'].safeParse({
			itemId: ID,
			People: [{ Name: 'Ada', Type: 'King' }],
		}).success,
	).toBe(false);
});

const film = {
	Id: ID,
	Name: 'Paper Boats',
	Type: 'Movie',
	CanDelete: true,
	Path: '/media/movies/Paper Boats/a.mkv',
};
const shelves = [
	{ Name: 'Movies', Locations: ['/media/movies/'] },
	{ Name: 'Kids', Locations: ['/media/kids', '/media/disk/films'] },
];
const reach: [Id, object, string, string][] = [
	['items.delete', {}, 'DELETE', `/Items/${ID}`],
	[
		'metadata.replace',
		{ replaceAllImages: false },
		'POST',
		`/Items/${ID}/Refresh?metadataRefreshMode=FullRefresh&imageRefreshMode=FullRefresh&replaceAllMetadata=true&replaceAllImages=false`,
	],
	[
		'metadata.identify',
		{ ProviderIds: { Tmdb: '603' }, replaceAllImages: false },
		'POST',
		`/Items/RemoteSearch/Apply/${ID}?replaceAllImages=false`,
	],
];
test.each(reach)(
	'%s takes a film and never a library',
	async (id, more, method, url) => {
		const args = { itemId: ID, ...more };
		replies = [json({ Items: [film] }), json(shelves), done()];
		expect(await run(id, args)).toBeNull();
		expect(calls.map((call) => `${call.method} ${call.url}`)).toEqual([
			`GET /Items?ids=${ID}&fields=CanDelete&fields=Path`,
			'GET /Library/VirtualFolders',
			`${method} ${url}`,
		]);
		for (const [found, words] of [
			[
				{
					Type: 'CollectionFolder',
					CanDelete: false,
					Path: '/config/root/default/Movies',
				},
				'this is a library',
			],
			[{ Type: 'AggregateFolder', CanDelete: true }, 'this is a library'],
			[{ Type: 'Folder', Path: '/media/movies' }, 'the folder of a library'],
			[{ Type: 'Folder', Path: '/media/KIDS/' }, 'the folder of a library'],
			[{ Type: 'Folder', Path: '\\media\\disk' }, 'the folder of a library'],
			...(id === 'items.delete'
				? ([
						[{ CanDelete: false }, 'does not let'],
						[{ CanDelete: undefined }, 'does not let'],
						[{ Path: undefined }, 'does not let'],
					] as const)
				: []),
		] as const) {
			calls = [];
			replies = [
				json({ Items: [{ ...film, ...found }] }),
				json(shelves),
				done(),
			];
			const { message } = await failure(run(id, args));
			expect(message).toContain(words);
			expect(message).toContain('Nothing was changed');
			expect(calls.every((call) => call.method === 'GET')).toBe(true);
		}
		for (const odd of [
			[json({ Items: [] })],
			[json({})],
			[json({ Items: [film] }), json({})],
			[json({ Items: [film] }), json([{ Name: 'x' }])],
		]) {
			calls = [];
			replies = [...odd, done()];
			await failure(run(id, args));
			expect(calls).toHaveLength(odd.length);
		}
	},
);

test('a list of libraries without effect is refused', async () => {
	const seesAll = {
		IsAdministrator: false,
		EnableAllFolders: true,
		EnabledFolders: [],
	};
	for (const [stored, change, words] of [
		[seesAll, { EnabledFolders: [ID] }, 'seeing every library'],
		[
			seesAll,
			{ EnabledFolders: [ID], EnableAllFolders: true },
			'seeing every library',
		],
		[seesAll, { EnableAllFolders: false }, 'An empty list shows them none'],
	] as const) {
		calls = [];
		replies = [json({ Id: ID, Policy: stored }), done()];
		expect(
			(await failure(run('users.setAccess', { userId: ID, ...change })))
				.message,
		).toContain(words);
		expect(calls).toHaveLength(1);
	}
	for (const [stored, change] of [
		[seesAll, { EnableAllFolders: false, EnabledFolders: [] }],
		[{ ...seesAll, EnabledFolders: [ID] }, { EnableAllFolders: false }],
		[{ ...seesAll, EnableAllFolders: false }, { EnabledFolders: [ID] }],
	] as const) {
		calls = [];
		replies = [json({ Id: ID, Policy: stored }), done()];
		await run('users.setAccess', { userId: ID, ...change });
		expect(calls[1]!.body).toEqual({ ...stored, ...change });
	}
});

test('a new user gets the limits at once', async () => {
	const Policy = {
		IsAdministrator: false,
		EnableAllFolders: true,
		AuthenticationProviderId: 'x',
	};
	const kim = { Name: 'kim', Id: ID, Policy };
	const login = { Name: 'kim', Password: 'made-up-Pass-2' };
	const limits = {
		EnableAllFolders: false,
		EnabledFolders: [ID],
		MaxParentalRating: 10,
	};
	replies = [
		json(kim),
		done(),
		json({ ...kim, Policy: { ...Policy, ...limits } }),
	];
	expect(await run('users.create', { ...login, ...limits })).toMatchObject({
		Id: ID,
		Policy: limits,
	});
	expect(calls).toEqual([
		{ method: 'POST', url: '/Users/New', body: login },
		{
			method: 'POST',
			url: `/Users/${ID}/Policy`,
			body: { ...Policy, ...limits },
		},
		{ method: 'GET', url: `/Users/${ID}`, body: undefined },
	]);
	calls = [];
	replies = [json(kim)];
	expect(await run('users.create', login)).toEqual(kim);
	expect(calls).toHaveLength(1);
	calls = [];
	await failure(run('users.create', { ...login, EnabledFolders: [ID] }));
	expect(calls).toHaveLength(0);
});

test('a new user whose rights are not certain cannot sign in', async () => {
	const Policy = { IsAdministrator: false, EnableAllFolders: true };
	const kim = { Name: 'kim', Id: ID, Policy };
	const args = {
		Name: 'kim',
		Password: 'made-up-Pass-2',
		EnableAllFolders: false,
		EnabledFolders: [ID],
	};
	const busy = () =>
		new Response(null, { status: 429, headers: { 'Retry-After': '7' } });
	for (const refused of [
		() => json(null, 500),
		() => json({ message: 'Not saved' }),
		busy,
	]) {
		calls = [];
		// A good answer waits behind, so that only the refusal can be the reason.
		replies = [json(kim), refused(), done(), json(kim)];
		const { message } = await failure(run('users.create', args));
		expect(message).toContain(`added with the id ${ID}`);
		expect(message).toContain('disabled and cannot sign in');
		expect(message).not.toContain('EVERY');
		expect(calls).toHaveLength(3);
		expect(calls[2]).toEqual({
			method: 'POST',
			url: `/Users/${ID}/Policy`,
			body: { ...Policy, IsDisabled: true },
		});
		for (const still of [
			() => json(null, 500),
			() => json({ message: 'Not saved' }),
		]) {
			replies = [json(kim), refused(), still(), json(kim)];
			expect((await failure(run('users.create', args))).message).toContain(
				'may see EVERY library now',
			);
		}
	}
	calls = [];
	replies = [json({ Id: ID }), done(), done()];
	expect((await failure(run('users.create', args))).message).toContain(
		'may see EVERY library now',
	);
	expect(calls).toHaveLength(1);
	calls = [];
	replies = [json(kim), done(), json(null, 500)];
	const { message } = await failure(run('users.create', args));
	expect(message).toContain('the server took the rights');
	expect(calls).toHaveLength(3);
});

test('a limit that is reached after the user was added keeps its status and is not tried again', async () => {
	const kim = { Name: 'kim', Id: ID, Policy: { IsAdministrator: false } };
	const busy = () =>
		new Response(null, { status: 429, headers: { 'Retry-After': '7' } });
	for (const rest of [
		[json(kim), busy(), done()],
		[json(kim), done(), busy()],
	]) {
		replies = rest;
		const error = await failure(
			run('users.create', {
				Name: 'kim',
				Password: 'made-up-Pass-2',
				MaxParentalRating: 10,
			}),
		);
		expect(error).toMatchObject({
			name: 'ApiError',
			status: 429,
			retryAfter: 7000,
		});
		expect(error.message).toContain('Do not add them again');
		expect(await errorHandlers.RATE_LIMIT.handler(error)).toEqual({
			maxRetries: 0,
		});
	}
});

test('what is not on a playlist is not said to be taken off', async () => {
	const list = json({ Items: [{ Id: ID, PlaylistItemId: ID }] });
	const args = { playlistId: ID, userId: ID, entryIds: [DASHED.toUpperCase()] };
	expect(inputs['playlists.removeItems'].safeParse(args).success).toBe(true);
	replies = [list.clone(), done()];
	await run('playlists.removeItems', args);
	expect(calls.map(({ method, url }) => `${method} ${url}`)).toEqual([
		`GET /Playlists/${ID}/Items?userId=${ID}`,
		`DELETE /Playlists/${ID}/Items?entryIds=${ID}`,
	]);
	calls = [];
	replies = [list, done()];
	const other = '0b1c2d3e4f5061728394a5b6c7d8e9f0';
	expect(
		(
			await failure(
				run('playlists.removeItems', { ...args, entryIds: [ID, other] }),
			)
		).message,
	).toContain(other);
	replies = [json({}), done()];
	await failure(run('playlists.removeItems', args));
	expect(calls).toHaveLength(2);
	replies = [json({ Id: ID })];
	await run('playlists.create', { Name: 'Friday', UserId: ID });
	expect(calls[2]!.body).toEqual({
		Name: 'Friday',
		UserId: ID,
		IsPublic: false,
	});
	expect(
		inputs['playlists.create'].safeParse({
			Name: 'Friday',
			UserId: ID,
			IsPublic: true,
		}).success,
	).toBe(false);
});

test('a library name that is taken and a folder that is not in it are refused', async () => {
	const folders = {
		name: 'Archive',
		collectionType: 'movies',
		paths: ['/srv/a'],
		EnableRealtimeMonitor: false,
	};
	replies = [json(shelves), done()];
	await run('libraries.create', folders);
	expect(calls[1]).toEqual({
		method: 'POST',
		url: '/Library/VirtualFolders?name=Archive&collectionType=movies&paths=%2Fsrv%2Fa',
		body: { LibraryOptions: { EnableRealtimeMonitor: false } },
	});
	replies = [json(shelves), done()];
	await run('libraries.removePath', { name: 'movies', path: '/media/movies' });
	expect(calls[3]).toMatchObject({
		method: 'DELETE',
		url: '/Library/VirtualFolders/Paths?name=Movies&path=%2Fmedia%2Fmovies%2F',
	});
	calls = [];
	for (const [id, args, words] of [
		['libraries.create', { ...folders, name: ' MOVIES' }, 'already'],
		[
			'libraries.removePath',
			{ name: 'Movies', path: '/media/kids' },
			'not in the library',
		],
		[
			'libraries.removePath',
			{ name: 'Films', path: '/media/movies' },
			'no library with this name',
		],
	] as const) {
		replies = [json(shelves), done()];
		expect((await failure(run(id, args))).message).toContain(words);
	}
	expect(calls.every(({ method }) => method === 'GET')).toBe(true);
});

test('updates of plugins are not started, and an unknown state stops', async () => {
	for (const [task, words] of [
		[{ Key: 'PluginUpdates', State: 'Idle' }, 'installs new code'],
		[{ State: 'Unknown' }, 'state of this task'],
		[{}, 'state of this task'],
	] as const) {
		calls = [];
		replies = [json([{ Id: ID, ...task }]), done()];
		expect(
			(await failure(run('tasks.start', { taskId: ID }))).message,
		).toContain(words);
		expect(calls).toHaveLength(1);
	}
});

test.each([
	['GET /Items?ApiKey=abc123&limit=1', 'GET /Items?ApiKey=<hidden>&limit=1'],
	[
		'url "https://ann:pw1@tv.example.org/one.ts"',
		'url "https://<hidden>@tv.example.org/one.ts"',
	],
	[
		'http://tv.example.org:80/live/ann/pw1/123.ts',
		'http://tv.example.org:80/live/<hidden>/<hidden>/123.ts',
	],
	[
		'get.php?username=ann&password=pw1&type=m3u',
		'get.php?username=<hidden>&password=<hidden>&type=m3u',
	],
	[
		'MediaBrowser Client="TV", Token="abc123"',
		'MediaBrowser Client="TV", Token="<hidden>"',
	],
	['X-Emby-Token: abc123', 'X-Emby-Token: <hidden>'],
	['{"api_key":"abc123"}', '{"api_key":"<hidden>"}'],
	[
		String.raw`{\"token\":\"password='hunter2'\"}`,
		String.raw`{\"token\":\"<hidden>\"}`,
	],
	[String.raw`{\"log\":\"pw=hunter2\"}`, String.raw`{\"log\":\"pw=<hidden>\"}`],
	[
		'[INF] Scan of /media/movies took 2 minutes',
		'[INF] Scan of /media/movies took 2 minutes',
	],
])('hides keys and logins in the log line %s', async (line, expected) => {
	expect(await hide(line)).toBe(expected);
});

/** JSON as it stands inside a text, and inside a text in that one. */
const inside = (text: string, times: number): string =>
	times ? inside(JSON.stringify(text).slice(1, -1), times - 1) : text;
const outside = (text: string, times: number): string =>
	times ? outside(JSON.parse(`"${text}"`), times - 1) : text;
async function hide(log: string) {
	replies = [new Response(log, { headers: { 'content-type': 'text/plain' } })];
	return String(await run('server.getLog', { name: 'a.log' }));
}

describe.each([0, 1, 2])('JSON escaped %i times', (times) => {
	it.each([
		'open sesame',
		'prefix,SecretTail9',
		'a"SECRETTAIL',
		"a'SECRETTAIL",
		'ends\\',
		'',
		'<hidden>',
	])('hides all of the password %j and nothing else', async (password) => {
		const record = { user: 'bob', password, id: 1 };
		const shown = await hide(inside(JSON.stringify(record), times));
		expect(JSON.parse(outside(shown, times))).toEqual({
			...record,
			password: '<hidden>',
		});
		expect(await hide(shown)).toBe(shown);
	});
});

it('reads a long line of a log quickly', async () => {
	const line = 'password'.repeat(25_000);
	const before = process.cpuUsage();
	expect(await hide(line)).toBe(line);
	expect(process.cpuUsage(before).user).toBeLessThan(1_000_000);
});
