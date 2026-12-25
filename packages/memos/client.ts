import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { hidden, refuseHidden } from './address';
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
				/\/(api|auth|home|explore|(setting|settings|memos|u|spaces|inbox|attachments|archived)(\/.*)?)$/,
				'',
			)
	);
}

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

// What the server says in words, and what it means here.
const SAYS: readonly [says: RegExp, meaning: string][] = [
	[/^SPACE visibility requires a space/, 'SPACE needs a space'],
	[
		/^(moving|unassigning) a memo with SPACE/,
		'a memo for its space needs another visibility to leave it',
	],
	[
		/^revoke active shares/,
		'the memo has share links, which have to be deleted first',
	],
	[
		/^SPACE audience memos cannot be shared/,
		'a memo for its space cannot have a share link',
	],
	[
		/^only active memos can be shared/,
		'an archived memo cannot have a share link',
	],
	[/^expire_time must be/, 'the end of the link has to be in the future'],
	[/archived memo$/, 'the memo is archived, so nobody can comment on it'],
	[/already bound to another memo/, 'the file belongs to another memo already'],
	[
		/referenced by memo content|managed attachment reference|managed image/,
		'the text of the memo shows one of the files, which has to stay with it',
	],
	[
		/must be deleted together/,
		'the parts of a live photo can only be deleted together',
	],
	[/^filename contains/, 'the file name was not accepted'],
	[
		/must retain an active administrator/,
		'a space keeps at least one administrator',
	],
	[
		/^space membership or invitation already exists/,
		'the person is in the space already, or invited',
	],
	[/active users can be invited/, 'the account of this person is switched off'],
	[/^names must list each/, 'the list has to hold each of your views once'],
	[
		/^invalid (filter|order_by)|filter/i,
		'the filter or the order was not understood',
	],
	[/^invalid page token/, 'the page token was not accepted'],
	[
		/reserved or private IP|hostname could not be resolved/,
		'the server refuses this address, because it is private or does not exist',
	],
	[
		/not enough|quota|limit of your|usage limit/i,
		'a limit of this account is used up',
	],
	[
		/must not exceed|too long|exceeds the/i,
		'it is longer or larger than this server allows',
	],
	[/^invalid \S+ (name|id)/, 'the name was not accepted'],
];

// The body of a failed reply can be anything.
function problem(_status: number, body: unknown): Problem {
	const { message } = Object(body);
	return {
		text:
			typeof message === 'string'
				? SAYS.find(([says]) => says.test(message))?.[1]
				: undefined,
	};
}

export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Loose,
) {
	const { baseUrl, key } = JSON.parse(resolved);
	const target = {
		base: server(baseUrl),
		headers: { Authorization: `Bearer ${key}` },
		secrets: [key],
	};
	const call = (
		name: keyof typeof routes,
		sent: Loose,
		as: keyof typeof routes = name,
	) => {
		const route: Route = routes[name];
		const mask = MASKED.has(name) ? changed(route, sent) : undefined;
		return run(
			as,
			mask ? { ...route, query: ['updateMask'] } : route,
			target,
			{ ...sent, updateMask: mask },
			problem,
		);
	};
	const quiet = id === 'memos.create' || id === 'memos.update';
	if (quiet && MENTION.test(String(args.content ?? '')))
		throw new Error(
			`This text mentions someone with @, and Memos would tell them, so nothing was sent. Use ${id === 'memos.create' ? 'memos.createWithMention' : 'memos.updatePublic'} if they should be told, or write the name without @.`,
		);
	const guarded = id === 'memos.update' || id === 'attachments.upload';
	if (guarded && args.memo !== undefined) {
		const memo = Object(await call('memos.get', { memo: args.memo }));
		if (!OWN.has(memo.visibility))
			throw new Error(
				`This memo is public, so nothing was changed. Use ${id === 'memos.update' ? 'memos.updatePublic' : 'memos.setAttachments with the file and the ones it has'} if anyone may see the change.`,
			);
	}
	if (id === 'memos.setVisibility' && CLOSED.has(args.visibility)) {
		const { memoShares: links } = Object(
			await call('shares.list', { memo: args.memo }),
		);
		if (!Array.isArray(links))
			throw new Error(
				'Memos did not list the share links of this memo, so nothing was changed.',
			);
		// A link without an end works for ever.
		if (links.some((link) => !(Date.parse(link?.expireTime) <= Date.now())))
			throw new Error(
				'This memo has a share link that would still open it for anyone, so nothing was changed. Delete the link with shares.delete first. shares.list shows it.',
			);
	}
	// Comments are memos with a parent, and the server has one list for both.
	const route = id === 'comments.list' ? 'memos.list' : id;
	return finish(await call(route, await prepare(id, args), id));
}

