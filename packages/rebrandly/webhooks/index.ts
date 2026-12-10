import { timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	RequiredPluginWebhookSchemas,
	TokenResponse,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { getHeader } from 'corsair/core';
import { z } from 'zod';
import { REBRANDLY_API_BASE } from '../client';
import type { RebrandlyContext } from '../index';

// Rebrandly Clickstream, webhook delivery (developers.rebrandly.com/docs/
// clickstream-overview and /docs/clickstream-webhook-setup):
// - Rebrandly provisions it: the account owner gives Rebrandly the endpoint
//   URL, the method (POST or PUT) and an authentication header (key and
//   value), and waits for Rebrandly to turn it on. There is no API route to
//   create it, and Clickstream must be enabled on the account.
// - each delivery is a JSON body `{ data: [click events], key }`; every click
//   has `timestamp`, `client`, `referral` and `route` (the link: id,
//   slashtag, creator and workspace, domain, destination).
// - Rebrandly signs nothing. Its documented check is the authentication
//   header you choose: give Rebrandly `X-Webhook-Secret: <secret>` (or
//   `Authorization: Bearer <secret>`) and store the same secret here. The
//   plugin compares it in constant time with the tenant's stored secrets (X60).
// - the body's `key` is not documented; it is named like a credential, so it
//   never reaches the result.
// - a delivery reaches a tenant through `?tenantId=` on the endpoint URL, or,
//   without one, through the workspace every click names
//   (`route.creator.workspace.id`): each account stores its Rebrandly
//   workspace id as `workspace_id` (the main workspace, read after an OAuth
//   sign-in; set with `keys.set_workspace_id` for an API key), and core picks
//   the tenant whose `workspace_id` matches. Clicks from several workspaces
//   in one delivery need `?tenantId=`.

/** The headers a Clickstream delivery may carry the secret in. */
export const REBRANDLY_WEBHOOK_SECRET_HEADER = 'x-webhook-secret';

const workspace = z.looseObject({
	id: z.string(),
	name: z.string().nullish(),
});
const route = z.looseObject({
	id: z.string(),
	slashtag: z.string().nullish(),
	creator: z
		.looseObject({ id: z.string().nullish(), workspace: workspace.nullish() })
		.nullish(),
	domain: z
		.looseObject({ id: z.string().nullish(), raw: z.string().nullish() })
		.nullish(),
	destination: z
		.looseObject({
			raw: z.string().nullish(),
			protocol: z.string().nullish(),
			hostname: z.string().nullish(),
			path: z.string().nullish(),
		})
		.nullish(),
});

/** One click on a Rebrandly link, as Clickstream sends it. */
export const RebrandlyClickSchema = z.looseObject({
	timestamp: z.string(),
	client: z
		.looseObject({
			language: z.string().nullish(),
			location: z.looseObject({ country: z.string().nullish() }).nullish(),
			agent: z
				.looseObject({
					browser: z
						.looseObject({
							name: z.string().nullish(),
							version: z.string().nullish(),
						})
						.nullish(),
					os: z
						.looseObject({
							name: z.string().nullish(),
							version: z.string().nullish(),
						})
						.nullish(),
					device: z.looseObject({ name: z.string().nullish() }).nullish(),
					type: z.string().nullish(),
				})
				.nullish(),
			session: z
				.looseObject({
					started: z.string().nullish(),
					first: z.boolean().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	referral: z
		.looseObject({
			hostname: z.string().nullish(),
			protocol: z.string().nullish(),
			path: z.string().nullish(),
			origin: z
				.looseObject({ type: z.string().nullish(), name: z.string().nullish() })
				.nullish(),
		})
		.nullish(),
	route,
});

/** A Clickstream delivery: the clicks (`data`), without the undocumented `key`. */
export const RebrandlyClickstreamSchema = z.object({
	data: z.array(RebrandlyClickSchema).min(1),
});

/** The body as JSON: parsed already, or the raw text of one. */
// `unknown` because the body is whatever the caller passed.
function bodyOf(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

/** One click: a timestamp and the link (`route.id`) it was on. */
// `unknown` because the value is an untrusted delivery body.
function isClick(value: unknown): boolean {
	if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
	// `unknown` because each field is checked below.
	const fields = value as Record<string, unknown>;
	const link = fields.route as Record<string, unknown> | undefined;
	return (
		typeof fields.timestamp === 'string' &&
		typeof link === 'object' &&
		link !== null &&
		typeof link.id === 'string'
	);
}

/** The clicks of a Clickstream body, or undefined when it is not one. */
// `unknown` because the value is an untrusted delivery body.
function clicksOf(value: unknown): unknown[] | undefined {
	if (!value || typeof value !== 'object' || Array.isArray(value)) {
		return undefined;
	}
	const data = (value as Record<string, unknown>).data;
	return Array.isArray(data) && data.length > 0 && data.every(isClick)
		? data
		: undefined;
}

/** The secrets a tenant stored: one string, separated by commas or spaces. */
export function secretsOf(stored: string | undefined): string[] {
	return (stored ?? '')
		.split(/[\s,]+/)
		.map((secret) => secret.trim())
		.filter((secret) => secret.length > 0);
}

/** A header by name, whatever case the caller's object uses. */
function headerValue(
	headers: WebhookRequest<unknown>['headers'],
	name: string,
): string | undefined {
	const direct = getHeader(headers, name);
	if (direct !== undefined) return direct;
	const key = Object.keys(headers ?? {}).find((k) => k.toLowerCase() === name);
	const value = key === undefined ? undefined : headers[key];
	return Array.isArray(value) ? value[0] : value;
}

/** The secret a delivery carries: `X-Webhook-Secret`, else `Authorization` (Bearer or bare). */
export function rebrandlySecretOf(
	headers: WebhookRequest<unknown>['headers'],
): string | undefined {
	const direct = headerValue(headers, REBRANDLY_WEBHOOK_SECRET_HEADER)?.trim();
	if (direct) return direct;
	const header = headerValue(headers, 'authorization')?.trim();
	if (!header) return undefined;
	// A prefix check, not a `\s+(.+)$` regex, which backtracks on long runs of spaces.
	const bearer = /^bearer\s/i.test(header.slice(0, 7));
	return (bearer ? header.slice(7).trim() : header) || undefined;
}

/**
 * Whether the delivery's secret header is one of the stored secrets, compared
 * in constant time; every secret is tried, so the time taken doesn't say which
 * one matched. No stored secret, or no secret header, never matches.
 */
export function verifyRebrandlySecret(
	request: Pick<WebhookRequest<unknown>, 'headers'>,
	stored: string | undefined,
): boolean {
	const received = rebrandlySecretOf(request.headers);
	if (!received) return false;
	const candidate = Buffer.from(received, 'utf8');
	let found = false;
	for (const secret of secretsOf(stored)) {
		const expected = Buffer.from(secret, 'utf8');
		if (
			candidate.length === expected.length &&
			timingSafeEqual(candidate, expected)
		) {
			found = true;
		}
	}
	return found;
}

const REFUSED = {
	success: false,
	statusCode: 401,
	error: 'Invalid Rebrandly webhook secret',
} as const;

const stream: CorsairWebhook<
	RebrandlyContext,
	unknown,
	z.output<typeof RebrandlyClickstreamSchema>
> = {
	// The body alone: Hub keeps it whole for retries (X49).
	match: (request) => clicksOf(bodyOf(request.body)) !== undefined,
	handler: async (ctx, request) => {
		// Hub checked the delivery before passing it on (hubVerified).
		if (
			request.hubVerified !== true &&
			!verifyRebrandlySecret(request, ctx.key)
		) {
			return REFUSED;
		}
		const body = bodyOf(request.payload) ?? bodyOf(request.rawBody);
		const parsed = RebrandlyClickstreamSchema.safeParse({
			data: clicksOf(body),
		});
		if (!parsed.success) {
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Rebrandly Clickstream delivery',
			};
		}
		return { success: true, data: parsed.data };
	},
};

export const rebrandlyWebhooksNested = {
	clicks: {
		stream,
	},
};

export const rebrandlyWebhookSchemas = {
	'clicks.stream': {
		description:
			'Clickstream: clicks on your Rebrandly links, sent in near real time as `data` (timestamp, client language, country, browser, OS, device, bot or human, session, referrer, and the link: id, slashtag, creator, workspace, domain, destination). Rebrandly sets it up on request (Clickstream must be on the account); give it this URL and the header `X-Webhook-Secret: <secret>`. The plugin refuses a delivery whose header matches none of the secrets stored for the tenant. Works with processWebhook in your own app; Hub delivery needs Hub support.',
		payload: RebrandlyClickstreamSchema,
		response: RebrandlyClickstreamSchema,
	},
} as const satisfies RequiredPluginWebhookSchemas<
	typeof rebrandlyWebhooksNested
>;

/**
 * A Clickstream delivery, by the body alone. Only used when no plugin is
 * named (`processWebhook` in your own app); Hub names the plugin, so core
 * skips it.
 */
export function matchRebrandlyWebhook(request: RawWebhookRequest): boolean {
	return clicksOf(bodyOf(request.body)) !== undefined;
}

/** The account field deliveries route by: the Rebrandly workspace id. */
export const REBRANDLY_TENANT_LINK = 'workspace_id';

/** Rebrandly ids are letters and digits (`d88bfe5fgd14b2ghb44538b9aekpw89`). */
const WORKSPACE_ID = /^[A-Za-z0-9]{1,64}$/;

/** A Rebrandly workspace id, when the value is one. */
// `unknown` because the value comes from an untrusted body or API answer.
export function rebrandlyWorkspaceIdOf(value: unknown): string | undefined {
	return typeof value === 'string' && WORKSPACE_ID.test(value)
		? value
		: undefined;
}

/**
 * The tenant a delivery belongs to, by the workspace its clicks name
 * (`route.creator.workspace.id`; every click must name the same one). Core
 * reads it only when the URL names no tenant (`processWebhook` without
 * `tenantId`).
 */
export function matchRebrandlyTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const clicks = clicksOf(bodyOf(request.body));
	if (!clicks) return null;
	const ids = new Set(
		clicks.map((click) =>
			rebrandlyWorkspaceIdOf(
				(click as { route?: { creator?: { workspace?: { id?: unknown } } } })
					.route?.creator?.workspace?.id,
			),
		),
	);
	const [id] = [...ids];
	return ids.size === 1 && id
		? { linkType: REBRANDLY_TENANT_LINK, externalId: id }
		: null;
}

/**
 * After an OAuth sign-in, reads the account's main workspace (`GET
 * /workspaces`, the one marked `default` that the account owns) and stores
 * its id as the account's `workspace_id`, the id its clicks name.
 */
export async function resolveRebrandlyTenantLink(
	tokens: TokenResponse,
): Promise<WebhookTenantMatch | null> {
	const accessToken = tokens.access_token;
	if (!accessToken) return null;
	try {
		const response = await fetch(
			`${REBRANDLY_API_BASE}/workspaces?orderBy=createdAt&orderDir=asc&limit=25`,
			{
				headers: {
					Accept: 'application/json',
					Authorization: `Bearer ${accessToken}`,
				},
				credentials: 'omit',
				signal: AbortSignal.timeout(10_000),
			},
		);
		if (!response.ok) return null;
		const body = (await response.json()) as unknown;
		if (!Array.isArray(body)) return null;
		const main = body.find(
			(item) =>
				typeof item === 'object' &&
				item !== null &&
				(item as { default?: unknown }).default === true &&
				(item as { role?: unknown }).role === 'owner',
		) as { id?: unknown } | undefined;
		const id = rebrandlyWorkspaceIdOf(main?.id);
		return id ? { linkType: REBRANDLY_TENANT_LINK, externalId: id } : null;
	} catch {
		return null;
	}
}
