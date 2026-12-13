import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { OpenlayerContext } from './index';

const id = z.uuid();
const count = z.int().nonnegative();
const base = z.object({ timestamp: z.iso.datetime({ offset: true }) });
const payload = z.union([
	base.extend({
		type: z.enum([
			'project.created',
			'project.updated',
			'project.deleted',
			'project.restored',
			'project.intake.updated',
			'project.risk.assessed',
			'project.risk_exception.updated',
			'project.lifecycle.changed',
			'project.lifecycle.approved',
		]),
		data: z.object({
			project: z.object({
				id,
				workspaceId: id.optional(),
				retired: z.boolean().optional(),
			}),
		}),
	}),
	base.extend({
		type: z.literal('tests.result.updated'),
		data: z.object({
			tests: z.object({
				projectId: id,
				projectVersionId: id.nullable(),
				inferencePipelineId: id.nullable(),
				total: count,
				passing: count,
				failing: count,
				skipped: count,
				running: count,
			}),
		}),
	}),
]);
function projectId(event: z.infer<typeof payload>) {
	return 'tests' in event.data
		? event.data.tests.projectId
		: event.data.project.id;
}
function authorized(
	headers: RawWebhookRequest['headers'],
	secret: string,
	raw?: string,
) {
	const msg = header(headers, 'webhook-id');
	const time = header(headers, 'webhook-timestamp');
	const signatures = header(headers, 'webhook-signature');
	if (
		!msg ||
		!/^[a-zA-Z0-9_-]{1,200}$/.test(msg) ||
		!time ||
		!/^\d{10}$/.test(time) ||
		!signatures ||
		signatures.length > 2048 ||
		!raw ||
		!secret ||
		!/^whsec_[a-zA-Z0-9+/]+={0,2}$/.test(secret)
	)
		return false;
	if (Math.abs(Date.now() / 1000 - Number(time)) > 300) return false;
	const key = Buffer.from(secret.slice(6), 'base64');
	if (
		!key.length ||
		key.toString('base64').replace(/=+$/, '') !==
			secret.slice(6).replace(/=+$/, '')
	)
		return false;
	const expected = Buffer.from(
		'v1,' +
			createHmac('sha256', key)
				.update(msg + '.' + time + '.' + raw)
				.digest('base64'),
	);
	return signatures.split(' ').some((part) => {
		const bytes = Buffer.from(part);
		return bytes.length === expected.length && timingSafeEqual(expected, bytes);
	});
}

function header(headers: RawWebhookRequest['headers'], name: string) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	const value = entries.length === 1 ? entries[0]?.[1] : undefined;
	return typeof value === 'string' ? value : undefined;
}
// Adapters may supply raw text or unvalidated JSON. Check the shape before dispatch.
function decode(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

export function matchTenant({ body }: RawWebhookRequest) {
	const event = payload.safeParse(decode(body));
	return event.success
		? { linkType: 'webhook_id', externalId: projectId(event.data) }
		: null;
}
type DeliveryContext = {
	key: string;
	keys?: { get_webhook_id?: () => Promise<string | null | undefined> };
};
type Received = CorsairWebhook<
	OpenlayerContext,
	// Direct deliveries and Hub payloads have no trusted shape until payload.safeParse succeeds.
	unknown,
	z.infer<typeof payload>
>;

export async function handle(
	ctx: DeliveryContext,
	request: Parameters<Received['handler']>[1],
): ReturnType<Received['handler']> {
	const verified = request.hubVerified === true;
	if (!verified && !authorized(request.headers, ctx.key, request.rawBody))
		return { success: false, statusCode: 401 };
	const event = payload.safeParse(
		decode(verified ? request.payload : request.rawBody),
	);
	if (!event.success) return { success: false, statusCode: 400 };
	if (projectId(event.data) !== (await ctx.keys?.get_webhook_id?.()))
		return { success: false, statusCode: 401 };
	return { success: true, statusCode: 200, data: event.data };
}
const received: Received = {
	match: (request) => !!matchTenant(request),
	handler: handle,
};
export const webhooks = { events: { received } };
export const webhookSchemas = {
	'events.received': {
		payload,
		description: 'Receive signed project changes and test suite results.',
	},
};
