import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { z } from 'zod';
import type { SurgeContext, SurgePluginOptions } from '../index';

// Expose routing fields only. The provider may also include personal data or credentials.
const identifier = z.string().min(1);
function event<T extends string>(kind: T) {
	return z.object({
		type: z.literal(kind),
		id: identifier.optional(),
		account_id: identifier,
		timestamp: identifier,
		data: z
			.object({
				id: identifier.optional(),
				call: z.object({ id: identifier }).optional(),
				conversation: z.object({ id: identifier }).optional(),
				status: z.string().nullish(),
				message_id: identifier.nullish(),
				campaign_id: identifier.nullish(),
				recording_id: identifier.nullish(),
			})
			.refine((v) =>
				kind === 'call_flow_event.created' ? !!v.call?.id : !!v.id,
			),
	});
}
function metadata<S extends z.ZodType>(schema: S, description: string) {
	return { payload: schema, response: schema, description };
}
export const surgeWebhookSchemas = {
	'call.ended': metadata(event('call.ended'), 'Surge reported call.ended.'),
	'callFlowEvent.created': metadata(
		event('call_flow_event.created'),
		'Surge reported call_flow_event.created.',
	),
	'callerIdName.approved': metadata(
		event('caller_id_name.approved'),
		'Surge reported caller_id_name.approved.',
	),
	'callerIdName.rejected': metadata(
		event('caller_id_name.rejected'),
		'Surge reported caller_id_name.rejected.',
	),
	'callerIdName.submitted': metadata(
		event('caller_id_name.submitted'),
		'Surge reported caller_id_name.submitted.',
	),
	'campaign.approved': metadata(
		event('campaign.approved'),
		'Surge reported campaign.approved.',
	),
	'campaign.rejected': metadata(
		event('campaign.rejected'),
		'Surge reported campaign.rejected.',
	),
	'campaign.submitted': metadata(
		event('campaign.submitted'),
		'Surge reported campaign.submitted.',
	),
	'campaign.warning': metadata(
		event('campaign.warning'),
		'Surge reported campaign.warning.',
	),
	'contact.optedIn': metadata(
		event('contact.opted_in'),
		'Surge reported contact.opted_in.',
	),
	'contact.optedOut': metadata(
		event('contact.opted_out'),
		'Surge reported contact.opted_out.',
	),
	'conversation.created': metadata(
		event('conversation.created'),
		'Surge reported conversation.created.',
	),
	'link.followed': metadata(
		event('link.followed'),
		'Surge reported link.followed.',
	),
	'message.delivered': metadata(
		event('message.delivered'),
		'Surge reported message.delivered.',
	),
	'message.failed': metadata(
		event('message.failed'),
		'Surge reported message.failed.',
	),
	'message.received': metadata(
		event('message.received'),
		'Surge reported message.received.',
	),
	'message.sent': metadata(
		event('message.sent'),
		'Surge reported message.sent.',
	),
	'numberImport.failed': metadata(
		event('number_import.failed'),
		'Surge reported number_import.failed.',
	),
	'phoneNumber.attachedToCampaign': metadata(
		event('phone_number.attached_to_campaign'),
		'Surge reported phone_number.attached_to_campaign.',
	),
	'phoneNumber.imported': metadata(
		event('phone_number.imported'),
		'Surge reported phone_number.imported.',
	),
	'recording.completed': metadata(
		event('recording.completed'),
		'Surge reported recording.completed.',
	),
	'voicemail.received': metadata(
		event('voicemail.received'),
		'Surge reported voicemail.received.',
	),
};
type Action = keyof typeof surgeWebhookSchemas;

// This input is untrusted until a delivery-specific schema validates it.
function parseBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

