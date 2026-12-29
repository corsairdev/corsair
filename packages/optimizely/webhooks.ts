import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	PluginWebhookContract,
	RawWebhookRequest,
	WebhookRequest,
	WebhookSubscribeRequest,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { sendAuthorized } from './client';
import type {
	OptimizelyContext,
	OptimizelyPlugin,
	OptimizelyPluginOptions,
} from './index';

const id = z.union([z.number().int(), z.string().regex(/^\d+$/)]);
const envelope = z.object({
	project_id: id,
	timestamp: z.number(),
	event: z.string(),
});
const datafile = envelope.extend({
	event: z.literal('project.datafile_updated'),
	data: z.looseObject({ revision: id, environment: z.string().optional() }),
});
const change = envelope.extend({
	event: z
		.string()
		.regex(
			/^project\.[a-z0-9_]+(?:\.[a-z0-9_]+)*_(?:created|updated|archived|deleted)$/,
		)
		.refine((v) => v !== 'project.datafile_updated'),
	data: z.array(z.looseObject({ change_type: z.string(), id: id.optional() })),
});
const snippet = envelope.extend({
	event: z.literal('project.snippet_updated'),
	data: z.looseObject({ revision: id.optional() }),
});
const payload = z.union([datafile, change, snippet]);
const result = envelope.extend({
	revision: id.optional(),
	changeIds: z.array(id).optional(),
});
type Delivery = WebhookRequest<z.infer<typeof payload>>;
// Request and response shapes vary by operation and are checked at runtime.
function parse(value: unknown) {
	try {
		return payload.safeParse(
			typeof value === 'string' ? JSON.parse(value) : value,
		).data;
	} catch {
		return undefined;
	}
}
function signature(headers: RawWebhookRequest['headers']) {
	const all = Object.entries(headers).filter(
		([name]) => name.toLowerCase() === 'x-hub-signature',
	);
	const header = all[0]?.[1];
	return all.length === 1 && typeof header === 'string' ? header : '';
}
function verify(
	headers: RawWebhookRequest['headers'],
	raw: string | undefined,
	key: string,
) {
	const header = signature(headers);
	if (!raw || !key || !/^sha1=[0-9a-f]{40}$/.test(header)) return false;
	return timingSafeEqual(
		createHmac('sha1', key).update(raw).digest(),
		Buffer.from(header.slice(5), 'hex'),
	);
}
export const match = (request: RawWebhookRequest) =>
	!!signature(request.headers) && !!parse(request.body);
export const webhookContract = {
	subscribe,
	unsubscribe: remove,
	verify: ({ headers, rawBody }, secret) => verify(headers, rawBody, secret),
	eventName: ({ rawBody }) => (parse(rawBody) ? 'projects.changed' : null),
} satisfies PluginWebhookContract;
function checked(key: string, request: Delivery) {
	if (!request.hubVerified && !verify(request.headers, request.rawBody, key))
		return;
	return parse(request.rawBody ?? request.payload);
}
const changed: CorsairWebhook<
	OptimizelyContext,
	z.infer<typeof payload>,
	z.infer<typeof result>
> = {
	match: (request) => !!parse(request.body),
	handler: async (ctx, request) => {
		const value = checked(ctx.key, request) && parse(request.payload);
		if (!value)
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Optimizely signature or event',
			};
		const { event, timestamp, project_id, data } = value;
		return {
			success: true,
			data: {
				event,
				timestamp,
				project_id,
				...(Array.isArray(data)
					? {
							changeIds: data.flatMap((row) =>
								row.id === undefined ? [] : [row.id],
							),
						}
					: { revision: data.revision }),
			},
		};
	},
};
export const webhooks = { projects: { changed } };
export const webhookSchemas = {
	'projects.changed': {
		description:
			'Signed Default-format Feature Experimentation datafile updates and project change history. Includes the original event name.',
		payload,
		response: result,
	},
};
type Hooks = OptimizelyPlugin<OptimizelyPluginOptions>['webhookHooks'];
export function protect(hooks: Hooks): Hooks {
	const hook = hooks?.projects?.changed;
	const before = hook?.before;
	if (!before) return hooks;
	return {
		projects: {
			changed: {
				...hook,
				before: async (ctx, request) => {
					const original = checked(ctx.key, request);
					if (!original) return { ctx, args: request, continue: true };
					const next = await before(ctx, { ...request, payload: original });
					return { ...next, args: { ...request, payload: next.args.payload } };
				},
			},
		},
	};
}

