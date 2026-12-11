import { timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	RequiredPluginWebhookSchemas,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { WufooContext } from '../index';

// Wufoo webhooks (wufoo.github.io/docs "Webhooks", help.surveymonkey.com/en/wufoo/integrations/wufoo-api):
// - one per URL on a form (webhooks.add, or the form's Integrations page),
//   up to 10 per form, on paid plans only.
// - each new entry is POSTed form-encoded: one `Field##` value per field,
//   `EntryId`, `DateCreated`, `CreatedBy`, `IP` and `HandshakeKey`, plus
//   `FieldStructure` and `FormStructure` (JSON text) when the webhook sends
//   metadata. Example bodies: dev.socrata.com/blog/2015/02/09/wufoo-to-socrata
//   (with `IP` and an empty `HandshakeKey`) and stackoverflow.com/q/15935341
//   (with `FieldStructure`).
// - Wufoo signs nothing. The only proof of origin is `HandshakeKey`, the
//   webhook's `handshakeKey` sent back in the body (Wufoo's own listener
//   sample, gist.github.com/wufoo/890918, compares `$_POST['HandshakeKey']`).
//   A tenant with several webhooks stores all their keys (see secretsOf).
// - the body names no account (without metadata, not even the form), so a
//   delivery reaches a tenant through the `?tenantId=` on the webhook's URL.
// - core's processWebhook reads a string body as JSON: pass the form fields as
//   an object (`Object.fromEntries(new URLSearchParams(rawBody))`).

/** The plugin's name for Wufoo's one event: a new entry. */
export const wufooWebhookEvents = {
	'entries.created': 'entry',
} as const;

const ENTRY_ID = /^\d{1,19}$/;

export const WufooEntryCreatedSchema = z
	.object({
		EntryId: z
			.union([z.string().regex(ENTRY_ID), z.number().int().nonnegative()])
			.describe(
				'The new entry id; read the entry with entries.list (`filters: [{ field: "EntryId", operator: "Is_equal_to", value }]`).',
			),
		DateCreated: z
			.string()
			.describe(
				'When the entry was submitted, `YYYY-MM-DD HH:MM:SS` in the timezone of the account.',
			),
		CreatedBy: z
			.string()
			.nullish()
			.describe(
				'`public` for a form submission, else the user name that added the entry.',
			),
		IP: z.string().nullish().describe("The submitter's IP address."),
		FieldStructure: z
			.string()
			.nullish()
			.describe(
				'With metadata on: the fields as JSON text (`{"Fields":[{"Title","Type","ID"}]}`), to map `Field##` ids to titles.',
			),
		FormStructure: z
			.string()
			.nullish()
			.describe(
				'With metadata on: the form as JSON text (name, hash, URL slug...), the only place a delivery names its form.',
			),
	})
	.catchall(z.union([z.string(), z.number(), z.null()]))
	.describe(
		'One `Field##` value per form field (API ids from forms.listFields; dates as `YYYYMMDD`), plus the fields above. `HandshakeKey` is checked and removed.',
	);

const schemas = {
	'entries.created': WufooEntryCreatedSchema,
} as const satisfies Record<keyof typeof wufooWebhookEvents, z.ZodType>;

/**
 * The delivery's fields as an object: the parsed body, or a raw
 * form-encoded (or JSON) body when that is all there is.
 */
// `unknown` because the body is whatever the caller passed: parsed fields or raw text.
export function deliveryFields(
	body: unknown,
): Record<string, unknown> | undefined {
	if (typeof body === 'string') {
		const text = body.trim();
		if (text.startsWith('{')) {
			try {
				return deliveryFields(JSON.parse(text));
			} catch {
				return undefined;
			}
		}
		return text.length > 0
			? Object.fromEntries(new URLSearchParams(text))
			: undefined;
	}
	return body && typeof body === 'object' && !Array.isArray(body)
		? // Narrowed to a plain object just above; its fields are still unchecked.
			(body as Record<string, unknown>)
		: undefined;
}

/** The handshake keys a tenant stored: one string, separated by commas or spaces. */
export function secretsOf(stored: string | undefined): string[] {
	return (stored ?? '')
		.split(/[\s,]+/)
		.map((secret) => secret.trim())
		.filter((secret) => secret.length > 0);
}

/**
 * Whether a delivery's `HandshakeKey` is one of the stored keys, compared in
 * constant time. Every key is tried, so the time taken doesn't say which one
 * matched. No stored key, or an empty `HandshakeKey`, never matches.
 */
export function verifyWufooHandshake(
	// `unknown` payload: only `HandshakeKey` is read, before any parse.
	request: Pick<WebhookRequest<unknown>, 'payload' | 'rawBody'>,
	stored: string | undefined,
): boolean {
	const fields =
		deliveryFields(request.payload) ?? deliveryFields(request.rawBody);
	const received = fields?.HandshakeKey;
	if (typeof received !== 'string' || received.length === 0) return false;
	const candidate = Buffer.from(received, 'utf8');
	let found = false;
	for (const secret of secretsOf(stored)) {
		const expected = Buffer.from(secret, 'utf8');
		if (
			candidate.length === expected.length &&
			timingSafeEqual(candidate, expected)
		) {
			found = true;
		}
	}
	return found;
}

/**
 * A Wufoo entry delivery: `EntryId`, `DateCreated` and `CreatedBy` in the body.
 * Wufoo sends no header of its own, so the body is all there is to match on,
 * and Hub keeps it whole.
 */
function isEntryDelivery(request: RawWebhookRequest): boolean {
	const fields = deliveryFields(request.body);
	if (!fields) return false;
	const id = fields.EntryId;
	return (
		(typeof id === 'string' ? ENTRY_ID.test(id) : Number.isInteger(id)) &&
		typeof fields.DateCreated === 'string' &&
		typeof fields.CreatedBy === 'string'
	);
}

const entryCreated: CorsairWebhook<
	WufooContext,
	unknown,
	z.output<typeof WufooEntryCreatedSchema>
> = {
	match: isEntryDelivery,
	handler: async (ctx, request) => {
		// Hub checked the delivery before passing it on (hubVerified).
		if (
			request.hubVerified !== true &&
			!verifyWufooHandshake(request, ctx.key)
		) {
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Wufoo webhook handshake key',
			};
		}
		const fields =
			deliveryFields(request.payload) ?? deliveryFields(request.rawBody);
		// The handshake key is a credential: it never reaches the result.
		const { HandshakeKey: _key, ...entry } = fields ?? {};
		const parsed = WufooEntryCreatedSchema.safeParse(entry);
		if (!parsed.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Wufoo entry payload',
			};
		}
		return { success: true, data: parsed.data };
	},
};