// Routing precedes schema validation, so the untrusted body has no event type yet.
function actionOf(body: unknown): Action | null {
	const event = parseBody(body);
	if (!event || typeof event !== 'object' || !('type' in event)) return null;
	switch (event.type) {
		case 'call.ended':
			return 'call.ended';
		case 'call_flow_event.created':
			return 'callFlowEvent.created';
		case 'caller_id_name.approved':
			return 'callerIdName.approved';
		case 'caller_id_name.rejected':
			return 'callerIdName.rejected';
		case 'caller_id_name.submitted':
			return 'callerIdName.submitted';
		case 'campaign.approved':
			return 'campaign.approved';
		case 'campaign.rejected':
			return 'campaign.rejected';
		case 'campaign.submitted':
			return 'campaign.submitted';
		case 'campaign.warning':
			return 'campaign.warning';
		case 'contact.opted_in':
			return 'contact.optedIn';
		case 'contact.opted_out':
			return 'contact.optedOut';
		case 'conversation.created':
			return 'conversation.created';
		case 'link.followed':
			return 'link.followed';
		case 'message.delivered':
			return 'message.delivered';
		case 'message.failed':
			return 'message.failed';
		case 'message.received':
			return 'message.received';
		case 'message.sent':
			return 'message.sent';
		case 'number_import.failed':
			return 'numberImport.failed';
		case 'phone_number.attached_to_campaign':
			return 'phoneNumber.attachedToCampaign';
		case 'phone_number.imported':
			return 'phoneNumber.imported';
		case 'recording.completed':
			return 'recording.completed';
		case 'voicemail.received':
			return 'voicemail.received';
		default:
			return null;
	}
}

function header(headers: RawWebhookRequest['headers'], name: string) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	if (entries.length !== 1) return;
	const value = entries[0]?.[1];
	return Array.isArray(value)
		? value.length === 1
			? value[0]
			: undefined
		: value;
}

function verify(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string,
) {
	const timestamp = header(request.headers, 'webhook-timestamp');
	const messageId = header(request.headers, 'webhook-id');
	const signature = header(request.headers, 'webhook-signature');
	if (
		!messageId ||
		!timestamp ||
		!signature ||
		!request.rawBody ||
		!/^\d{10}$/.test(timestamp) ||
		Math.abs(Date.now() / 1000 - Number(timestamp)) > 300 ||
		!/^whsec_[a-zA-Z0-9+/]+={0,2}$/.test(secret)
	)
		return false;
	const key = Buffer.from(secret.slice(6), 'base64');
	if (!key.length) return false;
	const expected = createHmac('sha256', key)
		.update(messageId + '.' + timestamp + '.' + request.rawBody)
		.digest();
	return signature
		.split(/\s+/)
		.some(
			(value) =>
				/^v1,[a-zA-Z0-9+/]{43}=$/.test(value) &&
				timingSafeEqual(expected, Buffer.from(value.slice(3), 'base64')),
		);
}
export function matchWebhook(request: RawWebhookRequest) {
	return (
		!!header(request.headers, 'webhook-signature') &&
		actionOf(request.body) !== null
	);
}
const account = z.object({ account_id: identifier });
export function matchTenant({ body }: RawWebhookRequest) {
	const parsed = account.safeParse(parseBody(body));
	return parsed.success
		? { linkType: 'webhook_account_id', externalId: parsed.data.account_id }
		: null;
}

