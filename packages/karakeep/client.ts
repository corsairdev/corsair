import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import type { Problem, Route } from './transport';
import { run } from './transport';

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
			.replace(/\/+$/, '')
			.replace(
				/\/(api(\/v1)?|signin|signup|(dashboard|settings|reader|admin)(\/.*)?)$/,
				'',
			)
	);
}

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

const LIMITED = 'the API key was made without access to this';
// What the server says in words, and what it means here.
const SAYS: readonly [says: RegExp, meaning: string][] = [
	[/^API key is missing required scope/, LIMITED],
	[/^Unsupported asset type/, 'this file type is not accepted here'],
	[/^Asset is too big/, 'the file is larger than this server allows'],
	[/quota|storage limit/i, 'the plan or the limit of this account is used up'],
	[/^Tag name already exists/, 'there is a tag with this name already'],
	[
		/^Attempting to set/,
		'some of these fields belong to another kind of bookmark',
	],
	[
		/^You can't (attach|detach)/,
		'this kind of file cannot be added, replaced or deleted here',
	],
	[/^No inference client/, 'the server has no AI provider set up'],
	[/embedding|semantic|vector/i, 'this server has no search by meaning set up'],
	[/^Nothing to summarize/, 'there is no text to summarize yet'],
	[
		/^Smart lists cannot be (added|removed)/,
		'a smart list finds its bookmarks by itself, so none can be added or removed',
	],
	[/^Manual lists cannot have/, 'only a smart list can have a search'],
	[/already not in list/, 'the bookmark is not on this list'],
	[
		/own parent|ancestor|descendant|cycle/i,
		'the list would end up under itself',
	],
	[/^Maximum number of RSS feeds/, 'this server allows no more feeds'],
	[
		/content changed after/,
		'the text changed since, so start again without cursor',
	],
	[/^The cursor/, 'the cursor does not fit this bookmark or format'],
	[/read-only|read only/i, 'the server only allows reading at the moment'],
];
// What the check of the input says, for rules that a field name does not explain.
const RULES: readonly [says: string, meaning: string][] = [
	[
		'unqualified terms',
		'the search of a smart list takes only qualifiers such as #recipes or is:fav, no plain words',
	],
	['Smart search query is not valid', 'the search was not understood'],
];

// The text comes from a failed reply, and the JSON in it can be anything.
function parsed(text: unknown): unknown {
	try {
		return JSON.parse(String(text));
	} catch {
		return undefined;
	}
}

// The body of a failed reply can be anything: plain text, or a list of what is wrong inside of text.
function problem(_status: number, body: unknown): Problem {
	const { message, error } = Object(body);
	const details = String(Object(error).message ?? '');
	const issues = parsed(details);
	const said = [body, message, error].find(
		(value) => typeof value === 'string',
	);
	return {
		text:
			SAYS.find(([says]) => says.test(said ?? ''))?.[1] ??
			RULES.find(([says]) => details.includes(says))?.[1],
		fields: (Array.isArray(issues) ? issues : [])
			.map((issue) => Object(issue).path)
			.map((path) => (Array.isArray(path) ? path.join('.') : undefined))
			.filter(Boolean),
	};
}

type Id = keyof typeof routes;
// Each reply has its own shape. What reads one here checks it first.
type Ask = (name: Id, args: Loose) => Promise<unknown>;

export async function send(resolved: string, id: Id, args: Loose) {
	const { baseUrl, key } = JSON.parse(resolved);
	const target = {
		base: `${server(baseUrl)}/api/v1`,
		headers: { Authorization: `Bearer ${key}` },
		secrets: [key],
	};
	const ask: Ask = (name, given) => {
		const route: Route = routes[name];
		return run(name, route, target, given, problem);
	};
	if (id === 'feeds.create' || id === 'feeds.update') refuseHidden(args.url);
	const ready = prepare(id, args);
	await check(id, ready, ask);
	if (id === 'user.checkKey') return checkKey(ask);
	const reply = await ask(id, ready);
	return id.startsWith('feeds.') ? feeds(reply) : reply;
}

