import { createPublicKey, verify as verifySignature } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type {
	FattureincloudContext,
	FattureincloudPluginOptions,
} from './index';
import { publicKey } from './public-key';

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
function json(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return;
	}
}

const events = {
	'archiveDocuments.create': 'archive_documents.create',
	'archiveDocuments.delete': 'archive_documents.delete',
	'archiveDocuments.update': 'archive_documents.update',
	'cashbook.create': 'cashbook.create',
	'cashbook.delete': 'cashbook.delete',
	'cashbook.update': 'cashbook.update',
	'entities.allCreate': 'entities.all.create',
	'entities.allDelete': 'entities.all.delete',
	'entities.allUpdate': 'entities.all.update',
	'entities.clientsCreate': 'entities.clients.create',
	'entities.clientsDelete': 'entities.clients.delete',
	'entities.clientsUpdate': 'entities.clients.update',
	'entities.create': 'entities.create',
	'entities.suppliersCreate': 'entities.suppliers.create',
	'entities.suppliersDelete': 'entities.suppliers.delete',
	'entities.suppliersUpdate': 'entities.suppliers.update',
	'issuedDocuments.allCreate': 'issued_documents.all.create',
	'issuedDocuments.allDelete': 'issued_documents.all.delete',
	'issuedDocuments.allEmailSent': 'issued_documents.all.email_sent',
	'issuedDocuments.allUpdate': 'issued_documents.all.update',
	'issuedDocuments.create': 'issued_documents.create',
	'issuedDocuments.creditNotesCreate': 'issued_documents.credit_notes.create',
	'issuedDocuments.creditNotesDelete': 'issued_documents.credit_notes.delete',
	'issuedDocuments.creditNotesEmailSent':
		'issued_documents.credit_notes.email_sent',
	'issuedDocuments.creditNotesUpdate': 'issued_documents.credit_notes.update',
	'issuedDocuments.delete': 'issued_documents.delete',
	'issuedDocuments.deliveryNotesCreate':
		'issued_documents.delivery_notes.create',
	'issuedDocuments.deliveryNotesDelete':
		'issued_documents.delivery_notes.delete',
	'issuedDocuments.deliveryNotesEmailSent':
		'issued_documents.delivery_notes.email_sent',
	'issuedDocuments.deliveryNotesUpdate':
		'issued_documents.delivery_notes.update',
	'issuedDocuments.eInvoicesStatusUpdate':
		'issued_documents.e_invoices.status_update',
	'issuedDocuments.invoicesCreate': 'issued_documents.invoices.create',
	'issuedDocuments.invoicesDelete': 'issued_documents.invoices.delete',
	'issuedDocuments.invoicesEmailSent': 'issued_documents.invoices.email_sent',
	'issuedDocuments.invoicesUpdate': 'issued_documents.invoices.update',
	'issuedDocuments.ordersCreate': 'issued_documents.orders.create',
	'issuedDocuments.ordersDelete': 'issued_documents.orders.delete',
	'issuedDocuments.ordersEmailSent': 'issued_documents.orders.email_sent',
	'issuedDocuments.ordersUpdate': 'issued_documents.orders.update',
	'issuedDocuments.proformasCreate': 'issued_documents.proformas.create',
	'issuedDocuments.proformasDelete': 'issued_documents.proformas.delete',
	'issuedDocuments.proformasEmailSent': 'issued_documents.proformas.email_sent',
	'issuedDocuments.proformasUpdate': 'issued_documents.proformas.update',
	'issuedDocuments.quotesCreate': 'issued_documents.quotes.create',
	'issuedDocuments.quotesDelete': 'issued_documents.quotes.delete',
	'issuedDocuments.quotesEmailSent': 'issued_documents.quotes.email_sent',
	'issuedDocuments.quotesUpdate': 'issued_documents.quotes.update',
	'issuedDocuments.receiptsCreate': 'issued_documents.receipts.create',
	'issuedDocuments.receiptsDelete': 'issued_documents.receipts.delete',
	'issuedDocuments.receiptsEmailSent': 'issued_documents.receipts.email_sent',
	'issuedDocuments.receiptsUpdate': 'issued_documents.receipts.update',
	'issuedDocuments.selfOwnInvoicesCreate':
		'issued_documents.self_own_invoices.create',
	'issuedDocuments.selfOwnInvoicesDelete':
		'issued_documents.self_own_invoices.delete',
	'issuedDocuments.selfOwnInvoicesEmailSent':
		'issued_documents.self_own_invoices.email_sent',
	'issuedDocuments.selfOwnInvoicesUpdate':
		'issued_documents.self_own_invoices.update',
	'issuedDocuments.selfSupplierInvoicesCreate':
		'issued_documents.self_supplier_invoices.create',
	'issuedDocuments.selfSupplierInvoicesDelete':
		'issued_documents.self_supplier_invoices.delete',
	'issuedDocuments.selfSupplierInvoicesEmailSent':
		'issued_documents.self_supplier_invoices.email_sent',
	'issuedDocuments.selfSupplierInvoicesUpdate':
		'issued_documents.self_supplier_invoices.update',
	'issuedDocuments.supplierOrdersCreate':
		'issued_documents.supplier_orders.create',
	'issuedDocuments.supplierOrdersDelete':
		'issued_documents.supplier_orders.delete',
	'issuedDocuments.supplierOrdersEmailSent':
		'issued_documents.supplier_orders.email_sent',
	'issuedDocuments.supplierOrdersUpdate':
		'issued_documents.supplier_orders.update',
	'issuedDocuments.update': 'issued_documents.update',
	'issuedDocuments.workReportsCreate': 'issued_documents.work_reports.create',
	'issuedDocuments.workReportsDelete': 'issued_documents.work_reports.delete',
	'issuedDocuments.workReportsEmailSent':
		'issued_documents.work_reports.email_sent',
	'issuedDocuments.workReportsUpdate': 'issued_documents.work_reports.update',
	'products.create': 'products.create',
	'products.delete': 'products.delete',
	'products.stockUpdate': 'products.stock_update',
	'products.update': 'products.update',
	'receipts.create': 'receipts.create',
	'receipts.delete': 'receipts.delete',
	'receipts.update': 'receipts.update',
	'receivedDocuments.create': 'received_documents.create',
	'receivedDocuments.delete': 'received_documents.delete',
	'receivedDocuments.eInvoicesReceive': 'received_documents.e_invoices.receive',
	'receivedDocuments.update': 'received_documents.update',
	'taxes.create': 'taxes.create',
	'taxes.delete': 'taxes.delete',
	'taxes.update': 'taxes.update',
} as const;
const PREFIX = 'it.fattureincloud.webhooks.';
const ISSUER = 'https://api-v2.fattureincloud.it';
const describe = (event: Event) =>
	'Fatture in Cloud sent ' +
	events[event] +
	'. Read the records with their IDs to see what changed.';

