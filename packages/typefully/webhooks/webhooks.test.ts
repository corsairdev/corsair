import { createHmac } from 'node:crypto';
import type { RawWebhookRequest, WebhookRequest } from 'corsair/core';
import type { TypefullyContext } from '../index';
import { typefully } from '../index';
import type { TypefullyWebhookEvent } from './index';
import {
	matchTypefullyWebhook,
	protectTypefullyWebhookHooks,
	TYPEFULLY_SIGNATURE_TOLERANCE_SECONDS,
	TYPEFULLY_WEBHOOK_EVENTS,
	typefullySigningSecrets,
	typefullyWebhookEvent,
	typefullyWebhookSchemas,
	typefullyWebhooks,
	verifyTypefullySignature,
} from './index';

// Two endpoints added in Settings > API, each with its own secret.
const firstSecret = 'tfwhsec_northwind_7f3c2a91';
const secondSecret = 'tfwhsec_northwind_0b5d4e62';
const now = 1765209600;

// The draft as drafts.get returns it (DraftDetailResponse, the spec's examples).
function draftFor(event: TypefullyWebhookEvent) {
	const status =
		event === 'draft.published'
			? 'published'
			: event === 'draft.scheduled'
				? 'scheduled'
				: event === 'draft.planned'
					? 'planned'
					: 'draft';
	return {
		id: 12345,
		draft_id: 12345,
		social_set_id: 67890,
		status,
		publish_state: event === 'draft.published' ? 'finished' : null,
		created_at: '2025-01-15T10:30:00Z',
		updated_at: '2025-01-15T11:00:00Z',
		scheduled_date: status === 'draft' ? null : '2025-01-20T14:00:00Z',
		published_at: event === 'draft.published' ? '2025-01-20T14:00:05Z' : null,
		draft_title: 'Product Launch Announcement',
		tags: event === 'draft.tags_changed' ? ['marketing', 'product'] : [],
		preview: 'Just shipped a new feature!',
		share_url: null,
		private_url: 'https://typefully.com/?d=12345&a=67890',
		platforms: {
			x: { enabled: true, posts: [{ text: 'Just shipped a new feature!' }] },
		},
		x_published_url:
			event === 'draft.published'
				? 'https://x.com/username/status/1234567890'
				: null,
	};
}

const events = Object.keys(TYPEFULLY_WEBHOOK_EVENTS) as TypefullyWebhookEvent[];
const deliveryFor = (event: TypefullyWebhookEvent) => ({
	event,
	data: draftFor(event),
});

// Typefully signs compact JSON with sorted keys ("compact separators ... and
// sorted keys"); the check runs on the raw bytes, whatever their layout.
function sorted(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(sorted);
	if (typeof value === 'object' && value !== null) {
		return Object.fromEntries(
			Object.keys(value)
				.sort()
				.map((key) => [key, sorted((value as Record<string, unknown>)[key])]),
		);
	}
	return value;
}
const raw = (payload: unknown) => JSON.stringify(sorted(payload));

function sign(rawBody: string, event: string, secret = firstSecret, t = now) {
	const hex = createHmac('sha256', secret)
		.update(`${t}.${rawBody}`)
		.digest('hex');
	return {
		'content-type': 'application/json',
		'x-typefully-event': event,
		'x-typefully-timestamp': String(t),
		'x-typefully-signature': `sha256=${hex}`,
	};
}

// Each event's webhook is typed to its own payload; the table tests feed
// them all the same way.
type AnyWebhook = {
	match: (request: RawWebhookRequest) => boolean;
	handler: (
		ctx: TypefullyContext,
		request: WebhookRequest<unknown>,
	) => Promise<unknown>;
};
const webhookFor = (event: TypefullyWebhookEvent) =>
	typefullyWebhooks[TYPEFULLY_WEBHOOK_EVENTS[event]] as unknown as AnyWebhook;

// The account stores both endpoints' secrets, separated by a space.
const ctx = {
	key: `${firstSecret} ${secondSecret}`,
} as unknown as TypefullyContext;

beforeEach(() => {
	jest.useFakeTimers({ now: now * 1000 });
});
afterEach(() => {
	jest.useRealTimers();
});