// Core can fall back to default, or select the first of several matches.
// A shared project secret alone never establishes account ownership.
async function deliveryAccountId(
	ctx: SurgeContext,
	id: string,
): Promise<string | undefined> {
	if (!ctx.database) return undefined;
	const stored = async () => (await ctx.keys?.get_webhook_account_id()) === id;
	const accounts = ctx.database.db
		.selectFrom('corsair_accounts as a')
		.innerJoin('corsair_integrations as i', 'i.id', 'a.integration_id')
		.select(['a.id', 'a.tenant_id'])
		.where('i.name', '=', 'surge');
	const tenant = ctx.tenantId ?? 'default';
	const resolve = ctx.options.resolveWebhookAccount;
	// Only an explicitly selected account has a revalidated binding. The
	// unscoped client's cached ID can refer to a row deleted on reconnect.
	const unscoped =
		'hasExplicitAccount' in ctx && ctx.hasExplicitAccount === false;
	if (!resolve) {
		// Without a mapping, require exactly one Surge account across all tenants.
		const sole = async () => {
			const rows = await accounts.limit(2).execute();
			const only = rows[0];
			return rows.length === 1 && only?.tenant_id === tenant
				? only.id
				: undefined;
		};
		// The key read names no row. Finding the same sole row before and after
		// it ties the stored Surge account ID to that row across a reconnect.
		const only = await sole();
		if (!only || !(await stored())) return undefined;
		if (!unscoped && only !== (await ctx.$getAccountId())) return undefined;
		return (await sole()) === only ? only : undefined;
	}
	if (!(await stored())) return undefined;
	const mapped = await resolve(id);
	if (!mapped) return undefined;
	if (!unscoped)
		return mapped === (await ctx.$getAccountId()) ? mapped : undefined;
	// Match the key manager's unscoped selection (findAccountRow), including
	// its tie-breaker. The resolver cannot switch to a different connection.
	const local = await accounts
		.where('a.tenant_id', '=', tenant)
		.orderBy('a.created_at', 'asc')
		.orderBy('a.id', 'asc')
		.executeTakeFirst();
	return local?.id === mapped ? mapped : undefined;
}
export const webhookContract = {
	verify,
	eventName(request) {
		return actionOf(request.rawBody);
	},
} as const satisfies PluginWebhookContract;

// A one-use handoff between the guard and this receiver. Only a fresh,
// internal request can carry verification across an asynchronous caller hook.
// Hub-verified requests have no plugin-side account lookup.
const verified = new WeakMap<WebhookRequest, string | null>();

// A refusal from the guard, returned as is: a second lookup could accept the
// delivery after skipping the caller's before hook.
const refused = new WeakMap<WebhookRequest, WebhookResponse>();

// A retained client's unscoped resolver can cache a deleted row. Keep the
// accepted row private to this response, even for an after-only hook.
const deliveryRows = new WeakMap<WebhookResponse, string>();

function hookContext(
	ctx: SurgeContext,
	response: WebhookResponse,
): SurgeContext {
	const row = deliveryRows.get(response);
	return row ? { ...ctx, $getAccountId: async () => row } : { ...ctx };
}

function receiver<T>(
	action: Action,
	schema: z.ZodType<T>,
): CorsairWebhook<SurgeContext, T, T> {
	return {
		// Hub can identify the plugin and remove the provider signature before routing.
		match: (request) => actionOf(request.body) === action,
		handler: async (ctx, request): Promise<WebhookResponse<T>> => {
			const refusal = refused.get(request);
			if (refusal) {
				refused.delete(request);
				return { ...refusal, data: undefined };
			}
			const accepted = verified.get(request);
			verified.delete(request);
			const fromHook = accepted !== undefined;
			if (
				!fromHook &&
				request.hubVerified !== true &&
				!verify(request, ctx.key)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid webhook signature',
				};
			// A parsed payload may differ from the signed bytes. Prefer those bytes.
			const body =
				fromHook || request.rawBody === undefined
					? request.payload
					: parseBody(request.rawBody);
			const parsed = schema.safeParse(body);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid webhook payload',
				};
			const response = { success: true, data: parsed.data };
			if (!request.hubVerified) {
				const signed = account.safeParse(parseBody(request.rawBody));
				const received = account.safeParse(parsed.data);
				const row =
					signed.success &&
					received.success &&
					signed.data.account_id === received.data.account_id
						? await deliveryAccountId(ctx, signed.data.account_id)
						: undefined;
				// Refuse a connection swap during a caller's asynchronous hook.
				if (!row || (fromHook && row !== accepted))
					return {
						success: false,
						statusCode: 403,
						error: 'Surge webhook account mismatch or ambiguous routing',
					};
				deliveryRows.set(response, row);
			}
			return response;
		},
	};
}

