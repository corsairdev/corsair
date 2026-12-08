import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	RequiredPluginWebhookSchemas,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { asRecord, getHeader } from 'corsair/core';
import { z } from 'zod';
import type { ZohoSignContext } from '../index';

const signatureHeader = 'X-ZS-WEBHOOK-SIGNATURE';

function parseBody(body: unknown): unknown {
	if (typeof body !== 'string') return body;
	try {
		return JSON.parse(body);
	} catch {
		return undefined;
	}
}

export function verifyZohoSignSignature(
	request: Pick<WebhookRequest, 'headers' | 'rawBody'>,
	secret: string | undefined,
): boolean {
	const signature = getHeader(request.headers, signatureHeader);
	if (
		!signature ||
		getHeader(request.headers, 'X-ZS-WEBHOOK-TIMESTAMP') !== undefined ||
		!/^[A-Za-z0-9+/]{43}=$/.test(signature) ||
		request.rawBody === undefined ||
		!secret?.trim()
	)
		return false;
	const computed = createHmac('sha256', secret)
		.update(request.rawBody, 'utf8')
		.digest('base64');
	return timingSafeEqual(Buffer.from(signature), Buffer.from(computed));
}

function eventSchema<const Kind extends string>(kind: Kind) {
	return z.looseObject({
		notifications: z.looseObject({
			operation_type: z.literal(kind),
			action_id: z.string().nullish(),
			performed_at: z.number().nullish(),
		}),
		requests: z.looseObject({
			request_id: z.string().min(1),
			org_id: z.string().nullish(),
			request_status: z.string().nullish(),
			document_ids: z
				.array(z.looseObject({ document_id: z.string().nullish() }))
				.nullish(),
		}),
	});
}

function event<const Kind extends string>(kind: Kind, description: string) {
	let cached: ReturnType<typeof eventSchema<Kind>> | undefined;
	const schema = () => (cached ??= eventSchema(kind));
	type Event = z.infer<ReturnType<typeof schema>>;
	const webhook: CorsairWebhook<ZohoSignContext, Event, Event> = {
		match: (request) => schema().safeParse(parseBody(request.body)).success,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyZohoSignSignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Zoho Sign webhook signature',
				};
			}
			const parsed = schema().safeParse(
				parseBody(request.rawBody ?? request.payload),
			);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Zoho Sign webhook payload',
				};
			}
			return { success: true, data: parsed.data };
		},
	};
	return {
		webhook,
		schemas: {
			description,
			get payload() {
				return schema();
			},
			get response() {
				return schema();
			},
		},
	};
}

export function matchZohoSignWebhook(request: RawWebhookRequest): boolean {
	return getHeader(request.headers, signatureHeader) !== undefined;
}

export function matchZohoSignTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	if (!matchZohoSignWebhook(request)) return null;
	const orgId = asRecord(asRecord(parseBody(request.body))?.requests)?.org_id;
	if (typeof orgId !== 'string' || !/^[0-9]+$/.test(orgId)) return null;
	return { linkType: 'org_id', externalId: orgId };
}

const submitted = event(
	'RequestSubmitted',
	'A request was sent for signature.',
);
const viewed = event(
	'RequestViewed',
	'A recipient viewed the signature request.',
);
const signed = event(
	'RequestSigningSuccess',
	'A recipient signed the request.',
);
const completed = event(
	'RequestCompleted',
	'All recipients completed their actions.',
);
const rejected = event('RequestRejected', 'A recipient rejected the request.');
const recalled = event(
	'RequestRecalled',
	'The sender recalled the signature request.',
);
const forwarded = event(
	'RequestForwarded',
	'A recipient reassigned the signature request.',
);
const expired = event('RequestExpired', 'The signature request expired.');

export const zohosignWebhooks = {
	documents: {
		submitted: submitted.webhook,
		viewed: viewed.webhook,
		signed: signed.webhook,
		completed: completed.webhook,
		rejected: rejected.webhook,
		recalled: recalled.webhook,
		forwarded: forwarded.webhook,
		expired: expired.webhook,
	},
};
export const zohosignWebhookSchemas = {
	'documents.submitted': submitted.schemas,
	'documents.viewed': viewed.schemas,
	'documents.signed': signed.schemas,
	'documents.completed': completed.schemas,
	'documents.rejected': rejected.schemas,
	'documents.recalled': recalled.schemas,
	'documents.forwarded': forwarded.schemas,
	'documents.expired': expired.schemas,
} satisfies RequiredPluginWebhookSchemas<typeof zohosignWebhooks>;
