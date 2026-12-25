import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import type { Problem, Target } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

/** Jumpseller answers 403 for a wrong token and for a missing permission. Only its words tell them apart. */
const SIGN_IN = /^(Authentication failed|Failed to Login|Wrong OAuth2 token)/i;
/** These lists answer 404 when there is nothing in them. */
const EMPTY = new Set<string>([
	'scripts.list',
	'scripts.listByApp',
	'customerFields.list',
	'productFields.list',
	'variants.list',
	'stock.list',
]);
const REASONS: Record<number, string> = {
	402: 'the subscription of the store is blocked or suspended',
	403: 'the account or app lacks the permission for this, or the plan of the store does not include it',
};

// The body of a failed reply can be anything. Its message can hold customer data, so it is compared and never passed on.
function problem(status: number, body: unknown, id: string): Problem {
	const { message } = Object(body);
	if (status === 403 && SIGN_IN.test(String(message)))
		return {
			status: 401,
			text: 'the login, auth token or sign-in was not accepted',
		};
	if (status === 404 && EMPTY.has(id))
		return { text: 'there is no such record, or it has none of these' };
	if (status === 404 && routes[id as Id].method !== 'GET')
		return {
			text: 'there is no such record, or a value is missing, taken or not accepted',
		};
	return { text: REASONS[status] };
}

/** Whoever has one of these opens the order without signing in. */
const LINKS = ['checkout_url', 'recovery_url', 'duplicate_url', 'review_url'];
/** Addresses that can hold a key, by the group of the operation. */
const ADDRESSES: Record<string, string[]> = {
	webhooks: ['url'],
	digitalFiles: ['private_url'],
	shippingMethods: ['callback_url', 'fetch_services_url'],
};

/** Leaves out what works as a key: signing tokens, and links that open an order or file. */
// Replies have passed no schema yet, so anything can come in.
function masked(id: Id, reply: unknown) {
	const group = id.split('.')[0]!;
	const names = [
		...(id === 'orders.getLinks' ? [] : LINKS),
		...(ADDRESSES[group] ?? []),
	];
	const tokens = ['webhooks', 'shippingMethods'].includes(group);
	return JSON.parse(JSON.stringify(reply), (name, value) =>
		name === 'hooks_token' || (tokens && name === 'token')
			? undefined
			: names.includes(name)
				? hidden(value)
				: value,
	);
}

/** Sends one operation with a login and auth token, or with the token of an OAuth sign-in, and returns the reply as it came. */
export async function request(resolved: string, id: Id, args: Loose) {
	const account: { token: string } | { login: string; key: string } =
		JSON.parse(resolved);
	const basic =
		'token' in account
			? undefined
			: Buffer.from(`${account.login}:${account.key}`).toString('base64');
	const target: Target = {
		base: 'https://api.jumpseller.com/v1',
		headers: {
			Authorization:
				'token' in account ? `Bearer ${account.token}` : `Basic ${basic}`,
		},
		...(id === 'orders.getLinks' && {
			query: { fields: `id,${LINKS.join(',')}` },
		}),
		secrets:
			'token' in account
				? [account.token]
				: [account.key, account.login, basic!],
	};
	return run(id, routes[id], target, args, problem);
}

export async function send(resolved: string, id: Id, args: Loose) {
	if (/^(webhooks|shippingMethods|digitalFiles)\./.test(id)) refuseHidden(args);
	return masked(id, await request(resolved, id, args));
}
