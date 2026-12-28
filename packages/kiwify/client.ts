import { ApiError } from 'corsair/http';
import { hidden, refuseExample, refuseHidden, refusePrinted } from './address';
import { routes } from './endpoints/routes';
import type { Credentials } from './signin';
import { failure, forget, tokenFor } from './signin';
import type { Problem } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

/** The permission of the API key that each group of operations needs, as the reference names it. */
const PERMISSIONS: Record<string, string> = {
	account: 'stats',
	products: 'products',
	sales: 'sales',
	installmentPlans: 'scheduled_installments',
	balances: 'financial',
	payouts: 'financial',
	affiliates: 'affiliates',
	participants: 'events',
	webhooks: 'webhooks',
};
const permission = (id: Id) =>
	id === 'sales.refund'
		? 'sales_refund'
		: id === 'sales.getStats'
			? 'stats'
			: PERMISSIONS[id.split('.')[0]!];
const lacks = (id: Id) =>
	`the API key lacks the permission ${permission(id)}. Make a key in Kiwify that has it`;

/** Sends one operation, and once more with a new token when the token was refused. */
export async function request(resolved: string, id: Id, args: Loose) {
	const credentials: Credentials = JSON.parse(resolved);
	// The reference shows a refused token with status 400, and the service answers 401.
	let refused = false;
	// A key without the permission is a good key, so nobody is asked for another secret.
	let lacking = false;
	// `unknown`, because a failed reply has passed no schema.
	const problem = (status: number, body: unknown): Problem => {
		const { error, message } = Object(body);
		const said = `${error} ${message}`;
		// A 403 that does not speak of permissions can come from something in front of Kiwify.
		lacking = (
			status === 403
				? /scope|permiss/i
				: /insufficient[\s_]*(scope|permission)|missing[\s_]*scope/i
		).test(said);
		refused =
			!lacking &&
			error === 'auth_error' &&
			/token|no authentication/i.test(String(message));
		return {
			// Kiwify has fixed codes such as validation_error. Any other text could hold data.
			code: /^[a-z]{1,30}_error$/.test(String(error)) ? error : undefined,
			text:
				message === 'TRIAL_EVENT_PRODUCER_ONLY' ||
				error === 'TRIAL_EVENT_PRODUCER_ONLY'
					? 'trial and plan change events are only for your own products'
					: lacking
						? lacks(id)
						: status === 403
							? `Kiwify turned the request away. If that stays so, look whether the API key has the permission ${permission(id)}`
							: undefined,
		};
	};
	const once = (token: string) => {
		refused = false;
		lacking = false;
		return run(
			id,
			routes[id],
			{
				base: 'https://public-api.kiwify.com/v1',
				headers: {
					Authorization: `Bearer ${token}`,
					'x-kiwify-account-id': credentials.accountId,
				},
				secrets: [token, credentials.clientSecret],
			},
			args,
			problem,
		);
	};
	// Anything can be thrown; only a refusal by Kiwify counts.
	const denied = (error: unknown) =>
		error instanceof ApiError && !lacking && (error.status === 401 || refused);
	// A 401 means a bad key to everyone who reads it, and a good one would be thrown away. So a 401 about the
	// permission becomes a 403. Any other error passes as it is.
	const named = (error: unknown) =>
		error instanceof ApiError && lacking && error.status === 401
			? failure(
					id,
					403,
					lacks(id),
					error.retryAfter === undefined
						? null
						: String(error.retryAfter / 1000),
				)
			: error;
	const token = await tokenFor(id, credentials);
	try {
		return await once(token);
	} catch (error) {
		if (!denied(error)) throw named(error);
		// A refused token ran nothing.
		forget(credentials, token);
	}
	// Outside the block below, so a sign-in that fails keeps its own reason and waiting time.
	const renewed = await tokenFor(id, credentials);
	try {
		return await once(renewed);
	} catch (again) {
		throw denied(again)
			? failure(id, 401, 'the API key or the account ID was not accepted')
			: named(again);
	}
}

/** Shows of a webhook only the server it goes to, and leaves out the token that signs its events. */
// Replies have passed no schema yet, so anything can come in.
function shown(row: unknown, created = false) {
	const { token, ...rest } = Object(row);
	return {
		...rest,
		url: hidden(rest.url),
		...(created && token !== undefined && { token }),
	};
}

