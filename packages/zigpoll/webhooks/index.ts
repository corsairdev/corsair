import { createHmac, timingSafeEqual } from 'node:crypto';
import type { CorsairWebhook, RawWebhookRequest } from 'corsair/core';
import { readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import type { ZigpollContext } from '../index';
import { cleanVendorOutput } from '../privacy';

const accountId = z.string().regex(/^[a-z0-9_-]{1,128}$/i);
const config = z.object({ accountId, signingSecret: z.string().min(1) });
const eventTypes = ['submitted-responses', 'completed-survey'] as const;

function parseJson(body: string | undefined): unknown {
	if (!body) return;
	try {
		return JSON.parse(body);
	} catch {
		return;
	}
}

function header(req: Pick<RawWebhookRequest, 'headers'>, name: string) {
	const value = Object.entries(req.headers).find(
		([key]) => key.toLowerCase() === name,
	)?.[1];
	return typeof value === 'string' ? value : undefined;
}

export function matchZigpoll(req: RawWebhookRequest) {
	const type = readBodyRecord(req)?.type;
	return (
		Boolean(header(req, 'x-zigpoll-signature')) &&
		eventTypes.some((candidate) => candidate === type)
	);
}

export function matchZigpollTenant(req: RawWebhookRequest) {
	const id = accountId.safeParse(readBodyRecord(req)?.accountId);
	return id.success
		? { linkType: 'webhook_account_id', externalId: id.data }
		: null;
}

function protectedRespondentFields(input: unknown): unknown {
	if (Array.isArray(input)) return input.map(protectedRespondentFields);
	if (!input || typeof input !== 'object') return input;
	return Object.fromEntries(
		Object.entries(input)
			.filter(
				([name]) =>
					!/^(?:(?:first|last|full)[_-]?name|address(?:[_-]?line[12])?|ip[_-]?address|postal[_-]?code)$/i.test(
						name,
					),
			)
			.map(([key, value]) => [key, protectedRespondentFields(value)]),
	);
}

function event<T extends (typeof eventTypes)[number]>(type: T) {
	const schema = z.looseObject({
		type: z.literal(type),
		accountId,
		pollId: z.string().min(1),
		participantId: z.string().min(1),
		metadata: z.record(z.string(), z.json()),
		responses: z.record(z.string(), z.json()),
		submissionsComplete: z.boolean(),
		timestamp: z.int(),
		deliveryId: z.string().min(1).optional(),
	});
	const handler: CorsairWebhook<
		ZigpollContext,
		unknown,
		z.output<typeof schema>
	> = {
		match: (req) => readBodyRecord(req)?.type === type,
		handler: async (ctx, req) => {
			const stored = config.safeParse(parseJson(ctx.key));
			const incoming = req.hubVerified ? req.payload : parseJson(req.rawBody);
			if (!req.hubVerified) {
				const match = /^t=(\d{13}),\s*v1=([a-f0-9]{64})$/i.exec(
					header(req, 'x-zigpoll-signature') ?? '',
				);
				const stamp = match?.[1];
				const signature = match?.[2];
				const id = matchZigpollTenant({ ...req, body: incoming });
				if (
					!stored.success ||
					id?.externalId !== stored.data.accountId ||
					!stamp ||
					!signature ||
					req.rawBody === undefined ||
					Math.abs(Date.now() - Number(stamp)) > 300_000 ||
					!timingSafeEqual(
						Buffer.from(signature, 'hex'),
						createHmac('sha256', stored.data.signingSecret)
							.update(`${stamp}.${req.rawBody}`)
							.digest(),
					)
				) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Zigpoll signature or account.',
					};
				}
			}
			const data = schema.safeParse(
				cleanVendorOutput(
					protectedRespondentFields(incoming),
					stored.success ? [stored.data.signingSecret] : [],
				),
			);
			if (!data.success)
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Zigpoll event.',
				};
			const deliveryId =
				header(req, 'x-zigpoll-delivery-id')?.trim() || undefined;
			return { success: true, data: { ...data.data, deliveryId } };
		},
	};
	return { schema, handler };
}

const submitted = event('submitted-responses');
const completed = event('completed-survey');
export const webhooks = {
	surveys: { submitted: submitted.handler, completed: completed.handler },
};
export const webhookSchemas = {
	'surveys.submitted': { response: submitted.schema },
	'surveys.completed': { response: completed.schema },
};
