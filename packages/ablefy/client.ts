import { createHash } from 'node:crypto';
import { ApiError } from 'corsair/http';
import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import type { Problem, Route } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

/** What a sign-in holds: a token from OAuth, credentials of the Partner API, the key of a seller account, or the last two. */
export type Account = {
	token?: string;
	clientId?: string;
	clientSecret?: string;
	sellerId?: string;
	key?: string;
	secret?: string;
};

const BASE = 'https://api.myablefy.com';
/** Fixed answers of ablefy, and what they mean. */
const REASONS: Record<string, string> = {
	missing_scope:
		'the ablefy application behind this sign-in lacks a permission',
	seller_mismatch: 'seller_id is not the seller these credentials belong to',
	'Missing X-Seller-Id header':
		'these credentials act for several sellers, so save seller_id too',
	'Seller not found': 'there is no seller with this seller_id',
	'Seller has not authorized this application':
		'the seller has not connected this application, or has disconnected it',
	'User has no seller account':
		'the person who signed in does not own a seller account',
	with_pending_transfer:
		'something on this payment is still in progress, so try again later',
	big_refund: 'the amount is higher than the payment',
	refund_amounts_not_valid: 'an amount is higher than its payment line',
	too_old_transfer: 'the payment is older than 180 days',
	too_young_transfer: 'a direct debit this recent cannot be refunded yet',
	no_transfer_to_refund: 'nothing was paid on this payment',
	refunds_blocked: 'refunds are switched off for this seller',
	insufficient_wallet_funds: 'the balance of the seller does not cover it',
	invalid_return_url:
		'return_url must be an https address on a host ablefy has registered for this application',
	invalid_stm: 'a member does not have the role this needs for the product',
	invalid_deal: 'the deal number is wrong, or the deal is not complete',
	invalid_product: 'this is not a product of the seller',
	session_locked: 'another checkout is being started, so try again in a moment',
	active_session_exists: 'another checkout was started just now, so try again',
	invalid_client: 'the client ID or client secret is wrong',
};

// The body of a failed reply can be anything.
function problem(_status: number, body: unknown): Problem {
	const { errors, error } = Object(body);
	const list = Array.isArray(errors) ? errors.map(Object) : [];
	const { code, detail } = list[0] ?? {};
	const said = [code, detail, error].find(
		(value) => typeof value === 'string' && Object.hasOwn(REASONS, value),
	);
	const permission = /^Missing required scope: ([a-z_]+)$/.exec(
		String(detail),
	)?.[1];
	return {
		code: code ?? said,
		text: permission
			? `the ablefy application behind this sign-in lacks the permission ${permission}`
			: REASONS[said],
		fields: list.map((item) =>
			String(Object(item.source).pointer ?? '')
				.split('/')
				.pop(),
		),
	};
}

/** Tokens by credentials. ablefy asks to reuse a token until shortly before it ends. */
const tokens = new Map<string, { until: number; token: Promise<string> }>();
const TOKEN: Route = {
	method: 'POST',
	path: '/partner/v1/oauth/token',
	body: 'form',
	riskLevel: 'read',
	description: '',
};

function token({ clientId = '', clientSecret = '' }: Account, id: string) {
	const have = tokens.get(id);
	if (have && have.until > Date.now()) return have.token;
	const entry = {
		// Until the reply says how long it lasts.
		until: Date.now() + 60_000,
		token: run(
			'sign-in',
			TOKEN,
			{ base: BASE, headers: {}, secrets: [clientId, clientSecret] },
			{
				grant_type: 'client_credentials',
				client_id: clientId,
				client_secret: clientSecret,
			},
			problem,
		).then((reply) => {
			const { access_token, expires_in } = Object(reply);
			if (typeof access_token !== 'string' || !/^[!-~]+$/.test(access_token))
				throw new Error('ablefy sign-in gave no token.');
			const seconds = Number(expires_in);
			if (seconds > 0) entry.until = Date.now() + (seconds - 60) * 1000;
			return access_token;
		}),
	};
	if (tokens.size >= 500) tokens.delete(tokens.keys().next().value ?? '');
	tokens.set(id, entry);
	entry.token.catch(() => {
		if (tokens.get(id) === entry) tokens.delete(id);
	});
	return entry.token;
}

/** Puts the arguments in the place the Partner API wants them. */
function wrap(id: Id, args: Loose): Loose {
	const attributes = (type: string | undefined, values: Loose, more = {}) => ({
		data: { ...(type && { type }), ...more, attributes: values },
	});
	const flow = (name: string, fields: readonly string[]) => {
		const own = Object.entries(args).filter(([field]) =>
			fields.includes(field),
		);
		const rest = Object.entries(args).filter(
			([field]) => !fields.includes(field),
		);
		return attributes(undefined, {
			flow: name,
			...Object.fromEntries(rest),
			flow_data: Object.fromEntries(own),
		});
	};
	switch (id) {
		case 'orders.refund':
			return attributes('refunds', args);
		case 'webhookEndpoints.create':
			return attributes('webhook_endpoints', args);
		case 'webhookEndpoints.update': {
			const { id: endpoint, ...values } = args;
			return {
				id: endpoint,
				...attributes('webhook_endpoints', values, { id: String(endpoint) }),
			};
		}
		case 'checkout.start':
			return attributes(undefined, { flow: 'checkout', ...args });
		case 'deals.startCreation':
			return flow('deal_creation', [
				'closer_stm_id',
				'additional_stm_ids',
				'payer',
			]);
		case 'deals.startChange':
			return flow('deal_modification', ['id_for_seller']);
		default:
			return args;
	}
}

