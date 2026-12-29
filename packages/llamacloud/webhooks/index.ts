import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookResponse,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { send } from '../client';
import { identifier, webhook } from '../endpoints/schemas';
import type { LlamaCloudContext, LlamaCloudPluginOptions } from '../index';

const events = {
	'extract.pending': 'extract.pending',
	'extract.running': 'extract.running',
	'extract.success': 'extract.success',
	'extract.error': 'extract.error',
	'extract.partial_success': 'extract.partialSuccess',
	'extract.cancelled': 'extract.cancelled',
	'parse.pending': 'parse.pending',
	'parse.running': 'parse.running',
	'parse.success': 'parse.success',
	'parse.error': 'parse.error',
	'parse.partial_success': 'parse.partialSuccess',
	'parse.cancelled': 'parse.cancelled',
	'classify.pending': 'classify.pending',
	'classify.running': 'classify.running',
	'classify.success': 'classify.success',
	'classify.partial_success': 'classify.partialSuccess',
	'classify.error': 'classify.error',
	'classify.cancelled': 'classify.cancelled',
	'split.pending': 'split.pending',
	'split.processing': 'split.processing',
	'split.success': 'split.success',
	'split.error': 'split.error',
	'split.cancelled': 'split.cancelled',
	'verify.pending': 'verify.pending',
	'verify.running': 'verify.running',
	'verify.success': 'verify.success',
	'verify.error': 'verify.error',
	'verify.cancelled': 'verify.cancelled',
	'batch.pending': 'batch.pending',
	'batch.running': 'batch.running',
	'batch.success': 'batch.success',
	'batch.error': 'batch.error',
} as const;
type Event = keyof typeof events;
const eventNames = Object.keys(events) as Event[];
const notification = z.object({
	event_id: identifier,
	event_type: z.enum(eventNames),
	timestamp: z.number().positive(),
	data: z.object({
		id: identifier.optional(),
		job_id: identifier.optional(),
		batch_id: identifier.optional(),
	}),
});
type Notification = z.output<typeof notification>;
// Incoming bodies can be raw JSON or decoded objects until the schema checks them.
function parse(body: unknown) {
	try {
		const value = notification.safeParse(
			typeof body === 'string' ? JSON.parse(body) : body,
		);
		return value.success ? value.data : undefined;
	} catch {
		return undefined;
	}
}
function signature(headers: RawWebhookRequest['headers']) {
	const entries = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === 'lc-signature',
	);
	const value = entries[0]?.[1];
	return entries.length === 1 &&
		typeof value === 'string' &&
		/^sha256=[0-9a-f]{64}$/i.test(value)
		? value.slice(7)
		: undefined;
}
export function pluginWebhookMatcher(request: RawWebhookRequest) {
	return !!signature(request.headers);
}
function verify(
	request: { headers: RawWebhookRequest['headers']; rawBody?: string },
	secret: string,
) {
	const digest = signature(request.headers);
	if (!digest || !secret?.trim() || !request.rawBody) return false;
	const expected = createHmac('sha256', secret)
		.update(request.rawBody)
		.digest();
	return timingSafeEqual(expected, Buffer.from(digest, 'hex'));
}
function checkedEvent(
	request: WebhookRequest,
	secret: string,
	path: string,
): WebhookResponse<Notification> {
	if (request.hubVerified !== true && !verify(request, secret))
		return {
			success: false,
			statusCode: 401,
			error: 'Invalid LlamaCloud signature',
		};
	const data = parse(request.rawBody ?? request.payload);
	if (!data || events[data.event_type] !== path)
		return {
			success: false,
			statusCode: 400,
			error: 'Invalid LlamaCloud event',
		};
	return { success: true, data };
}
function receive(
	event: Event,
): CorsairWebhook<LlamaCloudContext, Notification, Notification> {
	return {
		match: (request) => parse(request.body)?.event_type === event,
		handler: async (ctx, request) =>
			checkedEvent(request, ctx.key, events[event]),
	};
}