// Webhook CRUD is beta in https://api.optimizely.com/v2/swagger.json.
// Only subscribe to the event whose delivery and revision are documented.
type Context = { key: string };
const project = z.string().regex(/^[1-9]\d*$/);
const hook = z.object({
	id,
	project_id: id,
	name: z.string(),
	url: z.string(),
	active: z.boolean().optional(),
	events: z.array(z.string()).optional(),
});
function marker(target: string) {
	return (
		'Corsair datafile ' +
		createHash('sha256').update(target).digest('hex').slice(0, 24)
	);
}
async function call(
	ctx: Context,
	verb: 'get' | 'list' | 'create' | 'remove',
	// Keys depend on the selected route and its validated input schema.
	args: Record<string, unknown>,
) {
	try {
		return await sendAuthorized(ctx, `webhooks.${verb}`, args, true);
	} catch (e) {
		if (e instanceof ApiError && e.status === 403)
			throw new WebhookSubscribeError(
				'missing_scope',
				undefined,
				'Project webhook management permission required',
			);
		if (
			e instanceof ApiError &&
			e.status === 404 &&
			(verb === 'get' || verb === 'remove')
		)
			return null;
		throw e;
	}
}
async function remove(
	ctx: Context,
	{ resource, vendorId }: { resource: string; vendorId: string },
) {
	project.parse(resource);
	project.parse(vendorId);
	const current = await call(ctx, 'get', { webhook_id: vendorId });
	if (current === null) return;
	const item = hook.parse(current);
	if (
		String(item.id) !== vendorId ||
		String(item.project_id) !== resource ||
		item.name !== marker(item.url)
	)
		throw new Error('Refusing to delete an unrelated Optimizely webhook');
	await call(ctx, 'remove', { webhook_id: vendorId });
}
async function subscribe(
	ctx: Context,
	{ resource, target, current }: WebhookSubscribeRequest,
) {
	if (!project.safeParse(resource).success)
		throw new WebhookSubscribeError(
			'not_supported',
			undefined,
			'Provide a project ID as resource',
		);
	const project_id = Number(resource);
	const url = new URL(target);
	if (
		!Number.isSafeInteger(project_id) ||
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		url.hash
	)
		throw new Error('Invalid project ID or HTTPS webhook URL');
	const name = marker(target);
	const events = ['project.datafile_updated'];
	const stale: string[] = [];
	let retained: string | undefined;
	for (let page = 1; ; page++) {
		const rows = z
			.array(hook)
			.parse(await call(ctx, 'list', { project_id, page, per_page: 100 }));
		for (const item of rows) {
			if (
				String(item.project_id) !== resource ||
				item.url !== target ||
				item.name !== name
			)
				continue;
			const vendorId = String(item.id);
			if (
				vendorId === current?.vendorId &&
				item.active &&
				item.events?.length === 1 &&
				item.events[0] === events[0]
			)
				retained = vendorId;
			else stale.push(vendorId);
		}
		if (rows.length < 100) break;
		if (page >= 1000)
			throw new Error('Could not establish the last Optimizely webhook page');
	}
	async function removeStale() {
		for (const vendorId of stale) await remove(ctx, { resource, vendorId });
	}
	if (retained) {
		await removeStale();
		return { vendorId: retained };
	}
	const created = z
		.object({
			id,
			secret: z.string().optional(),
			secret_token: z.string().optional(),
			signing_secret: z.string().optional(),
		})
		.safeParse(
			await call(ctx, 'create', {
				project_id,
				body: { project_id, name, url: target, active: true, events },
			}),
		);
	if (!created.success)
		throw new Error(
			'Invalid webhook creation reply. Check the outcome before retrying.',
		);
	const vendorId = String(created.data.id);
	// The published beta Webhook model omits the dashboard's one-time token.
	// Never retain an unverifiable callback or substitute an unrelated secret.
	const secret =
		created.data.secret ??
		created.data.secret_token ??
		created.data.signing_secret;
	if (!secret) {
		await remove(ctx, { resource, vendorId });
		throw new WebhookSubscribeError(
			'not_supported',
			undefined,
			'This project requires dashboard setup to retrieve its one-time webhook signing secret',
		);
	}
	// This response is the only opportunity to persist the signing key.
	// Leave failed cleanup for the next reconciliation with the retained ID.
	try {
		await removeStale();
	} catch {
		/* already registered and usable */
	}
	return { vendorId, secret };
}
