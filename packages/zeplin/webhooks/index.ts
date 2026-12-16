import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { ZeplinContext, ZeplinKeyBuilderContext } from '../index';
import { maskZeplinOutput } from '../privacy';

const idHeader = 'zeplin-webhook-id';
const signatureHeader = 'zeplin-signature';
const timestampHeader = 'zeplin-delivery-timestamp';

function header(headers: RawWebhookRequest['headers'], name: string) {
	const entries = Object.entries(headers).filter(
		([key]) => key.toLowerCase() === name,
	);
	if (entries.length !== 1) return undefined;
	const value = entries[0]?.[1];
	return Array.isArray(value)
		? value.length === 1
			? value[0]
			: undefined
		: value;
}

function parse(value: unknown): unknown {
	try {
		return typeof value === 'string' ? JSON.parse(value) : value;
	} catch {
		return undefined;
	}
}

type CredentialContext = Pick<ZeplinKeyBuilderContext, 'keys' | 'options'> & {
	tenantId?: string;
};
export function webhookSecretFor(ctx: CredentialContext) {
	return tryGetStoredKey(() => ctx.keys?.get_webhook_signature()).then(
		(stored) =>
			stored ||
			((ctx.tenantId ?? 'default') === 'default'
				? ctx.options.webhookSecret
				: undefined),
	);
}

export async function webhookCredential(
	ctx: CredentialContext,
): Promise<string> {
	const [id, secret, storedSignatures] = await Promise.all([
		tryGetStoredKey(() => ctx.keys?.get_webhook_id()),
		webhookSecretFor(ctx),
		tryGetStoredKey(() => ctx.keys?.get_webhook_signatures()),
	]);
	const signatures = signatureMap.safeParse(parse(storedSignatures));
	return JSON.stringify({
		id,
		secret,
		signatures: signatures.success ? signatures.data : undefined,
	});
}

export function matchZeplinTenant(request: RawWebhookRequest) {
	const id = header(request.headers, idHeader);
	return id ? { linkType: 'webhook_id', externalId: id } : null;
}

export function matchZeplinWebhook(request: RawWebhookRequest) {
	return Boolean(
		header(request.headers, idHeader) &&
			header(request.headers, signatureHeader),
	);
}

/** Zeplin signs the delivery timestamp, a dot, and the raw request body. */
export function verifyZeplinSignature(
	headers: RawWebhookRequest['headers'],
	body: string,
	secret: string,
) {
	const timestamp = header(headers, timestampHeader);
	const signature = header(headers, signatureHeader);
	if (
		!secret ||
		!timestamp ||
		!/^\d{10}$/.test(timestamp) ||
		Math.abs(Date.now() - Number(timestamp) * 1000) > 300_000 ||
		!signature ||
		!/^[a-f\d]{64}$/i.test(signature)
	)
		return false;
	const expected = createHmac('sha256', secret)
		.update(`${timestamp}.${body}`)
		.digest();
	return timingSafeEqual(expected, Buffer.from(signature, 'hex'));
}

const envelope = z.looseObject({
	event: z.string(),
	action: z.string(),
	timestamp: z.number(),
	resource: z.looseObject({
		id: z.string().optional(),
		type: z.string().optional(),
	}),
	context: z.looseObject({}).optional(),
	actor: z.looseObject({}).optional(),
});
const signatureMap = z.record(
	z.string().regex(/^[a-f0-9]{24}$/i),
	z.string().min(1),
);
const credential = z.object({
	id: z.string().optional(),
	secret: z.string().min(1).optional(),
	signatures: signatureMap.optional(),
});

function event<const Type extends string>(type: Type) {
	const payload = envelope.extend({ event: z.literal(type) });
	const webhook: CorsairWebhook<
		ZeplinContext,
		unknown,
		z.output<typeof payload>
	> = {
		match: (request) => payload.safeParse(parse(request.body)).success,
		handler: async (ctx, request) => {
			const parsed = payload.safeParse(
				parse(request.rawBody ?? request.payload),
			);
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Zeplin delivery body',
				};
			if (request.hubVerified !== true) {
				const stored = credential.safeParse(parse(ctx.key));
				const id = header(request.headers, idHeader);
				if (!stored.success || !id || request.rawBody === undefined) {
					return {
						success: false,
						statusCode: 401,
						error: 'Missing Zeplin verification data',
					};
				}
				// A signed creation ping arrives before Zeplin returns the new ID.
				const secret =
					id === stored.data.id || type === 'ping'
						? (stored.data.signatures?.[id] ?? stored.data.secret)
						: stored.data.signatures?.[id];
				if (
					!secret ||
					!verifyZeplinSignature(request.headers, request.rawBody, secret)
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Zeplin signature or webhook ID',
					};
				}
			}
			return {
				success: true,
				data: maskZeplinOutput(parsed.data) as z.output<typeof payload>,
			};
		},
	};
	return {
		webhook,
		payload,
		description: `Receives Zeplin’s ${type} deliveries.`,
	};
}

const events = {
	ping: event('ping'),
	workspaceNotification: event('workspace.notification'),
	workspaceProject: event('workspace.project'),
	workspaceStyleguide: event('workspace.styleguide'),
	workspaceOrganization: event('workspace.organization'),
	workspaceOrganizationMember: event('workspace.organization.member'),
	projectMember: event('project.member'),
	projectScreen: event('project.screen'),
	projectScreenVersion: event('project.screen.version'),
	projectNote: event('project.note'),
	projectNoteComment: event('project.note.comment'),
	projectNoteCommentReaction: event('project.note.comment.reaction'),
	projectColor: event('project.color'),
	projectFlowBoard: event('project.flow_board'),
	projectTextStyle: event('project.text_style'),
	projectComponent: event('project.component'),
	projectSpacingToken: event('project.spacing_token'),
	styleguideMember: event('styleguide.member'),
	styleguideColor: event('styleguide.color'),
	styleguideTextStyle: event('styleguide.text_style'),
	styleguideComponent: event('styleguide.component'),
	styleguideSpacingToken: event('styleguide.spacing_token'),
};
type Events = typeof events;
export const zeplinWebhooks = {
	events: Object.fromEntries(
		Object.entries(events).map(([name, entry]) => [name, entry.webhook]),
	) as {
		[K in keyof Events]: Events[K]['webhook'];
	},
};
export const zeplinWebhookSchemas = Object.fromEntries(
	Object.entries(events).map(([name, { payload, description }]) => [
		`events.${name}`,
		{ payload, description },
	]),
);