export const surgeWebhooks = {
	call: {
		ended: receiver('call.ended', surgeWebhookSchemas['call.ended'].payload),
	},
	callFlowEvent: {
		created: receiver(
			'callFlowEvent.created',
			surgeWebhookSchemas['callFlowEvent.created'].payload,
		),
	},
	callerIdName: {
		approved: receiver(
			'callerIdName.approved',
			surgeWebhookSchemas['callerIdName.approved'].payload,
		),
		rejected: receiver(
			'callerIdName.rejected',
			surgeWebhookSchemas['callerIdName.rejected'].payload,
		),
		submitted: receiver(
			'callerIdName.submitted',
			surgeWebhookSchemas['callerIdName.submitted'].payload,
		),
	},
	campaign: {
		approved: receiver(
			'campaign.approved',
			surgeWebhookSchemas['campaign.approved'].payload,
		),
		rejected: receiver(
			'campaign.rejected',
			surgeWebhookSchemas['campaign.rejected'].payload,
		),
		submitted: receiver(
			'campaign.submitted',
			surgeWebhookSchemas['campaign.submitted'].payload,
		),
		warning: receiver(
			'campaign.warning',
			surgeWebhookSchemas['campaign.warning'].payload,
		),
	},
	contact: {
		optedIn: receiver(
			'contact.optedIn',
			surgeWebhookSchemas['contact.optedIn'].payload,
		),
		optedOut: receiver(
			'contact.optedOut',
			surgeWebhookSchemas['contact.optedOut'].payload,
		),
	},
	conversation: {
		created: receiver(
			'conversation.created',
			surgeWebhookSchemas['conversation.created'].payload,
		),
	},
	link: {
		followed: receiver(
			'link.followed',
			surgeWebhookSchemas['link.followed'].payload,
		),
	},
	message: {
		delivered: receiver(
			'message.delivered',
			surgeWebhookSchemas['message.delivered'].payload,
		),
		failed: receiver(
			'message.failed',
			surgeWebhookSchemas['message.failed'].payload,
		),
		received: receiver(
			'message.received',
			surgeWebhookSchemas['message.received'].payload,
		),
		sent: receiver('message.sent', surgeWebhookSchemas['message.sent'].payload),
	},
	numberImport: {
		failed: receiver(
			'numberImport.failed',
			surgeWebhookSchemas['numberImport.failed'].payload,
		),
	},
	phoneNumber: {
		attachedToCampaign: receiver(
			'phoneNumber.attachedToCampaign',
			surgeWebhookSchemas['phoneNumber.attachedToCampaign'].payload,
		),
		imported: receiver(
			'phoneNumber.imported',
			surgeWebhookSchemas['phoneNumber.imported'].payload,
		),
	},
	recording: {
		completed: receiver(
			'recording.completed',
			surgeWebhookSchemas['recording.completed'].payload,
		),
	},
	voicemail: {
		received: receiver(
			'voicemail.received',
			surgeWebhookSchemas['voicemail.received'].payload,
		),
	},
};
type DeliveryResult<T> = BeforeHookResult<SurgeContext, WebhookRequest<T>>;

