import { ApiError } from 'corsair/http';
import { hidden, refuseExample, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import type { Problem, Target } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

const HOSTS: Partial<Record<string, string>> = {
	production: 'https://www.fanbasis.com',
	sandbox: 'https://api-sandbox.commas.net',
};
/** Commas explains a refusal in a sentence and has no codes. The sentence can hold an amount or a name, so the ones its reference lists are said in our words. */
const REASONS: [RegExp, string][] = [
	[
		/already processed/i,
		'a request with this idempotency_key was made in the last 10 minutes. The first one went through, so do not send it again',
	],
	[
		/no authorized subscription/i,
		'this customer has no authorized subscription with you, so the saved payment method cannot be charged. The id can still be right',
	],
	[
		/exceeds remaining refundable/i,
		'the refund is more than what is left of the payment. transactions.get shows earlier refunds',
	],
	[
		/failed to refund/i,
		'the payment could not be refunded. A bank transfer can be refunded only once it has settled',
	],
	[
		/not found or not active/i,
		'there is no active subscription with this id. It may be cancelled already',
	],
	[/must be active/i, 'the subscription is not active'],
	[
		/proration is not enabled/i,
		'upgrades are not turned on for this account. Commas support can do that',
	],
	[
		/downgrade not allowed/i,
		'the new plan has to cost more than the present one',
	],
	[/not subscribed to/i, 'this webhook is not subscribed to that event'],
	[
		/invalid discount code id/i,
		'the id of a discount code is the one in letters, from discountCodes.list',
	],
];
const SCOPES = [
	'checkout-sessions',
	'refunds',
	'payments',
	'webhooks',
	'customers',
	'subscriptions',
	'invoices',
];

// A failed reply has passed no schema, so its body can be anything.
const problem =
	(sandbox: boolean) =>
	(status: number, body: unknown, id: string): Problem => {
		const { message, errors } = Object(body);
		const words = typeof message === 'string' ? message : '';
		const named = /required scope\(s\):(.*)/i.exec(words)?.[1] ?? '';
		const scopes = SCOPES.filter((scope) => named.includes(scope));
		return {
			text:
				status === 401
					? 'the API key was not accepted. A key works only in the environment it was made in'
					: status === 403
						? scopes.length
							? `the API key lacks the permission ${scopes.join(', ')}`
							: 'the API key lacks the permission for this, or the account has no API access'
						: status === 404 && sandbox && id.startsWith('invoices.')
							? 'invoices do not exist in the sandbox'
							: REASONS.find(([sentence]) => sentence.test(words))?.[1],
			fields: Object.keys(Object(errors)),
		};
	};

/** The address of a webhook can hold a key of the system it goes to. The signing secret is shown only when the webhook is made. */
// Replies have passed no schema yet, so anything can come in.
function masked(reply: unknown, created = false) {
	const { data } = Object(reply);
	for (const row of [data].flat()) {
		if (Object(row).webhook_url) row.webhook_url = hidden(row.webhook_url);
		if (!created && Object(row).secret_key !== undefined)
			row.secret_key = undefined;
	}
	return reply;
}

/** Sends one operation, with addresses as Commas gives them. */
export async function request(resolved: string, id: Id, args: Loose) {
	const {
		key,
		environment = 'production',
	}: { key: string; environment?: string } = JSON.parse(resolved);
	const base = HOSTS[environment.trim().toLowerCase()];
	if (!base) throw new Error('Commas: environment is production or sandbox.');
	const target: Target = {
		base,
		headers: { 'x-api-key': key },
		secrets: [key],
	};
	return run(id, routes[id], target, args, problem(base === HOSTS.sandbox));
}

/**
 * Lists show a payment by a number, while the reference asks for its id in letters. Digits alone could be
 * read as the id of another payment, so they count only when Commas answers with the same number.
 */
async function found(resolved: string, args: Loose) {
	const { transactionId } = args;
	const number = /^\d+$/.test(String(transactionId));
	const missed =
		'Commas does not find this payment by its number, which does not mean that there is none. Nothing was changed. Give the order ID (ORD-...) or the id in letters: paymentId of the event payment.succeeded.';
	// `unknown`, because anything can be thrown. Only a "not found" for a number is explained here, and it stays the error of the API.
	const explained = (error: unknown) => {
		if (!number || !(error instanceof ApiError) || error.status !== 404)
			throw error;
		const { request: sent, url, status, statusText, retryAfter } = error;
		throw new ApiError(
			sent,
			{ url, ok: false, status, statusText, body: undefined },
			missed,
			{ retryAfter },
		);
	};
	const reply = await request(resolved, 'transactions.get', {
		transactionId,
	}).catch(explained);
	if (number && String(Object(Object(reply).data).id) !== String(transactionId))
		throw new Error(missed);
	return reply;
}

// Replies have passed no schema yet, so an email can be missing or anything else.
const same = (value: unknown) =>
	String(value ?? '')
		.trim()
		.toLowerCase();

/**
 * Commas drops a customer it does not know from the search and lists everyone, with a good status. So the
 * customer is looked up first, and each row has to be theirs. The lists show another id for a buyer, which
 * leaves the email to compare. The product is compared as well.
 */
async function narrowed(
	resolved: string,
	id: 'transactions.list' | 'subscriptions.list',
	args: Loose,
) {
	const { customer_id, product_id } = args;
	const known =
		customer_id === undefined
			? undefined
			: await request(resolved, 'customers.listPaymentMethods', {
					customerId: customer_id,
				});
	const email = same(Object(Object(Object(known).data).customer).email);
	const reply = await request(resolved, id, args);
	const { transactions, subscribers } = Object(Object(reply).data);
	const unused = (why: string) =>
		new Error(`Commas ${id}: ${why}, so this search was not used.`);
	for (const row of [transactions ?? subscribers ?? []].flat()) {
		const { fan, customer, product, service } = Object(row);
		if (known) {
			const theirs = same(Object(fan ?? customer).email);
			if (!email || !theirs)
				throw unused(
					'a customer comes without an email, which leaves nothing to check the answer by. Read the list without customer_id and look at each row',
				);
			if (theirs !== email)
				throw unused(
					'the answer has other customers in it too. Take customer_id from customers.list, or read the list without it',
				);
		}
		if (product_id !== undefined) {
			const shown = String(Object(product).id ?? Object(service).id ?? '');
			// A number where letters were asked for can be the same product.
			if (!shown || (/^\d+$/.test(shown) && !/^\d+$/.test(String(product_id))))
				throw unused(
					'a row does not show its product by the id in letters, so the answer cannot be checked. Read the list without product_id and look at each row',
				);
			if (shown !== String(product_id))
				throw unused(
					'the answer has other products in it too. Take product_id, the id in letters, from products.list, or read the list without it',
				);
		}
	}
	return reply;
}

/** The keys in the documentation. Used by several people or for several payments, one would hide a payment behind another. */
const PRINTED = ['charge-2026-09-01-001', 'refund-2026-09-01-001'];

/** A charge is paid when its status is "succeeded". A bank payment can be accepted and still be under way. */
// Replies have passed no schema yet, so anything can come in.
function charged(reply: unknown) {
	const status = String(Object(Object(reply).data).status ?? '');
	if (!Object(Object(reply).data).charge_id || /^succeeded$/i.test(status))
		return reply;
	if (/^(fail|declin|cancel|reject|refus|expir|error|void)/i.test(status))
		throw new Error(
			'Commas customers.charge: the charge failed, so nothing was paid. Look at transactions.list before you try again.',
		);
	return {
		...Object(reply),
		note: 'Not paid yet: the charge is still in progress. Do not charge again. transactions.list shows it once it is paid.',
	};
}

/** The call can work while the test event does not go out. */
// Replies have passed no schema yet, so anything can come in.
function refuseUnsent(reply: unknown) {
	const { event_sent, response_status } = Object(Object(reply).data);
	if (event_sent !== false) return;
	const answer = /^\d{3}$/.test(String(response_status))
		? `, and that the address answered ${response_status}`
		: '';
	throw new Error(
		`Commas webhooks.test: the reply says that the test event was not sent${answer}. Check the outcome before retrying.`,
	);
}

/** Sends one operation with an API key. */
export async function send(resolved: string, id: Id, args: Loose) {
	if (id === 'webhooks.create') {
		refuseHidden(args.webhook_url);
		refuseExample(args.webhook_url);
	}
	if (id === 'invoices.create')
		refuseExample(
			Object(args.newInvoiceRecipient).email,
			args.ccEmail,
			args.bccEmail,
		);
	if (PRINTED.includes(String(args.idempotency_key)))
		throw new Error(
			`Commas ${id}: this idempotency_key stands in the documentation. Make one of your own. Nothing was sent.`,
		);
	if (id === 'transactions.get') return found(resolved, args);
	if (id === 'transactions.refund' && /^\d+$/.test(String(args.transactionId)))
		await found(resolved, args);
	if (id === 'transactions.list' || id === 'subscriptions.list')
		return narrowed(resolved, id, args);
	const reply = await request(resolved, id, args);
	if (id === 'customers.charge') return charged(reply);
	if (id === 'webhooks.test') refuseUnsent(reply);
	return id.startsWith('webhooks.') || id === 'checkoutSessions.get'
		? masked(reply, id === 'webhooks.create')
		: reply;
}
