import { routes } from './endpoints/routes';
import type { Problem, Raw, Route, Target } from './transport';
import { before, notSent, run } from './transport';

type Id = keyof typeof routes;

const KEY =
	'your role, the scope of the API key or the plan does not allow this';
const TAKEN = 'this name is taken';
const UNREADABLE = 'the page could not be turned into HTML';
/** What a status means for one operation, where the API reference says more than its name. */
const MEANS: Partial<Record<Id, Record<number, string>>> = {
	'workspaces.create': {
		409: TAKEN,
		422: 'the plan has no workspace left',
	},
	'workspaces.rename': { 409: TAKEN },
	'teamMembers.invite': {
		403: 'only the owner and managers can invite, up to the number of members in the plan',
	},
	'teamMembers.update': {
		403: 'only the owner and managers can do this, and the role of the owner cannot change',
		404: 'there is no such workspace, or one of these people is not a member',
	},
	'teamMembers.remove': {
		400: 'every address has to be a member, and the owner cannot be removed',
	},
	'pages.publish': {
		403: `${KEY}, or the plan has no published page left`,
	},
	'pages.changeUrl': {
		403: `the page is not published or has a running experiment, or ${KEY}`,
	},
	'pages.unpublish': { 400: 'the page is not published' },
	'pages.setGroup': {
		400: 'the page is in this group already, or a value was not accepted',
	},
	'pages.create': {
		403: `${KEY}. Trial accounts and viewers cannot use this`,
	},
	'pages.getContent': {
		400: 'an AMP page has no such content',
		403: `${KEY}. Trial accounts and viewers cannot use this`,
	},
	'pages.updateContent': {
		400: 'the structure was not accepted, a variation is not on this page, or it is an AMP page or one in an old format',
	},
	'pages.preview': { 422: UNREADABLE },
	'pages.previewContent': {
		400: 'the structure was not accepted, a variation is not on this page, or it is an AMP page or one in an old format',
		413: 'the content is over 5 MB',
		422: UNREADABLE,
	},
	'pages.delete': {
		403: `an experiment on this page is running, or ${KEY}`,
	},
	'groups.create': { 409: TAKEN, 413: 'the name is too long' },
	'groups.rename': { 409: TAKEN, 413: 'the name is too long' },
	'groups.delete': { 400: 'the group still has pages' },
	'collections.publishPage': {
		400: 'the page is live already, or its values were not accepted',
		403: 'the plan has no published collection page left',
	},
	'collections.unpublishPage': { 409: 'the page is not live' },
	'images.upload': {
		400: 'the file is too large, or not an image Instapage takes',
		403: `nothing can be uploaded to this folder, or ${KEY}`,
	},
};
const ANY: Record<number, string> = {
	401: 'the API key was not accepted. It can be wrong, expired or revoked',
	403: KEY,
	429: 'the calls of this minute or of this day are used up. Instapage counts a minute for each IP address too, so calls of other people can use it up',
};

// The body of a refusal can be anything.
function problem(status: number, body: Raw, id: string): Problem {
	const { title, errors } = Object(body);
	return {
		text: MEANS[id as Id]?.[status] ?? ANY[status],
		code: title,
		// Errors about a page name the field: Property "id" must be an int.
		fields: (Array.isArray(errors) ? errors : []).map(
			(line) => /^Property "(\w+)"/.exec(String(line))?.[1],
		),
	};
}

/** How the lead emails look. Instapage takes these without an error while a page has no branded email, and ignores them. */
const LOOKS = ['fromName', 'replyTo', 'subject', 'customHtml', 'logo'];

type Args = Record<string, Raw>;
const read = async (
	id: 'pages.get' | 'pages.search' | 'leadNotifications.get',
	account: Target,
	args: Args,
) => Object(await run(id, routes[id], account, args, problem));

/** An answer that doesn't show what is asked must not pass for a safe one. */
const unread = (what: string) =>
	notSent(`The answer about ${what} could not be read. Nothing was changed.`);

