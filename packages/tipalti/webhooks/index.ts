import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { TipaltiContext } from '../index';
import { maskTipaltiBankDetails } from '../mask';

/**
 * Tipalti webhook event types (documentation.tipalti.com/docs/event-types),
 * grouped by what they are about. Each value is the envelope's `type`.
 */
export const TIPALTI_EVENTS = {
	bill: { updated: 'billUpdated', syncRequested: 'syncPayeeInvoices' },
	payee: {
		complianceDocumentRequestClosed: 'payeeComplianceDocumentRequestClosed',
		detailsChanged: 'payeeDetailsChanged',
		registrationScreeningStatus: 'payeeRegistrationScreeningStatus',
		requestedComplianceDocument: 'payeeRequestedComplianceDocument',
	},
	payer: { depositCompleted: 'payerDepositCompleted' },
	payment: {
		canceled: 'paymentCanceled',
		completed: 'paymentCompleted',
		deferred: 'paymentDeferred',
		error: 'paymentError',
		feesCollected: 'paymentFeesCollected',
		submitted: 'paymentSubmitted',
	},
	paymentGroup: {
		approved: 'paymentGroupApproved',
		declined: 'paymentGroupDeclined',
	},
} as const;

/** The header Tipalti signs each event in: `t=<unix seconds>,v1=<hex>[,v1=<hex>]`. */
export const TIPALTI_SIGNATURE_HEADER = 'tipalti-signature';

/** Tipalti: "Make sure the timestamp is 5 minutes or less before you receive the signature." */
export const TIPALTI_SIGNATURE_TOLERANCE_S = 300;

/**
 * The envelope every event shares (documentation.tipalti.com/docs/event-payload);
 * `eventData` depends on `type` and is absent for syncPayeeInvoices.
 */
export const tipaltiEventSchema = z
	.object({
		id: z.string(),
		type: z.string(),
		createdDate: z.string(),
		isTest: z.boolean().optional(),
		version: z.string().optional(),
		traceId: z.string().nullable().optional(),
		eventData: z.record(z.string(), z.unknown()).nullable().optional(),
	})
	.passthrough();

export type TipaltiEvent = z.infer<typeof tipaltiEventSchema>;

// `unknown` because a delivery body is a string or already-parsed JSON.
function decode(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body) as unknown;
	} catch {
		return undefined;
	}
}

function eventOf(body: unknown): TipaltiEvent | undefined {
	const parsed = tipaltiEventSchema.safeParse(decode(body));
	return parsed.success ? parsed.data : undefined;
}

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	const matches = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = matches.length === 1 ? matches[0]?.[1] : undefined;
	return typeof value === 'string' ? value.trim() : undefined;
}

/**
 * The secret stored on the account, used whole (Y90): a space or a comma in
 * it is part of the secret, never a separator. Tipalti signs with both the
 * new and the previous secret during a rotation, so one secret is enough.
 */
export function parseTipaltiSecrets(
	stored: string | null | undefined,
): string[] {
	const secret = (stored ?? '').trim();
	return secret ? [secret] : [];
}

/**
 * True when `signatureHeader` carries a `v1` that is the hex HMAC-SHA256 of
 * `<t>-<raw body>` with one of the secrets, and `t` is within five minutes of
 * now. During a secret's 24-hour rotation Tipalti sends two `v1` values (new
 * and previous secret); either one matching is enough.
 */
export function tipaltiSignatureValid(
	rawBody: string,
	signatureHeader: string | undefined,
	secrets: readonly string[],
	nowMs: number = Date.now(),
): boolean {
	if (!signatureHeader || secrets.length === 0) return false;
	// Tipalti's own example quotes the whole value.
	const parts = signatureHeader
		.replace(/^"|"$/g, '')
		.split(',')
		.map((part) => part.trim());
	const timestamps = parts
		.filter((part) => part.startsWith('t='))
		.map((part) => part.slice(2));
	const timestamp = timestamps.length === 1 ? timestamps[0] : undefined;
	if (!timestamp || !/^\d{1,12}$/.test(timestamp)) return false;
	const age = nowMs / 1000 - Number(timestamp);
	if (Math.abs(age) > TIPALTI_SIGNATURE_TOLERANCE_S) return false;
	const given = parts
		.filter((part) => part.startsWith('v1='))
		.map((part) => part.slice(3).toLowerCase())
		.filter((hex) => /^[0-9a-f]{64}$/.test(hex))
		.map((hex) => Buffer.from(hex, 'hex'));
	let valid = false;
	for (const secret of secrets) {
		const expected = createHmac('sha256', secret)
			.update(`${timestamp}-${rawBody}`)
			.digest();
		for (const signature of given) {
			// Every pair is checked, so the time taken doesn't tell which one matched.
			if (timingSafeEqual(expected, signature)) valid = true;
		}
	}
	return valid;
}

const KNOWN = new Set<string>(
	Object.values(TIPALTI_EVENTS).flatMap((group) => Object.values(group)),
);

/**
 * True for any Tipalti event body (read from the body only: Hub retries drop
 * signature headers), a type this plugin knows or not: Tipalti retries any
 * answer but a 200 twice and then emails the payer, so a type added later is
 * still checked and answered (other.event).
 */
