import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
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
	orgName: z.string().optional(),
	projectName: z.string().optional(),
	stackName: z.string().optional(),
	deliveryId: z.string().optional(),
	resourceId: z.string().optional(),
	kind: z.string().optional(),
	isPreview: z.boolean().optional(),
	eventKind: z.enum([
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
const wireSchema = z.object({
	kind: z.string().optional(),
	isPreview: z.boolean().optional(),
	organization: z.object({
		githubLogin: z.string().optional().catch(undefined),
	}),
	projectName: z.string().optional(),
	stackName: z.string().optional(),
	action: z.string().optional(),
	result: z.string().optional(),
	version: z.number().optional(),
	status: z.string().optional(),
	updateVersion: z.number().optional(),
	updateUrl: z.string().optional(),
	deploymentUrl: z.string().optional(),
	driftRunId: z.string().optional().catch(undefined),
	transition: z.string().optional(),
	referenceUrl: z.string().optional(),
});
const kinds: Record<string, Event> = {
	stack: 'stack',
	stack_update: 'update',
	stack_preview: 'update',
	deployment: 'deployment',
	drift_detection: 'drift',
	drift_remediation: 'remediation',
	policy_finding: 'findings',
};
// Webhooks arrive as JSON text or an unvalidated object. Both need wire validation.
function parse(body: unknown, headers: RawWebhookRequest['headers']) {
	const name = header(headers, 'pulumi-webhook-kind');
	if (!name || !Object.hasOwn(kinds, name)) return;
	const eventKind = kinds[name];
	try {
		const v = wireSchema.parse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		if (eventKind !== 'findings' && (!v.projectName || !v.stackName)) return;
		const ref =
			v.driftRunId ??
			(v.updateUrl ?? v.deploymentUrl ?? v.referenceUrl)?.split('/').at(-1) ??
			v.updateVersion ??
			v.version;
		return normalized.parse({
			eventKind,
			kind: v.kind,
			isPreview: name === 'stack_preview' || v.isPreview === true,
			orgName: v.organization.githubLogin,
			projectName: v.projectName,
			stackName: v.stackName,
			resourceId: ref === undefined ? undefined : String(ref),
			status: v.status ?? v.result ?? v.action ?? v.transition,
			version: v.version,
		});
	} catch {
		return;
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
		header(request.headers, 'pulumi-webhook-signature') &&
			parse(request.body, request.headers),
	);
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const { rawBody, headers } = request;
	const supplied = header(headers, 'pulumi-webhook-signature');
	if (!secret?.trim() || !supplied || !rawBody) return false;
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
		const payload = parse(req.rawBody, req.headers);
		return payload ? events[payload.eventKind] : null;
	},
};
function receive(
	event: Event,
): CorsairWebhook<
	PulumiContext,
	z.input<typeof wireSchema>,
	z.output<typeof normalized>
> {
	return {
		match: (req) => parse(req.body, req.headers)?.eventKind === event,
		handler: async (ctx, req) => {
			if (req.hubVerified !== true && !verify(req, ctx.key))
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Pulumi signature',
				};
			const data = parse(req.rawBody ?? req.payload, req.headers);
			if (!data || data.eventKind !== event)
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
			payload: wireSchema,
			response: normalized,
			description: 'Signed Pulumi ' + path + ' event.',
		},
	]),
);

import type { PulumiPluginOptions } from '../index';

type Hooks = PulumiPluginOptions['webhookHooks'];
// A caller-supplied before hook runs before the standard handler. Verify
// the exact bytes first, including when the hook elects to skip delivery.
export function guardHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries(actions ?? {}).map(([name, hook]) => {
					const before = hook?.before;
					if (!before) return [name, hook];
					return [
						name,
						{
							...hook,
							before(
								ctx: PulumiContext,
								req: WebhookRequest<z.input<typeof wireSchema>>,
							) {
								if (req.hubVerified !== true && !verify(req, ctx.key))
									return { ctx, args: req, continue: true };
								const data = parse(req.rawBody ?? req.payload, req.headers);
								if (!data || events[data.eventKind] !== group + '.' + name)
									return { ctx, args: req, continue: true };
								return before(ctx, req);
							},
						},
					];
				}),
			),
		]),
	) as Hooks;
}