/** No route is open to every key. A key the server knows is told which area it lacks, a wrong one is a 401. */
async function checkKey(ask: Ask) {
	try {
		const user = await ask('user.checkKey', {});
		if (!user || typeof user !== 'object' || !('id' in user))
			throw new Error(
				'The server answered without a user, so it is not known whether it takes the key.',
			);
		return { ...user, accepted: true };
	} catch (error) {
		if (
			error instanceof ApiError &&
			error.status === 403 &&
			error.message.includes(LIMITED)
		)
			return { accepted: true };
		throw error;
	}
}

/** Reads what decides whether a change could show a bookmark to anyone, or delete a file of another one. */
async function check(id: Id, args: Loose, ask: Ask) {
	switch (id) {
		case 'lists.addBookmark': {
			const list = Object(await ask('lists.get', { listId: args.listId }));
			// For a list of someone else the server always says that it is not public.
			if (list.public !== false || list.userRole !== 'owner')
				throw new Error(
					'This list is public or belongs to someone else, so nothing was added. Use lists.addBookmarkToPublicList if anyone may see the bookmark.',
				);
			return unnamed(ask, 'list', [list.name], 'is:inlist');
		}
		case 'lists.update': {
			if (args.name === undefined) return;
			const list = Object(await ask('lists.get', { listId: args.listId }));
			return unnamed(ask, 'list', [list.name, args.name]);
		}
		case 'tags.rename':
		case 'tags.delete': {
			const tag = Object(await ask('tags.get', { tagId: args.tagId }));
			return id === 'tags.rename'
				? unnamed(ask, 'tag', [tag.name, args.name])
				: unnamed(ask, 'tag', [tag.name], 'is:tagged');
		}
		case 'feeds.update':
		case 'feeds.delete': {
			if (id === 'feeds.update' && args.name === undefined) return;
			const feed = Object(await ask('feeds.get', { feedId: args.feedId }));
			return unnamed(
				ask,
				'feed',
				id === 'feeds.update' ? [feed.name, args.name] : [feed.name],
			);
		}
		case 'bookmarks.replaceFile': {
			// The server deletes the old file without looking whose it is.
			const { bookmarkId, oldAssetId, assetId } = args;
			// Seen on a real server: with the same file twice, the file is gone.
			if (oldAssetId === assetId)
				throw new Error('Both are the same file, so nothing was replaced.');
			const { assets } = Object(await ask('bookmarks.get', { bookmarkId }));
			if (
				!(
					Array.isArray(assets) &&
					assets.some((file) => file?.id === oldAssetId)
				)
			)
				throw new Error(
					'This file does not belong to the bookmark, so nothing was replaced. bookmarks.get lists its files under assets.',
				);
		}
	}
}

const PARTS = {
	tag: /(?:#|tag:)(?:"([^"]+)"|([^ )(]+))/g,
	list: /list:(?:"([^"]+)"|([^ )(]+))/g,
	feed: /feed:(?:"([^"]+)"|([^ )(]+))/g,
};
// The server compares tags without regard to capitals. The others are treated alike, to be safe.
const low = (name: unknown) => String(name).trim().toLowerCase();
const named = (search: string, kind: keyof typeof PARTS) =>
	[...search.matchAll(PARTS[kind])].map(([, quoted, word]) =>
		low(quoted ?? word),
	);

