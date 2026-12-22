import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { PulumiContext } from '../index';
export const events = {
	stack: 'stack.changed',
	update: 'stack.update',
	deployment: 'stack.deployment',
	drift: 'stack.drift',
	remediation: 'stack.remediation',
	findings: 'stack.findings',
} as const;
type Event = keyof typeof events;
const normalized = z.object({
	deliveryId: z.string().optional(),
	resourceId: z.string().optional(),
	kind: z.enum([
		'stack',
		'update',
		'deployment',
		'drift',
		'remediation',
		'findings',
	]),
	status: z.string().nullish(),
	version: z.number().nullish(),
});
const eventSchema = z
	.object({
		organization: z.object({}),
		projectName: z.string().optional(),
		stackName: z.string().optional(),
		action: z.string().optional(),
		result: z.string().optional(),
		version: z.number().optional(),
		status: z.string().optional(),
		updateVersion: z.number().optional(),
		updateUrl: z.string().optional(),
		deploymentUrl: z.string().optional(),
		driftRunId: z.string().optional(),
		transition: z.string().optional(),
		referenceUrl: z.string().optional(),
	})
	.transform((v, ctx) => {
		const kind = v.transition
			? 'findings'
			: v.driftRunId
				? 'drift'
				: v.deploymentUrl
					? 'deployment'
					: v.result
						? 'update'
						: v.action
							? 'stack'
							: v.referenceUrl
								? 'remediation'
								: undefined;
		if (!kind || (kind !== 'findings' && (!v.projectName || !v.stackName))) {
			ctx.addIssue({ code: 'custom', message: 'Unknown notification' });
			return z.NEVER;
		}
		const suffix = (v.updateUrl ?? v.deploymentUrl ?? v.referenceUrl)
			?.split('/')
			.at(-1);
		const ref = v.driftRunId ?? suffix ?? v.updateVersion ?? v.version;
		const resourceId =
			ref && /^[A-Za-z0-9_-]{1,120}$/.test(String(ref))
				? String(ref)
				: undefined;
		return normalized.parse({
			kind,
			resourceId,
			status: v.status ?? v.result ?? v.action ?? v.transition,
			version: v.version,
		});
	});
function parse(body: unknown) {
	try {
		return eventSchema.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
	} catch {
		return undefined;
	}
}
function header(headers: RawWebhookRequest['headers'], key: string) {
	const matches = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === key,
	);
	const val = matches[0]?.[1];
	return matches.length === 1 && typeof val === 'string' ? val : undefined;
}
export function match(request: RawWebhookRequest) {
	return Boolean(
		header(request.headers, 'pulumi-webhook-signature') && parse(request.body),
	);
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { rawBody, headers } = request;
	const supplied = header(headers, 'pulumi-webhook-signature');
	if (!secret?.trim() || !supplied || !rawBody || !parse(rawBody)) return false;
	const digest = /^([a-f0-9]{64})$/i.exec(supplied)?.[1];
	if (!digest) return false;
	return timingSafeEqual(
		Buffer.from(digest, 'hex'),
		createHmac('sha256', secret).update(rawBody).digest(),
	);
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(req) {
		const payload = parse(req.rawBody);
		return payload ? events[payload.kind] : null;
	},
};
function receive(
	event: Event,
): CorsairWebhook<
	PulumiContext,
	z.input<typeof eventSchema>,
	z.output<typeof eventSchema>
> {
	return {
		match: (req) => parse(req.body)?.kind === event,
		handler: async (ctx, req) => {
			if (req.hubVerified !== true && !verify(req, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Pulumi signature',
				};
			const data = parse(req.rawBody ?? req.payload);
			if (!data || data.kind !== event)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Pulumi event',
				};
			const delivery = header(req.headers, 'pulumi-webhook-id');
			const deliveryId =
				delivery && /^[a-z0-9_-]{1,128}$/i.test(delivery)
					? delivery
					: undefined;
			return { success: true, data: { ...data, deliveryId } };
		},
	};
}
export const webhooks = {
	stack: {
		changed: receive('stack'),
		update: receive('update'),
		deployment: receive('deployment'),
		drift: receive('drift'),
		remediation: receive('remediation'),
		findings: receive('findings'),
	},
};
export const webhookSchemas = Object.fromEntries(
	Object.values(events).map((path) => [
		path,
		{
			payload: eventSchema,
			response: normalized,
			description: 'Signed Pulumi ' + path + ' event.',
		},
	]),
);
