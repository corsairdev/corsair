import { timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	RequiredPluginWebhookSchemas,
	TokenResponse,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { z } from 'zod';
import { GETRESPONSE_API_BASE } from '../client';
import type { GetResponseContext } from '../index';

// GetResponse webhooks (apidocs.getresponse.com/v3/webhooks and /v3/payloads):
// - created in the app (Tools > Webhooks), one event or several per webhook;
//   there is no API route to create them.
// - each delivery is a JSON POST of one event, or, with batching on, a JSON
//   array of up to 100 events. Every event has `type`, `account.accountId`
//   and (all but import finished) `event.occurredAt`. Headers: X-Webhook-Type,
//   X-Webhook-ID (same on retries) and X-Request-ID.
// - GetResponse signs nothing. Its documented way to check a delivery is a
//   query parameter of your own on the webhook URL (`?secret=xyz`). This
//   plugin reads `secret`, compared in constant time with the secrets the
//   tenant stored (X60). The secret never reaches the result.
// - the receiver must answer 2xx with the JSON body `{"status": "OK"}` within
//   5 seconds, or GetResponse retries 3 more times; handlers return
//   `returnToSender: { status: 'OK' }` for that.
// - a delivery reaches a tenant through `?tenantId=` on the webhook URL, or,
//   without one, through the body's `account.accountId`: each account stores
//   its GetResponse account id as `account_id` (read after an OAuth sign-in,
//   set with `keys.set_account_id` for an API key), and core picks the tenant
//   whose `account_id` matches. The secret is then checked against that
//   tenant's own.

/** The plugin's names for GetResponse's event types (the body's `type`). */
export const getresponseWebhookEvents = {
	'messages.opened': 'contact_opened_message',
	'messages.linkClicked': 'contact_clicked_message_link',
	'sms.linkClicked': 'contact_clicked_sms_link',
	'contacts.added': 'contact_added',
	'contacts.copied': 'contact_copied',
	'contacts.moved': 'contact_moved',
	'contacts.unsubscribed': 'contact_removed_link',
	'contacts.bounceRemoved': 'contact_removed_bounce',
	'contacts.customFieldChanged': 'contact_custom_field_changed',
	'contacts.emailChanged': 'contact_email_changed',
	'contacts.rejected': 'contact_rejected',
	'imports.finished': 'contacts_import_finished',
	'customReports.fileStatusChanged': 'custom_reports_file_status_changed',
} as const;

type EventName = keyof typeof getresponseWebhookEvents;
const EVENT_TYPES = new Set<string>(Object.values(getresponseWebhookEvents));

const reference = z.looseObject({ href: z.string().nullish() });
const campaign = reference.extend({
	campaignId: z.string(),
	name: z.string().nullish(),
	campaignName: z.string().nullish(),
});
const contact = reference.extend({
	contactId: z.string(),
	email: z.string().nullish(),
	name: z.string().nullish(),
	campaign: campaign.nullish(),
});
const message = reference.extend({
	resourceType: z.string(),
	resourceId: z.string(),
	name: z.string().nullish(),
	subject: z.string().nullish(),
});
const clickTrack = reference.extend({
	clickTrackId: z.string(),
	name: z.string().nullish(),
	url: z.string().nullish(),
});
const account = z.looseObject({ accountId: z.string() });
const event = z.looseObject({ occurredAt: z.string() });

function eventSchema<T extends string, S extends z.ZodRawShape>(
	type: T,
	shape: S,
) {
	return z.looseObject({
		type: z.literal(type),
		account,
		...shape,
	});
}

export const GetResponseMessageOpenedSchema = eventSchema(
	'contact_opened_message',
	{ contact, message, event },
);
export const GetResponseMessageLinkClickedSchema = eventSchema(
	'contact_clicked_message_link',
	{ contact, message, clickTrack, event },
);
export const GetResponseSmsLinkClickedSchema = eventSchema(
	'contact_clicked_sms_link',
	{
		contact: contact.extend({
			phoneNumber: reference.extend({ customFieldId: z.string() }).nullish(),
		}),
		sms: reference.extend({ smsId: z.string(), name: z.string().nullish() }),
		clickTrack,
		event,
	},
);
export const GetResponseContactAddedSchema = eventSchema('contact_added', {
	contact: contact.extend({
		ip: z.string().nullish(),
		origin: z.string().nullish(),
	}),
	event,
});
export const GetResponseContactCopiedSchema = eventSchema('contact_copied', {
	contact: contact.extend({ sourceCampaign: campaign.nullish() }),
	event,
});
export const GetResponseContactMovedSchema = eventSchema('contact_moved', {
	contact: contact.extend({ sourceCampaign: campaign.nullish() }),
	event,
});
export const GetResponseContactUnsubscribedSchema = eventSchema(
	'contact_removed_link',
	{ contact, event },
);
export const GetResponseContactBounceRemovedSchema = eventSchema(
	'contact_removed_bounce',
	{
		contact: z.looseObject({
			contactId: z.string(),
			email: z.string().nullish(),
		}),
		campaign: campaign.nullish(),
		event,
	},
);
export const GetResponseCustomFieldChangedSchema = eventSchema(
	'contact_custom_field_changed',
	{
		contact: reference.extend({ contactId: z.string() }),
		customField: reference.extend({
			customFieldId: z.string(),
			action: z.string(),
			addedValues: z.array(z.string()).nullish(),
			removedValues: z.array(z.string()).nullish(),
		}),
		event,
	},
);
export const GetResponseContactEmailChangedSchema = eventSchema(
	'contact_email_changed',
	{ contacts: z.array(contact), event },
);
export const GetResponseContactRejectedSchema = eventSchema(
	'contact_rejected',
	{
		contact: z.looseObject({ email: z.string().nullish() }),
		campaign: campaign.nullish(),
		reason: z.string().nullish(),
		event,
	},
);
export const GetResponseImportFinishedSchema = eventSchema(
	'contacts_import_finished',
	{
		status: z.string(),
		import: reference.extend({ importId: z.string() }),
		event: event.nullish(),
	},
);
export const GetResponseCustomReportFileStatusChangedSchema = eventSchema(
	'custom_reports_file_status_changed',
	{
		customReport: reference.extend({
			customReportId: z.string(),
			file: z.looseObject({
				customReportFileId: z.string(),
				status: z.string(),
			}),
		}),
		event,
	},
);

const schemas = {
	'messages.opened': GetResponseMessageOpenedSchema,
	'messages.linkClicked': GetResponseMessageLinkClickedSchema,
	'sms.linkClicked': GetResponseSmsLinkClickedSchema,
	'contacts.added': GetResponseContactAddedSchema,
	'contacts.copied': GetResponseContactCopiedSchema,
	'contacts.moved': GetResponseContactMovedSchema,
	'contacts.unsubscribed': GetResponseContactUnsubscribedSchema,
	'contacts.bounceRemoved': GetResponseContactBounceRemovedSchema,
	'contacts.customFieldChanged': GetResponseCustomFieldChangedSchema,
	'contacts.emailChanged': GetResponseContactEmailChangedSchema,
	'contacts.rejected': GetResponseContactRejectedSchema,
	'imports.finished': GetResponseImportFinishedSchema,
	'customReports.fileStatusChanged':
		GetResponseCustomReportFileStatusChangedSchema,
} as const satisfies Record<EventName, z.ZodType>;

/** Any one GetResponse event: its `type` picks the schema. */
export const GetResponseEventSchema = z.discriminatedUnion('type', [
	GetResponseMessageOpenedSchema,
	GetResponseMessageLinkClickedSchema,
	GetResponseSmsLinkClickedSchema,
	GetResponseContactAddedSchema,
	GetResponseContactCopiedSchema,
	GetResponseContactMovedSchema,
	GetResponseContactUnsubscribedSchema,
	GetResponseContactBounceRemovedSchema,
	GetResponseCustomFieldChangedSchema,
	GetResponseContactEmailChangedSchema,
	GetResponseContactRejectedSchema,
	GetResponseImportFinishedSchema,
	GetResponseCustomReportFileStatusChangedSchema,
]);

/**
 * A batched delivery: up to 100 events of any types, in one JSON array.
 * `events` holds the types this plugin knows; `unknownTypes` names the rest,
 * which GetResponse can add to a batch ("different types of webhooks can end
 * up grouped in the same batch") and which are acknowledged, not parsed.
 */
export const GetResponseBatchSchema = z.object({
	events: z.array(GetResponseEventSchema).max(100),
	unknownTypes: z.array(z.string()),
});

/** The body as JSON: parsed already, or the raw text of one. */
// `unknown` because the body is whatever the caller passed.
function bodyOf(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

/** Any GetResponse event: a `type` and the account it belongs to. */
// `unknown` because the value is an untrusted delivery body.
function isDelivered(value: unknown): value is { type: string } {
	if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
	// `unknown` because each field is checked below.
	const fields = value as Record<string, unknown>;
	const owner = fields.account as Record<string, unknown> | undefined;
	return (
		typeof fields.type === 'string' &&
		typeof owner === 'object' &&
		owner !== null &&
		typeof owner.accountId === 'string'
	);
}

/** One GetResponse event of a type this plugin knows. */
// `unknown` because the value is an untrusted delivery body.
function isEvent(value: unknown): value is { type: string } {
	return isDelivered(value) && EVENT_TYPES.has(value.type);
}

/**
 * A batch: every entry a GetResponse event, known type or not. One event of
 * a type added later must not fail the batch, or GetResponse retries it 3
 * times and then drops every event in it.
 */
// `unknown` because the value is an untrusted delivery body.
function isBatch(value: unknown): value is { type: string }[] {
	return Array.isArray(value) && value.length > 0 && value.every(isDelivered);
}

/**
 * The secrets a tenant stored: one string, separated by commas or new lines.
 * Spaces never split it: a stored passphrase is one secret, compared whole,
 * so one of its words alone is refused (Y90).
 */
export function secretsOf(stored: string | undefined): string[] {
	return (stored ?? '')
		.split(/[,\r\n]+/)
		.map((secret) => secret.trim())
		.filter((secret) => secret.length > 0);
}

/**
 * Whether the delivery's `secret` query parameter is one of the stored
 * secrets, compared in constant time; every secret is tried, so the time
 * taken doesn't say which one matched. No stored secret, or no `secret` on
 * the URL, never matches.
 */
export function verifyGetResponseSecret(
	request: Pick<WebhookRequest<unknown>, 'query'>,
	stored: string | undefined,
): boolean {
	const value = request.query?.secret;
	const received = Array.isArray(value) ? value[0] : value;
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

const REFUSED = {
	success: false,
	statusCode: 401,
	error: 'Invalid GetResponse webhook secret',
} as const;

/** GetResponse retries a 2xx unless the body is `{"status": "OK"}`. */
const ACK = { status: 'OK' };

function single<Name extends EventName>(
	name: Name,
): CorsairWebhook<
	GetResponseContext,
	unknown,
	z.output<(typeof schemas)[Name]>
> {
	const type = getresponseWebhookEvents[name];
	const schema = schemas[name];
	return {
		// The body alone: Hub keeps it whole for retries (X49).
		match: (request) => {
			const body = bodyOf(request.body);
			return isEvent(body) && body.type === type;
		},
		handler: async (ctx, request) => {
			// Hub checked the delivery before passing it on (hubVerified).
			if (
				request.hubVerified !== true &&
				!verifyGetResponseSecret(request, ctx.key)
			) {
				return REFUSED;
			}
			const parsed = schema.safeParse(
				bodyOf(request.payload) ?? bodyOf(request.rawBody),
			);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: `Invalid GetResponse ${type} payload`,
				};
			}
			return {
				success: true,
				data: parsed.data as z.output<(typeof schemas)[Name]>,
				returnToSender: ACK,
			};
		},
	};
}

const batch: CorsairWebhook<
	GetResponseContext,
	unknown,
	z.output<typeof GetResponseBatchSchema>
> = {
	match: (request) => {
		return isBatch(bodyOf(request.body));
	},
	handler: async (ctx, request) => {
		if (
			request.hubVerified !== true &&
			!verifyGetResponseSecret(request, ctx.key)
		) {
			return REFUSED;
		}
		const body = bodyOf(request.payload) ?? bodyOf(request.rawBody);
		const events = isBatch(body) ? body : [];
		const parsed = GetResponseBatchSchema.safeParse({
			events: events.filter(isEvent),
			unknownTypes: events
				.filter((event) => !EVENT_TYPES.has(event.type))
				.map((event) => event.type),
		});
		if (events.length === 0 || !parsed.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid GetResponse batched delivery',
			};
		}
		return { success: true, data: parsed.data, returnToSender: ACK };
	},
};