/** What Memos can take for a mention. It leaves out the ones in code, and this does not. */
// https://github.com/usememos/memos/blob/v26.11.3/markdown/parser/mention.go
const MENTION = /(?:^|[^A-Za-z0-9-])@[A-Za-z0-9]/;

/** A share link opens a memo with these. The server itself refuses SPACE for a memo with links. */
// Asked about values from replies, which have passed no schema yet.
const CLOSED = new Set<unknown>(['PRIVATE', 'PROTECTED']);

/** Every visibility but PUBLIC. */
const OWN = new Set(['PRIVATE', 'SPACE', 'PROTECTED']);

/** The server changes only the fields that are named beside the body. */
const MASKED = new Set<string>([
	'memos.update',
	'memos.updatePublic',
	'memos.setVisibility',
	'attachments.rename',
	'spaces.update',
	'spaceMembers.setRole',
	'notifications.setStatus',
	'views.update',
	'webhooks.update',
]);
const changed = ({ path }: Route, args: Loose) =>
	Object.keys(args)
		.filter((name) => args[name] !== undefined && !path.includes(`{${name}}`))
		.map((name) =>
			name.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`),
		)
		.join(',');

// Lists of names that the input schema has checked, or nothing.
const each = <T>(list: unknown, make: (name: string) => T) =>
	Array.isArray(list) ? list.map(make) : undefined;
// Arguments are looked up by name here. The input schema has checked them, and a list can be left out.
const files = (list: unknown) => each(list, (name) => ({ name }));
// Arguments are looked up by name here. The input schema has checked them, and a list can be left out.
const references = (list: unknown) =>
	each(list, (name) => ({ relatedMemo: { name }, type: 'REFERENCE' }));

function created({ attachments, relatedMemos, ...rest }: Loose) {
	return {
		...rest,
		attachments: files(attachments),
		relations: references(relatedMemos),
	};
}

async function prepare(id: string, args: Loose): Promise<Loose> {
	switch (id) {
		case 'memos.create':
		case 'memos.createWithMention':
			return { ...created(args), visibility: args.visibility ?? 'PRIVATE' };
		case 'memos.createPublic':
			return { ...created(args), visibility: 'PUBLIC' };
		case 'comments.create': {
			const { memo, ...rest } = args;
			return { ...created(rest), parent: memo };
		}
		case 'comments.list': {
			const { memo, ...rest } = args;
			return { ...rest, filter: `parent == "${memo}"` };
		}
		case 'memos.setAttachments':
			return { memo: args.memo, attachments: files(args.attachments) };
		case 'memos.setRelations':
			return { memo: args.memo, relations: references(args.relatedMemos) };
		case 'attachments.deleteMany':
			return { names: args.attachments };
		case 'reactions.add':
			return { memo: args.memo, reaction: { reactionType: args.reactionType } };
		case 'users.getMany':
			return { names: args.users };
		case 'views.reorder':
			return { user: args.user, names: args.views };
		case 'attachments.upload': {
			// The input schema for this field is FileInputSchema.
			const file = await resolveFileInput(args.file as FileInput, {
				maxBytes: 100 * 1024 * 1024,
				httpsOnly: true,
			});
			return {
				memo: args.memo,
				filename: file.file.name,
				type: file.contentType,
				content: Buffer.from(file.bytes).toString('base64'),
			};
		}
		case 'webhooks.create':
		case 'webhooks.update':
			refuseHidden(args.url);
	}
	return args;
}

/** Leaves out the empty places of passwords and secrets, and what an address of a webhook can hide. */
// A reply is checked by the schema of its operation, after this.
function finish(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(finish);
	if (!value || typeof value !== 'object') return value;
	const record: Loose = { ...value };
	const hook = /^users\/[^/]+\/webhooks\//.test(String(record.name));
	return Object.fromEntries(
		Object.entries(record)
			.filter(
				([name]) =>
					name !== 'password' &&
					name !== 'signingSecret' &&
					!(name === 'content' && 'filename' in record),
			)
			.map(([name, item]) => [
				name,
				hook && name === 'url' ? hidden(item) : finish(item),
			]),
	);
}
