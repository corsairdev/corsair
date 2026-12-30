import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	RequiredPluginWebhookSchemas,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { SageIntacctContext } from '../index';

// Sage Intacct outbound webhooks (developer.sage.com/intacct, "Outbound webhooks"):
// - a Platform trigger of type HTTP POST with "Use webhook delivery" and the app's
//   client ID sends the trigger's body to the endpoint, retried up to 4 times
//   (after 10, 30 and 90 s) on 408, 429, 500, 502, 503 and 504.
// - headers: `X-ClientContext` (base64 JSON: COMPANY, ENTITY, USER, OBJECTNAME,
//   RESTOBJECTNAME, DOCTYPE, ID, VID, EVENT, EVENTNAME), `X-IA-Sage-Signature`
//   (the JWT, or base64 context carrying it) and `Idempotency-Key`.
// - verification: the JWT is HS256 with the app's client secret; `iss` is
//   "Sage Intacct", `exp` has not passed, and `payload_signature` is the SHA-256
//   hex of the exact body. "Both steps are REQUIRED for secure verification."

const SIGNATURE_HEADER = 'x-ia-sage-signature';
const CONTEXT_HEADER = 'x-clientcontext';
const JWT = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;

// `unknown` because headers and decoded JSON are untrusted until checked.
function headerValue(
	headers: Record<string, unknown> | undefined,
	name: string,
): string | undefined {
	for (const [key, value] of Object.entries(headers ?? {})) {
		if (key.toLowerCase() !== name) continue;
		const first = Array.isArray(value) ? value[0] : value;
		return typeof first === 'string' && first.length > 0 ? first : undefined;
	}
	return undefined;
}

// `unknown` because the decoded text is untrusted JSON.
function decodeJson(text: string, encoding: 'base64' | 'base64url'): unknown {
	try {
		return JSON.parse(Buffer.from(text, encoding).toString('utf8'));
	} catch {
		return undefined;
	}
}

