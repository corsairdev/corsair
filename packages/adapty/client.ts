import { AuthMissingError } from 'corsair/core';
import { routes } from './endpoints/routes';
import type { Problem, Route } from './transport';
import { run } from './transport';

type Id = keyof typeof routes;
// Arguments differ per operation and are checked by its input schema.
type Loose = Record<string, unknown>;

// Codes Adapty documents, in our own words.
const KNOWN: Record<string, string> = {
	profile_does_not_exist: 'there is no profile for this user',
	profile_not_found: 'there is no profile for this user',
	profile_not_found_error: 'there is no such person in Adapty Mail',
	paywall_does_not_exist: 'there is no such paywall',
	insufficient_balance: 'the user does not have that much of this currency',
	balance_overflow: 'the balance would go above the maximum',
	unknown_currency: 'this virtual currency is not set up in the app',
	unknown_store: 'this store is not set up in the app',
	idempotency_in_flight: 'the same request is still being worked on',
	no_products_found: 'the purchase has no product that is set up in Adapty',
	secret_key_does_not_exist_error:
		'the credentials were not accepted, so check the Adapty Mail secret key',
};
// The body of a refusal can be anything.
function problem(status: number, body: unknown, id: string): Problem {
	const { error_code, errors } = Object(body);
	// One entry per wrong value, each read from an untrusted reply.
	const list: Loose[] = Array.isArray(errors) ? errors.map(Object) : [];
	const code = error_code ?? list[0]?.error_code;
	const text = Object.hasOwn(KNOWN, String(code))
		? KNOWN[String(code)]
		: status === 401 && id.startsWith('web.')
			? 'the credentials were not accepted, so check the public SDK key'
			: undefined;
	const fields = list.map((one) => one.field_name ?? one.source);
	return { text, code, fields: fields.filter((one) => one !== null) };
}

/** Where an operation signs in with a key of its own. */
const KEYS: Record<
	string,
	{ name: string; stored: string; label: string; word: string }
> = {
	mail: {
		name: 'mailKey',
		stored: 'mail_key',
		label: 'Adapty Mail secret key',
		word: 'Bearer',
	},
	web: {
		name: 'publicKey',
		stored: 'public_key',
		label: 'public SDK key',
		word: 'Api-Key',
	},
};

const MAIN = 'https://api.adapty.io/';
/** The address on the servers of the account. A key never goes to the servers of another region. */
function address(id: Id, region: string) {
	const { path } = routes[id];
	if (region === 'us') return path;
	if (region !== 'eu') throw new AuthMissingError('adapty', 'region');
	if (!path.startsWith(MAIN))
		throw new Error(
			`Adapty ${id} is not possible for an account on the EU servers, because Adapty documents no EU address for ${id.startsWith('mail.') ? 'Adapty Mail' : 'analytics'}. Nothing was sent.`,
		);
	return path.replace(MAIN, 'https://api-eu.adapty.io/');
}

const HEADERS = {
	customer_user_id: 'adapty-customer-user-id',
	profile_id: 'adapty-profile-id',
	platform: 'adapty-platform',
	timezone: 'Adapty-Tz',
	idempotency_key: 'Idempotency-Key',
};

/** Takes what Adapty reads from headers out of the arguments. */
function split(args: Loose) {
	const rest = { ...args };
	const headers: Record<string, string> = {};
	for (const [name, header] of Object.entries(HEADERS)) {
		if (rest[name] !== undefined) headers[header] = String(rest[name]);
		delete rest[name];
	}
	return { rest, headers };
}

export async function send(resolved: string, id: Id, args: Loose) {
	const keys = JSON.parse(resolved);
	const region = (keys.region || 'us').toLowerCase();
	const route: Route = { ...routes[id], path: address(id, region) };
	const other = KEYS[id.split('.')[0]!];
	const key = other ? keys[other.name] : keys.key;
	if (!key)
		throw new Error(
			`Adapty ${id} needs the ${other?.label}. Add it to the Adapty connection.`,
		);
	if (other && /[^!-~]/.test(key))
		throw new AuthMissingError('adapty', other.stored);
	const query: Record<string, string> = {};
	let headers: Record<string, string> = {};
	let given = args;
	if (id === 'purchases.importStripe')
		given = {
			data: { type: 'stripe_receipt_validation_result', attributes: args },
		};
	else if (id === 'mail.saveProfile') {
		const { email_consent: said, already_saved: _, ...rest } = args;
		// Adapty keeps the saved answer only when the field is not there.
		given = said === 'keep' ? rest : { ...rest, email_consent: said === 'yes' };
	} else if (!other && id !== 'purchases.importPaddle') {
		const { rest, headers: more } = split(args);
		headers = more;
		given = rest;
		if (id === 'paywalls.list') {
			if (args.page) query['page[number]'] = String(args.page);
			if (args.page_size) query['page[size]'] = String(args.page_size);
			given = {};
		} else if (id === 'analytics.listPlacements') given = { filters: rest };
		else if (id === 'purchases.recordOneTime')
			given = { purchase_type: 'one_time_purchase', ...rest };
		else if (id === 'purchases.recordSubscription')
			given = { purchase_type: 'subscription', ...rest };
	}
	return run(
		id,
		route,
		{
			base: '',
			headers: {
				...headers,
				Authorization: `${other?.word ?? 'Api-Key'} ${key}`,
			},
			query,
			secrets: [keys.key, keys.mailKey, keys.publicKey].filter(Boolean),
		},
		given,
		problem,
	);
}