async function partner(account: Account, id: Id, args: Loose) {
	const call = (bearer: string) =>
		run(
			id,
			routes[id],
			{
				base: BASE,
				headers: {
					Authorization: `Bearer ${bearer}`,
					...(account.sellerId && { 'X-Seller-Id': account.sellerId }),
				},
				secrets: [bearer, account.clientSecret ?? ''],
			},
			wrap(id, args),
			problem,
		);
	// Core renews an OAuth token after a 401.
	if (account.token) return call(account.token);
	if (!account.clientId || !account.clientSecret)
		throw new Error(
			`ablefy ${id} is part of the Partner API. Sign in with OAuth or save client_id and client_secret. The operations under classic work with an API key and secret.`,
		);
	const key = createHash('sha256')
		.update(JSON.stringify([account.clientId, account.clientSecret]))
		.digest('hex');
	const first = token(account, key);
	// A refused sign-in is final.
	const bearer = await first;
	try {
		return await call(bearer);
	} catch (error) {
		// Without a valid token nothing was done, so a change is safe to send again.
		if (!(error instanceof ApiError && error.status === 401)) throw error;
		// Another call may have renewed it by now.
		if (tokens.get(key)?.token === first) tokens.delete(key);
		return call(await token(account, key));
	}
}

function classic(
	{ key, secret }: Account,
	id: string,
	route: Route,
	args: Loose,
) {
	if (!key || !secret)
		throw new Error(
			`ablefy ${id} works with the API key and secret of a seller account. Save api_key and api_secret, or use the operations outside classic.`,
		);
	const keys = { key, secret };
	return run(
		id,
		route,
		// The older API takes the key in the query of a read, and in the body of a change.
		{
			base: BASE,
			headers: {},
			secrets: [key, secret],
			...(!route.body && { query: keys }),
		},
		route.body ? { ...args, ...keys } : args,
		problem,
	);
}

const refusal = (words: string) =>
	new ApiError(
		{ method: 'GET', url: 'account.get' },
		{
			url: 'account.get',
			ok: false,
			status: 401,
			statusText: 'Request failed',
			body: undefined,
		},
		`ablefy account.get failed (401): ${words}.`,
	);

/** Checks what is saved. With both pairs saved, both have to work. */
async function signIn(account: Account) {
	const { token: granted, clientId, clientSecret, key, secret } = account;
	if (!granted) {
		if (!clientId !== !clientSecret)
			throw refusal(
				'client_id and client_secret belong together, so save both',
			);
		if (!key !== !secret)
			throw refusal('api_key and api_secret belong together, so save both');
		if (key) {
			const details = await classic(
				account,
				'account.get',
				{ method: 'GET', path: '/api/me', riskLevel: 'read', description: '' },
				{},
			);
			if (!clientId) return { sign_in: 'api_key', details };
		}
	}
	return {
		sign_in: account.token ? 'oauth' : 'client_credentials',
		details: await partner(account, 'account.get', {}),
	};
}

/** ablefy does not sign events, so the whole path of an address can be the secret that protects it. */
// Replies have passed no schema yet, so anything can come in.
function origin(raw: unknown) {
	const address = hidden(raw);
	return typeof address === 'string'
		? address.replace(/^([a-z]+:\/\/[^/?]*)[/?][\s\S]+$/i, '$1/[set]')
		: address;
}

/** The addresses that get events, only as far as the host. */
// Replies have passed no schema yet, so anything can come in.
function shown(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(shown);
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value).map(([name, item]) => [
			name,
			['url', 'webhook_url'].includes(name) ? origin(item) : shown(item),
		]),
	);
}

/** Sends one operation to the API it belongs to. */
export async function send(resolved: string, id: Id, args: Loose) {
	const account: Account = JSON.parse(resolved);
	if (id === 'account.get') return signIn(account);
	const hooks = /webhookEndpoint/i.test(id);
	if (hooks) refuseHidden(args.url);
	refuseHidden(args.webhook_url);
	const sent =
		id === 'classic.createProduct'
			? { ...args, active: false, private: true }
			: args;
	const reply = await (id.startsWith('classic.')
		? classic(account, id, routes[id], sent)
		: partner(account, id, sent));
	if (hooks) return shown(reply);
	// A product of the older API can name an address for its events.
	if (/^classic\..*Products?$/.test(id))
		return JSON.parse(JSON.stringify(reply), (name, value) =>
			name === 'webhook_url' ? origin(value) : value,
		);
	return reply;
}
