import { createHash, createHmac, randomUUID } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import type { Problem, Target } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;
/** A token from OAuth, or an API key with its secret. */
type Account = { token: string } | { key: string; secret: string };

const REFUSED = 'the credentials were not accepted';
/** What Smoobu says in a sentence, and what to do about it. */
const REASONS: [RegExp, string][] = [
	[/already a reservation/, 'the apartment is already booked in these days'],
	[/^Channel with id .* not found/, 'the account does not have this channel'],
	[/^Apartment not found/, 'the account does not have this apartment'],
	[
		/^Price is required/,
		'some of these days have no price yet, so give daily_price too',
	],
	[/^invalid Date format/i, 'a date was not accepted, use YYYY-MM-DD'],
	[
		/registered by another caller/,
		'a partner app already registered this address',
	],
	[/^verification error/, REFUSED],
];

// The body of a failed reply can be anything.
function problem(_status: number, body: unknown): Problem {
	const { detail, validation_messages } = Object(body);
	const { error, ...named } = Object(validation_messages);
	return {
		text:
			'already_registered' in Object(named.webhookUrl)
				? 'this address is already registered'
				: REASONS.find(([said]) =>
						[error, detail].some((text) => said.test(String(text))),
					)?.[1],
		fields: Object.keys(named),
	};
}

/** Encodes one part of the query by RFC 3986, as the signature wants it. */
const encoded = (text: string) =>
	encodeURIComponent(text).replace(
		/[!'()*]/g,
		(sign) => `%${sign.charCodeAt(0).toString(16).toUpperCase()}`,
	);

/** Signs a request with the secret. The query is sent in the order in which it is signed. */
export function signature(
	{ key, secret }: { key: string; secret: string },
	method: string,
	url: URL,
	body: RequestInit['body'],
	timestamp = new Date().toISOString().replace(/\.\d+/, ''),
	nonce: string = randomUUID(),
) {
	const query = [...url.searchParams]
		.map(([name, value]) => `${encoded(name)}=${encoded(value)}`)
		.sort()
		.join('&');
	url.search = query;
	const hash = createHash('sha256')
		.update(typeof body === 'string' ? body : '')
		.digest('hex');
	return {
		'X-API-Key': key,
		'X-Timestamp': timestamp,
		'X-Nonce': nonce,
		'X-Signature': createHmac('sha256', secret)
			.update(
				[method, url.pathname, query, timestamp, nonce, hash, key].join('\n'),
			)
			.digest('base64'),
	};
}

/** Smoobu does not sign its events, so the path of an address can be the secret that protects it. */
// Replies have passed no schema yet, so anything can come in.
function origin(raw: unknown) {
	const address = hidden(raw);
	return typeof address === 'string'
		? address.replace(/^([a-z]+:\/\/[^/?]*)[/?].+$/i, '$1/[set]')
		: address;
}

/** Sends one operation, signed or with a token. */
export async function send(resolved: string, id: Id, args: Loose) {
	const account: Account = JSON.parse(resolved);
	const hooks = id.startsWith('webhooks.');
	if (hooks) refuseHidden(args.webhookUrl);
	const target: Target =
		'token' in account
			? {
					base: 'https://login.smoobu.com',
					headers: { Authorization: `Bearer ${account.token}` },
					secrets: [account.token],
				}
			: {
					base: 'https://login.smoobu.com',
					headers: {},
					secrets: [account.key, account.secret],
					sign: (...request) => signature(account, ...request),
				};
	const reply = await run(id, routes[id], target, args, problem).catch(
		(error) => {
			// The availability check can report a refused sign-in with a good status. As 401 it is renewed like any other.
			if (error instanceof ApiError || !String(error).includes(REFUSED))
				throw error;
			throw new ApiError(
				{ method: routes[id].method, url: id },
				{
					url: id,
					ok: false,
					status: 401,
					statusText: 'Request failed',
					body: undefined,
				},
				`Smoobu ${id} failed (401): ${REFUSED}.`,
			);
		},
	);
	return hooks
		? JSON.parse(JSON.stringify(reply), (name, value) =>
				name === 'webhookUrl' ? origin(value) : value,
			)
		: reply;
}
