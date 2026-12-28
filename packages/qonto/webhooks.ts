import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { Unchecked } from './client';
import { send, sendAuthorized, withRenewal } from './client';
import type { Route } from './endpoints/routes';
import { routes } from './endpoints/routes';
import type { QontoContext, QontoPluginOptions } from './index';

type Headers = RawWebhookRequest['headers'];
type Delivery = { headers: Headers; rawBody?: string; url?: string };

// A header given twice is ambiguous, so it counts as missing.
function header(headers: Headers, name: string) {
	const found = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = found[0]?.[1];
	return found.length === 1 && typeof value === 'string' ? value : undefined;
}
// The body is untrusted until the signature is checked.
function json(body: Unchecked): Unchecked {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return;
	}
}

const events = {
	'transactions.created': 'v1/transactions:created',
	'transactions.updated': 'v1/transactions:updated',
	'bankAccounts.created': 'v1/accounts:created',
	'bankAccounts.updated': 'v1/accounts:updated',
	'organization.suspended': 'v1/organizations:suspended',
	'organization.deactivated': 'v1/organizations:deactivated',
	'memberships.created': 'v1/memberships:created',
	'memberships.updated': 'v1/memberships:updated',
	'cards.created': 'v1/cards:created',
	'cards.activated': 'v1/cards:activated',
	'cards.unlocked': 'v1/cards:unlocked',
	'cards.locked': 'v1/cards:locked',
	'cards.nicknameUpdated': 'v1/cards:nickname_updated',
	'cards.optionsUpdated': 'v1/cards:options_updated',
	'cards.limitsUpdated': 'v1/cards:limits_updated',
	'cards.restrictionsUpdated': 'v1/cards:restrictions_updated',
	'cards.deactivated': 'v1/cards:deactivated',
	'cards.discarded': 'v1/cards:discarded',
	'cards.expired': 'v1/cards:expired',
	'beneficiaries.created': 'v1/beneficiaries:created',
	'beneficiaries.updated': 'v1/beneficiaries:updated',
	'beneficiaries.deleted': 'v1/beneficiaries:deleted',
	'sepaTransfers.created': 'v1/transfers:created',
	'sepaTransfers.processing': 'v1/transfers:processing',
	'sepaTransfers.settled': 'v1/transfers:settled',
	'sepaTransfers.declined': 'v1/transfers:declined',
	'sepaTransfers.canceled': 'v1/transfers:canceled',
	'recurringTransfers.created': 'v1/recurring-transfers:created',
	'recurringTransfers.canceled': 'v1/recurring-transfers:canceled',
	'paymentLinks.created': 'v1/payment-links:created',
	'paymentLinks.updated': 'v1/payment-links:updated',
	'paymentLinks.connectionEnabled':
		'v1/payment-links-connections:connection_enabled',
	'paymentLinks.connectionRevoked':
		'v1/payment-links-connections:connection_revoked',
	'directDebitMandates.accepted': 'v1/sepa-direct-debit-mandates:accepted',
	'directDebitCollections.onHold': 'v1/sepa-direct-debit-collections:on_hold',
	'directDebitCollections.completed':
		'v1/sepa-direct-debit-collections:completed',
	'directDebitCollections.failed': 'v1/sepa-direct-debit-collections:failed',
	'directDebitCollections.returned':
		'v1/sepa-direct-debit-collections:returned',
	'directDebitCollections.refunded':
		'v1/sepa-direct-debit-collections:refunded',
	'terminals.authorized': 'v1/terminal-payments:authorized',
	'terminals.refused': 'v1/terminal-payments:refused',
	'clients.created': 'v1/clients:created',
	'clients.updated': 'v1/clients:updated',
	'clients.deleted': 'v1/clients:deleted',
	'products.created': 'v1/products:created',
	'products.updated': 'v1/products:updated',
	'products.deleted': 'v1/products:deleted',
	'clientInvoices.changed': 'v1/client-invoices',
	'consents.revoked': 'v1/consent-revocations',
} as const;
const about: Record<Event, string> = {
	'transactions.created': 'A transaction was created.',
	'transactions.updated': 'A transaction was updated.',
	'bankAccounts.created': 'A business account was created.',
	'bankAccounts.updated': 'A business account was updated.',
	'organization.suspended': 'The company account was suspended.',
	'organization.deactivated': 'The company account was deactivated.',
	'memberships.created': 'A member was created.',
	'memberships.updated': 'A member was updated.',
	'cards.created': 'A card changed: created.',
	'cards.activated': 'A card changed: activated.',
	'cards.unlocked': 'A card changed: unlocked.',
	'cards.locked': 'A card changed: locked.',
	'cards.nicknameUpdated': 'A card changed: nickname updated.',
	'cards.optionsUpdated': 'A card changed: options updated.',
	'cards.limitsUpdated': 'A card changed: limits updated.',
	'cards.restrictionsUpdated': 'A card changed: restrictions updated.',
	'cards.deactivated': 'A card changed: deactivated.',
	'cards.discarded': 'A card changed: discarded.',
	'cards.expired': 'A card changed: expired.',
	'beneficiaries.created': 'A beneficiary was created.',
	'beneficiaries.updated': 'A beneficiary was updated.',
	'beneficiaries.deleted': 'A beneficiary was deleted.',
	'sepaTransfers.created': 'A transfer changed: created.',
	'sepaTransfers.processing': 'A transfer changed: processing.',
	'sepaTransfers.settled': 'A transfer changed: settled.',
	'sepaTransfers.declined': 'A transfer changed: declined.',
	'sepaTransfers.canceled': 'A transfer changed: canceled.',
	'recurringTransfers.created': 'A transfer that repeats was created.',
	'recurringTransfers.canceled': 'A transfer that repeats was canceled.',
	'paymentLinks.created': 'A payment link was created.',
	'paymentLinks.updated': 'A payment link was updated.',
	'paymentLinks.connectionEnabled':
		'Payment links for the company changed: connection enabled.',
	'paymentLinks.connectionRevoked':
		'Payment links for the company changed: connection revoked.',
	'directDebitMandates.accepted': 'A client signed a direct debit mandate.',
	'directDebitCollections.onHold':
		'A direct debit collection changed: on hold.',
	'directDebitCollections.completed':
		'A direct debit collection changed: completed.',
	'directDebitCollections.failed': 'A direct debit collection changed: failed.',
	'directDebitCollections.returned':
		'A direct debit collection changed: returned.',
	'directDebitCollections.refunded':
		'A direct debit collection changed: refunded.',
	'terminals.authorized': 'A payment on a card terminal was authorized.',
	'terminals.refused': 'A payment on a card terminal was refused.',
	'clients.created': 'A client was created.',
	'clients.updated': 'A client was updated.',
	'clients.deleted': 'A client was deleted.',
	'products.created': 'A product was created.',
	'products.updated': 'A product was updated.',
	'products.deleted': 'A product was deleted.',
	'clientInvoices.changed':
		'A client invoice was created or changed. status says where it is.',
	'consents.revoked': 'Someone took back the permission this connection had.',
};
const describe = (event: Event) => about[event];
const text = z.string().nullish();
// Each delivery names the event and the record. Amounts, names and account numbers
// stay out of what a handler gets: read the record by its ID.
const record = z.looseObject({
	event: text,
	id: text,
	payment_link_id: text,
	status: text,
	bank_account_id: text,
	beneficiary_id: text,
	transaction_id: text,
	recurring_transfer_id: text,
	direct_debit_subscription_id: text,
	terminal_id: text,
	client_id: text,
	bank_account: z.looseObject({ id: text }).nullish(),
});
// The reference puts the fields of a client invoice at the top, and its example puts
// them in data like all others. Both are read.
const payload = z.looseObject({
	id: z.string(),
	type: z.string(),
	subscription_id: text,
	organization_id: text,
	created_at: text,
	status: text,
	data: record.nullish(),
});
const response = z.object({
	event: z.string(),
	id: z.string(),
	organizationId: z.string().optional(),
	at: z.string().optional(),
	recordId: z.string().optional(),
	status: z.string().optional(),
	bankAccountId: z.string().optional(),
	beneficiaryId: z.string().optional(),
	transactionId: z.string().optional(),
	recurringTransferId: z.string().optional(),
	directDebitSubscriptionId: z.string().optional(),
	terminalId: z.string().optional(),
});
const nameOf = ({ type, data }: z.infer<typeof payload>) =>
	type + (data?.event ? ':' + data.event : '');