// Core invokes before hooks prior to the receiver and after hooks only on
// success. Share verification and give the hook a separate, projected payload.
type Hooks = LlamaCloudPluginOptions['webhookHooks'];
export function protectHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries(actions ?? {}).map(([action, hook]) => {
					const before = hook?.before;
					if (!before) return [action, hook];
					return [
						action,
						{
							...hook,
							async before(
								ctx: LlamaCloudContext,
								args: WebhookRequest<Notification>,
							) {
								const checked = checkedEvent(
									args,
									ctx.key,
									group + '.' + action,
								);
								if (!checked.success || !checked.data) return { ctx, args };
								const result = await before(
									{ ...ctx },
									{
										payload: checked.data,
										headers: {},
										hubVerified: args.hubVerified,
									},
								);
								// The handler must verify and parse the original delivery again.
								return result.continue === false ? result : { ...result, args };
							},
						},
					];
				}),
			),
		]),
	) as Hooks;
}
export const webhooks = {
	extract: {
		pending: receive('extract.pending'),
		running: receive('extract.running'),
		success: receive('extract.success'),
		error: receive('extract.error'),
		partialSuccess: receive('extract.partial_success'),
		cancelled: receive('extract.cancelled'),
	},
	parse: {
		pending: receive('parse.pending'),
		running: receive('parse.running'),
		success: receive('parse.success'),
		error: receive('parse.error'),
		partialSuccess: receive('parse.partial_success'),
		cancelled: receive('parse.cancelled'),
	},
	classify: {
		pending: receive('classify.pending'),
		running: receive('classify.running'),
		success: receive('classify.success'),
		partialSuccess: receive('classify.partial_success'),
		error: receive('classify.error'),
		cancelled: receive('classify.cancelled'),
	},
	split: {
		pending: receive('split.pending'),
		processing: receive('split.processing'),
		success: receive('split.success'),
		error: receive('split.error'),
		cancelled: receive('split.cancelled'),
	},
	verify: {
		pending: receive('verify.pending'),
		running: receive('verify.running'),
		success: receive('verify.success'),
		error: receive('verify.error'),
		cancelled: receive('verify.cancelled'),
	},
	batch: {
		pending: receive('batch.pending'),
		running: receive('batch.running'),
		success: receive('batch.success'),
		error: receive('batch.error'),
	},
};
export const webhookSchemas = Object.fromEntries(
	eventNames.map((event) => {
		const schema = notification.extend({ event_type: z.literal(event) });
		return [
			events[event],
			{
				payload: schema,
				response: schema,
				description: 'LlamaCloud ' + event + ' event identifiers.',
			},
		];
	}),
);
const path = 'v1/beta/webhook-configs';
function project(resource: string) {
	if (!z.guid().safeParse(resource).success)
		throw new WebhookSubscribeError(
			'not_supported',
			undefined,
			'Use the LlamaCloud project UUID as resource.',
		);
	return { project_id: resource, tenant_type: 'project_default' };
}
function config(id: string) {
	if (!identifier.safeParse(id).success)
		throw new Error('Invalid LlamaCloud subscription ID.');
	return path + '/' + id;
}
export const webhookContract: PluginWebhookContract = {
	verify,
	eventName(request) {
		const event = parse(request.rawBody);
		return event ? events[event.event_type] : null;
	},
	async subscribe(
		ctx: LlamaCloudContext,
		{ target, secret, resource, current },
	) {
		let url: URL;
		try {
			url = new URL(target);
		} catch {
			throw new WebhookSubscribeError('not_supported');
		}
		if (
			!secret.trim() ||
			url.protocol !== 'https:' ||
			url.username ||
			url.password ||
			url.hash ||
			!z.hostname().safeParse(url.hostname).success ||
			!url.hostname.includes('.') ||
			/^(?:\d+\.)+\d+$/.test(url.hostname) ||
			/\.(?:local|localhost|internal)$/.test(url.hostname)
		)
			throw new WebhookSubscribeError('not_supported');
		const query = project(resource);
		const body = {
			webhook_url: target,
			webhook_events: eventNames,
			webhook_signing_secret: secret,
			webhook_output_format: 'json',
		};
		const value = await send(ctx.key, {
			path: current ? config(current.vendorId) : path,
			method: current ? 'PUT' : 'POST',
			query,
			body,
		});
		const result = webhook.safeParse(value);
		if (
			!result.success ||
			!result.data.has_secret ||
			result.data.tenant_type !== 'project_default' ||
			result.data.tenant_id !== resource ||
			!identifier.safeParse(result.data.id).success ||
			(current && current.vendorId !== result.data.id)
		)
			throw new Error('LlamaCloud did not confirm the signed subscription.');
		return { vendorId: result.data.id };
	},
	async unsubscribe(ctx: LlamaCloudContext, { resource, vendorId }) {
		try {
			await send(ctx.key, {
				path: config(vendorId),
				method: 'DELETE',
				query: project(resource),
				empty: true,
			});
		} catch (error) {
			if (!(error instanceof ApiError && error.status === 404)) throw error;
		}
	},
};
