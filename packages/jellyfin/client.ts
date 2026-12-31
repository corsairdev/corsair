import { routes } from './endpoints/routes';
import type { Problem, Raw, Route, Target } from './transport';
import { run } from './transport';
import { inTurn } from './turns';

/** Accepts the address as people copy it, and returns it without a trailing slash or the page they were on. */
export function server(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : `https://${raw}`);
	} catch {
		throw new Error('Invalid server URL');
	}
	const local =
		url.protocol === 'http:' &&
		['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		url.username ||
		url.password ||
		raw.includes('\\') ||
		(url.protocol !== 'https:' && !local)
	)
		throw new Error('Invalid server URL');
	return (
		url.origin +
		url.pathname
			.replace(/\/(web(\/.*)?|api-docs(\/.*)?)$/, '')
			.replace(/\/+$/, '')
	);
}

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, Raw>;

// What the server says in words, and what it means here.
const SAYS: readonly [says: RegExp, meaning: string][] = [
	[
		/^The new name is not a valid library name/,
		'this is not a good name for a library',
	],
	[
		/^The media library already exists/,
		'a library with this name exists already',
	],
	[/at least two videos/, 'at least two of the ids have to be videos'],
	[
		/not supported by the server|Incorrect ContentType/i,
		'this kind of picture is not accepted',
	],
	[
		/at least one (enabled )?user in the system/,
		'one enabled administrator has to stay',
	],
	[/Administrators cannot be disabled/, 'an administrator cannot be disabled'],
];

// The body of a failed reply can be anything.
function problem(status: number, body: Raw): Problem {
	const { title, detail, errors } = Object(body);
	const texts = [body, title, detail].filter(
		(value) => typeof value === 'string',
	);
	return {
		text:
			SAYS.find(([says]) => texts.some((value) => says.test(value)))?.[1] ??
			(status === 401
				? 'the credentials were refused. Check the API key'
				: undefined),
		fields: Object.keys(Object(errors)),
	};
}

// Metadata the server empties when a change leaves it out, so it is read first and sent back.
const KEPT = [
	'Name',
	'ForcedSortName',
	'OriginalTitle',
	'OriginalLanguage',
	'Overview',
	'CommunityRating',
	'CriticRating',
	'OfficialRating',
	'CustomRating',
	'IndexNumber',
	'ParentIndexNumber',
	'AirsAfterSeasonNumber',
	'AirsBeforeEpisodeNumber',
	'AirsBeforeSeasonNumber',
	'PremiereDate',
	'EndDate',
	'ProductionYear',
	'PreferredMetadataCountryCode',
	'PreferredMetadataLanguage',
	'DisplayOrder',
	'AspectRatio',
	'Video3DFormat',
	'RunTimeTicks',
	'Album',
	'Status',
	'AirDays',
	'AirTime',
	'LockData',
	'LockedFields',
] as const;

// The parts of KEPT that the server sends only when asked.
const FIELDS = [
	'Settings',
	'OriginalTitle',
	'Overview',
	'CustomRating',
	'ProviderIds',
	'AirTime',
	'SpecialEpisodeNumbers',
] as const;

/** The server takes an id with or without dashes, and answers without. */
const plain = (id: Raw) => String(id).replaceAll('-', '').toLowerCase();
const same = (a: Raw, b: Raw) => plain(a) === plain(b);
const record = (value: Raw): value is Loose =>
	Boolean(value) && typeof value === 'object' && !Array.isArray(value);
const pick = (from: Loose, names: readonly string[]) =>
	Object.fromEntries(
		names
			.filter((name) => from[name] !== undefined)
			.map((name) => [name, from[name]]),
	);
const given = (args: Loose) =>
	Object.fromEntries(
		Object.entries(args).filter(([, value]) => value !== undefined),
	);

/** The server keeps the hours of a date and drops the offset, so dates go out in UTC. */
const utc = (args: Loose) =>
	Object.fromEntries(
		Object.entries(args).map(([name, value]) => [
			name,
			/date/i.test(name) &&
			typeof value === 'string' &&
			/T.*[+-]\d\d:\d\d$/.test(value)
				? new Date(value).toISOString()
				: value,
		]),
	);
const stop = (id: string, why: string): never => {
	throw new Error(`Jellyfin ${id}: ${why}. Nothing was changed.`);
};

