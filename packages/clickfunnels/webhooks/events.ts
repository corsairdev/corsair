import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { ClickFunnelsContext } from '../index';

const id = z.union([z.string().min(1), z.int().positive()]);
const workspace = z
	.union([z.string().regex(/^\d+$/), z.int().positive()])
	.transform(String);
const data = z.object({
	workspace_id: workspace.optional(),
	id: id.optional(),
});
const input = z.object({
	event_id: z.string().min(1),
	event_type: z
		.string()
		.max(128)
		.regex(/^[a-z0-9][a-z0-9_.\/-]*$/i),
	subject_id: id,
	subject_type: z.string(),
	created_at: z.iso.datetime({ offset: true }),
	workspace_id: workspace.optional(),
	page_id: id.nullish(),
	funnel_id: id.nullish(),
	data,
});
const output = input.omit({ data: true }).extend({ workspace_id: z.string() });
const settings = z.object({
	workspaceId: workspace,
	secret: z.string().min(1),
});

export function parseJson(source: unknown): unknown {
	if (typeof source !== 'string') return source;
	try {
		return JSON.parse(source);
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
function workspaceOf(event: z.output<typeof input>) {
	const top = event.workspace_id;
	const nested = event.data.workspace_id;
	return top && nested && top !== nested ? undefined : (top ?? nested);
}
export function matchClickFunnels(request: RawWebhookRequest) {
	return Boolean(
		header(request.headers, 'x-webhook-clickfunnels-signature') &&
			matchEvent(request),
	);
}
export function matchClickFunnelsTenant(request: RawWebhookRequest) {
	const checked = input.safeParse(parseJson(request.body));
	const externalId = checked.success ? workspaceOf(checked.data) : undefined;
	return externalId ? { linkType: 'workspace_id', externalId } : null;
}
function matchEvent(request: RawWebhookRequest) {
	return input.safeParse(parseJson(request.body)).success;
}

export function verifyClickFunnels(
	request: WebhookRequest,
	secret: string,
	now = Date.now(),
) {
	const timestamp = header(request.headers, 'x-webhook-clickfunnels-timestamp');
	const signature = header(request.headers, 'x-webhook-clickfunnels-signature');
	if (
		!timestamp ||
		!/^\d{1,12}$/.test(timestamp) ||
		!signature ||
		!/^[a-f0-9]{64}$/i.test(signature) ||
		request.rawBody === undefined ||
		Math.abs(now / 1000 - Number(timestamp)) > 600
	)
		return false;
	const expected = createHmac('sha256', secret)
		.update(`${timestamp}.`)
		.update(request.rawBody)
		.digest();
	return timingSafeEqual(expected, Buffer.from(signature, 'hex'));
}

const received: CorsairWebhook<
	ClickFunnelsContext,
	unknown,
	z.output<typeof output>
> = {
	match: matchEvent,
	handler: async (ctx, request) => {
		const event = input.safeParse(
			request.hubVerified ? request.payload : parseJson(request.rawBody),
		);
		if (!event.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid ClickFunnels event',
			};
		const workspaceId = workspaceOf(event.data);
		if (!workspaceId)
			return {
				success: false,
				statusCode: 400,
				error: 'Missing ClickFunnels workspace ID',
			};
		if (!request.hubVerified) {
			const stored = settings.safeParse(parseJson(ctx.key));
			if (
				!stored.success ||
				stored.data.workspaceId !== workspaceId ||
				!verifyClickFunnels(request, stored.data.secret)
			)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid ClickFunnels signature or workspace',
				};
		}
		return {
			success: true,
			data: output.parse({ ...event.data, workspace_id: workspaceId }),
		};
	},
};

export const webhooks = { events: { received } };
export const webhookSchemas = { 'events.received': output };
