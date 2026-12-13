import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { MailSlurpContext } from '../index';

// Only expose identifiers. Callers can fetch the message from the account.
const event = z.object({
	eventName: z.literal('NEW_EMAIL'),
	messageId: z.string().min(1).max(512),
	webhookId: z.uuid(),
	emailId: z.uuid(),
	inboxId: z.uuid(),
});
function header(headers: RawWebhookRequest['headers'], name: string) {
	const matches = Object.entries(headers).filter(
		([k]) => k.toLowerCase() === name,
	);
	const value = matches.length === 1 ? matches[0]?.[1] : undefined;
	return typeof value === 'string' &&
		value.length <= 2048 &&
		!/[,\r\n]/.test(value)
		? value
		: undefined;
}
export function match(req: RawWebhookRequest) {
	return Boolean(
		header(req.headers, 'x-message-id') &&
			header(req.headers, 'x-signature') &&
			event.safeParse(readBodyRecord(req)).success,
	);
}
const verified = z.object({ isValid: z.literal(true) });
// A delivery has no trusted payload type until the handler validates it against the event schema.
const receive: CorsairWebhook<
	MailSlurpContext,
	unknown,
	z.output<typeof event>
> = {
	match: (req) => event.safeParse(readBodyRecord(req)).success,
	handler: async (ctx, req) => {
		const invalid = {
			success: false,
			statusCode: 401,
			error: 'Invalid MailSlurp delivery',
		};
		const payload = event.safeParse(req.payload);
		if (!payload.success) return invalid;
		if (req.hubVerified === true) return { success: true, data: payload.data };
		const messageId = header(req.headers, 'x-message-id');
		const signature = header(req.headers, 'x-signature');
		const supplied = header(req.headers, 'x-corsair-mailslurp-secret');
		if (
			!ctx.key?.trim() ||
			!signature ||
			!supplied ||
			payload.data.messageId !== messageId
		)
			return invalid;
		// MailSlurp signs a message ID. Require a separate, account-bound header
		// before using any API quota to verify the signature.
		try {
			const secret = await ctx.keys?.get_webhook_signing_secret?.();
			if (
				!secret?.trim() ||
				Buffer.byteLength(secret) !== Buffer.byteLength(supplied) ||
				!timingSafeEqual(Buffer.from(secret), Buffer.from(supplied))
			)
				return invalid;
			const check = await send(ctx.key, 'POST', '/webhooks/verify', {
				messageId,
				signature,
			});
			if (!verified.safeParse(check).success) return invalid;
		} catch {
			return {
				success: false,
				statusCode: 503,
				error: 'MailSlurp verification unavailable',
			};
		}
		return { success: true, data: payload.data };
	},
};
export const webhooks = { emails: { receive } };
export const webhookSchemas = { 'emails.receive': { response: event } };