const READS = {
	// The read of one item needs a user, and the key has none, so the item comes from the list.
	item: {
		method: 'GET',
		path: '/Items',
		query: ['ids', 'fields'],
		riskLevel: 'read',
		description: 'Reads the metadata of an item before it is changed.',
	},
	series: {
		method: 'GET',
		path: '/LiveTv/SeriesTimers/{timerId}',
		riskLevel: 'read',
		description: 'Reads the recording of a series before it is changed.',
	},
	defaults: {
		method: 'GET',
		path: '/LiveTv/Timers/Defaults',
		query: ['programId'],
		riskLevel: 'read',
		description: 'Reads what a new recording of a program starts with.',
	},
} as const satisfies Record<string, Route>;

/** Reads what a change has to send back. Without a proper answer there is no change. */
async function before(
	id: string,
	route: Route,
	target: Target,
	args: Loose,
	sure: (found: Loose) => boolean,
) {
	const found = await run(id, route, target, args, problem);
	if (!record(found) || !sure(found))
		throw new Error(
			`Jellyfin ${id}: the current values could not be read, so nothing was changed.`,
		);
	return found;
}

/** Reads one item, or stops. */
async function one(
	id: string,
	target: Target,
	itemId: Raw,
	fields: readonly string[],
) {
	const { Items } = await before(
		id,
		READS.item,
		target,
		{ ids: [itemId], fields: [...fields] },
		({ Items }) =>
			Array.isArray(Items) &&
			(Items.length === 0 ||
				(Items.length === 1 &&
					same(Items[0]?.Id, itemId) &&
					typeof Items[0].Name === 'string' &&
					Items[0].Name !== '')),
	);
	const [found] = Items as Loose[];
	return found ?? stop(id, 'there is no such item');
}

async function libraries(id: string, target: Target) {
	const found = await run(id, routes['libraries.list'], target, {}, problem);
	if (
		!Array.isArray(found) ||
		!found.every(
			(one) =>
				record(one) &&
				typeof one.Name === 'string' &&
				Array.isArray(one.Locations),
		)
	)
		return stop(id, 'the libraries could not be read');
	return found as { Name: string; Locations: Raw[] }[];
}
const named = (name: Raw) => {
	const wanted = String(name).trim().toLowerCase();
	return ({ Name }: { Name: string }) => Name.trim().toLowerCase() === wanted;
};

// The top of the tree: libraries, what people see of them, and what holds them.
const TOP = [
	'AggregateFolder',
	'BasePluginFolder',
	'CollectionFolder',
	'ManualPlaylistsFolder',
	'PlaylistsFolder',
	'UserRootFolder',
	'UserView',
];
const folder = (path: Raw) =>
	`${String(path).replaceAll('\\', '/').replace(/\/+$/, '')}/`;

/**
 * A key has no user, and without one the server checks nothing: it would delete a library or
 * write over all of it like a single film. So the item is looked up first.
 */
async function notLibrary(
	id: string,
	{ query: _, ...target }: Target,
	itemId: Raw,
) {
	const found = await one(id, target, itemId, ['CanDelete', 'Path']);
	const instead =
		id === 'items.delete'
			? '. libraries.delete removes a library and keeps its files'
			: '. Take the items in it one by one';
	const { Type, Path, CanDelete } = found;
	if (TOP.includes(String(Type)))
		stop(id, `this is a library or the folder of all libraries${instead}`);
	if (typeof Path === 'string' && Path !== '') {
		const here = folder(Path).toLowerCase();
		for (const { Locations } of await libraries(id, target))
			if (
				Locations.some((location) =>
					folder(location).toLowerCase().startsWith(here),
				)
			)
				stop(id, `this is the folder of a library${instead}`);
	}
	if (
		id === 'items.delete' &&
		(CanDelete !== true || typeof Path !== 'string' || Path === '')
	)
		stop(
			id,
			'the server does not let this item be deleted, for example because it is being recorded or has no files',
		);
}