const typeOf = (_: Headers, body: Unchecked) => {
	const found = payload.safeParse(body).data;
	return found && nameOf(found);
};
const dataOf = (_: Headers, body: Unchecked) => {
	const found = payload.safeParse(body).data;
	if (!found) return;
	const { data } = found;
	const maybe = (value: string | null | undefined) => value ?? undefined;
	return {
		event: nameOf(found),
		// Qonto sends an event again until it is answered in time, with the same ID.
		id: found.id,
		organizationId: maybe(found.organization_id),
		at: maybe(found.created_at),
		// The ID of an invoice event is the ID of the invoice.
		recordId: data ? maybe(data.id ?? data.payment_link_id) : found.id,
		status: maybe(data ? data.status : found.status),
		bankAccountId: maybe(data?.bank_account_id ?? data?.bank_account?.id),
		beneficiaryId: maybe(data?.beneficiary_id),
		transactionId: maybe(data?.transaction_id),
		recurringTransferId: maybe(data?.recurring_transfer_id),
		directDebitSubscriptionId: maybe(data?.direct_debit_subscription_id),
		terminalId: maybe(data?.terminal_id),
	};
};
const SIGNATURE = 'x-qonto-signature';
const fromVendor = (headers: Headers) =>
	header(headers, SIGNATURE) !== undefined;