export const wufooWebhooksNested = {
	entries: {
		created: entryCreated,
	},
};

export const wufooWebhookSchemas = {
	'entries.created': {
		description:
			"Someone submitted a form that has a webhook (webhooks.add): Wufoo POSTs the new entry, form-encoded, with one `Field##` value per field, `EntryId`, `DateCreated`, `CreatedBy`, `IP` and the webhook's `HandshakeKey`, plus `FieldStructure` and `FormStructure` with metadata on. The plugin refuses a delivery whose `HandshakeKey` matches none of the account's stored keys, and leaves the key out of the result. Webhooks need a paid Wufoo plan. Works with processWebhook (self-hosted; pass the form fields as an object); Hub delivery needs Hub support.",
		payload: WufooEntryCreatedSchema,
		response: WufooEntryCreatedSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<typeof wufooWebhooksNested>;

/**
 * A Wufoo delivery: an entry that also carries the `HandshakeKey` field (sent
 * even when empty). Only used when no plugin is named (self-hosted
 * `processWebhook`); Hub names the plugin, so core skips it.
 */
export function matchWufooWebhook(request: RawWebhookRequest): boolean {
	const fields = deliveryFields(request.body);
	return (
		fields !== undefined &&
		Object.hasOwn(fields, 'HandshakeKey') &&
		isEntryDelivery(request)
	);
}