/** The server takes a list of libraries that has no effect, and says done. */
function limits(
	id: string,
	stored: Loose,
	{ EnableAllFolders, EnabledFolders }: Loose,
) {
	if (
		EnabledFolders !== undefined &&
		(EnableAllFolders ?? stored.EnableAllFolders) !== false
	)
		stop(
			id,
			'EnabledFolders counts only when EnableAllFolders is false, and this user would go on seeing every library. Give EnableAllFolders false with it',
		);
	if (
		EnableAllFolders === false &&
		EnabledFolders === undefined &&
		!(Array.isArray(stored.EnabledFolders) && stored.EnabledFolders.length)
	)
		stop(
			id,
			'give EnabledFolders too, the libraries the user may see. An empty list shows them none',
		);
}

/** A new user sees every library, so limits are set at once. If that fails, nobody can sign in as them. */
async function addUser(target: Target, args: Loose) {
	const id = 'users.create';
	const { Name, Password, ...rights } = given(args);
	const wanted = Object.keys(rights).length > 0;
	if (wanted) limits(id, { EnableAllFolders: true }, rights);
	const user = await run(id, routes[id], target, { Name, Password }, problem);
	if (!wanted) return user;
	const { Id: userId, Policy } = Object(user);
	const partly = (error: Raw, what: string) => {
		// The kind of the error stays, as it says when to go on.
		if (error instanceof Error)
			error.message = `Jellyfin ${id}: the user was added${typeof userId === 'string' ? ` with the id ${userId}` : ''}, ${what} Do not add them again. ${error.message}`;
		return error;
	};
	const set = async (changes: Loose) => {
		if (
			typeof userId !== 'string' ||
			typeof Object(Policy).IsAdministrator !== 'boolean'
		)
			throw new Error('The new user could not be read.');
		const reply = await run(
			id,
			{ ...routes['users.setAccess'], empty: true },
			target,
			{ userId, ...Policy, ...changes },
			problem,
		);
		if (reply !== null) throw new Error('The answer is not known.');
	};
	try {
		await set(rights);
	} catch (error) {
		const locked = await set({ IsDisabled: true }).then(
			() => true,
			() => false,
		);
		throw partly(
			error,
			locked
				? 'but it is not certain that the rights were set, so they were disabled and cannot sign in. Set the rights again with users.setAccess, together with IsDisabled false.'
				: 'but it is not certain that the rights were set, and they could not be disabled either. They may see EVERY library now. Look with users.get, and set the rights with users.setAccess.',
		);
	}
	try {
		return await run(id, routes['users.get'], target, { userId }, problem);
	} catch (error) {
		throw partly(
			error,
			'and the server took the rights, but the user could not be read after that. Look with users.get.',
		);
	}
}

/** Taking off what is not on the list does nothing there, and the server says done. */
async function onList(
	id: string,
	target: Target,
	{ playlistId, userId, entryIds }: Loose,
) {
	const { Items } = await before(
		id,
		routes['playlists.listItems'],
		target,
		{ playlistId, userId },
		({ Items }) => Array.isArray(Items) && Items.every(record),
	);
	const there = (Items as Loose[]).map(({ PlaylistItemId }) =>
		plain(PlaylistItemId),
	);
	const wanted = (entryIds as Raw[]).map(plain);
	const missing = wanted.filter((entry) => !there.includes(entry));
	if (missing.length)
		stop(
			id,
			`not on the playlist, or not visible to this user: ${missing.join(', ')}. See playlists.listItems`,
		);
	return { playlistId, entryIds: wanted };
}

