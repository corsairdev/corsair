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

// What the server says in words, and what it means here.
const SAYS: readonly [says: RegExp, meaning: string][] = [
	[/missing required scope/, 'the API key was made without access to this'],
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

export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Loose,
) {
	const { baseUrl, key } = JSON.parse(resolved);
	const target = {
		base: `${server(baseUrl)}/api/v1`,
		headers: { Authorization: `Bearer ${key}` },
		secrets: [key],
	};
	const call = (name: keyof typeof routes, sent: Loose) => {
		const route: Route = routes[name];
		return run(id, route, target, sent, problem);
	};
	if (id === 'lists.addBookmark') {
		const list = Object(await call('lists.get', { listId: args.listId }));
		// For a list of someone else the server always says that it is not public.
		if (list.public !== false || list.userRole !== 'owner')
			throw new Error(
				'This list is public or belongs to someone else, so nothing was added. Use lists.addBookmarkToPublicList if anyone may see the bookmark.',
			);
	}
	return call(id, prepare(id, args));
}

// Lists that the input schema has checked, or nothing.
const each = (list: unknown, name: string) =>
	Array.isArray(list) ? list.map((value) => ({ [name]: value })) : [];
/** The server drops a # in front when it adds a tag, but not when it looks one up. */
const plain = (names: unknown) =>
	Array.isArray(names)
		? names.map((name) =>
				String(name)
					.trim()
					.replace(/^#+\s*/, ''),
			)
		: names;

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
		case 'highlights.create':
			// The server wants this named, also when there is none.
			return { ...args, note: args.note ?? null };
	}
	return args;
}