function guard<T>(
	receiver: CorsairWebhook<SurgeContext, T, T>,
	hooks?: {
		before?: (
			ctx: SurgeContext,
			request: WebhookRequest<T>,
		) => DeliveryResult<T> | Promise<DeliveryResult<T>>;
		after?: (
			ctx: SurgeContext,
			response: WebhookResponse<T>,
			marker?: string,
		) => void | Promise<void>;
	},
) {
	if (!hooks) return;
	const { before, after } = hooks;
	return {
		after:
			after &&
			((ctx: SurgeContext, response: WebhookResponse<T>, marker?: string) =>
				after(hookContext(ctx, response), response, marker)),
		before:
			before &&
			(async (ctx: SurgeContext, args: WebhookRequest<T>) => {
				// Core invokes before first. These receivers only authenticate and parse.
				// On failure, the handler returns this 401, 400 or 403 without a second lookup.
				const result = await receiver.handler(ctx, args);
				if (!result.success || result.data === undefined) {
					const request = { ...args };
					refused.set(request, result);
					return { ctx, args: request };
				}

				const next = await before(hookContext(ctx, result), {
					...args,
					headers: structuredClone(args.headers),
					payload: result.data,
				});
				if (next.continue === false) return next;
				// Hooks can change the payload. Keep the original signed bytes, headers and Hub provenance.
				const request = { ...args, payload: next.args.payload };
				// This internal request was authenticated before the hook changed its working key.
				verified.set(request, deliveryRows.get(result) ?? null);
				// The hook saw the pinned row. Recheck against the live binding so a
				// reconnect during the hook fails closed instead of passing a stale mapping.
				return {
					...next,
					ctx: { ...next.ctx, $getAccountId: ctx.$getAccountId },
					args: request,
				};
			}),
	};
}

export function authenticatedHooks(
	hooks: SurgePluginOptions['webhookHooks'],
): SurgePluginOptions['webhookHooks'] {
	if (!hooks) return;
	return {
		call: { ended: guard(surgeWebhooks.call.ended, hooks.call?.ended) },
		callFlowEvent: {
			created: guard(
				surgeWebhooks.callFlowEvent.created,
				hooks.callFlowEvent?.created,
			),
		},
		callerIdName: {
			approved: guard(
				surgeWebhooks.callerIdName.approved,
				hooks.callerIdName?.approved,
			),
			rejected: guard(
				surgeWebhooks.callerIdName.rejected,
				hooks.callerIdName?.rejected,
			),
			submitted: guard(
				surgeWebhooks.callerIdName.submitted,
				hooks.callerIdName?.submitted,
			),
		},
		campaign: {
			approved: guard(
				surgeWebhooks.campaign.approved,
				hooks.campaign?.approved,
			),
			rejected: guard(
				surgeWebhooks.campaign.rejected,
				hooks.campaign?.rejected,
			),
			submitted: guard(
				surgeWebhooks.campaign.submitted,
				hooks.campaign?.submitted,
			),
			warning: guard(surgeWebhooks.campaign.warning, hooks.campaign?.warning),
		},
		contact: {
			optedIn: guard(surgeWebhooks.contact.optedIn, hooks.contact?.optedIn),
			optedOut: guard(surgeWebhooks.contact.optedOut, hooks.contact?.optedOut),
		},
		conversation: {
			created: guard(
				surgeWebhooks.conversation.created,
				hooks.conversation?.created,
			),
		},
		link: {
			followed: guard(surgeWebhooks.link.followed, hooks.link?.followed),
		},
		message: {
			delivered: guard(
				surgeWebhooks.message.delivered,
				hooks.message?.delivered,
			),
			failed: guard(surgeWebhooks.message.failed, hooks.message?.failed),
			received: guard(surgeWebhooks.message.received, hooks.message?.received),
			sent: guard(surgeWebhooks.message.sent, hooks.message?.sent),
		},
		numberImport: {
			failed: guard(
				surgeWebhooks.numberImport.failed,
				hooks.numberImport?.failed,
			),
		},
		phoneNumber: {
			attachedToCampaign: guard(
				surgeWebhooks.phoneNumber.attachedToCampaign,
				hooks.phoneNumber?.attachedToCampaign,
			),
			imported: guard(
				surgeWebhooks.phoneNumber.imported,
				hooks.phoneNumber?.imported,
			),
		},
		recording: {
			completed: guard(
				surgeWebhooks.recording.completed,
				hooks.recording?.completed,
			),
		},
		voicemail: {
			received: guard(
				surgeWebhooks.voicemail.received,
				hooks.voicemail?.received,
			),
		},
	};
}