export function matchTipaltiWebhook(request: RawWebhookRequest): boolean {
	const event = eventOf(request.body);
	return event !== undefined && event.id.startsWith('WH-');
}

/**
 * What other.event hands over for a type this plugin has no schema for: the
 * envelope only, since its event data could hold fields mask.ts doesn't know.
 */
export const tipaltiOtherEventSchema = z
	.object({
		unhandled: z
			.string()
			.describe("The event's type, which this plugin has no schema for."),
		id: z.string(),
		createdDate: z.string(),
		isTest: z.boolean().optional(),
	})
	.strict();

export type TipaltiOtherEvent = z.infer<typeof tipaltiOtherEventSchema>;

function tipaltiWebhook<T>(
	accepts: (type: string) => boolean,
	result: (event: TipaltiEvent) => T,
): CorsairWebhook<TipaltiContext, unknown, T> {
	return {
		match: (request) => {
			const type = eventOf(request.body)?.type;
			return type !== undefined && accepts(type);
		},
		handler: async (ctx, request) => {
			const raw =
				request.rawBody ??
				(typeof request.payload === 'string' ? request.payload : undefined);
			const event = eventOf(raw ?? request.payload);
			if (!event || !accepts(event.type)) {
				return {
					success: false,
					statusCode: 400,
					error: 'Malformed Tipalti event',
				};
			}
			if (request.hubVerified !== true) {
				if (
					raw === undefined ||
					!tipaltiSignatureValid(
						raw,
						header(request.headers, TIPALTI_SIGNATURE_HEADER),
						parseTipaltiSecrets(ctx.key),
					)
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Tipalti event signature',
					};
				}
			}
			return { success: true, data: result(event) };
		},
	};
}

const masked = (event: TipaltiEvent) =>
	maskTipaltiBankDetails(event) as TipaltiEvent;

type Group = keyof typeof TIPALTI_EVENTS;
type Tree = {
	[G in Group]: {
		[E in keyof (typeof TIPALTI_EVENTS)[G]]: CorsairWebhook<
			TipaltiContext,
			unknown,
			TipaltiEvent
		>;
	};
} & {
	other: {
		event: CorsairWebhook<TipaltiContext, unknown, TipaltiOtherEvent>;
	};
};

export const tipaltiWebhooks = {
	...Object.fromEntries(
		Object.entries(TIPALTI_EVENTS).map(([group, events]) => [
			group,
			Object.fromEntries(
				Object.entries(events).map(([name, type]) => [
					name,
					tipaltiWebhook((given) => given === type, masked),
				]),
			),
		]),
	),
	other: {
		event: tipaltiWebhook(
			(given) => !KNOWN.has(given),
			(event): TipaltiOtherEvent => ({
				unhandled: event.type,
				id: event.id,
				createdDate: event.createdDate,
				...(typeof event.isTest === 'boolean' ? { isTest: event.isTest } : {}),
			}),
		),
	},
} as Tree;

const DESCRIPTIONS: Record<string, string> = {
	billUpdated:
		'A bill (payable) was created or changed: its status, amounts, lines and approvers.',
	syncPayeeInvoices:
		'A Tipalti Hub user asked the ERP to sync payee invoices (Bills > Refresh). It carries no event data.',
	payeeComplianceDocumentRequestClosed:
		'A compliance document request to a payee was closed.',
	payeeDetailsChanged:
		'A payee changed their details or payment method (bank, routing and tax ID numbers masked to the last 4, payment method token dropped).',
	payeeRegistrationScreeningStatus:
		"A payee's registration screening status changed.",
	payeeRequestedComplianceDocument:
		'A payee was asked for a compliance document.',
	payerDepositCompleted: "A deposit to the payer's Tipalti account completed.",
	paymentCanceled: 'A payment was canceled.',
	paymentCompleted:
		'A payment was completed (bank, routing, tax ID and beneficiary ID numbers masked to the last 4, payment method token dropped).',
	paymentDeferred: 'A payment was deferred, with the reason.',
	paymentError: 'A payment failed, with the error.',
	paymentFeesCollected: 'Fees for a payment were collected.',
	paymentSubmitted:
		'A payment was submitted for processing (bank and routing numbers masked, payment method token dropped).',
	paymentGroupApproved: 'A group of payments was approved.',
	paymentGroupDeclined: 'A group of payments was declined.',
};

export const tipaltiWebhookSchemas = {
	...Object.fromEntries(
		Object.entries(TIPALTI_EVENTS).flatMap(([group, events]) =>
			Object.entries(events).map(([name, type]) => [
				`${group}.${name}`,
				{
					description:
						`Tipalti \`${type}\` event: ${DESCRIPTIONS[type] ?? ''}`.trim(),
					payload: tipaltiEventSchema,
				},
			]),
		),
	),
	'other.event': {
		description:
			'Any other Tipalti event type (one added after this plugin was built): checked like the others and answered 200, handing over the type, id and date only, since its event data could hold fields this plugin does not mask.',
		payload: tipaltiOtherEventSchema,
	},
} as Record<
	string,
	{
		description: string;
		payload: typeof tipaltiEventSchema | typeof tipaltiOtherEventSchema;
	}
>;
