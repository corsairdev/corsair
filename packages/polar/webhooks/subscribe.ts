import type {
	WebhookSubscribeRequest,
	WebhookSubscription,
} from 'corsair/core';
import { WebhookSubscribeError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { PolarCallContext } from '../client';
import { makePolarRawRequest, tryGetStoredKey } from '../client';
import { POLAR_WEBHOOK_EVENTS } from './index';

type SubscribeContext = PolarCallContext & {
	authType?: string;
	keys?: PolarCallContext['keys'] & {
		get_organization_id?: () => Promise<string | null | undefined>;
	};
};

type Endpoint = {
	id?: string;
	url?: string;
	enabled?: boolean;
	events?: string[];
	format?: string;
	secret?: string;
};

const events = () => [...new Set(Object.values(POLAR_WEBHOOK_EVENTS))];

const sameEvents = (have: string[] = []) => {
	const want = events();
	return have.length === want.length && want.every((e) => have.includes(e));
};

async function call<T>(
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
): Promise<T> {
	try {
		return (await makePolarRawRequest(ctx, {
			method,
			path,
			pathParameters: extra.id ? { id: extra.id } : undefined,
			query: extra.query,
			body: extra.body,
		})) as T;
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
		const answer = await call<{
			items?: Endpoint[];
			pagination?: { max_page?: number };
		}>(ctx, 'GET', '/webhooks/endpoints', { query: { page, limit: 100 } });
		const found = answer.items?.find((item) => item.url === url);
		if (found || page >= (answer.pagination?.max_page ?? 1)) return found;
	}
}

/** An OAuth sign-in is for one organization. Connecting doesn't save which, so Polar is asked when the account doesn't say. */
async function signInOrganization(ctx: SubscribeContext): Promise<string> {
	const stored = await tryGetStoredKey(async () =>
		ctx.keys?.get_organization_id?.(),
	);
	if (stored) return stored;
	const { items = [] } = await call<{ items?: { id?: string }[] }>(
		ctx,
		'GET',
		'/organizations/',
		{ query: { limit: 2 }, scope: 'organizations:read' },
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
		ctx.authType === 'oauth_2' ? await signInOrganization(ctx) : undefined;
	const made = await call<Endpoint>(ctx, 'POST', '/webhooks/endpoints', {
		body: {
			url: target,
			format: 'raw',
			events: events(),
			...(organizationId ? { organization_id: organizationId } : {}),
		},
	});
	if (!made.id || !made.secret) {
		throw new Error('Polar did not return the new webhook endpoint');
	}
	return { vendorId: made.id, secret: made.secret };
}

/** Makes an existing endpoint deliver what the plugin handles, as raw events, to `target`. */
async function normalize(
	ctx: SubscribeContext,
	have: Endpoint,
	id: string,
	target: string,
): Promise<void> {
	if (
		have.url === target &&
		have.enabled !== false &&
		have.format === 'raw' &&
		sameEvents(have.events)
	) {
		return;
	}
	await call(ctx, 'PATCH', '/webhooks/endpoints/{id}', {
		id,
		body: { url: target, events: events(), enabled: true, format: 'raw' },
	});
}

export async function subscribePolar(
	ctx: SubscribeContext,
	request: WebhookSubscribeRequest,
): Promise<WebhookSubscription> {
	if (request.current) {
		const id = request.current.vendorId;
		let have: Endpoint;
		try {
			have = await call<Endpoint>(ctx, 'GET', '/webhooks/endpoints/{id}', {
				id,
			});
		} catch (error) {
			if (!notFound(error)) throw error;
			return subscribePolar(ctx, { ...request, current: undefined });
		}
		await normalize(ctx, have, id, request.target);
		return { vendorId: id };
	}

	const adopted = await findByUrl(ctx, request.target);
	if (!adopted?.id) return create(ctx, request.target);
	await normalize(ctx, adopted, adopted.id, request.target);
	// Polar shows a secret only when it is made, so an adopted endpoint gets a new one; the URL is ours, so nothing else reads the old one.
	const reset = await call<Endpoint>(
		ctx,
		'PATCH',
		'/webhooks/endpoints/{id}/secret',
		{ id: adopted.id },
	);
	if (!reset.secret) {
		throw new Error('Polar did not return the reset webhook secret');
	}
	return { vendorId: adopted.id, secret: reset.secret };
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
