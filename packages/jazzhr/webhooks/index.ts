import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { JazzhrContext } from '../index';
import { objectOf, safeOutput } from '../privacy';

const verification = z.looseObject({ data: z.literal('JazzHR Verify Event') });
const candidate = z.looseObject({ candidate: z.looseObject({}) });

function eventOf(body: unknown) {
	const parsed = objectOf(body);
	if (parsed?.data === 'JazzHR Verify Event') return 'VERIFY';
	if (objectOf(parsed?.candidate)) return 'CANDIDATE-EXPORT';
	return undefined;
}

function header(headers: RawWebhookRequest['headers'], name: string) {
	const value = Object.entries(headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return typeof value === 'string' ? value : undefined;
}

export function jazzhrWebhookMatcher(request: RawWebhookRequest) {
	return (
		eventOf(request.body) !== undefined &&
		header(request.headers, 'x-jazzhr-event') === eventOf(request.body)
	);
}

export function jazzhrTenantMatcher(request: RawWebhookRequest) {
	const id = request.query?.id;
	return typeof id === 'string' && id
		? { linkType: 'webhook_client_id', externalId: id }
		: null;
}

export async function authorizeJazzhrWebhook(
	ctx: JazzhrContext,
	request: WebhookRequest,
) {
	if (request.hubVerified) return true;
	if (
		header(request.headers, 'x-jazzhr-event') !== eventOf(request.payload) ||
		!request.rawBody
	)
		return false;
	const signature = header(request.headers, 'x-jazzhr-signature');
	if (!signature || !/^[0-9a-f]{64}$/i.test(signature)) return false;
	const secret = await tryGetStoredKey(() => ctx.keys?.get_webhook_secret?.());
	const storedId = await tryGetStoredKey(() =>
		ctx.keys?.get_webhook_client_id?.(),
	);
	const defaultTenant = ctx.tenantId === 'default';
	const effectiveId =
		storedId ?? (defaultTenant ? ctx.options.webhookClientId : undefined);
	const effectiveSecret =
		secret ?? (defaultTenant ? ctx.options.webhookSecret : undefined);
	const requestedId = request.query?.id;
	if (
		!effectiveSecret ||
		(effectiveId
			? requestedId !== effectiveId
			: requestedId !== undefined || !defaultTenant)
	) {
		return false;
	}
	// JazzHR's Candidate Export reference signs the raw JSON bytes without a prefix.
	const expected = createHmac('sha256', effectiveSecret)
		.update(request.rawBody)
		.digest();
	return timingSafeEqual(expected, Buffer.from(signature, 'hex'));
}

function define<S extends z.ZodType<Record<string, unknown>>>(
	event: NonNullable<ReturnType<typeof eventOf>>,
	schema: S,
): CorsairWebhook<JazzhrContext, z.output<S>, z.output<S>> {
	return {
		match: ({ body }) => eventOf(body) === event,
		handler: async (ctx, request) => {
			if (!(await authorizeJazzhrWebhook(ctx, request))) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid JazzHR webhook signature or client ID.',
				};
			}
			const parsed = schema.safeParse(safeOutput(request.payload));
			if (!parsed.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid JazzHR webhook payload.',
				};
			for (const field of Object.keys(request.payload)) {
				if (!Object.hasOwn(parsed.data, field))
					Reflect.deleteProperty(request.payload, field);
			}
			Object.assign(request.payload, parsed.data);
			return { success: true, data: parsed.data };
		},
	};
}

export const jazzhrWebhooks = {
	candidateExports: {
		exported: define('CANDIDATE-EXPORT', candidate),
		verify: define('VERIFY', verification),
	},
};

export const jazzhrWebhookSchemas = {
	'candidateExports.exported': {
		description:
			'JazzHR exported a candidate from a manual action or an automation.',
		payload: candidate,
		response: candidate,
	},
	'candidateExports.verify': {
		description:
			'JazzHR checks a webhook URL before enabling candidate exports.',
		payload: verification,
		response: verification,
	},
};