describe('Typefully webhook signatures', () => {
	it("matches the docs' Python verify_signature on a compact, sorted body", () => {
		// Computed with the docs' algorithm: hmac.new(secret.encode(),
		// f"{timestamp}.{payload_body}".encode(), hashlib.sha256).hexdigest(),
		// the body dumped with separators=(",", ":") and sort_keys=True.
		const rawBody =
			'{"data":{"created_at":"2025-01-15T10:30:00Z","id":12345,"platforms":{"x":{"enabled":true,"posts":[{"text":"Just shipped a new feature!"}]}},"preview":"Just shipped a new feature!","private_url":"https://typefully.com/?d=12345&a=67890","published_at":"2025-01-20T14:00:05Z","scheduled_date":null,"social_set_id":67890,"status":"published","tags":[],"x_published_url":"https://x.com/username/status/1234567890"},"event":"draft.published"}';
		const headers = {
			'X-Typefully-Event': 'draft.published',
			'X-Typefully-Timestamp': '1765209600',
			'X-Typefully-Signature':
				'sha256=27c45141344d0e76f9629fbdff66e92ea32ff85cb625ffacfa2667936565c88b',
		};
		expect(
			verifyTypefullySignature({ headers, rawBody }, firstSecret, now),
		).toBe(true);
		expect(
			verifyTypefullySignature(
				{ headers, rawBody: rawBody.replace('12345', '12346') },
				firstSecret,
				now,
			),
		).toBe(false);
		expect(
			verifyTypefullySignature({ headers, rawBody }, secondSecret, now),
		).toBe(false);
	});

	it('accepts a delivery signed with any of the stored secrets', () => {
		const rawBody = raw(deliveryFor('draft.created'));
		expect(
			typefullySigningSecrets(`${firstSecret}, ${secondSecret}\n`),
		).toEqual([firstSecret, secondSecret]);
		expect(
			verifyTypefullySignature(
				{ headers: sign(rawBody, 'draft.created'), rawBody },
				ctx.key,
			),
		).toBe(true);
		const second = sign(rawBody, 'draft.created', secondSecret);
		expect(
			verifyTypefullySignature({ headers: second, rawBody }, ctx.key),
		).toBe(true);
		expect(
			verifyTypefullySignature({ headers: second, rawBody }, firstSecret),
		).toBe(false);
	});

	it("accepts a retry inside Typefully's one-hour window and refuses an older timestamp", () => {
		const rawBody = raw(deliveryFor('draft.published'));
		const at = (t: number) => ({
			headers: sign(rawBody, 'draft.published', firstSecret, t),
			rawBody,
		});
		const tolerance = TYPEFULLY_SIGNATURE_TOLERANCE_SECONDS;
		expect(tolerance).toBe(3900);
		expect(verifyTypefullySignature(at(now - 3600), firstSecret, now)).toBe(
			true,
		);
		expect(
			verifyTypefullySignature(at(now - tolerance), firstSecret, now),
		).toBe(true);
		expect(
			verifyTypefullySignature(at(now - tolerance - 1), firstSecret, now),
		).toBe(false);
		expect(
			verifyTypefullySignature(at(now + tolerance + 1), firstSecret, now),
		).toBe(false);
	});

	it('refuses a malformed header or an empty secret', () => {
		const rawBody = raw(deliveryFor('draft.created'));
		const good = sign(rawBody, 'draft.created');
		const check = (headers: Record<string, string>, secret = firstSecret) =>
			verifyTypefullySignature({ headers, rawBody }, secret, now);
		expect(check(good)).toBe(true);
		expect(check(good, '')).toBe(false);
		expect(check({ ...good, 'x-typefully-timestamp': 'soon' })).toBe(false);
		const hex = good['x-typefully-signature'].slice('sha256='.length);
		expect(check({ ...good, 'x-typefully-signature': hex })).toBe(false);
		expect(check({ ...good, 'x-typefully-signature': `sha1=${hex}` })).toBe(
			false,
		);
		expect(
			check({ ...good, 'x-typefully-signature': `sha256=${hex.slice(2)}` }),
		).toBe(false);
		const { 'x-typefully-timestamp': _, ...noTimestamp } = good;
		expect(check(noTimestamp)).toBe(false);
		expect(verifyTypefullySignature({ headers: good }, firstSecret, now)).toBe(
			false,
		);
	});
});

