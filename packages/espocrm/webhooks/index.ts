import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { EspoCrmContext } from '../index';
import { maskEspoCrmOutput } from '../privacy';

const records = z.array(z.looseObject({ id: z.string().min(1) })).min(1);
type Records = z.infer<typeof records>;
const events = z
	.string()
	.regex(
		/^[A-Za-z][A-Za-z0-9]*\.(?:create|update|delete|fieldUpdate\.[A-Za-z][A-Za-z0-9]*)$/,
	);
const idSchema = z.string().regex(/^[A-Za-z0-9_-]{1,128}$/);
const config = z.object({ route: z.uuid(), secrets: z.string() });
const secretsSchema = z.record(
	idSchema,
	z.object({ event: events, secret: z.string().min(1) }),
);

function parseJson(value: string): unknown {
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

function valueOf(value: string | string[] | undefined): string | undefined {
	return typeof value === 'string' ? value : undefined;
}

function signature(headers: RawWebhookRequest['headers']): string | undefined {
	return valueOf(
		Object.entries(headers).find(
			([key]) => key.toLowerCase() === 'signature',
		)?.[1],
	);
}

export function matchEspoCrm(request: RawWebhookRequest) {
	return Boolean(signature(request.headers) && request.query?.espoRoute);
}

export function matchEspoCrmTenant(request: RawWebhookRequest) {
	const route = z.uuid().safeParse(valueOf(request.query?.espoRoute));
	return route.success
		? { linkType: 'webhook_route', externalId: route.data }
		: null;
}

const recordsChanged: CorsairWebhook<EspoCrmContext, Records, Records> = {
	match: (request) =>
		Boolean(matchEspoCrmTenant(request)) &&
		events.safeParse(valueOf(request.query?.espoEvent)).success,
	handler: async (ctx, request) => {
		const list = records.safeParse(request.payload);
		if (!list.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid EspoCRM event batch',
			};
		if (!request.hubVerified) {
			const stored = config.safeParse(parseJson(ctx.key ?? ''));
			const targetRoute = valueOf(request.query?.espoRoute);
			const event = valueOf(request.query?.espoEvent);
			const received = signature(request.headers);
			if (
				!stored.success ||
				stored.data.route !== targetRoute ||
				!received ||
				received.length > 300
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid EspoCRM webhook signature',
				};
			}
			const [id, mac] = Buffer.from(received, 'base64')
				.toString('utf8')
				.split(':');
			const map = secretsSchema.safeParse(parseJson(stored.data.secrets));
			const entry = id && map.success ? map.data[id] : undefined;
			if (
				!entry ||
				entry.event !== event ||
				!mac ||
				!/^[a-f0-9]{64}$/i.test(mac)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid EspoCRM webhook signature',
				};
			}
			const raw = request.rawBody ?? JSON.stringify(request.payload);
			const expected = createHmac('sha256', entry.secret).update(raw).digest();
			if (!timingSafeEqual(expected, Buffer.from(mac, 'hex'))) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid EspoCRM webhook signature',
				};
			}
		}
		return { success: true, data: records.parse(maskEspoCrmOutput(list.data)) };
	},
};

export const espoCrmWebhooks = { records: { changed: recordsChanged } };
export const espoCrmWebhookSchemas = {
	'records.changed': { response: records },
};
