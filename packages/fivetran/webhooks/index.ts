import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { FivetranContext } from '../index';

const event = z.object({
	event: z.string().regex(/^[a-z][a-z0-9_]{0,95}$/),
	created: z.iso.datetime({ offset: true }),
});
export function match(req: RawWebhookRequest) {
	return Object.keys(req.headers).some(
		(k) => k.toLowerCase() === 'x-fivetran-signature-256',
	);
}
// The request payload is untrusted. Only the validated event has a known shape.
const receive: CorsairWebhook<
	FivetranContext,
	unknown,
	z.output<typeof event>
> = {
	match: (req) => event.safeParse(readBodyRecord(req)).success,
	handler: async (ctx, req) => {
		const secret = ctx.key;
		const invalid = {
			success: false,
			statusCode: 401,
			error: 'Invalid Fivetran signature',
		};
		let payload = req.payload;
		{
			const signatures = Object.entries(req.headers).filter(
				([name]) => name.toLowerCase() === 'x-fivetran-signature-256',
			);
			const signature =
				signatures.length === 1 ? signatures[0]?.[1] : undefined;
			if (
				!secret ||
				!req.rawBody ||
				typeof signature !== 'string' ||
				!/^[a-fA-F0-9]{64}$/.test(signature)
			)
				return invalid;
			const mac = createHmac('sha256', secret)
				.update(req.rawBody)
				.digest('hex');
			if (
				!timingSafeEqual(Buffer.from(mac), Buffer.from(signature.toLowerCase()))
			)
				return invalid;
			try {
				payload = JSON.parse(req.rawBody);
			} catch {
				return invalid;
			}
		}
		const data = event.safeParse(payload);
		if (!data.success) return invalid;
		return { success: true, data: data.data };
	},
};
export const webhooks = { events: { receive } };
export const webhookSchemas = { 'events.receive': { response: event } };
