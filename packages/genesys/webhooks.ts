import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookSubscribeRequest,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { sendAuthorized } from './client';
import type { GenesysContext, GenesysPluginOptions } from './index';

const address = z.looseObject({ id: z.string().min(1) });
const payload = z.looseObject({
	id: z.string().min(1),
	type: z.string().min(1),
	channel: z.looseObject({
		platform: z.literal('Open'),
		id: z.string().min(1).optional(),
		from: address.optional(),
		to: address.optional(),
		time: z.string().optional(),
	}),
	conversationId: z.string().optional(),
	text: z.string().optional(),
	content: z.array(z.json()).optional(),
	events: z.array(z.json()).optional(),
	direction: z.string().optional(),
	status: z.string().optional(),
	reasons: z.array(z.json()).optional(),
});
const result = payload.extend({ channelId: z.string().min(1) });
// Request and response shapes vary by operation and are checked at runtime.
function parse(value: unknown) {
	try {
		const data = payload.safeParse(
			typeof value === 'string' ? JSON.parse(value) : value,
		).data;
		if (!data) return;
		const channelId =
			data.channel.id ??
			(data.type === 'Receipt' ? data.channel.to?.id : data.channel.from?.id);
		if (channelId) return { ...data, channelId };
	} catch {
		return undefined;
	}
}
function signature(headers: RawWebhookRequest['headers']) {
	const all = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === 'x-hub-signature-256',
	);
	const value = all[0]?.[1];
	return all.length === 1 && typeof value === 'string' ? value : '';
}
function verify(
	headers: RawWebhookRequest['headers'],
	raw: string | undefined,
	secret: string,
) {
	const value = signature(headers);
	if (!raw || !secret || !/^sha256=[a-zA-Z0-9+/]{43}=$/.test(value))
		return false;
	const expected = createHmac('sha256', secret).update(raw).digest('base64');
	return timingSafeEqual(Buffer.from(expected), Buffer.from(value.slice(7)));
}
export const match = (req: RawWebhookRequest) =>
	!!signature(req.headers) && !!parse(req.body);
const outbound: CorsairWebhook<
	GenesysContext,
	z.infer<typeof payload>,
	z.infer<typeof result>
> = {
	match: (req) => !!parse(req.body),
	handler: async (ctx, req) => {
		const data = parse(req.rawBody ?? req.payload);
		if (
			!data ||
			(!req.hubVerified && !verify(req.headers, req.rawBody, ctx.key))
		)
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Genesys Open Messaging delivery',
			};
		return {
			success: true,
			data,
		};
	},
};
export const webhooks = { messages: { outbound } };
// Core runs before hooks ahead of the handler. An unsigned delivery skips them,
// and the handler then refuses it.
type Hooks = GenesysPluginOptions['webhookHooks'];
export function protect(hooks: Hooks): Hooks {
	const hook = hooks?.messages?.outbound;
	const before = hook?.before;
	if (!before) return hooks;
	return {
		messages: {
			outbound: {
				...hook,
				before: async (ctx, request) =>
					request.hubVerified === true ||
					verify(request.headers, request.rawBody, ctx.key)
						? before(ctx, request)
						: { ctx, args: request, continue: true },
			},
		},
	};
}
export const webhookSchemas = {
	'messages.outbound': {
		payload,
		response: result,
		description:
			'Outbound Open Messaging notification from the configured integration. Returns the recipient, sender, channel, time, text, attachments, events and delivery status where supplied.',
	},
};

type Context = { key: string };
const integrationId = z.string().regex(/^[A-Za-z0-9_-]+$/);
const row = z.object({
	id: integrationId,
	name: z.string(),
	outboundNotificationWebhookUrl: z.string(),
	createStatus: z.string().nullish(),
});
const page = z.object({
	entities: z.array(row),
	pageCount: z.number().int().nonnegative().nullish(),
	nextUri: z.string().nullish(),
});

