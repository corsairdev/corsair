import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { storedKey } from '../client';
import type { MattermostContext } from '../index';

const id = z.string().regex(/^[a-z0-9]{26}$/);
const received = z.looseObject({
	team_id: id,
	channel_id: id,
	post_id: id,
	user_id: id,
	timestamp: z.union([z.string(), z.number()]).optional(),
	token: z.string().min(1).optional(),
});
const payload = received
	.pick({
		team_id: true,
		channel_id: true,
		post_id: true,
		user_id: true,
		timestamp: true,
	})
	.strip();

function parse(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		const params = new URLSearchParams(body);
		return new Set(params.keys()).size === [...params.keys()].length
			? Object.fromEntries(params)
			: undefined;
	}
}

export function matchMattermostTenant(request: RawWebhookRequest) {
	const found = received.safeParse(parse(request.body));
	return found.success
		? { linkType: 'webhook_team_id', externalId: found.data.team_id }
		: null;
}

export function matchMattermostWebhook(request: RawWebhookRequest) {
	const found = received.safeParse(parse(request.body));
	return found.success && Boolean(found.data.token);
}

function tokens(key: string) {
	if (!key || key.length > 32768) return [];
	if (!key.startsWith('[')) return [key];
	const found = z
		.array(z.string().min(1).max(256))
		.max(128)
		.safeParse(parse(key));
	return found.success ? found.data : [];
}

function equal(left: string, right: string) {
	const first = Buffer.from(left);
	const second = Buffer.from(right);
	return first.length === second.length && timingSafeEqual(first, second);
}

const receive: CorsairWebhook<
	MattermostContext,
	unknown,
	z.infer<typeof payload>
> = {
	match: ({ body }) => received.safeParse(parse(body)).success,
	handler: async (ctx, request) => {
		const found = received.safeParse(parse(request.rawBody ?? request.payload));
		if (!found.success)
			return {
				success: false,
				statusCode: 400,
				error: 'Invalid Mattermost webhook',
			};
		const localTeam =
			(ctx.tenantId ?? 'default') === 'default'
				? ctx.options.webhookTeamId
				: undefined;
		const team =
			(await storedKey(() => ctx.keys?.get_webhook_team_id())) ?? localTeam;
		if (found.data.team_id !== team)
			return {
				success: false,
				statusCode: 401,
				error: 'Mattermost team is not linked',
			};
		if (request.hubVerified !== true) {
			const given = found.data.token;
			if (
				!given ||
				!tokens(ctx.key).some((candidate) => equal(given, candidate))
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Mattermost webhook token',
				};
			}
		}
		return { success: true, data: payload.parse(found.data) };
	},
};
export const mattermostWebhooks = { messages: { receive } };
export const mattermostWebhookSchemas = {
	'messages.receive': {
		payload,
		description:
			'Receive a verified Mattermost outgoing webhook with its team, channel, post and actor identifiers.',
	},
};
