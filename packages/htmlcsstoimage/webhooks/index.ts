import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import type { z } from 'zod';
import { sanitizeEventPayload } from '../endpoints/sanitize';
import type {
	HtmlCssToImageContext,
	InternalHtmlCssToImagePlugin,
} from '../index';
import { eventDefinitions } from './event-definitions';

type EventName = keyof typeof eventDefinitions;
type Payload<Name extends EventName> = z.infer<
	(typeof eventDefinitions)[Name]['schema']
>;

const names = Object.keys(eventDefinitions) as EventName[];
const byType = new Set<string>(
	names.map((name) => eventDefinitions[name].type),
);

export function matchHtmlCssToImageTenant(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const id = request.query?.corsair_webhook_id;
	return typeof id === 'string' && id.length > 0
		? { linkType: 'webhook_route_id', externalId: id }
		: null;
}

export function matchHtmlCssToImageWebhook(
	request: RawWebhookRequest,
): boolean {
	const type = readBodyRecord(request)?.type;
	return typeof type === 'string' && byType.has(type);
}

function readHeader(headers: RawWebhookRequest['headers'], key: string) {
	const value = Object.entries(headers).find(
		([name]) => name.toLowerCase() === key,
	)?.[1];
	return Array.isArray(value) ? value.join(' ') : value;
}

export function verifyHtmlCssToImageSignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody' | 'hubVerified'>,
	secrets: string,
): boolean {
	if (request.hubVerified === true) return true;
	const id = readHeader(request.headers, 'webhook-id');
	const timestamp = readHeader(request.headers, 'webhook-timestamp');
	const signatures = readHeader(request.headers, 'webhook-signature');
	if (
		!id ||
		!timestamp ||
		!signatures ||
		request.rawBody === undefined ||
		!/^\d+$/.test(timestamp) ||
		Math.abs(Date.now() / 1000 - Number(timestamp)) > 300
	) {
		return false;
	}
	const rawBody = request.rawBody;
	const candidates = signatures.split(/\s+/).flatMap((value) => {
		const signature = /^v1,([A-Za-z0-9+/]+={0,2})$/.exec(value)?.[1];
		return signature ? [Buffer.from(signature, 'base64')] : [];
	});
	return secrets.split(/\s+/).some((secret) => {
		const encoded = /^whsec_([A-Za-z0-9+/]+={0,2})$/.exec(secret)?.[1];
		if (!encoded) return false;
		const key = Buffer.from(encoded, 'base64');
		if (!key.length) return false;
		const expected = createHmac('sha256', key)
			.update(`${id}.${timestamp}.`)
			.update(rawBody)
			.digest();
		return candidates.some(
			(value) =>
				value.length === expected.length && timingSafeEqual(value, expected),
		);
	});
}

function defineWebhook<Name extends EventName>(
	name: Name,
): CorsairWebhook<HtmlCssToImageContext, Payload<Name>, Payload<Name>> {
	const { schema, type } = eventDefinitions[name];
	return {
		match: (request) => readBodyRecord(request)?.type === type,
		handler: async (ctx, request) => {
			if (!verifyHtmlCssToImageSignature(request, ctx.key)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid HTML/CSS to Image webhook signature',
				};
			}
			let payload: unknown = request.payload;
			if (request.rawBody !== undefined) {
				try {
					payload = JSON.parse(request.rawBody);
				} catch {
					payload = undefined;
				}
			}
			const parsed = schema.safeParse(payload);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid HTML/CSS to Image event payload',
				};
			}
			return {
				success: true,
				data: sanitizeEventPayload(parsed.data) as Payload<Name>,
			};
		},
	};
}

export const htmlcsstoimageWebhooks = Object.fromEntries(
	names.map((name) => [name, defineWebhook(name)]),
) as {
	[Name in EventName]: CorsairWebhook<
		HtmlCssToImageContext,
		Payload<Name>,
		Payload<Name>
	>;
};

export const htmlcsstoimageWebhookSchemas = Object.fromEntries(
	names.map((name) => {
		const { schema, description } = eventDefinitions[name];
		return [name, { description, payload: schema, response: schema }];
	}),
) as {
	[Name in EventName]: {
		description: string;
		payload: (typeof eventDefinitions)[Name]['schema'];
		response: (typeof eventDefinitions)[Name]['schema'];
	};
};

type Hooks = InternalHtmlCssToImagePlugin['webhookHooks'];

export function protectHtmlCssToImageHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		names.map((name) => {
			const hook = hooks[name];
			const before = hook?.before;
			if (!before) return [name, hook];
			return [
				name,
				{
					...hook,
					before(ctx: HtmlCssToImageContext, request: WebhookRequest<never>) {
						if (
							verifyHtmlCssToImageSignature(request, ctx.key) &&
							eventDefinitions[name].schema.safeParse(request.payload).success
						) {
							return before(ctx, request);
						}
						return { ctx, args: request, continue: true };
					},
				},
			];
		}),
	) as Hooks;
}
