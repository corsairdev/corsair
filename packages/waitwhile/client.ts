import { hidden, MARK, refuseHidden } from './address';
import { withoutColumns } from './csv';
import { routes } from './endpoints/routes';
import type { Problem, Target } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

// The message of a refusal can hold what was sent, so only its short code goes on.
function problem(status: number, body: unknown): Problem {
	const { errorCode } = Object(body);
	return {
		code: errorCode,
		text:
			status === 403
				? 'the user of this key may not do this, or the plan does not include it'
				: undefined,
	};
}

/** Fields that work as a key, by the group of the operation. */
const KEYS: Record<string, readonly string[]> = {
	apiKeys: ['key'],
	users: ['password', 'messagingTokens'],
	sessions: ['messagingTokens', 'liveActivityToken', 'publicId'],
	visits: ['messagingTokens', 'liveActivityToken', 'publicId'],
	webhooks: ['secret', 'customHeaders', 'oAuth'],
};

/** Leaves those out. What the customer keeps in metadata is never touched. */
// Replies have passed no schema yet, so anything can come in.
function masked(value: unknown, names: readonly string[]): unknown {
	if (Array.isArray(value)) return value.map((item) => masked(item, names));
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name]) => !names.includes(name))
			.map(([name, item]) => [
				name,
				name === 'metadata' ? item : masked(item, names),
			]),
	);
}

/** An export is text, and the reference does not name its columns. */
function exported(text: string, names: readonly string[]) {
	if (!/^\s*[[{]/.test(text)) return withoutColumns(text, names);
	let rows: unknown;
	try {
		rows = JSON.parse(text);
	} catch {
		// The error of the parser quotes the text, which holds contact details.
		throw new Error(
			'Waitwhile visits.export: the export is broken JSON, so nothing of it is shown. Ask for it again.',
		);
	}
	return JSON.stringify(masked(rows, names));
}

const PAGE_ID = /public[ _-]?id$/i;
/** An address with something after its host, also as a text message writes it: waitwhile.com/l/shop/abc. */
const LINK =
	/(?:https?:\/\/[^\s"'<>/?#]+|(?<![\p{L}\p{N}-])(?:[\p{L}\p{N}-]+\.)+\p{L}{2,}(?::\d+)?)[/?#][^\s"'<>]*/giu;
const server = (link: string) =>
	/^https?:/i.test(link)
		? String(hidden(link))
		: String(hidden(`https://${link}`)).replace('https://', '');

/** The ids of guest pages in a reply. They stand in its texts too. */
function pageIds(value: unknown, name = ''): string[] {
	if (typeof value === 'string')
		return PAGE_ID.test(name) && value ? [value] : [];
	return Object.entries(Object(value)).flatMap(([key, item]) =>
		pageIds(item, key),
	);
}

/**
 * A message holds what the template put in: the id of the guest page, its QR code and links that cancel the visit.
 * The ids go, and of a link only the server stays.
 */
function maskedMessage(
	value: unknown,
	ids: readonly string[],
	name = '',
): unknown {
	if (typeof value === 'string') {
		// To the app, the recipient is the token of a phone.
		if (name === 'recipient' && !/@|^\+?[\d\s().-]+$/.test(value)) return MARK;
		return ids.reduce(
			(text, id) =>
				text
					.split(
						new RegExp(
							`(?<![A-Za-z0-9])${id.replace(/\W/g, '\\$&')}(?![A-Za-z0-9])`,
						),
					)
					.join(MARK),
			value.replace(LINK, server),
		);
	}
	if (Array.isArray(value))
		return value.map((item) => maskedMessage(item, ids, name));
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key]) => !PAGE_ID.test(key))
			.map(([key, item]) => [key, maskedMessage(item, ids, key)]),
	);
}

const PRIVATE =
	'public[ _-]?id|token|secret|password|customheaders|oauth|api[ _-]?key';
const PRIVATE_NAME = new RegExp(`${PRIVATE}|^key$`, 'i');
const PRIVATE_PART = new RegExp(
	`"(?=[^"]*"\\s*:)[^"]*(?:${PRIVATE})|"key\\\\*"\\s*:`,
	'i',
);

/** The log repeats what a change held, as pairs of a name and a value, so it hides the same fields. */
function maskedLog(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(maskedLog);
	if (typeof value !== 'object' || value === null) return value;
	const { name } = Object(value);
	return Object.fromEntries(
		Object.entries(value).map(([key, item]) => {
			if (typeof item !== 'string') return [key, maskedLog(item)];
			if (!['new', 'old', 'value'].includes(key)) return [key, item];
			const all = PRIVATE_NAME.test(String(name)) || PRIVATE_PART.test(item);
			return [key, all && item ? MARK : item.replace(LINK, server)];
		}),
	);
}

/** Sends one operation with an API key, and returns the reply as it came. */
export async function request(resolved: string, id: Id, args: Loose) {
	const { key }: { key: string } = JSON.parse(resolved);
	const target: Target = {
		base: 'https://api.waitwhile.com/v2',
		headers: { apikey: key },
		// This operation promises that the guest hears nothing.
		...(id === 'visits.annotate' && { query: { suppressMessages: 'true' } }),
		secrets: [key],
	};
	return run(id, routes[id], target, args, problem);
}

export async function send(resolved: string, id: Id, args: Loose) {
	const group = id.split('.')[0]!;
	const hooks = group === 'webhooks';
	if (hooks) refuseHidden(args.url);
	const reply = await request(resolved, id, args);
	const names = (KEYS[group] ?? []).filter(
		(name) =>
			!(id === 'visits.getPublicId' && name === 'publicId') &&
			// A new key is shown once, by the call that makes it.
			!(id === 'apiKeys.create' && name === 'key'),
	);
	if (id === 'visits.export') return exported(String(reply), names);
	if (group === 'messages') return maskedMessage(reply, pageIds(reply));
	if (group === 'audits') return maskedLog(reply);
	const shown = names.length ? masked(reply, names) : reply;
	return hooks
		? JSON.parse(JSON.stringify(shown), (name, value) =>
				name === 'url' ? hidden(value) : value,
			)
		: shown;
}
