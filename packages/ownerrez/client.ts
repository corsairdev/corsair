import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import type { Problem } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;
/** A token from OAuth, or a personal access token with the email of its account. */
type Account = { token: string } | { key: string; email: string };

const OWN_APP =
	'For your own account, create an OAuth app in OwnerRez and press Grant Access To Me on its Users tab';
/** Codes of OwnerRez that say what to do. */
const REASONS: Record<string, string> = {
	token_expired: 'the sign-in has expired, so sign in again',
	ip_blocked:
		'this personal access token does not allow the address the call came from',
	account_locked: 'the OwnerRez account is locked',
	account_closed: 'the OwnerRez account is closed',
	messaging_not_enabled: `messages need an OAuth app with access to messaging. ${OWN_APP}`,
	external_sites_not_enabled: `this needs the WordPress Plugin + Integrated Websites premium, or an OAuth app with access to listings. ${OWN_APP}`,
	invalid_cursor:
		'the cursor belongs to other filters, so start again without it',
	conflict:
		'something else changed or created the same record, so read it again first',
};

// The body of a failed reply can be anything.
function problem(_status: number, body: unknown): Problem {
	const { code, messages } = Object(body);
	const known = typeof code === 'string' && Object.hasOwn(REASONS, code);
	return {
		code,
		text: known ? REASONS[code] : undefined,
		// The messages are sentences. Only the names of our own fields in them are repeated.
		fields: known ? [] : named(Array.isArray(messages) ? messages : []),
	};
}

// The messages have passed no schema.
function named(messages: unknown[]) {
	const words = messages.flatMap(
		(text) => String(text).match(/\b[a-z]+(?:_[a-z]+)+\b/g) ?? [],
	);
	return [...new Set(words)];
}

/** The address of a subscription, only as far as its host: OwnerRez does not sign what it sends there. */
// Replies have passed no schema yet, so anything can come in.
function origin(raw: unknown) {
	const address = hidden(raw);
	return typeof address === 'string'
		? address.replace(/^([a-z]+:\/\/[^/?]*)[/?].+$/i, '$1/[set]')
		: address;
}

const uploads = new WeakMap<Loose, Promise<FileInput>>();
/** Reads the file of an upload once: when it is sent again after a renewed sign-in, a link could hold another file by then. */
function upload(args: Loose) {
	const known = uploads.get(args);
	if (known) return known;
	// The input schema for a file is FileInputSchema.
	const file = resolveFileInput(args.file as FileInput, {
		maxBytes: 28 * 1024 * 1024,
		httpsOnly: true,
	}).then(({ bytes, filename, contentType }) => ({
		base64: Buffer.from(bytes).toString('base64'),
		filename,
		contentType,
	}));
	uploads.set(args, file);
	return file;
}

/** Sends one operation. */
export async function send(resolved: string, id: Id, args: Loose) {
	const account: Account = JSON.parse(resolved);
	const hooks = id.startsWith('webhookSubscriptions.');
	if (hooks) refuseHidden(args.webhook_url);
	const input =
		id === 'spotRates.update'
			? { body: args.rates }
			: id === 'files.upload'
				? { ...args, file: await upload(args) }
				: id === 'quotes.preview'
					? { ...args, test: true }
					: id === 'quotes.setHold' || id === 'quotes.update'
						? // By default, OwnerRez calculates the charges of a changed quote anew.
							{ ...args, generate_charges: args.generate_charges ?? false }
						: args;
	const basic = (email: string, key: string) =>
		`Basic ${Buffer.from(`${email}:${key}`).toString('base64')}`;
	const reply = await run(
		id,
		routes[id],
		{
			base: 'https://api.ownerrez.com',
			headers: {
				Authorization:
					'token' in account
						? `Bearer ${account.token}`
						: basic(account.email, account.key),
				// OwnerRez refuses a token that comes without a name for the caller.
				'User-Agent': 'corsair-ownerrez',
			},
			secrets: ['token' in account ? account.token : account.key],
		},
		input,
		problem,
	);
	if (id.startsWith('messages.'))
		// These addresses open a file for an hour without any sign-in.
		return JSON.parse(JSON.stringify(reply), (name, value) =>
			name === 'attachment_urls' ? undefined : value,
		);
	return hooks
		? JSON.parse(JSON.stringify(reply), (name, value) =>
				name === 'webhook_url' ? origin(value) : value,
			)
		: reply;
}