/** The key in the documentation. Someone has used it, so it would name an earlier payout. */
const PRINTED = '8606aae0-e036-4e55-998a-e0a8de7bf54f';
/** What Kiwify can take off the amount it shows afterwards: nothing, or its fee of R$ 3.67. */
const FEES = [0, 367];
/** A payout abroad costs US$ 1.00. The reply names no currency, so this difference is not proof of one. */
const FEE_ABROAD = 100;
const MINUTES = 5;

/**
 * Kiwify answers a repeated key with the payout it made the first time, and shows nothing but its id. So the
 * payout is read back, and compared with what was asked for.
 */
async function paidOut(resolved: string, args: Loose) {
	const key = String(args.idempotency_key).toLowerCase();
	if (key === PRINTED)
		throw new Error(
			'Kiwify payouts.create: this idempotency_key stands in the documentation. Make a new UUID. Nothing was paid out.',
		);
	const asked = Date.now();
	const reply = await request(resolved, 'payouts.create', args);
	const { id } = Object(reply);
	if (id === undefined || id === null) return reply;
	if (String(id).toLowerCase() !== key)
		throw new Error(
			'Kiwify payouts.create: the answer names another payout than the one asked for. Check the outcome before retrying: payouts.list shows what was made.',
		);
	const payout = await request(resolved, 'payouts.get', { id }).catch(
		() => undefined,
	);
	const { amount, created_at } = Object(payout);
	// Amounts are whole centavos. An empty text would count as 0, a very long one as Infinity, and a fraction can be rounded away.
	if (!payout || !/^\d{1,15}$/.test(String(amount)))
		return {
			...Object(reply),
			note: 'Requested. Its amount and status could not be read: look at payouts.get. Do not ask again with a new key.',
		};
	const less = Number(args.amount) - Number(amount);
	const same = FEES.includes(less);
	// Only the time proves that a payout is an earlier one. What Kiwify takes off the amount can differ by account,
	// and a time without its zone can look hours old.
	const earlier =
		/(Z|[+-]\d\d:?\d\d)$/i.test(String(created_at)) &&
		Date.parse(String(created_at)) < asked - MINUTES * 60_000;
	if (earlier && !same && less !== FEE_ABROAD)
		throw new Error(
			`Kiwify payouts.create: this idempotency_key belongs to an earlier payout of ${Number(amount)}. Nothing new was paid out. Another payout needs a new key.`,
		);
	const note = earlier
		? 'Kiwify made this payout earlier with the same idempotency_key. Nothing new was paid out.'
		: same
			? undefined
			: `Requested, but the amount shown is ${Number(amount)} and not what was asked for. Look at payouts.get. Do not ask again with a new key.`;
	return { ...Object(payout), ...(note && { note }) };
}

/** A boleto cannot be paid back the way it came. Said before the refund, while the reason is known. */
async function checkBoleto(resolved: string, { id }: Loose) {
	// Without the permission to read sales the refund goes on, and Kiwify decides.
	const sale = await request(resolved, 'sales.get', { id }).catch(
		() => undefined,
	);
	if (/boleto/i.test(String(Object(sale).payment_method)))
		throw new Error(
			'Kiwify sales.refund: this sale was paid by boleto, so give pixKey, a Pix key of the buyer under the CPF of the purchase. Nothing was refunded.',
		);
}

/** Sends one operation with an API key. */
export async function send(resolved: string, id: Id, args: Loose) {
	if (id === 'webhooks.create' || id === 'webhooks.update') {
		refuseHidden(args.url, args.token);
		refuseExample(args.url);
		refusePrinted(args.token);
	}
	if (id === 'payouts.create') return paidOut(resolved, args);
	if (id === 'sales.refund' && args.pixKey === undefined)
		await checkBoleto(resolved, args);
	const reply = await request(resolved, id, args);
	if (!id.startsWith('webhooks.') || id === 'webhooks.delete') return reply;
	const { data } = Object(reply);
	if (id !== 'webhooks.list') return shown(reply, id === 'webhooks.create');
	return Array.isArray(data)
		? { ...Object(reply), data: data.map((row) => shown(row)) }
		: reply;
}
