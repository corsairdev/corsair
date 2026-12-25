import { ApiError } from 'corsair/http';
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
const NO_PLAN = 'the plan of the store does not include this';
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
	// The promotions say this. A missing permission comes in other words.
	if (status === 403 && /restricted to .* plan/i.test(String(message)))
		return { text: NO_PLAN };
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
		'label_url',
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
		// This list documents no paging, and lists return 50 records unless told otherwise.
		...(id === 'webhooks.list' && { query: { limit: '100' } }),
		secrets:
			'token' in account
				? [account.token]
				: [account.key, account.login, basic!],
	};
	return run(id, routes[id], target, args, problem);
}

/** The reference names a default status for these changes, so the one the record has goes along. */
const STATUS: Partial<Record<Id, readonly [Id, string]>> = {
	'products.update': ['products.get', 'product'],
	'products.setSelling': ['products.get', 'product'],
	'pages.update': ['pages.get', 'page'],
	'pages.setDisplay': ['pages.get', 'page'],
	'priceLists.update': ['priceLists.get', 'price_list'],
};

async function withStatus(resolved: string, id: Id, args: Loose) {
	const [read, name] = STATUS[id] ?? [];
	if (!read || !name || args.status !== undefined) return args;
	const reply = await request(resolved, read, { id: args.id });
	const { status } = Object(Object(reply)[name]);
	if (typeof status !== 'string' || !status)
		throw new Error(
			`Jumpseller ${id}: the status the record has could not be read, so nothing was changed.`,
		);
	return { ...args, status };
}

const PAGE = 100;
/** Refuses to delete a customer category that is in use: a price list without one applies to everyone. */
async function refuseUsed(resolved: string, category: unknown) {
	const unclear = () =>
		new Error(
			'Jumpseller customerCategories.delete: whether a price list or promotion uses this category could not be read, so nothing was deleted. It takes read access to both.',
		);
	for (const [list, name] of [
		['priceLists.list', 'price_list'],
		['promotions.list', 'promotion'],
	] as const)
		for (let page = 1; ; page++) {
			let rows: unknown;
			try {
				rows = await request(resolved, list, { limit: PAGE, page });
			} catch (error) {
				if (!(error instanceof ApiError && error.status === 403)) throw error;
				// Without the plan for it, a store has none.
				if (error.message.includes(NO_PLAN)) break;
				throw unclear();
			}
			if (!Array.isArray(rows)) throw unclear();
			for (const row of rows) {
				const found = Object(row)[name];
				if (typeof found !== 'object' || found === null) throw unclear();
				const { id, customers, customer_category_id, customer_categories } =
					found;
				// null says that a price list has none. A field that is missing says nothing.
				const used =
					name === 'price_list'
						? [customer_category_id]
						: (customer_categories ??
							(['all', 'loggedin', 'nopurchases', 'guests'].includes(customers)
								? []
								: undefined));
				if (!Array.isArray(used)) throw unclear();
				const ids = used.map((one) =>
					one === null ? null : (Object(one).id ?? one),
				);
				if (
					!ids.every(
						(one) =>
							['string', 'number'].includes(typeof one) ||
							(one === null && name === 'price_list'),
					)
				)
					throw unclear();
				if (ids.some((one) => String(one) === String(category)))
					throw new Error(
						`Jumpseller customerCategories.delete: ${name === 'promotion' ? 'promotion' : 'price list'} ${id} uses this category, so it was not deleted. Without the category it could apply to everyone. Change or delete it first.`,
					);
			}
			if (rows.length < PAGE) break;
		}
}

export async function send(resolved: string, id: Id, args: Loose) {
	if (/^(webhooks|shippingMethods|digitalFiles)\./.test(id)) refuseHidden(args);
	if (id === 'customerCategories.delete') await refuseUsed(resolved, args.id);
	let wanted = await withStatus(resolved, id, args);
	// "Created" is refused by name. An order without a status becomes one: https://jumpseller.com/support/creating-orders-via-api/
	if (id === 'orders.create' && wanted.status === 'Created')
		wanted = { ...wanted, status: undefined };
	return masked(id, await request(resolved, id, wanted));
}