export const getresponseWebhooksNested = {
	messages: {
		opened: single('messages.opened'),
		linkClicked: single('messages.linkClicked'),
	},
	sms: {
		linkClicked: single('sms.linkClicked'),
	},
	contacts: {
		added: single('contacts.added'),
		copied: single('contacts.copied'),
		moved: single('contacts.moved'),
		unsubscribed: single('contacts.unsubscribed'),
		bounceRemoved: single('contacts.bounceRemoved'),
		customFieldChanged: single('contacts.customFieldChanged'),
		emailChanged: single('contacts.emailChanged'),
		rejected: single('contacts.rejected'),
	},
	imports: {
		finished: single('imports.finished'),
	},
	customReports: {
		fileStatusChanged: single('customReports.fileStatusChanged'),
	},
	deliveries: {
		batch,
	},
};

const CHECK =
	'The plugin refuses a delivery whose `secret` URL parameter matches none of the secrets stored for the tenant and answers `{"status": "OK"}` as GetResponse requires. Works with processWebhook in your own app; Hub delivery needs Hub support.';

function describe(text: string): string {
	return `${text} ${CHECK}`;
}

export const getresponseWebhookSchemas = {
	'messages.opened': {
		description: describe(
			'A contact opened an email (newsletter, autoresponder or RSS newsletter): `contact_opened_message`, sent every time.',
		),
		payload: GetResponseMessageOpenedSchema,
		response: GetResponseMessageOpenedSchema,
	},
	'messages.linkClicked': {
		description: describe(
			'A contact clicked a link in an email: `contact_clicked_message_link`, sent every time, with the click-tracked link.',
		),
		payload: GetResponseMessageLinkClickedSchema,
		response: GetResponseMessageLinkClickedSchema,
	},
	'sms.linkClicked': {
		description: describe(
			'A contact clicked a link in a text message: `contact_clicked_sms_link` (needs the SMS add-on).',
		),
		payload: GetResponseSmsLinkClickedSchema,
		response: GetResponseSmsLinkClickedSchema,
	},
	'contacts.added': {
		description: describe(
			'A contact was added to a list: `contact_added`, with its IP and origin. Imports do not send it.',
		),
		payload: GetResponseContactAddedSchema,
		response: GetResponseContactAddedSchema,
	},
	'contacts.copied': {
		description: describe(
			'A contact was copied to another list: `contact_copied`, with the source list. `contactId` is the new copy.',
		),
		payload: GetResponseContactCopiedSchema,
		response: GetResponseContactCopiedSchema,
	},
	'contacts.moved': {
		description: describe(
			'A contact was moved to another list: `contact_moved`, with the source list.',
		),
		payload: GetResponseContactMovedSchema,
		response: GetResponseContactMovedSchema,
	},
	'contacts.unsubscribed': {
		description: describe(
			"A contact unsubscribed with an email's unsubscribe link: `contact_removed_link`.",
		),
		payload: GetResponseContactUnsubscribedSchema,
		response: GetResponseContactUnsubscribedSchema,
	},
	'contacts.bounceRemoved': {
		description: describe(
			'A bounced contact was removed from a list: `contact_removed_bounce`.',
		),
		payload: GetResponseContactBounceRemovedSchema,
		response: GetResponseContactBounceRemovedSchema,
	},
	'contacts.customFieldChanged': {
		description: describe(
			'An existing contact had a custom field assigned, changed or removed: `contact_custom_field_changed`, with `action` and the added and removed values. Imports, automation and new contacts do not send it.',
		),
		payload: GetResponseCustomFieldChangedSchema,
		response: GetResponseCustomFieldChangedSchema,
	},
	'contacts.emailChanged': {
		description: describe(
			"A contact's email address changed: `contact_email_changed`, with every contact record (one per list) that has the new address.",
		),
		payload: GetResponseContactEmailChangedSchema,
		response: GetResponseContactEmailChangedSchema,
	},
	'contacts.rejected': {
		description: describe(
			'A contact was rejected when added (for example blocked locally): `contact_rejected`, with the reason. GetResponse says reasons can change at any time. Imports do not send it.',
		),
		payload: GetResponseContactRejectedSchema,
		response: GetResponseContactRejectedSchema,
	},
	'imports.finished': {
		description: describe(
			'A contact import finished: `contacts_import_finished`, with its `status` and import ID (read it with imports.get).',
		),
		payload: GetResponseImportFinishedSchema,
		response: GetResponseImportFinishedSchema,
	},
	'customReports.fileStatusChanged': {
		description: describe(
			"A custom report's file is `ready` to download or failed with `error`: `custom_reports_file_status_changed`.",
		),
		payload: GetResponseCustomReportFileStatusChangedSchema,
		response: GetResponseCustomReportFileStatusChangedSchema,
	},
	'deliveries.batch': {
		description: describe(
			'A batched delivery (webhook batching on): a JSON array of up to 100 events of any of the types above, returned as `events`.',
		),
		payload: GetResponseBatchSchema,
		response: GetResponseBatchSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<
	typeof getresponseWebhooksNested
>;

/**
 * A GetResponse delivery: one event, or a batch of them, by the body alone.
 * Only used when no plugin is named (`processWebhook` in your own app); Hub names
 * the plugin, so core skips it.
 */
export function matchGetResponseWebhook(request: RawWebhookRequest): boolean {
	const body = bodyOf(request.body);
	return Array.isArray(body) ? isBatch(body) : isEvent(body);
}

/** The account field webhook deliveries route by: GetResponse's `accountId`. */
export const GETRESPONSE_TENANT_LINK = 'account_id';

/** GetResponse account ids are short letters-and-digits strings (`9IJAD`). */
const ACCOUNT_ID = /^[A-Za-z0-9]{1,64}$/;

/** The account id from a GetResponse body, when it is one. */
// `unknown` because the value comes from an untrusted body or API answer.
export function getresponseAccountIdOf(value: unknown): string | undefined {
	return typeof value === 'string' && ACCOUNT_ID.test(value)
		? value
		: undefined;
}

/**
 * The tenant a delivery belongs to, by its `account.accountId` (every event of
 * a batch must name the same account). Core reads it only when the URL names
 * no tenant (`processWebhook` without `tenantId`).
 */
export function matchGetResponseTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const body = bodyOf(request.body);
	const events = Array.isArray(body) ? body : [body];
	if (events.length === 0 || !events.every(isDelivered)) return null;
	const ids = new Set(
		events.map((event) =>
			getresponseAccountIdOf(
				(event as { account?: { accountId?: unknown } }).account?.accountId,
			),
		),
	);
	const [id] = [...ids];
	return ids.size === 1 && id
		? { linkType: GETRESPONSE_TENANT_LINK, externalId: id }
		: null;
}

/**
 * After an OAuth sign-in, reads the connected account's id (`GET /accounts`)
 * and stores it as the account's `account_id`, the id every delivery names in
 * `account.accountId`. OAuth covers standard accounts (api.getresponse.com).
 */
export async function resolveGetResponseTenantLink(
	tokens: TokenResponse,
): Promise<WebhookTenantMatch | null> {
	const accessToken = tokens.access_token;
	if (!accessToken) return null;
	try {
		const response = await fetch(`${GETRESPONSE_API_BASE}/accounts`, {
			headers: {
				Accept: 'application/json',
				Authorization: `Bearer ${accessToken}`,
			},
			credentials: 'omit',
			signal: AbortSignal.timeout(10_000),
		});
		if (!response.ok) return null;
		const body = (await response.json()) as { accountId?: unknown };
		const id = getresponseAccountIdOf(body?.accountId);
		return id ? { linkType: GETRESPONSE_TENANT_LINK, externalId: id } : null;
	} catch {
		return null;
	}
}
