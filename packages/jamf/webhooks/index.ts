import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { stored } from '../auth';
import type { JamfContext } from '../index';

const events = {
	computerAdded: 'ComputerAdded',
	computerInventoryCompleted: 'ComputerInventoryCompleted',
	mobileDeviceEnrolled: 'MobileDeviceEnrolled',
	mobileDeviceInventoryCompleted: 'MobileDeviceInventoryCompleted',
} as const;

type Event = (typeof events)[keyof typeof events];
const metadata = z.object({
	id: z.number().int(),
	name: z.string().min(1),
	eventTimestamp: z.number().int(),
});
const envelope = z.object({
	webhook: metadata.extend({ webhookEvent: z.enum(Object.values(events)) }),
	event: z.object({
		jssID: z.number().int().optional(),
		deviceName: z.string().optional(),
		model: z.string().optional(),
		osVersion: z.string().optional(),
		computer: z
			.object({
				jssID: z.number().int().optional(),
				deviceName: z.string().optional(),
				model: z.string().optional(),
				osVersion: z.string().optional(),
			})
			.optional(),
	}),
});

function decode(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

function authorization(
	headers: RawWebhookRequest['headers'],
): string | undefined {
	const found = Object.entries(headers).find(
		([key]) => key.toLowerCase() === 'authorization',
	)?.[1];
	return typeof found === 'string' ? found : undefined;
}

function authenticate(
	headers: RawWebhookRequest['headers'],
	key: string,
): boolean {
	const provided = Buffer.from(authorization(headers) ?? '');
	const expected = Buffer.from(`Bearer ${key}`);
	return (
		Boolean(key) &&
		provided.length === expected.length &&
		timingSafeEqual(provided, expected)
	);
}

export function matchJamfWebhook(request: RawWebhookRequest): boolean {
	return (
		authorization(request.headers)?.startsWith('Bearer ') === true &&
		envelope.safeParse(decode(request.body)).success
	);
}

export function matchJamfTenant(request: RawWebhookRequest) {
	const body = envelope.safeParse(decode(request.body));
	if (!body.success) return null;
	const { name, webhookEvent } = body.data.webhook;
	const suffix = `-${webhookEvent}`;
	if (!name.endsWith(suffix) || name.length === suffix.length) return null;
	return {
		linkType: 'webhook_name',
		externalId: name.slice(0, -suffix.length),
	};
}

type Payload = z.infer<typeof envelope>;

function webhook(event: Event): CorsairWebhook<JamfContext, unknown, Payload> {
	return {
		match: (request) => {
			const parsed = envelope.safeParse(decode(request.body));
			return parsed.success && parsed.data.webhook.webhookEvent === event;
		},
		handler: async (ctx, request) => {
			const parsed = envelope.safeParse(
				decode(request.rawBody ?? request.payload),
			);
			if (!parsed.success || parsed.data.webhook.webhookEvent !== event) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Jamf Pro event',
				};
			}
			if (
				request.hubVerified !== true &&
				!authenticate(request.headers, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Jamf Pro webhook credential',
				};
			}
			const name = await stored(ctx.keys?.get_webhook_name);
			if (!name || parsed.data.webhook.name !== `${name}-${event}`) {
				return {
					success: false,
					statusCode: 401,
					error: 'Jamf Pro webhook is not linked to this account',
				};
			}
			return { success: true, statusCode: 200, data: parsed.data };
		},
	};
}

export const jamfWebhooks = {
	inventory: {
		computerAdded: webhook(events.computerAdded),
		computerInventoryCompleted: webhook(events.computerInventoryCompleted),
		mobileDeviceEnrolled: webhook(events.mobileDeviceEnrolled),
		mobileDeviceInventoryCompleted: webhook(
			events.mobileDeviceInventoryCompleted,
		),
	},
};

export const jamfWebhookSchemas = {
	'inventory.computerAdded': {
		payload: envelope,
		description: 'A computer was enrolled in Jamf Pro.',
	},
	'inventory.computerInventoryCompleted': {
		payload: envelope,
		description: 'Jamf Pro completed a computer inventory update.',
	},
	'inventory.mobileDeviceEnrolled': {
		payload: envelope,
		description: 'A mobile device was enrolled in Jamf Pro.',
	},
	'inventory.mobileDeviceInventoryCompleted': {
		payload: envelope,
		description: 'Jamf Pro completed a mobile device inventory update.',
	},
} as const;
