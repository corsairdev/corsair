import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { OrshotContext } from '../index';
import { cleanVendorOutput } from '../privacy';

const workspaceIdSchema = z
	.union([z.string().regex(/^\d+$/), z.int().positive()])
	.transform(String);
const object = z.record(z.string(), z.unknown());
const workspaceEnvelope = z.looseObject({
	id: z.string().min(1),
	type: z.string(),
	workspace_id: z.union([z.string().regex(/^\d+$/), z.int().positive()]),
	created_at: z.string(),
	data: object,
});
const renderEnvelope = z.looseObject({
	event: z.literal('render_job.finished'),
	job: z.looseObject({ id: z.int().positive(), status: z.string() }),
});
const config = z.object({
	workspaceId: z.string().optional(),
	endpointSecrets: z.string().optional(),
	renderSecret: z.string().optional(),
});
const secretList = z.array(z.string().min(1)).max(5);

function parseJson(raw: string | undefined): unknown {
	if (!raw) return;
	try {
		return JSON.parse(raw);
	} catch {
		return undefined;
	}
}

function header(req: Pick<RawWebhookRequest, 'headers'>, name: string) {
	const value = Object.entries(req.headers).find(
		([k]) => k.toLowerCase() === name,
	)?.[1];
	return typeof value === 'string' ? value : undefined;
}

export function matchesOrshot(req: RawWebhookRequest) {
	return Boolean(header(req, 'x-orshot-signature'));
}

export function matchOrshotTenant(req: RawWebhookRequest) {
	const data = readBodyRecord(req);
	const rawId =
		data?.event === 'render_job.finished'
			? req.query?.workspace_id
			: data?.workspace_id;
	const id = workspaceIdSchema.safeParse(rawId);
	return id.success ? { linkType: 'workspace_id', externalId: id.data } : null;
}

// Orshot signs the exact Unix timestamp, a dot, and the raw request body.
function verify(req: WebhookRequest, secrets: readonly string[]) {
	const signature = header(req, 'x-orshot-signature');
	const parsed = /^t=(\d{1,12}),v1=([a-f0-9]{64})$/i.exec(signature ?? '');
	if (!parsed || req.rawBody === undefined) return false;
	const [, time, mac] = parsed;
	if (!time || !mac) return false;
	if (Math.abs(Date.now() / 1000 - Number(time)) >= 300) return false;
	const sent = Buffer.from(mac, 'hex');
	return secrets.some((secret) =>
		timingSafeEqual(
			sent,
			createHmac('sha256', secret).update(`${time}.${req.rawBody}`).digest(),
		),
	);
}

function signed(
	req: WebhookRequest,
	ctx: OrshotContext,
	mode: 'render' | 'workspace',
) {
	if (req.hubVerified) return [] as readonly string[];
	const stored = config.safeParse(parseJson(ctx.key));
	const route = matchOrshotTenant({
		...req,
		body: req.rawBody ? parseJson(req.rawBody) : req.payload,
	});
	if (!stored.success || !route || route.externalId !== stored.data.workspaceId)
		return;
	const secrets =
		mode === 'render'
			? stored.data.renderSecret
				? [stored.data.renderSecret]
				: []
			: (secretList.safeParse(parseJson(stored.data.endpointSecrets)).data ??
				[]);
	return verify(req, secrets) ? secrets : undefined;
}

function stripActorNames(value: unknown, actor = false): unknown {
	if (Array.isArray(value))
		return value.map((item) => stripActorNames(item, actor));
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key]) => !actor || !/^(name|username|avatar)$/i.test(key))
			.map(([key, item]) => [
				key,
				stripActorNames(item, /^(author|sender|participant)$/i.test(key)),
			]),
	);
}

function event<T extends string>(type: T) {
	const schema = workspaceEnvelope.extend({ type: z.literal(type) });
	const handler: CorsairWebhook<
		OrshotContext,
		unknown,
		z.output<typeof schema>
	> = {
		match: (req) => readBodyRecord(req)?.type === type,
		handler: async (ctx, req) => {
			const secrets = signed(req, ctx, 'workspace');
			if (!secrets)
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Orshot signature or workspace.',
				};
			const data = schema.safeParse(
				cleanVendorOutput(
					stripActorNames(
						req.hubVerified ? req.payload : parseJson(req.rawBody),
					),
					secrets,
				),
			);
			if (!data.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Orshot event.',
				};
			return { success: true, data: data.data };
		},
	};
	return { schema, handler };
}

const finished: CorsairWebhook<
	OrshotContext,
	unknown,
	z.output<typeof renderEnvelope>
> = {
	match: (req) => readBodyRecord(req)?.event === 'render_job.finished',
	handler: async (ctx, req) => {
		const secrets = signed(req, ctx, 'render');
		if (!secrets)
			return {
				success: false,
				statusCode: 401,
				error: 'Invalid Orshot signature or workspace.',
			};
		const data = renderEnvelope.safeParse(
			cleanVendorOutput(
				req.hubVerified ? req.payload : parseJson(req.rawBody),
				secrets,
			),
		);
		if (!data.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Orshot render event.',
			};
		return { success: true, data: data.data };
	},
};

const events = {
	socialCommentReceived: event('social.comment.received'),
	socialReviewReceived: event('social.review.received'),
	socialMessageReceived: event('social.message.received'),
	approvalItemAdded: event('approval.item.added'),
	approvalItemMoved: event('approval.item.moved'),
	approvalItemRemoved: event('approval.item.removed'),
	approvalDecisionCreated: event('approval.decision.created'),
	approvalDecisionRevoked: event('approval.decision.revoked'),
	approvalEditStarted: event('approval.edit.started'),
	approvalOverrideUsed: event('approval.override.used'),
	templateRenderGateChanged: event('template.render_gate.changed'),
	commentCreated: event('comment.created'),
	commentResolved: event('comment.resolved'),
	test: event('webhook.test'),
};

export const webhooks = {
	events: Object.fromEntries(
		Object.entries(events).map(([key, evt]) => [key, evt.handler]),
	) as {
		[K in keyof typeof events]: (typeof events)[K]['handler'];
	},
	renders: { finished },
};
export const webhookSchemas = {
	...(Object.fromEntries(
		Object.entries(events).map(([key, evt]) => [
			`events.${key}`,
			{ response: evt.schema },
		]),
	) as {
		[K in keyof typeof events as `events.${K}`]: {
			response: (typeof events)[K]['schema'];
		};
	}),
	'renders.finished': { response: renderEnvelope },
};
