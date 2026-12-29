import { routes } from './endpoints/routes';
import { baseOf } from './site';
import type { Problem, Route } from './transport';
import { notSent, run, TeamworkDeskAPIError } from './transport';

type Id = keyof typeof routes;
// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

/** Desk answers with a list of faults, each with a short code such as E5. */
// The body has passed no schema; only its code is repeated.
function problem(status: number, body: unknown): Problem {
	const [first] = [Object(body).errors].flat();
	return {
		code: Object(first).code,
		text:
			status === 401
				? 'the API key was not accepted. It has to be a v2 key of Teamwork Desk, and the site has to be yours'
				: undefined,
	};
}

/** Passwords, keys and addresses that open a file without a sign-in. Desk can send them along with a record. */
const HIDDEN = new Set([
	'password',
	'smtpPassword',
	'smtpUsername',
	'token',
	'oauth2token',
	'oauth2tokens',
	'proxyKey',
	'downloadURL',
	's3Path',
	's3link',
	'ldKey',
	'socket_id',
	'loginString',
	'webhookendpoints',
]);

// Replies are checked by the output schemas afterwards.
function shown(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(shown);
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name]) => !HIDDEN.has(name))
			.map(([name, inner]) => [name, shown(inner)]),
	);
}

/** What a message in a ticket is. The guides show it as a word, as a number, or as both together: 1 is a message, 3 a note. */
// The reply has passed no schema yet.
function kindOf(message: unknown) {
	const { threadType } = Object(message);
	const { id, name } = Object(threadType);
	const kind = String(name ?? id ?? threadType ?? '').toLowerCase();
	return kind === '1' ? 'message' : kind === '3' ? 'note' : kind;
}

// A reply passes the schema of its operation only after this.
type Ask = (id: Id, args: Loose, route?: Route) => Promise<unknown>;

const TOO_LONG = 'too long';
/** How long a message is looked for in its ticket, in milliseconds. */
const LOOKUP = 20_000;

/**
 * What a message of a ticket is by the conversation in it, or nothing when it is not there. Several can fit when only
 * the text is known. Then it is a note only when each of them is one, because nobody knows which of them is meant.
 */
async function kindInTicket(
	ask: Ask,
	ticketId: unknown,
	isIt: (message: Loose) => boolean,
	several = false,
) {
	const route: Route = { ...routes['messages.list'], query: ['page'] };
	// Time is the limit, so a long conversation is read to its end and a list that never ends is not.
	const until = Date.now() + LOOKUP;
	const kinds: string[] = [];
	const known = () => kinds.find((kind) => kind !== 'note') ?? kinds[0] ?? '';
	let timer: ReturnType<typeof setTimeout> | undefined;
	const late = new Promise<typeof TOO_LONG>((stop) => {
		timer = setTimeout(() => stop(TOO_LONG), LOOKUP);
	});
	try {
		for (let page = 1; Date.now() < until; page++) {
			// A page that does not come counts as well, not only the time before it.
			const answer = await Promise.race([
				ask('messages.list', { ticketId, ...(page > 1 && { page }) }, route),
				late,
			]);
			if (answer === TOO_LONG) break;
			const { messages, pagination } = Object(answer);
			for (const message of [messages].flat())
				if (isIt(Object(message))) kinds.push(kindOf(message));
			if (kinds.length && !several) return known();
			if (Object(pagination).hasMorePages !== true) return known();
		}
		return TOO_LONG;
	} finally {
		clearTimeout(timer);
	}
}

/** The letters and digits of a text, because Desk may write its HTML in another way. */
const letters = (text: unknown) =>
	String(text ?? '')
		.split(/<\/?[a-z][^<>]*>|&\w+;/i)
		.join('')
		.replace(/[^\p{L}\p{N}]/gu, '');
const has = (id: unknown) => (message: Loose) =>
	String(message.id) === String(id);

const LOOK = ' Look at the ticket before you do anything else.';

/** Stops when Desk saved something else than was asked for, because that can have been sent. */
async function checkSaved(ask: Ask, id: Id, args: Loose, answer: unknown) {
	const saved = Object(answer).message ?? Object(answer).thread;
	if (id === 'messages.saveDraft' && Object(saved).isDraft === false)
		throw new TeamworkDeskAPIError(
			'Teamwork Desk says that this is no draft, so it can have been sent to the customer.',
			LOOK,
		);
	const savedId = Object(saved).id;
	// An answer that names nothing is refused by the output schema.
	if (
		id !== 'messages.addNote' ||
		!(savedId || Object(Object(answer).ticket).id)
	)
		return;
	// The reference names the ticket as the answer, and then only the text tells which one it is.
	const isIt = savedId
		? has(savedId)
		: ({ htmlBody, textBody }: Loose) =>
				letters(htmlBody ?? textBody) === letters(args.message);
	const kind =
		kindOf(saved) ||
		(await kindInTicket(ask, args.ticketId, isIt, !savedId).catch(() => ''));
	if (kind === 'note') return;
	const known = kind && kind !== TOO_LONG;
	throw new TeamworkDeskAPIError(
		`Teamwork Desk ${known ? 'did not save this as a note' : 'does not say whether this was saved as a note'}, so it can have gone to the customer.`,
		LOOK,
	);
}

/** The reference writes these names in small letters, the vendor's own code does not. */
const SPELLED: Partial<Record<string, string>> = {
	timeLog: 'timelog',
	timeLogs: 'timelogs',
};
// The reply has passed no schema yet.
const respelled = (answer: unknown) =>
	Object.fromEntries(
		Object.entries(Object(answer)).map(([name, value]) => [
			SPELLED[name] ?? name,
			value,
		]),
	);

/** Sends one operation with an API key, to the site it belongs to. */
export async function send(resolved: string, id: Id, args: Loose) {
	const { key, site }: { key: string; site: string } = JSON.parse(resolved);
	const target = {
		base: `${baseOf(id, site)}/desk/api`,
		headers: { Authorization: `Bearer ${key}` },
		secrets: [key],
	};
	const ask: Ask = (name, values, route = routes[name]) =>
		run(name, route, target, values, problem);
	if (id === 'messages.updateAndResend') {
		const kind = await kindInTicket(ask, args.ticketId, has(args.messageId));
		if (kind !== 'message')
			throw notSent(
				id,
				kind === 'note'
					? 'This is a note for your team, not a message to the customer. Nothing was changed or sent.'
					: kind === TOO_LONG
						? 'The conversation is too long to find this message in it. Nothing was changed or sent. Send it again in Teamwork Desk.'
						: 'The ticket does not show this as a message to the customer. Nothing was changed or sent.',
			);
	}
	const answer = await ask(id, args);
	await checkSaved(ask, id, args, answer);
	// A file is not a record, so nothing in it is a field.
	if ('reply' in routes[id]) return answer;
	const answered = shown(answer);
	return id.startsWith('timelogs.') &&
		typeof answered === 'object' &&
		answered !== null &&
		!Array.isArray(answered)
		? respelled(answered)
		: answered;
}