// Qonto sends t=<seconds>,v1=<hex> and signs the time, a dot and the raw body.
function verify({ headers, rawBody }: Delivery, secret: string) {
	const [, time, given] =
		/^t=(\d{1,12}),v1=([0-9a-f]{64})$/i.exec(
			header(headers, SIGNATURE)?.replace(/\s/g, '') ?? '',
		) ?? [];
	if (!secret || rawBody === undefined || !time || !given) return false;
	return (
		// An old time means that someone sends a delivery again.
		Math.abs(Date.now() / 1000 - Number(time)) <= 300 &&
		timingSafeEqual(
			Buffer.from(given, 'hex'),
			createHmac('sha256', secret)
				.update(time + '.' + rawBody)
				.digest(),
		)
	);
}

type Account = Parameters<typeof sendAuthorized>[0];
const markOf = (target: string) =>
	createHash('sha256').update(target).digest('hex').slice(0, 16);
const subscription = z.looseObject({
	id: z.string(),
	callback_url: z.string(),
	types: z.array(z.string()).nullish(),
});
const LABEL = 'Corsair';

// The operation hides addresses. Here they tell our own webhooks from others.
async function hooksAt(ctx: Account, isOurs: (url: string) => boolean) {
	const { maskUrls: _, ...route }: Route = routes['webhookSubscriptions.list'];
	const found: z.infer<typeof subscription>[] = [];
	for (let page = 1; page; ) {
		const reply = z
			.looseObject({
				subscriptions: z.array(subscription),
				meta: z.looseObject({ next_page: z.number().nullish() }).nullish(),
			})
			.parse(
				await withRenewal(ctx, 'write', (key) =>
					send(
						key,
						'webhookSubscriptions.list',
						{ page, per_page: 100 },
						route,
					),
				),
			);
		found.push(...reply.subscriptions.filter((s) => isOurs(s.callback_url)));
		const next = reply.meta?.next_page ?? 0;
		page = next > page ? next : 0;
	}
	return found;
}
const remove = (ctx: Account, id: string) =>
	sendAuthorized(ctx, 'webhookSubscriptions.delete', { id }).catch((error) => {
		// Someone else removed it already.
		if (!(error instanceof ApiError && error.status === 404)) throw error;
	});

type Event = keyof typeof events;
type Data = z.infer<typeof response>;