function recordOf(value: unknown): Record<string, unknown> | undefined {
	return typeof value === 'object' && value !== null && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

/**
 * The JWT a delivery carries: the `X-IA-Sage-Signature` value itself, or a
 * JWT inside it when the header is base64 JSON context (Intacct describes the
 * header as "Base64 encoded context information, including the client ID and
 * the JWT token").
 */
export function signatureJwt(header: string | undefined): string | undefined {
	if (!header) return undefined;
	const value = header.trim();
	if (JWT.test(value)) return value;
	const context = recordOf(decodeJson(value, 'base64'));
	for (const inner of Object.values(context ?? {})) {
		if (typeof inner === 'string' && JWT.test(inner)) return inner;
	}
	return undefined;
}

/** The trigger context Intacct sends in `X-ClientContext` (base64 JSON). */
export function clientContext(
	headers: Record<string, unknown> | undefined,
): Record<string, unknown> | undefined {
	const header = headerValue(headers, CONTEXT_HEADER);
	return header ? recordOf(decodeJson(header, 'base64')) : undefined;
}

/** The exact body Intacct posted, as bytes (the payload hash covers them). */
// `unknown` because the raw body is whatever the server passed on.
function bodyBytes(raw: unknown, parsed: unknown): Buffer | undefined {
	if (typeof raw === 'string') return Buffer.from(raw, 'utf8');
	if (raw instanceof Uint8Array) return Buffer.from(raw);
	if (typeof parsed === 'string') return Buffer.from(parsed, 'utf8');
	return undefined;
}

/**
 * Whether a delivery is authentic: an HS256 JWT signed with `secret`, issued
 * by "Sage Intacct", not expired, whose `payload_signature` is the SHA-256 hex
 * of the exact body. Signatures are compared in constant time.
 */
export function verifySageIntacctWebhook(
	request: {
		headers?: Record<string, unknown>;
		rawBody?: unknown;
		body?: unknown;
	},
	secret: string | undefined,
	now = Date.now(),
): boolean {
	if (!secret) return false;
	const jwt = signatureJwt(headerValue(request.headers, SIGNATURE_HEADER));
	const body = bodyBytes(request.rawBody, request.body);
	if (!jwt || !body) return false;
	const [head, claimsPart, signature] = jwt.split('.') as [
		string,
		string,
		string,
	];
	const header = recordOf(decodeJson(head, 'base64url'));
	if (header?.alg !== 'HS256') return false;
	const expected = createHmac('sha256', secret)
		.update(`${head}.${claimsPart}`)
		.digest();
	const received = Buffer.from(signature, 'base64url');
	if (
		received.length !== expected.length ||
		!timingSafeEqual(received, expected)
	) {
		return false;
	}
	const claims = recordOf(decodeJson(claimsPart, 'base64url'));
	if (!claims || claims.iss !== 'Sage Intacct') return false;
	const exp = typeof claims.exp === 'number' ? claims.exp : undefined;
	// Intacct documents `iat` in epoch milliseconds; a seconds value is read as seconds.
	if (exp === undefined || (exp > 1e12 ? exp : exp * 1000) < now) return false;
	const hash = createHash('sha256').update(body).digest('hex');
	const claimed = claims.payload_signature;
	return (
		typeof claimed === 'string' &&
		claimed.length === hash.length &&
		timingSafeEqual(Buffer.from(claimed.toLowerCase()), Buffer.from(hash))
	);
}

export const SageIntacctTriggerDeliverySchema = z.object({
	event: z
		.string()
		.optional()
		.describe(
			'The trigger event (`EVENT`): after_create, after_update, after_delete...',
		),
	eventName: z
		.string()
		.optional()
		.describe('The event as Intacct names it (`EVENTNAME`).'),
	object: z
		.string()
		.optional()
		.describe('The object (`OBJECTNAME`): VENDOR, CLASS...'),
	restObject: z
		.string()
		.optional()
		.describe('The REST object (`RESTOBJECTNAME`): accounts-payable/vendor.'),
	recordId: z.string().optional().describe('The record (`VID`, or `ID`).'),
	company: z
		.string()
		.optional()
		.describe('The company key (`COMPANY`); the delivery is routed by it.'),
	entity: z
		.string()
		.optional()
		.describe('The entity (`ENTITY`), when there is one.'),
	user: z
		.string()
		.optional()
		.describe('The user whose change fired the trigger (`USER`).'),
	idempotencyKey: z
		.string()
		.optional()
		.describe('`Idempotency-Key`: the same on every retry of one delivery.'),
	// `unknown` because the trigger's body is whatever the trigger defines.
	payload: z
		.unknown()
		.describe("The trigger's body: parsed JSON, or the text as sent."),
});

export type SageIntacctTriggerDelivery = z.output<
	typeof SageIntacctTriggerDeliverySchema
>;

// `unknown` because context values are numbers, strings or booleans.
function text(value: unknown): string | undefined {
	if (typeof value === 'string' && value.length > 0) return value;
	if (typeof value === 'number') return String(value);
	return undefined;
}

// `unknown` because the payload is whatever the trigger posted.
function payloadOf(raw: unknown, parsed: unknown): unknown {
	if (parsed !== undefined && typeof parsed !== 'string') return parsed;
	const source =
		typeof raw === 'string'
			? raw
			: raw instanceof Uint8Array
				? Buffer.from(raw).toString('utf8')
				: typeof parsed === 'string'
					? parsed
					: undefined;
	if (source === undefined) return undefined;
	try {
		return JSON.parse(source);
	} catch {
		return source;
	}
}

const triggersFired: CorsairWebhook<
	SageIntacctContext,
	unknown,
	SageIntacctTriggerDelivery
> = {
	match: (request: RawWebhookRequest) => isSageIntacctDelivery(request),
	handler: async (ctx, request) => {
		const headers = request.headers as Record<string, unknown> | undefined;
		// Hub checked the delivery before passing it on (hubVerified).
		if (
			request.hubVerified !== true &&
			!verifySageIntacctWebhook(
				{ headers, rawBody: request.rawBody, body: request.payload },
				ctx.key,
			)
		) {
			return {
				success: false,
				statusCode: 401,
				error:
					'Invalid Sage Intacct webhook signature (the X-IA-Sage-Signature JWT, or the body it hashes)',
			};
		}
		const context = clientContext(headers) ?? {};
		// Core runs a delivery whose company matches no account in the default
		// tenant's scope; it is handled only by the account whose company it
		// names, never by a default tenant of another company (Y104).
		const company = text(context.COMPANY);
		const own =
			(ctx.tenantId ?? 'default') === 'default'
				? (ctx.options?.companyKey ??
					(await tryGetStoredKey(() => ctx.keys?.get_company_key?.())))
				: await tryGetStoredKey(() => ctx.keys?.get_company_key?.());
		if (!company || !own || own !== company) {
			return {
				success: false,
				statusCode: 403,
				error: `Sage Intacct delivery for company ${company ?? '(none)'} matches no account: store the company number as company_key on the account it belongs to`,
			};
		}
		return {
			success: true,
			data: {
				event: text(context.EVENT),
				eventName: text(context.EVENTNAME),
				object: text(context.OBJECTNAME),
				restObject: text(context.RESTOBJECTNAME),
				recordId: text(context.VID) ?? text(context.ID),
				company: text(context.COMPANY),
				entity: text(context.ENTITY),
				user: text(context.USER),
				idempotencyKey: headerValue(headers, 'idempotency-key'),
				payload: payloadOf(request.rawBody, request.payload),
			},
		};
	},
};

export const sageintacctWebhooksNested = {
	triggers: { fired: triggersFired },
};

export const sageintacctWebhookSchemas = {
	'triggers.fired': {
		description:
			"A Platform trigger with webhook delivery fired (an object was created, changed or deleted, as the trigger defines). The body is the trigger's own; the context names the object, event, record and company. The plugin refuses a delivery whose X-IA-Sage-Signature JWT is not signed with the account's webhook key (the app's client secret), has expired, or doesn't hash the body. Routed to the account whose `company_key` is the context's `COMPANY`; a company that matches no account is refused (403), never handled by the default tenant. Works with processWebhook (self-hosted); Hub delivery needs Hub support.",
		payload: SageIntacctTriggerDeliverySchema,
		response: SageIntacctTriggerDeliverySchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<
	typeof sageintacctWebhooksNested
>;

/** An Intacct delivery: the signature and the client context headers. */
export function isSageIntacctDelivery(request: RawWebhookRequest): boolean {
	const headers = request.headers as Record<string, unknown> | undefined;
	return (
		headerValue(headers, SIGNATURE_HEADER) !== undefined &&
		headerValue(headers, CONTEXT_HEADER) !== undefined
	);
}

/** The account a delivery belongs to: the one whose `company_key` is the context's `COMPANY`. */
export function matchSageIntacctTenant(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	if (!isSageIntacctDelivery(request)) return null;
	const company = text(
		clientContext(request.headers as Record<string, unknown>)?.COMPANY,
	);
	return company ? { linkType: 'company_key', externalId: company } : null;
}
