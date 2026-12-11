import { timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { z } from 'zod';
import type { SigneasyContext } from '../index';

const providerId = z.union([
	z.number().int().positive(),
	z.string().regex(/^\d+$/),
]);
const metadata = z.object({
	event_type: z.string(),
	event_user_id: providerId.nullish(),
	client_id: z.string().nullish(),
	event_user: z.string().nullish(),
});
const data = z.looseObject({
	id: providerId,
	owner_user_id: providerId.optional(),
	user_id: providerId.optional(),
});
const payload = z.object({
	data,
	metadata,
	request_info: z.record(z.string(), z.unknown()).nullish(),
});
const credentials = z.object({ owner: z.string(), token: z.string().min(1) });
const callbackToken = z.object({
	metadata: z.object({ token: z.string().min(1) }),
});

function parse(value: unknown): unknown {
	try {
		return typeof value === 'string' ? JSON.parse(value) : value;
	} catch {
		return undefined;
	}
}

function ownerOf(event: z.infer<typeof payload>) {
	return event.metadata.event_type === 'document.signed'
		? event.data.user_id
		: event.data.owner_user_id;
}

function securelyEqual(expected: string, received: string): boolean {
	const left = Buffer.from(expected);
	const right = Buffer.from(received);
	return (
		left.length > 0 &&
		left.length === right.length &&
		timingSafeEqual(left, right)
	);
}

export function matchSigneasyTenant(request: RawWebhookRequest) {
	const parsed = payload.safeParse(parse(request.body));
	if (!parsed.success) return null;
	const owner = ownerOf(parsed.data);
	return owner === undefined
		? null
		: { linkType: 'owner_user_id', externalId: String(owner) };
}

function event<const Type extends string>(type: Type, description: string) {
	const schema = payload.extend({
		metadata: metadata.extend({ event_type: z.literal(type) }),
	});
	const webhook: CorsairWebhook<SigneasyContext> = {
		match: (request) => schema.safeParse(parse(request.body)).success,
		handler: async (ctx, request) => {
			const raw = parse(request.rawBody ?? request.payload);
			const event = schema.safeParse(raw);
			if (!event.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Signeasy webhook payload',
				};
			if (request.hubVerified !== true) {
				const secret = credentials.safeParse(parse(ctx.key));
				const given = callbackToken.safeParse(raw);
				if (
					!secret.success ||
					!given.success ||
					secret.data.owner !== String(ownerOf(event.data)) ||
					!securelyEqual(secret.data.token, given.data.metadata.token)
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Signeasy webhook token or document owner',
					};
				}
			}
			const requestId = providerId.safeParse(event.data.request_info?.id);
			return {
				success: true,
				data: {
					data: {
						id: event.data.data.id,
						owner_user_id: event.data.data.owner_user_id,
						user_id: event.data.data.user_id,
					},
					metadata: {
						event_type: event.data.metadata.event_type,
						event_user_id: event.data.metadata.event_user_id,
					},
					...(requestId.success
						? { request_info: { id: requestId.data } }
						: {}),
				},
			};
		},
	};
	return { webhook, schema: { payload: schema, description } };
}

const envelopes = {
	initiated: event('rs.initiated', 'A signature request was initiated.'),
	linkSent: event(
		'rs.link_sent',
		'Signeasy emailed a signing link to a recipient.',
	),
	viewed: event('rs.viewed', 'A recipient viewed their document.'),
	signed: event('rs.signed', 'A recipient signed the document.'),
	declined: event('rs.declined', 'A recipient declined to sign.'),
	voided: event('rs.voided', 'The sender voided the signature request.'),
	reminded: event('rs.reminded', 'The sender reminded one or more signers.'),
	completed: event('rs.completed', 'All required recipients finished signing.'),
	expired: event('rs.expired', 'The signature request expired.'),
};
const documentSigned = event(
	'document.signed',
	'A user completed embedded self-signing.',
);

export const signeasyWebhooks = {
	envelopes: {
		initiated: envelopes.initiated.webhook,
		linkSent: envelopes.linkSent.webhook,
		viewed: envelopes.viewed.webhook,
		signed: envelopes.signed.webhook,
		declined: envelopes.declined.webhook,
		voided: envelopes.voided.webhook,
		reminded: envelopes.reminded.webhook,
		completed: envelopes.completed.webhook,
		expired: envelopes.expired.webhook,
	},
	documents: { signed: documentSigned.webhook },
};
export const signeasyWebhookSchemas = {
	'envelopes.initiated': envelopes.initiated.schema,
	'envelopes.linkSent': envelopes.linkSent.schema,
	'envelopes.viewed': envelopes.viewed.schema,
	'envelopes.signed': envelopes.signed.schema,
	'envelopes.declined': envelopes.declined.schema,
	'envelopes.voided': envelopes.voided.schema,
	'envelopes.reminded': envelopes.reminded.schema,
	'envelopes.completed': envelopes.completed.schema,
	'envelopes.expired': envelopes.expired.schema,
	'documents.signed': documentSigned.schema,
};

export function matchSigneasyWebhook(request: RawWebhookRequest): boolean {
	return (
		callbackToken.safeParse(parse(request.body)).success &&
		Object.values(signeasyWebhooks).some((group) =>
			Object.values(group).some((entry) => entry.match(request)),
		)
	);
}