/** The page as it is now. */
async function present(account: Target, args: Args) {
	const { data } = await read('pages.get', account, args);
	const { id, publishStatus, isScheduled } = Object(data);
	if (
		String(id) !== String(args.pageId) ||
		typeof publishStatus !== 'string' ||
		typeof isScheduled !== 'boolean'
	)
		throw unread('this page');
	return { publishStatus, isScheduled };
}

/** In Instapage, publishing at an address in use takes the page that has it offline. */
async function freeAddress(account: Target, { pageId, targetUrl }: Args) {
	if (targetUrl === undefined) return;
	const plain = (address: Raw) =>
		String(address)
			.toLowerCase()
			.replace(/^https?:\/\//, '')
			.replace(/\/+$/, '');
	for (let page = 1; page; ) {
		const { data, meta } = await read('pages.search', account, {
			url: targetUrl,
			page,
		});
		if (
			!Array.isArray(data) ||
			data.some((one) => {
				const { id, url } = Object(one);
				// Another page without an address could be the one that is live there.
				return (
					id === undefined ||
					(typeof url !== 'string' && String(id) !== String(pageId))
				);
			})
		)
			throw unread('other pages at this address');
		if (
			data.some(
				(one) =>
					plain(Object(one).url) === plain(targetUrl) &&
					String(Object(one).id) !== String(pageId),
			)
		)
			throw notSent(
				'Another page is live at this address and could go offline. pages.search with this url shows it. Unpublish it first, or take another address. Nothing was changed.',
			);
		const next = Number(Object(Object(meta).pagination).nextPage);
		page = next > page ? next : 0;
	}
}

/** What is looked up before a change. Each one stops the change with an error. */
const CHECKS: Partial<
	Record<Id, (account: Target, args: Args) => Promise<void>>
> = {
	async 'pages.publish'(account, args) {
		const { publishStatus } = await present(account, args);
		// published and publishedHasChanges are both live.
		if (publishStatus.startsWith('published'))
			throw notSent(
				'This page is live already. pages.changeUrl brings its newest version live: give it the present address, which is url in pages.get. Nothing was changed.',
			);
		await freeAddress(account, args);
	},
	'pages.changeUrl': freeAddress,
	async 'pages.updateContent'(account, args) {
		if ((await present(account, args)).isScheduled)
			throw notSent(
				'A publishing of this page is planned, and it could bring this version live. Save it after that, or cancel the plan in Instapage first. Nothing was changed.',
			);
	},
	async 'leadNotifications.update'(account, args) {
		if (
			args.isBranded !== undefined ||
			LOOKS.every((name) => args[name] === undefined)
		)
			return;
		const { data } = await read('leadNotifications.get', account, args);
		if (Object(Object(data).setup).isBranded !== true)
			throw notSent(
				'This page sends the standard email of Instapage, which ignores these values. Give isBranded true with fromName, replyTo and subject. Nothing was changed.',
			);
	},
};

/** The team calls take a bare list where the operation has a name for it. */
function prepare(id: Id, args: Args) {
	const { members, emails, ...rest } = args;
	if (id === 'teamMembers.invite' || id === 'teamMembers.update')
		return { ...rest, body: members };
	if (id === 'teamMembers.remove')
		return {
			...rest,
			// The input schema holds a list of addresses here.
			body: (emails as string[]).map((email) => ({ email })),
		};
	// WordPress and Drupal have no address here. Instapage asks for null then.
	if (id === 'pages.publish') return { targetUrl: null, ...args };
	return args;
}

export async function send(resolved: string, id: Id, args: Args) {
	const { key } = JSON.parse(resolved);
	const route: Route = routes[id];
	const account = {
		base: 'https://api.instapage.com/v1',
		headers: { Authorization: `Bearer ${key}` },
		secrets: [key],
	};
	await before(async () => CHECKS[id]?.(account, args));
	const reply = await run(id, route, account, prepare(id, args), problem);
	// A preview is HTML. In its place Instapage can send a refusal as JSON with a good status.
	if (route.reply === 'text' && /^\s*[[{]/.test(String(reply)))
		throw new Error(`Instapage ${id}: the answer reports an error.`);
	if (route.reply === 'text' && !String(reply).trim())
		throw new Error(`Instapage ${id}: the preview is empty.`);
	return reply;
}