const id = z.union([z.number(), z.string()]);
const ids = z.object({ ids: z.array(id) });
// A notice holds IDs only. In binary mode the rest is in ce-* headers.
const payload = z.looseObject({
	data: ids,
	id: z.string().optional(),
	type: z.string().optional(),
	subject: z.string().optional(),
	time: z.string().optional(),
});
const response = z.object({
	id: z.string().describe('The same when a notice is sent again.'),
	companyId: z.string(),
	time: z.string().optional(),
	ids: z.array(id).describe('The records that changed.'),
});

type Field = 'id' | 'type' | 'subject' | 'time';
// Structured mode puts these in the body, binary mode in headers.
function field(headers: Headers, body: unknown, name: Field) {
	const inBody =
		body && typeof body === 'object' && 'specversion' in body
			? (body as Partial<Record<Field, unknown>>)[name]
			: undefined;
	const value = inBody ?? header(headers, 'ce-' + name);
	return typeof value === 'string' ? value : undefined;
}
const typeOf = (headers: Headers, body: unknown) => {
	const type = field(headers, body, 'type');
	return type?.startsWith(PREFIX) ? type.slice(PREFIX.length) : undefined;
};
const dataOf = (headers: Headers, body: unknown) => ({
	id: field(headers, body, 'id'),
	companyId: /^company:(\d+)$/.exec(field(headers, body, 'subject') ?? '')?.[1],
	time: field(headers, body, 'time'),
	ids:
		body && typeof body === 'object' && 'data' in body
			? (body.data as { ids?: unknown } | null)?.ids
			: undefined,
});
const fromVendor = (headers: Headers) =>
	header(headers, 'user-agent') === 'FattureInCloud/API-WEBHOOK' ||
	header(headers, 'ce-source') === ISSUER;

const CHALLENGE = 'x-fic-verification-challenge';
const claims = z.object({
	iss: z.literal(ISSUER),
	exp: z.number(),
	aud: z.union([z.string(), z.array(z.string())]),
	jti: z.string().optional(),
	sub: z.string().optional(),
});
const decode = (part = '') =>
	JSON.parse(Buffer.from(part, 'base64url').toString('utf8'));
// The rest of the address can say whose notice it is, so only the challenge that
// Fatture in Cloud adds is left out.
const address = (url: string) => {
	const { origin, pathname, searchParams } = new URL(url);
	searchParams.delete(CHALLENGE);
	searchParams.sort();
	return origin + pathname.replace(/\/$/, '') + '?' + searchParams;
};

