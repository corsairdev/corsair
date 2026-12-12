import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { AIMFOX_WEBHOOK_HEADER } from '../client';
import type { AimfoxContext } from '../index';
import { safeOutput } from '../privacy';

const eventDescriptions = {
	account_logged_in: 'An account signed in.',
	account_logged_out: 'An account signed out.',
	new_connection: 'A new connection was recorded.',
	view: 'A campaign viewed a profile.',
	connect: 'A campaign sent a connection request.',
	accepted: 'A recipient accepted a connection request.',
	inmail: 'A campaign sent an InMail.',
	message: 'A campaign sent a message.',
	new_reply: 'A new message reply arrived.',
	reply: 'A reply followed a campaign message.',
	inmail_reply: 'A reply followed a campaign InMail.',
	lead_label_added: 'A label was added to a lead.',
	campaign_ended: 'A campaign ended.',
	campaign_created: 'A campaign was created.',
	campaign_started: 'A campaign started.',
	inbox_event: 'An event occurred in the workspace inbox.',
	campaign_reply: 'A recipient replied to a campaign conversation.',
} as const;

const base = z.looseObject({
	id: z.string().min(1),
	event_type: z.string(),
	event: z.looseObject({}),
	workspace: z.looseObject({ id: z.string().uuid() }),
	timestamp: z.union([z.string(), z.number()]),
});
type AimfoxEvent = z.infer<typeof base>;

const credential = z.object({
	workspaceId: z.string().uuid(),
	webhookSecret: z.string().min(1),
});

function configured(value: string | undefined) {
	try {
		return credential.safeParse(JSON.parse(value ?? ''));
	} catch {
		return credential.safeParse(undefined);
	}
}

function parseBody(request: RawWebhookRequest) {
	// Core can pass raw JSON during plugin selection and a parsed object after binding.
	if (typeof request.body !== 'string') return base.safeParse(request.body);
	try {
		return base.safeParse(JSON.parse(request.body));
	} catch {
		return base.safeParse(undefined);
	}
}

function equalSecret(actual: string, expected: string): boolean {
	const left = Buffer.from(actual);
	const right = Buffer.from(expected);
	return left.length === right.length && timingSafeEqual(left, right);
}

export function matchAimfoxWebhook(request: RawWebhookRequest): boolean {
	const parsed = parseBody(request);
	return (
		parsed.success && Object.hasOwn(eventDescriptions, parsed.data.event_type)
	);
}

export function matchAimfoxTenant(request: RawWebhookRequest) {
	const parsed = parseBody(request);
	return parsed.success
		? { linkType: 'webhook_workspace_id', externalId: parsed.data.workspace.id }
		: null;
}

function eventOf<Type extends keyof typeof eventDescriptions>(type: Type) {
	const payload = base
		.extend({ event_type: z.literal(type) })
		.describe(eventDescriptions[type]);
	const webhook: CorsairWebhook<AimfoxContext, unknown, AimfoxEvent> = {
		match: (request) => {
			const parsed = parseBody(request);
			return parsed.success && parsed.data.event_type === type;
		},
		handler: async (ctx, request) => {
			const parsed = payload.safeParse(request.payload);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Aimfox webhook payload',
				};
			const settings = configured(ctx.key);
			if (!request.hubVerified) {
				const received = Object.entries(request.headers).find(
					([name]) => name.toLowerCase() === AIMFOX_WEBHOOK_HEADER,
				)?.[1];
				if (
					typeof received !== 'string' ||
					!settings.success ||
					parsed.data.workspace.id !== settings.data.workspaceId ||
					!equalSecret(received, settings.data.webhookSecret)
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Aimfox webhook authentication or workspace',
					};
				}
			}
			// Leave the event ID and external tenant linkage untouched while removing any session credentials.
			const safe = safeOutput(
				parsed.data.event,
				'',
				settings.data?.webhookSecret,
			);
			return {
				success: true,
				statusCode: 200,
				data: { ...parsed.data, event: safe as AimfoxEvent['event'] },
			};
		},
	};
	return { payload, webhook };
}

type EventName = keyof typeof eventDescriptions;
const names = Object.keys(eventDescriptions) as EventName[];
const compiled = names.map((name) => [name, eventOf(name)] as const);

export const aimfoxWebhooks = {
	events: Object.fromEntries(
		compiled.map(([name, entry]) => [name, entry.webhook]),
	) as {
		[K in EventName]: ReturnType<typeof eventOf<K>>['webhook'];
	},
};

export const aimfoxWebhookSchemas = Object.fromEntries(
	compiled.map(([name, entry]) => [
		`events.${name}`,
		{ payload: entry.payload, description: eventDescriptions[name] },
	]),
);