const HIDDEN = '<hidden>';
// A value in quotes, also in JSON inside a text, where backslashes stand before its quotes.
// It ends at a quote with as many of them as the first one, not at a quote inside it,
// or where the text is cut off. A backslash at its end is there more than once.
const QUOTED = String.raw`(?<b>\\*)(?<q>["'])[^]*?(?:(?<!\\)(?:(?:\k<b>){2}\\\\)*\k<b>\k<q>|(?<!\\)(?!\k<b>)(?=\\*\k<q>)|$)`;
const WORD = String.raw`(?:[^\s&"',;)}\]\\]|\\+(?!["'\\]))+`;
const NAMED = new RegExp(
	String.raw`((?:api[-_]?key|token|password|passwd|username|secret)(?:\\*["'])?\s*[=:]\s*)(?:${QUOTED}|${WORD})`,
	'gi',
);
const SHORT = new RegExp(String.raw`(\b(?:pw|user|pass)=)${WORD}`, 'gi');
/** Logs hold addresses with keys in them, and those of TV providers with logins. */
const masked = (text: string) =>
	text
		.replace(/([a-z][a-z\d+.-]{0,30}:\/\/)[^\s/@"']+@/gi, `$1${HIDDEN}@`)
		.replace(
			/\/(live|movie|series|timeshift)\/[^/\s"']+\/[^/\s"']+\//gi,
			`/$1/${HIDDEN}/${HIDDEN}/`,
		)
		.replace(NAMED, `$1$<b>$<q>${HIDDEN}$<b>$<q>`)
		.replace(SHORT, `$1${HIDDEN}`);

/** The server says done even when nobody listens, so the player is looked up first. */
async function listening(
	id: string,
	target: Target,
	{ sessionId, command }: Loose,
) {
	const found = await run(id, routes['sessions.list'], target, {}, problem);
	if (!Array.isArray(found)) return stop(id, 'the players could not be read');
	const player: Loose | undefined = found
		.filter(record)
		.find(({ Id }) => same(Id, sessionId));
	if (!player)
		return stop(id, 'there is no such player now. See sessions.list');
	if (player.SupportsRemoteControl !== true)
		return stop(
			id,
			'this player does not listen now. Take one where SupportsRemoteControl is true',
		);
	const wanted =
		id === 'sessions.sendMessage'
			? 'DisplayMessage'
			: id === 'sessions.sendCommand'
				? command
				: undefined;
	const { SupportedCommands: takes } = player;
	if (wanted !== undefined && !(Array.isArray(takes) && takes.includes(wanted)))
		stop(id, `this player does not take ${wanted}`);
}

/** The server says done when a task that runs is started, and does nothing. Stopping one that does not run is a fault there. */
async function task(
	id: 'tasks.start' | 'tasks.stop',
	target: Target,
	args: Loose,
) {
	const found = await run(id, routes['tasks.list'], target, {}, problem);
	const one: Loose | undefined = Array.isArray(found)
		? found.filter(record).find(({ Id }) => same(Id, args.taskId))
		: undefined;
	if (!one) return stop(id, 'there is no such task. See tasks.list');
	if (!['Idle', 'Running', 'Cancelling'].includes(String(one.State)))
		return stop(id, 'the state of this task could not be read');
	if (id === 'tasks.start' && one.Key === 'PluginUpdates')
		return stop(
			id,
			'this task installs new code on the server, so it is started in Jellyfin only',
		);
	if ((one.State === 'Running') === (id === 'tasks.start'))
		return { changed: false };
	if (one.State === 'Cancelling')
		return stop(id, 'this task is being stopped right now');
	const reply = await run(
		id,
		{ ...routes[id], empty: true },
		target,
		args,
		problem,
	);
	if (reply !== null)
		throw new Error(
			`Jellyfin ${id}: the server gave an answer that is not known. Check the outcome before retrying.`,
		);
	return { changed: true };
}

const REFRESH = {
	metadataRefreshMode: 'Default',
	imageRefreshMode: 'Default',
	replaceAllMetadata: 'false',
	replaceAllImages: 'false',
};
const REPLACE = {
	metadataRefreshMode: 'FullRefresh',
	imageRefreshMode: 'FullRefresh',
	replaceAllMetadata: 'true',
};
const PAGE = 100;

async function prepare(
	id: keyof typeof routes,
	target: Target,
	args: Loose,
): Promise<Loose> {
	switch (id) {
		case 'items.delete':
		case 'metadata.replace':
		case 'metadata.identify':
			await notLibrary(id, target, args.itemId);
			return args;
		case 'playlists.removeItems':
			return onList(id, target, args);
		case 'metadata.update':
		case 'metadata.setRatingAndTags': {
			const { itemId, Studios, ProviderIds, ...changes } = given(args);
			const found = await one(id, target, itemId, FIELDS);
			return {
				itemId,
				...pick(found, KEPT),
				...changes,
				...(Array.isArray(Studios) && {
					Studios: Studios.map((Name) => ({ Name })),
				}),
				...(record(ProviderIds) && {
					ProviderIds: Object.fromEntries(
						Object.entries({
							...Object(found.ProviderIds),
							...ProviderIds,
						}).filter(([, value]) => value),
					),
				}),
			};
		}
		case 'users.setAccess': {
			const { userId, ...changes } = given(args);
			const { Policy } = await before(
				id,
				routes['users.get'],
				target,
				{ userId },
				(user) =>
					record(user.Policy) &&
					typeof user.Policy.IsAdministrator === 'boolean',
			);
			limits(id, Object(Policy), changes);
			return { userId, ...Object(Policy), ...changes };
		}
		case 'liveTv.updateTimer':
		case 'liveTv.updateSeriesTimer': {
			const { timerId, ...changes } = given(args);
			const found = await before(
				id,
				id === 'liveTv.updateTimer' ? routes['liveTv.getTimer'] : READS.series,
				target,
				{ timerId },
				(timer) => same(timer.Id, timerId),
			);
			return { timerId, ...found, ...changes };
		}
		case 'liveTv.recordProgram':
		case 'liveTv.recordSeries': {
			const { ProgramId, ...changes } = given(args);
			const found = await before(
				id,
				READS.defaults,
				target,
				{ programId: ProgramId },
				(timer) => same(timer.ProgramId, ProgramId),
			);
			return { ...found, ...changes };
		}
		case 'metadata.searchMovies':
		case 'metadata.searchShows': {
			const { ItemId, IncludeDisabledProviders, ...SearchInfo } = args;
			return { ItemId, IncludeDisabledProviders, SearchInfo };
		}
		case 'libraries.create': {
			const { name, collectionType, paths, refreshLibrary, ...LibraryOptions } =
				args;
			if ((await libraries(id, target)).some(named(name)))
				stop(id, 'there is a library with this name already');
			return { name, collectionType, paths, refreshLibrary, LibraryOptions };
		}
		case 'libraries.removePath': {
			const library = (await libraries(id, target)).find(named(args.name));
			if (!library)
				return stop(
					id,
					'there is no library with this name. See libraries.list',
				);
			const path = library.Locations.find(
				(location) => folder(location) === folder(args.path),
			);
			return path === undefined
				? stop(
						id,
						'this folder is not in the library. See Locations of libraries.list',
					)
				: { ...args, name: library.Name, path };
		}
		case 'playlists.create':
			// The server shows it to everybody unless told otherwise.
			return { ...args, IsPublic: false };
		case 'subtitles.upload': {
			const { content, ...rest } = args;
			return {
				...rest,
				IsForced: args.IsForced === true,
				IsHearingImpaired: args.IsHearingImpaired === true,
				Data: Buffer.from(String(content)).toString('base64'),
			};
		}
	}
	const { query }: Route = routes[id];
	// Without a limit the server sends the whole library.
	return query?.includes('limit') && args.limit === undefined
		? { ...args, limit: PAGE }
		: args;
}

export async function send(
	resolved: string,
	id: keyof typeof routes,
	input: Loose,
) {
	const args = utc(input);
	const { baseUrl, key } = JSON.parse(resolved);
	const target: Target = {
		base: server(baseUrl),
		headers: {
			Authorization: `MediaBrowser Token="${encodeURIComponent(key)}"`,
		},
		secrets: [key],
		...(id === 'metadata.refresh' && { query: REFRESH }),
		...(id === 'metadata.replace' && { query: REPLACE }),
	};
	const reply = await inTurn(target.base, id, routes[id], args, async () => {
		if (id === 'tasks.start' || id === 'tasks.stop')
			return task(id, target, args);
		if (/^sessions\.(play|control|send)/.test(id))
			await listening(id, target, args);
		if (id === 'users.create') return addUser(target, args);
		return run(
			id,
			routes[id],
			target,
			await prepare(id, target, args),
			problem,
		);
	});
	if (id === 'server.getLog' && typeof reply === 'string') return masked(reply);
	return id === 'devices.list' ? withoutTokens(reply) : reply;
}

/** The list of devices carries the token each one signed in with. */
// The reply is checked by the schema of its operation, after this.
function withoutTokens(reply: Raw) {
	if (!record(reply) || !Array.isArray(reply.Items)) return reply;
	return {
		...reply,
		Items: reply.Items.map((item) => {
			if (!record(item)) return item;
			const { AccessToken: _, ...rest } = item;
			return rest;
		}),
	};
}