function eventOf(headers: Headers, body: Unchecked): Event | undefined {
	const type = typeOf(headers, json(body));
	// Object.keys widens the names of our own constant to string.
	return (Object.keys(events) as Event[]).find((name) => events[name] === type);
}
export const match = ({ headers, body }: RawWebhookRequest) =>
	fromVendor(headers) && eventOf(headers, body) !== undefined;

export const webhookContract = {
	verify: (request, secret) => verify(request, secret),
	eventName: ({ headers, rawBody }) => eventOf(headers, rawBody) ?? null,
	// One subscription can hold every kind of event, but Qonto refuses all of them
	// when the sign-in lacks the permission for one. So each kind gets its own, and
	// the kinds this account may not read are left out.
	async subscribe(ctx: Account, { target, secret }) {
		const before = await hooksAt(ctx, (url) => url === target);
		const kinds = [
			...new Set(Object.values(events).map((e) => e.split(':')[0]!)),
		];
		const made: string[] = [];
		let denied: Unchecked;
		let asking: string | undefined;
		try {
			for (const kind of kinds)
				try {
					asking = kind;
					// The secret can't be changed later, so an older one of ours is no use.
					const reply = await sendAuthorized(
						ctx,
						'webhookSubscriptions.create',
						{
							body: {
								callback_url: target,
								types: [kind],
								secret,
								description: LABEL,
							},
						},
					);
					made.push(z.looseObject({ id: z.string() }).parse(reply).id);
				} catch (error) {
					if (!(error instanceof ApiError && error.status === 403)) throw error;
					denied = error;
				}
			if (!made.length) throw denied;
		} catch (error) {
			// Nothing would know about these. The first error says what went wrong.
			// One can be there although its answer was lost: on our address, of the kind that was
			// asked for last, and new. After a refusal there is none.
			const refused =
				error instanceof ApiError && error.status < 500 && error.status !== 408;
			const lost = refused ? undefined : asking;
			const now = lost
				? await hooksAt(ctx, (url) => url === target).catch(() => [])
				: [];
			const known = new Set(before.map(({ id }) => id));
			const ours = new Set([
				...made,
				...now
					.filter(({ id, types }) => !known.has(id) && types?.join() === lost)
					.map(({ id }) => id),
			]);
			const undone = await Promise.allSettled(
				[...ours].map((id) => remove(ctx, id)),
			);
			const left = undone.filter(({ status }) => status === 'rejected').length;
			if (left) {
				const message =
					'Qonto webhook setup failed, and ' +
					left +
					' new subscriptions could not be removed. Delete them with webhookSubscriptions.delete: their description is ' +
					LABEL +
					'. ' +
					(error instanceof Error ? error.message : '');
				if (!(error instanceof ApiError)) throw new Error(message);
				// The status and the wait of the first error still say what to do next.
				const { request, url, status, statusText, retryAfter } = error;
				throw new ApiError(
					request,
					{ url, status, statusText, ok: false, body: { message } },
					message,
					{ retryAfter },
				);
			}
			if (error === denied)
				throw new WebhookSubscribeError('missing_scope', 'webhook');
			throw error;
		}
		// The new ones work by now. One of an older try that stays does not undo that:
		// unsubscribe looks for everything on this address.
		await Promise.allSettled(before.map(({ id }) => remove(ctx, id)));
		return { vendorId: 'qonto@' + markOf(target) };
	},
	async unsubscribe(ctx: Account, { vendorId }) {
		const mark = vendorId.split('@')[1];
		// Only what is still on our address, also after a reconnect to another company.
		for (const { id } of await hooksAt(ctx, (url) => markOf(url) === mark))
			await remove(ctx, id);
	},
} satisfies PluginWebhookContract;

function hook(
	event: Event,
): CorsairWebhook<QontoContext, z.infer<typeof payload>, Data> {
	return {
		match: ({ headers, body }) => eventOf(headers, body) === event,
		handler: async (ctx, request) => {
			if (!request.hubVerified && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Qonto signature',
				};
			const body = json(request.rawBody) ?? request.payload;
			const data = response.safeParse(dataOf(request.headers, body));
			if (eventOf(request.headers, body) !== event || !data.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Qonto event',
				};
			return { success: true, data: data.data };
		},
	};
}