/**
 * Checks the ES256 token against the vendor's published key. That key signs for
 * every app, so the token must also name our own address: without that, anyone
 * could send us a token they got for theirs.
 */
function signed({ headers, url }: Delivery, secret: string) {
	try {
		const token = /^Bearer (\S+)$/.exec(header(headers, 'authorization') ?? '');
		const [head, body, signature, ...rest] = token?.[1]?.split('.') ?? [];
		if (!head || !body || !signature || rest.length) return;
		if (decode(head).alg !== 'ES256') return;
		const valid = verifySignature(
			'sha256',
			Buffer.from(head + '.' + body),
			{ key: createPublicKey(publicKey), dsaEncoding: 'ieee-p1363' },
			Buffer.from(signature, 'base64url'),
		);
		if (!valid) return;
		const found = claims.parse(decode(body));
		if (found.exp * 1000 < Date.now()) return;
		const ours = [url, secret]
			.filter((v): v is string => /^https:\/\//.test(v ?? ''))
			.map(address);
		return [found.aud].flat().some((aud) => ours.includes(address(aud)))
			? found
			: undefined;
	} catch {
		return;
	}
}
function verify(delivery: Delivery, secret: string) {
	const found = signed(delivery, secret);
	if (!found) return false;
	const body = json(delivery.rawBody);
	return (
		found.jti !== undefined &&
		found.jti === field(delivery.headers, body, 'id') &&
		found.sub === field(delivery.headers, body, 'subject')
	);
}

type Event = keyof typeof events;
type Data = z.infer<typeof response>;

function eventOf(headers: Headers, body: unknown): Event | undefined {
	const type = typeOf(headers, json(body));
	return (Object.keys(events) as Event[]).find((name) => events[name] === type);
}
export const match = ({ headers, body }: RawWebhookRequest) =>
	fromVendor(headers) && eventOf(headers, body) !== undefined;

export const webhookContract = {
	verify: (request, secret) => verify(request, secret),
	eventName: ({ headers, rawBody }) => eventOf(headers, rawBody) ?? null,
	// The first request is a GET that wants its challenge back.
	handshake: (request, secret) => {
		const challenge =
			header(request.headers, CHALLENGE) ?? request.query[CHALLENGE];
		if (typeof challenge !== 'string') return null;
		return signed(request, secret)
			? { status: 200, body: { verification: challenge } }
			: { status: 401 };
	},
} satisfies PluginWebhookContract;

function hook(
	event: Event,
): CorsairWebhook<FattureincloudContext, z.infer<typeof payload>, Data> {
	return {
		match: ({ headers, body }) => eventOf(headers, body) === event,
		handler: async (ctx, request) => {
			if (!request.hubVerified && !verify(request, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Fatture in Cloud signature',
				};
			const body = json(request.rawBody) ?? request.payload;
			const data = response.safeParse(dataOf(request.headers, body));
			if (eventOf(request.headers, body) !== event || !data.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Fatture in Cloud event',
				};
			return { success: true, data: data.data };
		},
	};
}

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
	archiveDocuments: {
		create: hook('archiveDocuments.create'),
		delete: hook('archiveDocuments.delete'),
		update: hook('archiveDocuments.update'),
	},
	cashbook: {
		create: hook('cashbook.create'),
		delete: hook('cashbook.delete'),
		update: hook('cashbook.update'),
	},
	entities: {
		allCreate: hook('entities.allCreate'),
		allDelete: hook('entities.allDelete'),
		allUpdate: hook('entities.allUpdate'),
		clientsCreate: hook('entities.clientsCreate'),
		clientsDelete: hook('entities.clientsDelete'),
		clientsUpdate: hook('entities.clientsUpdate'),
		create: hook('entities.create'),
		suppliersCreate: hook('entities.suppliersCreate'),
		suppliersDelete: hook('entities.suppliersDelete'),
		suppliersUpdate: hook('entities.suppliersUpdate'),
	},
	issuedDocuments: {
		allCreate: hook('issuedDocuments.allCreate'),
		allDelete: hook('issuedDocuments.allDelete'),
		allEmailSent: hook('issuedDocuments.allEmailSent'),
		allUpdate: hook('issuedDocuments.allUpdate'),
		create: hook('issuedDocuments.create'),
		creditNotesCreate: hook('issuedDocuments.creditNotesCreate'),
		creditNotesDelete: hook('issuedDocuments.creditNotesDelete'),
		creditNotesEmailSent: hook('issuedDocuments.creditNotesEmailSent'),
		creditNotesUpdate: hook('issuedDocuments.creditNotesUpdate'),
		delete: hook('issuedDocuments.delete'),
		deliveryNotesCreate: hook('issuedDocuments.deliveryNotesCreate'),
		deliveryNotesDelete: hook('issuedDocuments.deliveryNotesDelete'),
		deliveryNotesEmailSent: hook('issuedDocuments.deliveryNotesEmailSent'),
		deliveryNotesUpdate: hook('issuedDocuments.deliveryNotesUpdate'),
		eInvoicesStatusUpdate: hook('issuedDocuments.eInvoicesStatusUpdate'),
		invoicesCreate: hook('issuedDocuments.invoicesCreate'),
		invoicesDelete: hook('issuedDocuments.invoicesDelete'),
		invoicesEmailSent: hook('issuedDocuments.invoicesEmailSent'),
		invoicesUpdate: hook('issuedDocuments.invoicesUpdate'),
		ordersCreate: hook('issuedDocuments.ordersCreate'),
		ordersDelete: hook('issuedDocuments.ordersDelete'),
		ordersEmailSent: hook('issuedDocuments.ordersEmailSent'),
		ordersUpdate: hook('issuedDocuments.ordersUpdate'),
		proformasCreate: hook('issuedDocuments.proformasCreate'),
		proformasDelete: hook('issuedDocuments.proformasDelete'),
		proformasEmailSent: hook('issuedDocuments.proformasEmailSent'),
		proformasUpdate: hook('issuedDocuments.proformasUpdate'),
		quotesCreate: hook('issuedDocuments.quotesCreate'),
		quotesDelete: hook('issuedDocuments.quotesDelete'),
		quotesEmailSent: hook('issuedDocuments.quotesEmailSent'),
		quotesUpdate: hook('issuedDocuments.quotesUpdate'),
		receiptsCreate: hook('issuedDocuments.receiptsCreate'),
		receiptsDelete: hook('issuedDocuments.receiptsDelete'),
		receiptsEmailSent: hook('issuedDocuments.receiptsEmailSent'),
		receiptsUpdate: hook('issuedDocuments.receiptsUpdate'),
		selfOwnInvoicesCreate: hook('issuedDocuments.selfOwnInvoicesCreate'),
		selfOwnInvoicesDelete: hook('issuedDocuments.selfOwnInvoicesDelete'),
		selfOwnInvoicesEmailSent: hook('issuedDocuments.selfOwnInvoicesEmailSent'),
		selfOwnInvoicesUpdate: hook('issuedDocuments.selfOwnInvoicesUpdate'),
		selfSupplierInvoicesCreate: hook(
			'issuedDocuments.selfSupplierInvoicesCreate',
		),
		selfSupplierInvoicesDelete: hook(
			'issuedDocuments.selfSupplierInvoicesDelete',
		),
		selfSupplierInvoicesEmailSent: hook(
			'issuedDocuments.selfSupplierInvoicesEmailSent',
		),
		selfSupplierInvoicesUpdate: hook(
			'issuedDocuments.selfSupplierInvoicesUpdate',
		),
		supplierOrdersCreate: hook('issuedDocuments.supplierOrdersCreate'),
		supplierOrdersDelete: hook('issuedDocuments.supplierOrdersDelete'),
		supplierOrdersEmailSent: hook('issuedDocuments.supplierOrdersEmailSent'),
		supplierOrdersUpdate: hook('issuedDocuments.supplierOrdersUpdate'),
		update: hook('issuedDocuments.update'),
		workReportsCreate: hook('issuedDocuments.workReportsCreate'),
		workReportsDelete: hook('issuedDocuments.workReportsDelete'),
		workReportsEmailSent: hook('issuedDocuments.workReportsEmailSent'),
		workReportsUpdate: hook('issuedDocuments.workReportsUpdate'),
	},
	products: {
		create: hook('products.create'),
		delete: hook('products.delete'),
		stockUpdate: hook('products.stockUpdate'),
		update: hook('products.update'),
	},
	receipts: {
		create: hook('receipts.create'),
		delete: hook('receipts.delete'),
		update: hook('receipts.update'),
	},
	receivedDocuments: {
		create: hook('receivedDocuments.create'),
		delete: hook('receivedDocuments.delete'),
		eInvoicesReceive: hook('receivedDocuments.eInvoicesReceive'),
		update: hook('receivedDocuments.update'),
	},
	taxes: {
		create: hook('taxes.create'),
		delete: hook('taxes.delete'),
		update: hook('taxes.update'),
	},
};

type Hooks = FattureincloudPluginOptions['webhookHooks'];
type Tree = Record<string, Record<string, ReturnType<typeof guard>>>;
// Every event has the same types, so one of them stands for all.
type EventHook = NonNullable<
	NonNullable<NonNullable<Hooks>['archiveDocuments']>['create']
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
		for (const [name, entry] of Object.entries(entries ?? {}))
			if (entry) tree[group][name] = guard(entry as EventHook);
	}
	return tree;
}