describe('Typefully webhook events', () => {
	it.each(events)('accepts a signed %s delivery', async (event) => {
		const payload = deliveryFor(event);
		const rawBody = raw(payload);
		const headers = sign(rawBody, event);
		const webhook = webhookFor(event);

		expect(matchTypefullyWebhook({ headers, body: rawBody })).toBe(true);
		expect(webhook.match({ headers, body: payload })).toBe(true);
		const name = TYPEFULLY_WEBHOOK_EVENTS[event];
		expect(
			typefullyWebhookSchemas[name].payload.safeParse(payload).success,
		).toBe(true);
		await expect(
			webhook.handler(ctx, { headers, payload, rawBody }),
		).resolves.toEqual({ success: true, data: sorted(payload) });
	});

	it.each(events)(
		'refuses a %s delivery that is altered or unsigned',
		async (event) => {
			const payload = deliveryFor(event);
			const rawBody = raw(payload);
			const webhook = webhookFor(event);

			await expect(
				webhook.handler(ctx, {
					headers: sign(rawBody, event, 'someone-elses-secret'),
					payload,
					rawBody,
				}),
			).resolves.toMatchObject({ success: false, statusCode: 401 });
			await expect(
				webhook.handler(ctx, {
					headers: sign(rawBody, event),
					payload,
					rawBody: rawBody.replace('67890', '67891'),
				}),
			).resolves.toMatchObject({ success: false, statusCode: 401 });
			await expect(
				webhook.handler(ctx, {
					headers: { 'content-type': 'application/json' },
					payload,
					rawBody,
				}),
			).resolves.toMatchObject({ success: false, statusCode: 401 });
		},
	);

	it('refuses a signed delivery whose draft lacks the social set', async () => {
		const { social_set_id: _, ...data } = draftFor('draft.created');
		const payload = { event: 'draft.created', data };
		const rawBody = raw(payload);
		await expect(
			webhookFor('draft.created').handler(ctx, {
				headers: sign(rawBody, 'draft.created'),
				payload,
				rawBody,
			}),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
	});

	it('keeps draft fields Typefully adds later', async () => {
		const payload = {
			event: 'draft.published',
			data: {
				...draftFor('draft.published'),
				first_reply_url: 'https://x.com/a/1',
			},
		};
		const rawBody = raw(payload);
		await expect(
			webhookFor('draft.published').handler(ctx, {
				headers: sign(rawBody, 'draft.published'),
				payload,
				rawBody,
			}),
		).resolves.toMatchObject({
			success: true,
			data: { data: { first_reply_url: 'https://x.com/a/1' } },
		});
	});

	it('matches only its own event, and nothing without a draft', () => {
		const body = raw(deliveryFor('draft.created'));
		expect(typefullyWebhooks.draftCreated.match({ headers: {}, body })).toBe(
			true,
		);
		expect(typefullyWebhooks.draftDeleted.match({ headers: {}, body })).toBe(
			false,
		);
		expect(
			typefullyWebhookEvent({
				event: 'draft.archived',
				data: draftFor('draft.created'),
			}),
		).toBeUndefined();
		expect(
			matchTypefullyWebhook({ headers: {}, body: { event: 'draft.created' } }),
		).toBe(false);
		expect(
			matchTypefullyWebhook({
				headers: {},
				body: { event: 'draft.created', data: [] },
			}),
		).toBe(false);
		expect(matchTypefullyWebhook({ headers: {}, body: 'not json' })).toBe(
			false,
		);
	});
});

describe('Typefully webhook hooks', () => {
	it('runs a before hook only for a signed delivery', async () => {
		const before = jest.fn((hookCtx, request) => ({
			ctx: hookCtx,
			args: request,
			continue: true,
		}));
		const hook = protectTypefullyWebhookHooks({
			draftPublished: { before },
		})?.draftPublished;
		// `never`: the hook's request type is the parsed event; this test hands
		// it the raw delivery, as core does before the handler runs.
		const payload = deliveryFor('draft.published') as never;
		const rawBody = raw(payload);

		await hook?.before?.(ctx, {
			headers: sign(rawBody, 'draft.published', 'someone-elses-secret'),
			payload,
			rawBody,
		});
		expect(before).not.toHaveBeenCalled();
		await hook?.before?.(ctx, {
			headers: sign(rawBody, 'draft.published'),
			payload,
			rawBody,
		});
		expect(before).toHaveBeenCalledTimes(1);
		await hook?.before?.(ctx, { headers: {}, payload, hubVerified: true });
		expect(before).toHaveBeenCalledTimes(2);
	});

	it('runs no before hook for a signed delivery the handler refuses', async () => {
		const before = jest.fn((hookCtx, request) => ({
			ctx: hookCtx,
			args: request,
			continue: true,
		}));
		const hook = protectTypefullyWebhookHooks({
			draftCreated: { before },
		})?.draftCreated;
		const { social_set_id: _, ...data } = draftFor('draft.created');
		const payload = { event: 'draft.created', data } as never;
		const rawBody = raw(payload);
		const request = {
			headers: sign(rawBody, 'draft.created'),
			payload,
			rawBody,
		};

		// Signed, but no social set: the handler answers 400, so the hook never runs.
		await expect(
			webhookFor('draft.created').handler(ctx, request),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
		const skipped = await hook?.before?.(ctx, request);
		expect(before).not.toHaveBeenCalled();
		expect(skipped).toMatchObject({ continue: true });
		await hook?.before?.(ctx, { headers: {}, payload, hubVerified: true });
		expect(before).not.toHaveBeenCalled();
	});
});

describe('Typefully webhook secret', () => {
	type KeyBuilder = (ctx: unknown, source: 'webhook') => Promise<string>;
	const keyBuilderOf = (plugin: ReturnType<typeof typefully>) =>
		plugin.keyBuilder as unknown as KeyBuilder;
	const keys = {
		get_webhook_signature: () =>
			Promise.resolve(`${firstSecret} ${secondSecret}`),
	};

	it('uses the webhookSecret option for the default tenant', async () => {
		await expect(
			keyBuilderOf(typefully({ webhookSecret: 'tfwhsec_option' }))(
				{ authType: 'api_key', keys },
				'webhook',
			),
		).resolves.toBe('tfwhsec_option');
	});

	it("gives a named tenant its account's stored secrets, never the option", async () => {
		const plugin = typefully({ webhookSecret: 'tfwhsec_option' });
		await expect(
			keyBuilderOf(plugin)(
				{ authType: 'api_key', tenantId: 'northwind', keys },
				'webhook',
			),
		).resolves.toBe(`${firstSecret} ${secondSecret}`);
		await expect(
			keyBuilderOf(plugin)(
				{
					authType: 'api_key',
					tenantId: 'northwind',
					keys: { get_webhook_signature: () => Promise.resolve(null) },
				},
				'webhook',
			),
		).resolves.toBe('');
	});

	it('uses the stored secrets for the default tenant without the option', async () => {
		await expect(
			keyBuilderOf(typefully())({ authType: 'api_key', keys }, 'webhook'),
		).resolves.toBe(`${firstSecret} ${secondSecret}`);
	});
});

describe('Typefully webhooks for two accounts', () => {
	// Two people on one Typefully team see social set 67890, and each connected
	// it to Corsair as their own tenant. Each added an endpoint with their tenant
	// in the URL (?tenantId=<tenant>), so each endpoint has its own secret. The
	// payload names only the social set, so the tenant comes from the URL.
	type KeyBuilder = (ctx: unknown, source: 'webhook') => Promise<string>;
	const keyBuilder = typefully().keyBuilder as unknown as KeyBuilder;
	const stored: Record<string, string> = {
		northwind: 'tfwhsec_northwind_7f3c2a91',
		contoso: 'tfwhsec_contoso_5e1d9b07',
	};
	const secretsOf = (tenantId: string) =>
		keyBuilder(
			{
				authType: 'api_key',
				tenantId,
				keys: {
					get_webhook_signature: () => Promise.resolve(stored[tenantId]),
				},
			},
			'webhook',
		);

	it("accepts a delivery only with the secrets of the tenant in the endpoint's URL", async () => {
		const payload = deliveryFor('draft.published');
		const rawBody = raw(payload);
		const headers = sign(rawBody, 'draft.published', stored.northwind);
		const webhook = webhookFor('draft.published');
		const deliverTo = async (tenantId: string) =>
			webhook.handler(
				{ key: await secretsOf(tenantId) } as unknown as TypefullyContext,
				{ headers, payload, rawBody },
			);

		await expect(deliverTo('northwind')).resolves.toMatchObject({
			success: true,
		});
		await expect(deliverTo('contoso')).resolves.toMatchObject({
			success: false,
			statusCode: 401,
		});
	});
});
