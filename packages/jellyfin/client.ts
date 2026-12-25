import { routes } from './endpoints/routes';
import type { Problem, Route, Target } from './transport';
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
type Loose = Record<string, unknown>;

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
function problem(status: number, body: unknown): Problem {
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
] as const;

/** The server takes an id with or without dashes, and answers without. */
const same = (a: unknown, b: unknown) =>
	String(a).replaceAll('-', '').toLowerCase() ===
	String(b).replaceAll('-', '').toLowerCase();
const record = (value: unknown): value is Loose =>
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

/** The server says done even when nobody listens, so the player is looked up first. */
async function listening(
	id: string,
	target: Target,
	{ sessionId, command }: Loose,
) {
	const found = await run(id, routes['sessions.list'], target, {}, problem);
	const stop = (why: string): never => {
		throw new Error(`Jellyfin ${id}: ${why}. Nothing was changed.`);
	};
	if (!Array.isArray(found)) return stop('the players could not be read');
	const player: Loose | undefined = found
		.filter(record)
		.find(({ Id }) => same(Id, sessionId));
	if (!player) return stop('there is no such player now. See sessions.list');
	if (player.SupportsRemoteControl !== true)
		return stop(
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
		stop(`this player does not take ${wanted}`);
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
	if (typeof one?.State !== 'string')
		throw new Error(
			`Jellyfin ${id}: there is no such task. See tasks.list. Nothing was changed.`,
		);
	if ((one.State === 'Running') === (id === 'tasks.start'))
		return { changed: false };
	if (one.State === 'Cancelling')
		throw new Error(
			`Jellyfin ${id}: this task is being stopped right now. Nothing was changed.`,
		);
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
		case 'metadata.update': {
			const { itemId, Studios, ProviderIds, ...changes } = given(args);
			const { Items } = await before(
				id,
				READS.item,
				target,
				{ ids: [itemId], fields: [...FIELDS] },
				({ Items }) =>
					Array.isArray(Items) &&
					Items.length === 1 &&
					same(Items[0]?.Id, itemId) &&
					typeof Items[0].Name === 'string' &&
					Items[0].Name !== '',
			);
			const [found] = Items as Loose[];
			if (!found) throw new Error(`Jellyfin ${id}: there is no such item.`);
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
			return { name, collectionType, paths, refreshLibrary, LibraryOptions };
		}
		case 'playlists.create':
			return { ...args, IsPublic: args.IsPublic === true };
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
	args: Loose,
) {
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
		return run(
			id,
			routes[id],
			target,
			await prepare(id, target, args),
			problem,
		);
	});
	return id === 'devices.list' ? withoutTokens(reply) : reply;
}

/** The list of devices carries the token each one signed in with. */
// The reply is checked by the schema of its operation, after this.
function withoutTokens(reply: unknown) {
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
