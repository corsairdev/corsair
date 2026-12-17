import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { KustomerContext } from './index';

const identifier = z.string().regex(/^[a-f0-9]{24}$/i);
const event = z
	.object({
		id: identifier,
		name: z.enum([
			'kustomer.customer.create',
			'kustomer.customer.update',
			'kustomer.conversation.create',
			'kustomer.conversation.update',
			'kustomer.message.create',
			'kustomer.message.update',
			'kustomer.user.create',
			'kustomer.user.update',
			'kustomer.team.create',
			'kustomer.team.update',
			'kustomer.tag.create',
			'kustomer.tag.update',
		]),
		org: identifier,
		data: z.object({
			id: identifier,
			type: z.enum([
				'customer',
				'conversation',
				'message',
				'user',
				'team',
				'tag',
			]),
		}),
	})
	.refine((e) => e.name.split('.')[1] === e.data.type);
type Event = z.output<typeof event>;
function parse(body: unknown) {
	try {
		return event.safeParse(typeof body === 'string' ? JSON.parse(body) : body)
			.data;
	} catch {
		return undefined;
	}
}
function signature(headers: RawWebhookRequest['headers']) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === 'x-kustomer-webhook-signature',
	);
	const value = entries[0]?.[1];
	return entries.length === 1 &&
		typeof value === 'string' &&
		/^[a-f0-9]{64}$/.test(value)
		? value
		: undefined;
}
export function matches(request: RawWebhookRequest) {
	return Boolean(signature(request.headers) && parse(request.body));
}
export function tenant(request: RawWebhookRequest) {
	const org = parse(request.body)?.org;
	return org ? { linkType: 'organization_id', externalId: org } : null;
}
function handler(
	name: Event['name'],
): CorsairWebhook<KustomerContext, unknown, Event> {
	return {
		match: (req) => parse(req.body)?.name === name,
		handler: async (ctx, req) => {
			const sig = signature(req.headers);
			const raw = req.rawBody;
			const [org, secret] = ctx.key?.split('\n') ?? [];
			if (
				req.hubVerified !== true &&
				(!org ||
					!sig ||
					!raw ||
					!secret ||
					!timingSafeEqual(
						Buffer.from(sig, 'hex'),
						createHmac('sha256', secret).update(raw).digest(),
					))
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Kustomer signature',
				};
			const parsed = parse(req.hubVerified === true ? req.payload : raw);
			if (!parsed || parsed.name !== name || (org && parsed.org !== org))
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Kustomer event',
				};
			return { success: true, statusCode: 200, data: parsed };
		},
	};
}
export const webhooks = {
	customer: {
		create: handler('kustomer.customer.create'),
		update: handler('kustomer.customer.update'),
	},
	conversation: {
		create: handler('kustomer.conversation.create'),
		update: handler('kustomer.conversation.update'),
	},
	message: {
		create: handler('kustomer.message.create'),
		update: handler('kustomer.message.update'),
	},
	user: {
		create: handler('kustomer.user.create'),
		update: handler('kustomer.user.update'),
	},
	team: {
		create: handler('kustomer.team.create'),
		update: handler('kustomer.team.update'),
	},
	tag: {
		create: handler('kustomer.tag.create'),
		update: handler('kustomer.tag.update'),
	},
};
export const schemas = {
	'customer.create': {
		payload: event,
		description: 'Verified event identifiers for kustomer.customer.create',
	},
	'customer.update': {
		payload: event,
		description: 'Verified event identifiers for kustomer.customer.update',
	},
	'conversation.create': {
		payload: event,
		description: 'Verified event identifiers for kustomer.conversation.create',
	},
	'conversation.update': {
		payload: event,
		description: 'Verified event identifiers for kustomer.conversation.update',
	},
	'message.create': {
		payload: event,
		description: 'Verified event identifiers for kustomer.message.create',
	},
	'message.update': {
		payload: event,
		description: 'Verified event identifiers for kustomer.message.update',
	},
	'user.create': {
		payload: event,
		description: 'Verified event identifiers for kustomer.user.create',
	},
	'user.update': {
		payload: event,
		description: 'Verified event identifiers for kustomer.user.update',
	},
	'team.create': {
		payload: event,
		description: 'Verified event identifiers for kustomer.team.create',
	},
	'team.update': {
		payload: event,
		description: 'Verified event identifiers for kustomer.team.update',
	},
	'tag.create': {
		payload: event,
		description: 'Verified event identifiers for kustomer.tag.create',
	},
	'tag.update': {
		payload: event,
		description: 'Verified event identifiers for kustomer.tag.update',
	},
};