/** A smart list finds tags, lists and feeds by name. Stops when that decides what a public list shows. */
async function unnamed(
	ask: Ask,
	kind: keyof typeof PARTS,
	// Names from replies that have passed no schema yet; checked to be texts below.
	names: unknown[],
	also?: string,
) {
	const { lists } = Object(await ask('lists.list', {}));
	if (
		!Array.isArray(lists) ||
		!lists.every((list) => typeof list?.public === 'boolean') ||
		!names.every((name) => typeof name === 'string' && name)
	)
		throw new Error(
			'Karakeep did not say which lists are public, so nothing was changed.',
		);
	const wanted = names.map(low);
	for (const { id, query } of lists.filter((list) => list.public)) {
		// The search of a list can name other smart lists, and those have searches too.
		const seen = new Set<string>();
		const open = [String(query ?? '')];
		for (let search = open.pop(); search !== undefined; search = open.pop()) {
			if (
				named(search, kind).some((name) => wanted.includes(name)) ||
				(also && search.includes(also))
			)
				throw new Error(
					`The search of the public list ${id} depends on this, so other bookmarks could become public. Nothing was changed. Change that search with lists.setSearch, or make the list private with lists.setPublic.`,
				);
			for (const name of named(search, 'list')) {
				if (seen.has(name)) continue;
				seen.add(name);
				open.push(
					...lists
						.filter((list) => low(list.name) === name && list.query)
						.map((list) => String(list.query)),
				);
			}
		}
	}
}

const MARK = '[set]';
/** The key of a private feed sits in its login or its query. */
// Replies have passed no schema yet, so anything can come in.
function feedAddress(raw: unknown) {
	if (typeof raw !== 'string') return raw;
	const [, scheme, login, rest, query] =
		/^([a-z][a-z0-9+.-]*:\/\/)([^/\\?#]*@)?([^?#]*)(.*)$/is.exec(raw) ?? [];
	if (!scheme) return MARK;
	return scheme + (login ? `${MARK}@` : '') + rest + (query ? `?${MARK}` : '');
}
// Arguments are looked up by name here. The input schema has checked that it is a text, or left out.
function refuseHidden(url: unknown) {
	if (/\[set\]|%5bset%5d/i.test(String(url)))
		throw new Error(
			`${MARK} stands for a value this plugin does not show. Give the whole address, or leave it out.`,
		);
}
// A reply is checked by the schema of its operation, after this.
function feeds(reply: unknown): unknown {
	if (!reply || typeof reply !== 'object') return reply;
	const { feeds: list, url } = reply as Loose;
	if (Array.isArray(list)) return { ...reply, feeds: list.map(feeds) };
	return url === undefined ? reply : { ...reply, url: feedAddress(url) };
}

// Lists that the input schema has checked, or nothing.
const each = (list: unknown, name: string) =>
	Array.isArray(list) ? list.map((value) => ({ [name]: value })) : [];
/** The server drops a # in front when it adds a tag, but not when it looks one up. */
// Arguments are looked up by name here. The input schema has checked them, and a list can be left out.
const plain = (names: unknown) =>
	(Array.isArray(names) ? names : []).map((name) =>
		String(name)
			.trim()
			.replace(/^[#\s]+/, ''),
	);

function prepare(id: string, args: Loose): Loose {
	switch (id) {
		case 'bookmarks.saveLink':
			return { ...args, type: 'link' };
		case 'bookmarks.saveText':
			return { ...args, type: 'text' };
		case 'bookmarks.saveFile':
			return { ...args, type: 'asset' };
		case 'bookmarks.addTags':
		case 'bookmarks.removeTags': {
			const { tagNames, tagIds, ...rest } = args;
			return {
				...rest,
				tags: [...each(plain(tagNames), 'tagName'), ...each(tagIds, 'tagId')],
			};
		}
		case 'tags.rename':
			return { ...args, name: plain([args.name])[0] };
		case 'bookmarks.attachFile': {
			const { assetId, ...rest } = args;
			return { ...rest, id: assetId };
		}
		case 'bookmarks.replaceFile': {
			const { bookmarkId, assetId, newAssetId } = args;
			return { bookmarkId, oldAssetId: assetId, assetId: newAssetId };
		}
		case 'lists.create':
			return { ...args, type: args.query === undefined ? 'manual' : 'smart' };
		case 'feeds.enable':
			return { ...args, enabled: true };
		case 'highlights.create':
			// The server wants this named, also when there is none.
			return { ...args, note: args.note ?? null };
	}
	return args;
}
