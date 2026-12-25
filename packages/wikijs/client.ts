import { routes } from './endpoints/routes';
import type { Problem, Route } from './transport';
import { run } from './transport';

/** Accepts the address as people copy it, and returns it without the page they were on. */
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
	// Wiki.js always sits at the root of its host, so the rest is the page they were on.
	return url.origin;
}

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

// What the server says in words, and what it means here.
const SAYS: readonly [says: RegExp, meaning: string][] = [
	[
		/does not have the \w+:\w+ scope/,
		'the access token was made without the scope for this',
	],
	[
		/^Token (is|has)|token.*(expired|revoked)/i,
		'the access token is wrong, expired or was deleted',
	],
	[/API is (disabled|not enabled)/i, 'the API of this wiki is switched off'],
	[
		/locked and cannot be edited/,
		'the page is locked, so unlock it with pages.unlock first',
	],
	[/password protected/, 'the page has a password'],
	[/page already exists/, 'there is a page at this path already'],
	[/already uses this alias/, 'another page has this alias'],
	[/subfolders/, 'a folder cannot go into itself'],
	[
		/already exists (here|there)|path name already exists|already named this/,
		'something with this name is there already',
	],
	[
		/changed since it was opened/,
		'the image was changed since, so look at it again',
	],
	[
		/at this point|can only be made smaller/,
		'the area or size does not fit the image',
	],
	[
		/changed by somebody else since it was opened/,
		'the term was changed since, so look at it again',
	],
	[/already used by the term/, 'another term has this name or alias'],
	[
		/related term does not exist/,
		'a related term was not found in this language',
	],
	[
		/recycle bin since/,
		'the page was restored or deleted again since, so look at pages.listDeleted again',
	],
	[/not in the recycle bin/, 'this page is not deleted'],
	[/must keep a file extension/, 'the name needs its ending, such as .png'],
	[
		/is a page extension/,
		'files with this ending are kept for pages on this site',
	],
	[
		/saved as \.png/,
		'an image can only be saved as png, jpg, jpeg, webp or gif',
	],
	[/not a valid SVG/, 'this is not an SVG file the wiki accepts'],
	[/editor is not enabled/, 'this editor is switched off on the site'],
	[/cannot be empty/, 'the text is empty'],
	[/no changes to save/i, 'there is nothing to change'],
	[
		/posting too quickly|submitting (suggestions )?too quickly/,
		'the site wants a pause before the next one',
	],
	[/turned off for this/, 'this is switched off for the page or the site'],
	[
		/does not accept edit suggestions/,
		'the page takes no edit suggestions from you',
	],
	[/changes too much/, 'the suggestion differs too much from the page'],
	[/no glossary/, 'the site has no glossary'],
	[/locale is not active/, 'the site does not have this language'],
	[/already has that status/, 'the idea is in this state already'],
	[
		/has no discussion/,
		'comments are off here, so change the state without one',
	],
	[
		/only be voted for|thumbs rating|star rating/,
		'the site uses another scale for ratings',
	],
	[/no longer taking votes|is settled/, 'the idea is closed'],
	[/does not show what links/, 'the list of links is switched off on the site'],
	[/built-in comments/, 'the site keeps its comments elsewhere'],
	[
		/Only a moderator/,
		'deleting the replies too needs the right to manage comments',
	],
	[/flagged as spam/, 'the comment was taken for spam and not posted'],
	[
		/Extension|Puppeteer|Sharp/i,
		'the wiki server lacks the extension for this',
	],
];

// The body of a failed reply can be anything.
function problem(_status: number, body: unknown): Problem {
	const { message } = Object(body);
	const said = String(typeof message === 'string' ? message : '');
	return {
		text: SAYS.find(([says]) => says.test(said))?.[1],
		// "body/title must NOT have fewer than 1 characters"
		fields: [
			/^(?:body|querystring|params)\/([\w/]+) must/
				.exec(said)?.[1]
				?.replaceAll('/', '.'),
		],
	};
}

/** Tells that a page has a password without giving it. */
// The reply has passed no schema yet, and some hold no page at all.
function safe(page: unknown) {
	const { password, ...rest } = Object(page);
	return password === undefined
		? page
		: { ...rest, hasPassword: Boolean(password) };
}

export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Loose,
) {
	const { baseUrl, key } = JSON.parse(resolved);
	const target = {
		base: `${server(baseUrl)}/_api`,
		headers: { Authorization: `Bearer ${key}` },
		secrets: [key],
	};
	const call = (name: keyof typeof routes, sent: Loose) => {
		const route: Route = routes[name];
		return run(name, route, target, sent, problem);
	};
	if (id === 'pages.updateDraft') {
		const page = await call('pages.get', {
			siteId: args.siteId,
			pageId: args.pageId,
		});
		if (Object(page).publishState !== 'draft')
			throw new Error(
				'This page is not a draft, so nothing was changed. Use pages.update if its readers may see the change.',
			);
	}
	// For a folder id that does not exist, the server would list the top level.
	if (id === 'folders.listContents' && args.parentId !== undefined)
		await call('folders.get', { siteId: args.siteId, folderId: args.parentId });
	const reply = await call(id, prepare(id, args));
	if (id === 'pages.get') return safe(reply);
	if (id === 'pages.getVersion') {
		const version = Object(reply);
		return { ...version, meta: safe(version.meta) };
	}
	const { page } = Object(reply);
	if (!page) return reply;
	const saved = {
		...Object(reply),
		page: safe(page),
		// Wiki.js takes no condition with a change, so this can only be told.
		...(id === 'pages.updateDraft' &&
			page.publishState !== 'draft' && {
				warning:
					'This page was published at the same moment, so its readers can see the change. pages.listVersions has the version before.',
			}),
	};
	if (args.content === undefined && id !== 'pages.restore') return saved;
	if (args.html !== undefined) return { ...saved, rendering: 'given' };
	// Without this, readers would keep the HTML of the text before. The text is saved already, so a refusal here is told and not thrown.
	const rendering = await call('pages.render', {
		siteId: args.siteId,
		pageId: page.id,
	}).then(
		(answer) => (Object(answer).ok === true ? 'queued' : 'failed'),
		() => 'failed',
	);
	return { ...saved, rendering };
}

function prepare(id: string, args: Loose): Loose {
	const { html, ...rest } = args;
	const page = html === undefined ? rest : { ...rest, render: html };
	switch (id) {
		case 'pages.create':
			return { editor: 'markdown', ...page, publishState: 'draft' };
		case 'pages.update':
		case 'pages.updateDraft':
		case 'approvals.approve':
			return page;
		case 'pages.publish': {
			const { publishStartDate, publishEndDate } = args;
			if (!publishStartDate && !publishEndDate)
				return { ...args, publishState: 'published' };
			// Both are always sent, so no date from before stays.
			return {
				...args,
				publishState: 'scheduled',
				publishStartDate: publishStartDate ?? null,
				publishEndDate: publishEndDate ?? null,
			};
		}
		case 'pages.unpublish':
			return { ...args, publishState: 'draft' };
		case 'pages.lock':
		case 'pages.unlock':
			return { ...args, isEditLocked: id === 'pages.lock' };
		case 'files.upload': {
			const { file, ...where } = args;
			return { ...where, body: file };
		}
	}
	return args;
}
