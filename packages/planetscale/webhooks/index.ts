import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { PlanetScaleContext } from '../index';

const signatureHeader = 'x-planetscale-signature';

const supported = {
	'branch.anomaly': 'branch.anomaly',
	'branch.primaryPromoted': 'branch.primary_promoted',
	'branch.primarySwitchoverImminent': 'branch.primary_switchover_imminent',
	'branch.outOfMemory': 'branch.out_of_memory',
	'branch.ready': 'branch.ready',
	'branch.schemaRecommendation': 'branch.schema_recommendation',
	'branch.sleeping': 'branch.sleeping',
	'branch.startMaintenance': 'branch.start_maintenance',
	'backup.failed': 'backup.failed',
	'backup.succeeded': 'backup.succeeded',
	'cluster.storage': 'cluster.storage',
	'database.accessRequest': 'database.access_request',
	'deployRequest.opened': 'deploy_request.opened',
	'deployRequest.queued': 'deploy_request.queued',
	'deployRequest.inProgress': 'deploy_request.in_progress',
	'deployRequest.errored': 'deploy_request.errored',
	'deployRequest.pendingCutover': 'deploy_request.pending_cutover',
	'deployRequest.schemaApplied': 'deploy_request.schema_applied',
	'deployRequest.reverted': 'deploy_request.reverted',
	'deployRequest.closed': 'deploy_request.closed',
	'keyspace.storage': 'keyspace.storage',
	'maintenance.scheduled': 'maintenance.scheduled',
	'maintenance.started': 'maintenance.started',
	'maintenance.completed': 'maintenance.completed',
	'maintenance.failed': 'maintenance.failed',
	'maintenance.canceled': 'maintenance.canceled',
	'webhook.test': 'webhook.test',
} as const;

type Event = (typeof supported)[keyof typeof supported];
type EventPath = keyof typeof supported;
const events = new Set<string>(Object.values(supported));
const scope = z
	.object({
		organization: z.string().regex(/^[\w-]+$/),
		database: z.string().regex(/^[\w-]+$/),
		event: z.string(),
	})
	.passthrough();
const full = scope.extend({
	timestamp: z.number().int().nullish(),
	resource: z.record(z.string(), z.unknown()).nullish(),
});

function eventSchema<T extends Event>(type: T) {
	return full.extend({ event: z.literal(type) });
}

type Payload<T extends Event> = z.infer<ReturnType<typeof eventSchema<T>>>;
type Webhook<T extends Event> = CorsairWebhook<
	PlanetScaleContext,
	unknown,
	Payload<T>
>;

function getHeader(request: { headers: RawWebhookRequest['headers'] }) {
	const candidates = Object.entries(request.headers).filter(
		([name]) => name.toLowerCase() === signatureHeader,
	);
	const value = candidates.length === 1 ? candidates[0]?.[1] : undefined;
	return typeof value === 'string' && /^[0-9a-f]{64}$/i.test(value)
		? value
		: undefined;
}

function decode(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body) as unknown;
	} catch {
		return undefined;
	}
}

export function matchPlanetScaleWebhook(request: RawWebhookRequest) {
	const parsed = scope.safeParse(decode(request.body));
	return parsed.success && events.has(parsed.data.event);
}

export function matchPlanetScaleTenant(request: RawWebhookRequest) {
	const parsed = scope.safeParse(decode(request.body));
	if (!parsed.success || !events.has(parsed.data.event)) return null;
	return {
		linkType: 'database_slug',
		externalId: `${parsed.data.organization}/${parsed.data.database}`,
	};
}

function webhook<T extends Event>(type: T): Webhook<T> {
	let schema: ReturnType<typeof eventSchema<T>> | undefined;
	return {
		match: (request) =>
			scope.safeParse(decode(request.body)).data?.event === type,
		handler: async (ctx, request) => {
			if (request.hubVerified !== true) {
				const header = getHeader(request);
				if (!header || !request.rawBody || !ctx.key) {
					return {
						success: false,
						statusCode: 401,
						error: 'Missing PlanetScale webhook signature or raw body',
					};
				}
				const expected = createHmac('sha256', ctx.key)
					.update(request.rawBody)
					.digest();
				if (!timingSafeEqual(expected, Buffer.from(header, 'hex'))) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid PlanetScale webhook signature',
					};
				}
			}
			const parsed = (schema ??= eventSchema(type)).safeParse(
				decode(request.rawBody ?? request.payload),
			);
			return parsed.success
				? {
						success: true,
						data: parsed.data,
						statusCode: request.hubVerified === true ? 200 : 204,
					}
				: {
						success: false,
						statusCode: 400,
						error: 'Invalid PlanetScale webhook payload',
					};
		},
	};
}

type Group = EventPath extends `${infer G}.${string}` ? G : never;
type Tree = {
	[G in Group]: {
		[K in EventPath as K extends `${G}.${infer Name}` ? Name : never]: Webhook<
			(typeof supported)[K]
		>;
	};
};

const tree: Record<string, Record<string, Webhook<Event>>> = {};
for (const path of Object.keys(supported) as EventPath[]) {
	const [group, name] = path.split('.') as [string, string];
	(tree[group] ??= {})[name] = webhook(supported[path]);
}
export const planetscaleWebhooks = tree as Tree;

export const planetscaleWebhookSchemas = Object.fromEntries(
	(Object.keys(supported) as EventPath[]).map((path) => [
		path,
		{
			description: `PlanetScale event ${supported[path]}.`,
			get payload() {
				return eventSchema(supported[path]);
			},
		},
	]),
) as {
	[K in EventPath]: {
		description: string;
		payload: ReturnType<typeof eventSchema<(typeof supported)[K]>>;
	};
};