// Built from the names in events, so each one is there. fromEntries only knows strings.
export const webhookSchemas = Object.fromEntries(
	(Object.keys(events) as Event[]).map((event) => [
		event,
		{ payload, response, description: describe(event) },
	]),
) as Record<
	Event,
	{ description: string; payload: typeof payload; response: typeof response }
>;

export const webhooks = {
	transactions: {
		created: hook('transactions.created'),
		updated: hook('transactions.updated'),
	},
	bankAccounts: {
		created: hook('bankAccounts.created'),
		updated: hook('bankAccounts.updated'),
	},
	organization: {
		suspended: hook('organization.suspended'),
		deactivated: hook('organization.deactivated'),
	},
	memberships: {
		created: hook('memberships.created'),
		updated: hook('memberships.updated'),
	},
	cards: {
		created: hook('cards.created'),
		activated: hook('cards.activated'),
		unlocked: hook('cards.unlocked'),
		locked: hook('cards.locked'),
		nicknameUpdated: hook('cards.nicknameUpdated'),
		optionsUpdated: hook('cards.optionsUpdated'),
		limitsUpdated: hook('cards.limitsUpdated'),
		restrictionsUpdated: hook('cards.restrictionsUpdated'),
		deactivated: hook('cards.deactivated'),
		discarded: hook('cards.discarded'),
		expired: hook('cards.expired'),
	},
	beneficiaries: {
		created: hook('beneficiaries.created'),
		updated: hook('beneficiaries.updated'),
		deleted: hook('beneficiaries.deleted'),
	},
	sepaTransfers: {
		created: hook('sepaTransfers.created'),
		processing: hook('sepaTransfers.processing'),
		settled: hook('sepaTransfers.settled'),
		declined: hook('sepaTransfers.declined'),
		canceled: hook('sepaTransfers.canceled'),
	},
	recurringTransfers: {
		created: hook('recurringTransfers.created'),
		canceled: hook('recurringTransfers.canceled'),
	},
	paymentLinks: {
		created: hook('paymentLinks.created'),
		updated: hook('paymentLinks.updated'),
		connectionEnabled: hook('paymentLinks.connectionEnabled'),
		connectionRevoked: hook('paymentLinks.connectionRevoked'),
	},
	directDebitMandates: { accepted: hook('directDebitMandates.accepted') },
	directDebitCollections: {
		onHold: hook('directDebitCollections.onHold'),
		completed: hook('directDebitCollections.completed'),
		failed: hook('directDebitCollections.failed'),
		returned: hook('directDebitCollections.returned'),
		refunded: hook('directDebitCollections.refunded'),
	},
	terminals: {
		authorized: hook('terminals.authorized'),
		refused: hook('terminals.refused'),
	},
	clients: {
		created: hook('clients.created'),
		updated: hook('clients.updated'),
		deleted: hook('clients.deleted'),
	},
	products: {
		created: hook('products.created'),
		updated: hook('products.updated'),
		deleted: hook('products.deleted'),
	},
	clientInvoices: { changed: hook('clientInvoices.changed') },
	consents: { revoked: hook('consents.revoked') },
};

type Hooks = QontoPluginOptions['webhookHooks'];
type Tree = Record<string, Record<string, ReturnType<typeof guard>>>;
// Every event has the same types, so one of them stands for all.
type EventHook = NonNullable<
	NonNullable<NonNullable<Hooks>['transactions']>['created']
>;

// A `before` hook would otherwise run on a delivery nobody has checked yet.
function guard(hook: EventHook): EventHook {
	const { before } = hook;
	if (!before) return hook;
	return {
		...hook,
		before: async (ctx, request) =>
			request.hubVerified || verify(request, ctx.key)
				? before(ctx, request)
				: { ctx, args: request, continue: true },
	};
}
export function protect(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	const tree: Tree = {};
	for (const [group, entries] of Object.entries(hooks)) {
		tree[group] = {};
		// Every event shares one hook type. Object.entries loses which one it was.
		for (const [name, entry] of Object.entries(entries ?? {}))
			if (entry) tree[group][name] = guard(entry as EventHook);
	}
	return tree;
}