async function call(
	ctx: Context,
	verb: 'get' | 'delete' | 'post' | 'patch',
	// Keys depend on the selected route and its validated input schema.
	args: Record<string, unknown>,
) {
	try {
		return await sendAuthorized(
			ctx,
			verb === 'patch'
				? 'messaging.updateOpenIntegration'
				: verb === 'post'
					? 'messaging.createOpenIntegration'
					: verb === 'delete'
						? 'messaging.deleteOpenIntegration'
						: 'integrationId' in args
							? 'messaging.getOpenIntegration'
							: 'messaging.listOpenIntegrations',
			args,
			true,
		);
	} catch (e) {
		if (e instanceof ApiError && e.status === 403)
			throw new WebhookSubscribeError(
				'missing_scope',
				undefined,
				'Messaging integration ' +
					{ post: 'add', get: 'view', delete: 'delete', patch: 'edit' }[verb] +
					' permission required',
			);
		if (e instanceof ApiError && e.status === 404 && 'integrationId' in args)
			return null;
		throw e;
	}
}
function marker(url: string) {
	return (
		'Corsair Open ' +
		createHash('sha256').update(url).digest('hex').slice(0, 24) +
		' '
	);
}
async function remove(ctx: Context, id: string, expected?: string) {
	const integrationId = integrationIdSchema(id);
	const current = await call(ctx, 'get', { integrationId });
	if (current === null) return;
	const entry = row.parse(current);
	const prefix = marker(entry.outboundNotificationWebhookUrl);
	if (
		entry.id !== id ||
		!entry.name.startsWith(prefix) ||
		!/^[0-9a-f]{24}$/.test(entry.name.slice(prefix.length)) ||
		(expected && entry.name !== expected)
	)
		throw new Error(
			'Refusing to remove an unrelated Open Messaging integration',
		);
	await call(ctx, 'delete', { integrationId });
}
function integrationIdSchema(value: string) {
	return integrationId.parse(value);
}
async function subscribe(
	ctx: Context,
	{ target, secret, current }: WebhookSubscribeRequest,
) {
	const url = new URL(target);
	if (
		url.protocol !== 'https:' ||
		url.port ||
		url.username ||
		url.password ||
		url.hash ||
		secret.length <= 15
	)
		throw new Error(
			'Open Messaging requires HTTPS on port 443 and a signing secret longer than 15 characters',
		);
	const prefix = marker(target);
	const name =
		prefix +
		createHmac('sha256', secret).update(target).digest('hex').slice(0, 24);
	const body = {
		name,
		outboundNotificationWebhookUrl: target,
		outboundNotificationWebhookSignatureSecretToken: secret,
	};
	const stale: z.infer<typeof row>[] = [];
	let found: z.infer<typeof row> | undefined;
	function owns(entry: z.infer<typeof row>) {
		return (
			entry.outboundNotificationWebhookUrl === target &&
			entry.name.startsWith(prefix) &&
			/^[0-9a-f]{24}$/.test(entry.name.slice(prefix.length))
		);
	}
	async function reconfigure(entry: z.infer<typeof row>) {
		// Genesys routes by integration ID. A name records only what was requested
		// previously and cannot establish the current signing configuration.
		if (entry.createStatus !== 'Completed')
			await confirmed(ctx, entry, entry.name, false);
		const saved = row.parse(
			await call(ctx, 'patch', { integrationId: entry.id, body }),
		);
		if (saved.id !== entry.id || saved.name !== name || !owns(saved))
			throw new Error(
				'Open Messaging update did not confirm the configured integration',
			);
		return confirmed(ctx, saved, name, false);
	}
	if (current) {
		const id = integrationId.parse(current.vendorId);
		const existing = await call(ctx, 'get', { integrationId: id });
		if (existing !== null) {
			const entry = row.parse(existing);
			if (entry.id !== id || !owns(entry))
				throw new Error(
					'Refusing to update an unrelated Open Messaging integration',
				);
			if (entry.createStatus !== 'Error') return reconfigure(entry);
		}
	}
	for (let pageNumber = 1; ; pageNumber++) {
		const list = page.parse(
			await call(ctx, 'get', { pageNumber, pageSize: 100 }),
		);
		for (const entry of list.entities) {
			if (!owns(entry)) continue;
			if (entry.createStatus === 'Error') {
				stale.push(entry);
				continue;
			}
			if (found && found.id !== entry.id)
				throw new Error(
					'Multiple matching Open Messaging integrations. Supply the current vendor ID.',
				);
			found = entry;
		}
		if (!list.nextUri && pageNumber >= (list.pageCount ?? 1)) break;
		if (pageNumber >= 1000)
			throw new Error(
				'Cannot establish the last page of Open Messaging integrations',
			);
	}
	async function retainReady(ready: { vendorId: string }) {
		for (const old of stale)
			if (ready.vendorId !== old.id) await remove(ctx, old.id, old.name);
		return ready;
	}
	if (found) return retainReady(await reconfigure(found));
	const created = z
		.object({ id: integrationId, createStatus: z.string().nullish() })
		.safeParse(await call(ctx, 'post', { body }));
	if (!created.success)
		throw new Error(
			'Open Messaging setup incomplete. Check the outcome before retrying.',
		);
	return retainReady(await confirmed(ctx, created.data, name, true));
}
async function confirmed(
	ctx: Context,
	created: { id: string; createStatus?: string | null },
	name: string,
	cleanupFailedCreate: boolean,
) {
	const vendorId = created.id;
	let status = created.createStatus;
	// Creation can be asynchronous. Leave a still-pending integration intact
	// for the next attempt, but never report it ready or create a duplicate.
	for (
		let attempt = 0;
		attempt < 5 && (!status || status === 'Initiated');
		attempt++
	) {
		if (attempt)
			await new Promise((resolve) =>
				setTimeout(resolve, 250 * 2 ** (attempt - 1)),
			);
		const result = await call(ctx, 'get', { integrationId: vendorId });
		if (!result) continue;
		const current = row.parse(result);
		if (
			current.name !== name ||
			current.id !== vendorId ||
			!name.startsWith(marker(current.outboundNotificationWebhookUrl))
		)
			throw new Error('Open Messaging ownership changed during setup');
		status = current.createStatus;
	}
	if (status === 'Completed') return { vendorId };
	if (status === 'Error') {
		if (cleanupFailedCreate) await remove(ctx, vendorId, name);
		throw new Error('Genesys reported failed integration creation');
	}
	throw new Error(
		'Open Messaging setup is pending. Check the outcome before retrying.',
	);
}
export const webhookContract = {
	verify: ({ headers, rawBody }, secret) => verify(headers, rawBody, secret),
	eventName: ({ rawBody }) => (parse(rawBody) ? 'messages.outbound' : null),
	subscribe,
	unsubscribe: (ctx: Context, { vendorId }) => remove(ctx, vendorId),
} satisfies PluginWebhookContract;
