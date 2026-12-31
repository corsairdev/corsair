import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { PolarCallContext } from '../client';
import { makePolarRawRequest, tryGetStoredKey } from '../client';
import { POLAR_WEBHOOK_EVENTS } from './index';

type SubscribeContext = PolarCallContext & {
	authType?: string;
	keys?: PolarCallContext['keys'] & {
		get_organization_id?: () => Promise<string | null | undefined>;
	};
};

// Only what is read here. Polar shows the secret on every answer, so one reset in Polar's settings is picked up too.
const Endpoint = z.object({
	id: z.string().min(1),
	url: z.string(),
	secret: z.string().min(1),
	enabled: z.boolean().optional(),
	events: z.array(z.string()).optional(),
	format: z.string().optional(),
});
type Endpoint = z.infer<typeof Endpoint>;

// The other endpoints are the person's own: only the address is read.
const EndpointList = z.object({
	items: z.array(z.object({ url: z.string() }).passthrough()),
	pagination: z.object({ max_page: z.number() }).optional(),
});

const OrganizationList = z.object({
	items: z.array(z.object({ id: z.string().min(1) })),
});

const events = () => [...new Set(Object.values(POLAR_WEBHOOK_EVENTS))];

const sameEvents = (have: string[] = []) => {
	const want = events();
	return have.length === want.length && want.every((e) => have.includes(e));
};

/** Polar's answer, refused when it isn't what the caller expects. The message leaves the answer out: it can hold a secret. */
function read<T>(schema: z.ZodType<T>, answer: unknown, what: string): T {
	const parsed = schema.safeParse(answer);
	if (!parsed.success) throw new Error(`Polar did not return ${what}`);
	return parsed.data;
}

// unknown: every caller passes the answer through `read`, which checks it.
async function call(
	ctx: SubscribeContext,
	method: 'GET' | 'POST' | 'PATCH' | 'DELETE',
	path: string,
	extra: {
		id?: string;
		query?: { page?: number; limit: number };
		body?: {
			url: string;
			format: 'raw';
			events: string[];
			enabled?: boolean;
			organization_id?: string;
		};
		scope?: string;
	} = {},
): Promise<unknown> {
	try {
		return await makePolarRawRequest(ctx, {
			method,
			path,
			pathParameters: extra.id ? { id: extra.id } : undefined,
			query: extra.query,
			body: extra.body,
		});
	} catch (error) {
		// 403 is a token without the permission; a 401 (a bad or expired key) is not fixed by adding one.
		if (error instanceof ApiError && error.status === 403) {
			throw new WebhookSubscribeError(
				'missing_scope',
				extra.scope ?? 'webhooks:write',
			);
		}
		throw error;
	}
}

// unknown: a catch can hold anything; only an ApiError is read.
const notFound = (error: unknown) =>
	error instanceof ApiError && error.status === 404;

async function findByUrl(
	ctx: SubscribeContext,
	url: string,
): Promise<Endpoint | undefined> {
	for (let page = 1; ; page++) {
		const answer = read(
			EndpointList,
			await call(ctx, 'GET', '/webhooks/endpoints', {
				query: { page, limit: 100 },
			}),
			'its list of webhook endpoints',
		);
		const found = answer.items.find((item) => item.url === url);
		if (found) return read(Endpoint, found, 'the webhook endpoint');
		if (page >= (answer.pagination?.max_page ?? 1)) return undefined;
	}
}

/** An OAuth sign-in is for one organization. Connecting doesn't save which, so Polar is asked when the account doesn't say. */
async function signInOrganization(ctx: SubscribeContext): Promise<string> {
	const stored = await tryGetStoredKey(async () =>
		ctx.keys?.get_organization_id?.(),
	);
	if (stored) return stored;
	const { items } = read(
		OrganizationList,
		await call(ctx, 'GET', '/organizations/', {
			query: { limit: 2 },
			scope: 'organizations:read',
		}),
		'its list of organizations',
	);
	const id = items.length === 1 ? items[0]?.id : undefined;
	if (!id)
		throw new Error(
			`Polar listed ${items.length} organizations for this sign-in, and a webhook needs exactly one`,
		);
	return id;
}

async function create(
	ctx: SubscribeContext,
	target: string,
): Promise<WebhookSubscription> {
	// An organization access token needs no organization_id; an OAuth sign-in does.
	const organizationId =
		ctx.authType === 'oauth_2' || ctx.authType === 'managed'
			? await signInOrganization(ctx)
			: undefined;
	const made = read(
		Endpoint,
		await call(ctx, 'POST', '/webhooks/endpoints', {
			body: {
				url: target,
				format: 'raw',
				events: events(),
				...(organizationId ? { organization_id: organizationId } : {}),
			},
		}),
		'the new webhook endpoint',
	);
	return { vendorId: made.id, secret: made.secret };
}

/** Makes an existing endpoint deliver what the plugin handles, as raw events, to `target`. */
async function keep(
	ctx: SubscribeContext,
	have: Endpoint,
	target: string,
): Promise<WebhookSubscription> {
	const asWanted =
		have.url === target &&
		have.enabled !== false &&
		have.format === 'raw' &&
		sameEvents(have.events);
	const now = asWanted
		? have
		: read(
				Endpoint,
				await call(ctx, 'PATCH', '/webhooks/endpoints/{id}', {
					id: have.id,
					body: { url: target, events: events(), enabled: true, format: 'raw' },
				}),
				'the repaired webhook endpoint',
			);
	return { vendorId: now.id, secret: now.secret };
}

export async function subscribePolar(
	ctx: SubscribeContext,
	request: WebhookSubscribeRequest,
): Promise<WebhookSubscription> {
	if (request.current) {
		// unknown until `read` checks it below.
		let answer: unknown;
		try {
			answer = await call(ctx, 'GET', '/webhooks/endpoints/{id}', {
				id: request.current.vendorId,
			});
		} catch (error) {
			if (!notFound(error)) throw error;
			return subscribePolar(ctx, { ...request, current: undefined });
		}
		return keep(
			ctx,
			read(Endpoint, answer, 'the webhook endpoint'),
			request.target,
		);
	}

	const adopted = await findByUrl(ctx, request.target);
	return adopted
		? keep(ctx, adopted, request.target)
		: create(ctx, request.target);
}

export async function unsubscribePolar(
	ctx: SubscribeContext,
	subscription: { vendorId: string; resource: string },
): Promise<void> {
	try {
		await call(ctx, 'DELETE', '/webhooks/endpoints/{id}', {
			id: subscription.vendorId,
		});
	} catch (error) {
		if (!notFound(error)) throw error;
	}
}
