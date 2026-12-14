import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { HumaansContext } from '../index';
import { objectOf, safeWebhookPayload } from '../privacy';

const topics = {
	timeAway: ['created', 'updated', 'deleted', 'approved', 'rejected'],
	timeAwayAdjustment: ['created', 'updated', 'deleted'],
	person: ['created', 'updated', 'offboarded', 'reonboarded', 'deleted'],
	bankAccount: ['created', 'updated', 'deleted'],
	jobRole: ['created', 'updated', 'deleted'],
	compensation: ['created', 'updated', 'deleted'],
	emergencyContact: ['created', 'updated', 'deleted'],
	equipment: ['created', 'updated', 'deleted'],
} as const;
type Topics = typeof topics;
type Topic = {
	[Group in keyof Topics]: `${Group}.${Topics[Group][number]}`;
}[keyof Topics];
const eventPayload = z.looseObject({
	id: z.string().min(1),
	seq: z.string().optional(),
	ts: z.string().optional(),
	action: z.string().min(1),
	subject: z.looseObject({}).nullish(),
	actor: z.looseObject({}).nullish(),
	entity: z
		.looseObject({
			id: z.string().optional(),
			fieldsChanged: z.array(z.string()).optional(),
			next: z.looseObject({}).nullish(),
			prev: z.looseObject({}).nullish(),
		})
		.nullish(),
});
type Event = z.output<typeof eventPayload>;
type EventHandler = CorsairWebhook<HumaansContext, Event, Event>;
const names = Object.entries(topics).flatMap(([group, actions]) =>
	actions.map((action) => `${group}.${action}` as Topic),
);
const eventNames: ReadonlySet<string> = new Set(names);

function header(headers: RawWebhookRequest['headers'], name: string) {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return typeof value === 'string' ? value : undefined;
}

export function humaansWebhookMatcher(request: RawWebhookRequest) {
	const action = objectOf(request.body)?.action;
	return (
		typeof action === 'string' &&
		eventNames.has(action) &&
		Boolean(header(request.headers, 'webhook-id'))
	);
}

export function humaansTenantMatcher(request: RawWebhookRequest) {
	const clientId = request.query?.clientId;
	return typeof clientId === 'string' && clientId
		? { linkType: 'webhook_client_id', externalId: clientId }
		: null;
}

export async function authorizeHumaansWebhook(
	ctx: HumaansContext,
	request: WebhookRequest,
) {
	if (request.hubVerified) return true;
	const id = header(request.headers, 'webhook-id');
	const timestamp = header(request.headers, 'webhook-timestamp');
	const signatures = header(request.headers, 'webhook-signature');
	if (
		!id ||
		!timestamp ||
		!/^\d+$/.test(timestamp) ||
		!signatures ||
		!request.rawBody
	)
		return false;
	const sentAt = Number(timestamp);
	if (
		!Number.isSafeInteger(sentAt) ||
		Math.abs(Date.now() / 1000 - sentAt) > 300
	)
		return false;
	const defaultTenant = ctx.tenantId === 'default';
	const storedId = await tryGetStoredKey(() =>
		ctx.keys?.get_webhook_client_id?.(),
	);
	const clientId =
		storedId ?? (defaultTenant ? ctx.options.webhookClientId : undefined);
	const queryId = request.query?.clientId;
	if (clientId ? clientId !== queryId : queryId !== undefined || !defaultTenant)
		return false;

	const storedSecret = await tryGetStoredKey(() =>
		ctx.keys?.get_webhook_secret?.(),
	);
	const secret =
		storedSecret ?? (defaultTenant ? ctx.options.webhookSecret : undefined);
	if (!secret?.startsWith('whsec_')) return false;
	const encodedSecret = secret.slice(6);
	if (!/^[A-Za-z0-9+/]+={0,2}$/.test(encodedSecret)) return false;
	const key = Buffer.from(encodedSecret, 'base64');
	if (key.length === 0) return false;
	// Humaans signs webhook-id, timestamp and raw payload, separated by periods.
	const expected = createHmac('sha256', key)
		.update(`${id}.${timestamp}.${request.rawBody}`)
		.digest();
	return signatures.split(' ').some((value) => {
		if (!/^v1,[A-Za-z0-9+/]{43}=$/.test(value)) return false;
		const signature = Buffer.from(value.slice(3), 'base64');
		return (
			signature.length === expected.length &&
			timingSafeEqual(expected, signature)
		);
	});
}

function define(action: Topic): EventHandler {
	return {
		match: ({ body }) => objectOf(body)?.action === action,
		handler: async (ctx, request) => {
			if (!(await authorizeHumaansWebhook(ctx, request))) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Humaans webhook signature or client ID.',
				};
			}
			const parsed = eventPayload.safeParse(
				safeWebhookPayload(request.payload),
			);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Humaans event.',
				};
			for (const field of Object.keys(request.payload)) {
				if (!Object.hasOwn(parsed.data, field))
					Reflect.deleteProperty(request.payload, field);
			}
			Object.assign(request.payload, parsed.data);
			return { success: true, data: parsed.data };
		},
	};
}

export const humaansWebhooks = Object.fromEntries(
	Object.entries(topics).map(([group, actions]) => [
		group,
		Object.fromEntries(
			actions.map((action) => [action, define(`${group}.${action}` as Topic)]),
		),
	]),
) as {
	[Group in keyof Topics]: { [Action in Topics[Group][number]]: EventHandler };
};

export const humaansWebhookSchemas = Object.fromEntries(
	names.map((action) => [
		action,
		{
			description: `Receive the Humaans ${action} event.`,
			payload: eventPayload.extend({ action: z.literal(action) }),
			response: eventPayload.extend({ action: z.literal(action) }),
		},
	]),
);
