import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import type { Problem } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

// The body of a failed reply can be anything. Its text can hold customer data, so it is not repeated.
function problem(status: number, _body: unknown, id: string): Problem {
	return {
		text:
			status !== 401
				? undefined
				: id.startsWith('emails.')
					? 'the API token was not accepted, or the account has no transactional email'
					: 'the API token was not accepted',
	};
}

/** One function adds and changes people and can email them, so each operation says what it wants. */
const ADD = {
	double_optin: false,
	update_subscriber: false,
	complete_json: true,
};
const SETTINGS: Partial<Record<Id, Loose>> = {
	'subscribers.add': ADD,
	'subscribers.addWithConfirmation': { ...ADD, double_optin: true },
	'subscribers.update': { ...ADD, update_subscriber: true },
	'subscribers.addMany': { update_subscriber: false },
	'subscribers.updateMany': { update_subscriber: true },
};

/** Acumbamail answers some refusals with a good status and a message where the ID should be. The message can hold customer data, so it is not repeated. */
const ID = { what: 'an ID', message: /\D/ };
const KEY = { what: 'the key of the email', message: /\s|^[a-z]{1,15}$/i };
const MADE: Partial<Record<Id, typeof ID>> = {
	'lists.create': ID,
	'campaigns.send': ID,
	'campaigns.sendTemplate': ID,
	'templates.create': ID,
	'templates.replace': ID,
	'templates.duplicate': ID,
	'emails.send': KEY,
	'emails.sendCertified': KEY,
};

/** How a form carries a value here: flags as 1 and 0, lists of plain values by number, lists of records as JSON text. */
// Arguments are typed per operation; here they are looked up by name.
function written(name: string, value: unknown): unknown {
	if (typeof value === 'boolean')
		return name === 'metrics' ? String(value) : Number(value);
	if (!Array.isArray(value)) return value;
	return typeof value[0] === 'object'
		? JSON.stringify(value)
		: Object.fromEntries(value.entries());
}

/** The address of a webhook can hold a token in its path, so only its host is shown. */
// Replies have passed no schema yet, so anything can come in.
function hostOnly(value: unknown) {
	if (typeof value !== 'string' || !value) return value;
	try {
		return `${new URL(value).origin}/***`;
	} catch {
		return '***';
	}
}

/** Texts come back one by one, each with its own refusal. When all were refused, nothing was sent, and that is no success. */
// Replies have passed no schema yet, so anything can come in.
function allRefused(reply: unknown, sent: unknown) {
	const { messages } = Object(reply);
	if (!Array.isArray(messages)) return;
	const refusals = messages.map((one) => Object(one).status);
	// With one that went out, everything comes back, so that its ID is not lost. No answer at all passes this too.
	if (!refusals.every((status) => status === 1 || status === '1')) return;
	// Only an answer for each text says that none went out.
	if (!Array.isArray(sent) || messages.length !== sent.length)
		throw new Error(
			'Acumbamail did not answer for every text, and none it answered for was sent. Check the outcome before retrying.',
		);
	const { error } = Object(messages[0]);
	// The one reason that Acumbamail documents. Any other can repeat a name or a phone number, so it is not passed on.
	const why =
		error === 'Sender is mandatory'
			? ' Each text needs a sender.'
			: ' Check the senders, the phone numbers and the SMS credits.';
	const message = `Acumbamail refused ${messages.length === 1 ? 'the text' : `all ${messages.length} texts`}, so nothing was sent.${why}`;
	// A status below 500 says that nothing was done.
	throw new ApiError(
		{ method: 'POST', url: 'sms.send' },
		{
			url: 'sms.send',
			ok: false,
			status: 422,
			statusText: 'Request failed',
			body: { message },
		},
		message,
	);
}

/** Sends one operation. The token goes in the form, never in the address. */
export async function send(resolved: string, id: Id, args: Loose) {
	const { key }: { key: string } = JSON.parse(resolved);
	if (String(args.callback_url).includes('***'))
		throw new Error(
			'*** stands for a part of an address that this plugin does not show. Give the whole address.',
		);
	const reply = await run(
		id,
		routes[id],
		{ base: 'https://acumbamail.com', headers: {}, secrets: [key] },
		Object.fromEntries(
			Object.entries({
				auth_token: key,
				response_type: 'json',
				...args,
				...SETTINGS[id],
			}).map(([name, value]) => [name, written(name, value)]),
		),
		problem,
	);
	if (id === 'sms.send') allRefused(reply, args.messages);
	const made = MADE[id];
	if (made && typeof reply === 'string' && made.message.test(reply))
		throw new Error(
			`Acumbamail ${id}: a message came back in place of ${made.what}, so it may have been refused. Check the outcome before retrying.`,
		);
	return id.startsWith('webhooks.get')
		? JSON.parse(JSON.stringify(reply), (name, value) =>
				name === 'url' || name === 'callback_url' ? hostOnly(value) : value,
			)
		: reply;
}
