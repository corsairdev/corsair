import { createHash, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { YouCanBookMeContext } from '../index';

const keyPattern = /^[\x21-\x7e]{32,256}$/;
const account = z.string().regex(/^[a-zA-Z0-9_-]+$/);
const config = z.object({
	accountId: account,
	secret: z.string().regex(keyPattern),
});

export function decodeJson(value: unknown): unknown {
	if (typeof value !== 'string') return value;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

function header(headers: RawWebhookRequest['headers'], name: string) {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return typeof value === 'string' ? value : undefined;
}
function accountHeader(headers: RawWebhookRequest['headers']) {
	const parsed = account.safeParse(
		header(headers, 'x-youcanbookme-account-id'),
	);
	return parsed.success ? parsed.data : undefined;
}
export function matchYouCanBookMe(request: RawWebhookRequest) {
	return Boolean(
		accountHeader(request.headers) &&
			header(request.headers, 'x-youcanbookme-webhook-secret'),
	);
}
export function matchYouCanBookMeTenant(request: RawWebhookRequest) {
	const externalId = accountHeader(request.headers);
	return externalId ? { linkType: 'account_id', externalId } : null;
}
function authorized(
	request: WebhookRequest,
	accountId: string,
	secret: string,
) {
	const incoming = header(request.headers, 'x-youcanbookme-webhook-secret');
	if (
		accountHeader(request.headers) !== accountId ||
		!incoming ||
		!keyPattern.test(incoming)
	)
		return false;
	const digest = (key: string) => createHash('sha256').update(key).digest();
	return timingSafeEqual(digest(incoming), digest(secret));
}
function event<T extends string>(topic: T) {
	const schema = z.object({
		type: z.literal(topic),
		bookingId: z.string().regex(/^[a-zA-Z0-9_-]+$/),
		startsAt: z.iso.datetime({ offset: true }).optional(),
		endsAt: z.iso.datetime({ offset: true }).optional(),
	});
	const webhook: CorsairWebhook<
		YouCanBookMeContext,
		unknown,
		z.output<typeof schema>
	> = {
		match: (request) =>
			readBodyRecord({ ...request, body: decodeJson(request.body) })?.type ===
			topic,
		handler: async (ctx, request) => {
			if (!request.hubVerified) {
				const credentials = config.safeParse(decodeJson(ctx.key));
				if (
					!credentials.success ||
					!authorized(
						request,
						credentials.data.accountId,
						credentials.data.secret,
					)
				)
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid YouCanBookMe webhook credentials',
					};
			}
			const result = schema.safeParse(request.payload);
			if (!result.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid YouCanBookMe event',
				};
			return { success: true, data: result.data };
		},
	};
	return { schema, webhook };
}

const created = event('booking.created');
const rescheduled = event('booking.rescheduled');
const canceled = event('booking.canceled');
const reminder = event('booking.reminder');
const followUp = event('booking.followUp');
const noShow = event('booking.noShow');

export const webhooks = {
	bookings: {
		created: created.webhook,
		rescheduled: rescheduled.webhook,
		canceled: canceled.webhook,
		reminder: reminder.webhook,
		followUp: followUp.webhook,
		noShow: noShow.webhook,
	},
};
export const webhookSchemas = {
	'bookings.created': created.schema,
	'bookings.rescheduled': rescheduled.schema,
	'bookings.canceled': canceled.schema,
	'bookings.reminder': reminder.schema,
	'bookings.followUp': followUp.schema,
	'bookings.noShow': noShow.schema,
};
