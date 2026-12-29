import { timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import { tryGetStoredKey } from '../client';
import type { LeapsomeContext } from '../index';
import { objectOf } from '../privacy';

const absence = z.object({
	metadata: z.object({
		absenceID: z.union([z.string().min(1), z.number()]),
		absenceType: z.string().nullish(),
		absenceStart: z.union([z.string(), z.number()]).nullish(),
		absenceEnd: z.union([z.string(), z.number()]).nullish(),
		absenceStartDuration: z.string().nullish(),
		absenceEndDuration: z.string().nullish(),
		absenceDurationCalendarDays: z.number().nullish(),
		absenceActualDurationDays: z.number().nullish(),
		absenceStatus: z.enum(['active', 'removed']).nullish(),
		absenceApprovalStatus: z
			.enum([
				'notNeeded',
				'notRequestedYet',
				'pending',
				'approved',
				'autoApproved',
				'rejected',
				'abandonedDueToModifiedReference',
				'abandonedDueToModifiedConfiguration',
			])
			.nullish(),
	}),
});
type Absence = z.output<typeof absence>;

function authorization(headers: RawWebhookRequest['headers']) {
	const value = Object.entries(headers).find(
		([name]) => name.toLowerCase() === 'authorization',
	)?.[1];
	return typeof value === 'string'
		? /^Bearer (\S+)$/i.exec(value)?.[1]
		: undefined;
}

function isAbsence(body: unknown) {
	const id = objectOf(objectOf(body)?.metadata)?.absenceID;
	return typeof id === 'string' || typeof id === 'number';
}

export function leapsomeWebhookMatcher(request: RawWebhookRequest) {
	return isAbsence(request.body) && Boolean(authorization(request.headers));
}

export function leapsomeTenantMatcher(request: RawWebhookRequest) {
	const clientId = request.query?.clientId;
	return typeof clientId === 'string' && clientId
		? { linkType: 'webhook_client_id', externalId: clientId }
		: null;
}

export async function authorizeLeapsomeWebhook(
	ctx: LeapsomeContext,
	request: WebhookRequest,
) {
	if (request.hubVerified) return true;
	const received = authorization(request.headers);
	if (!received) return false;
	const local = ctx.tenantId === 'default';
	const stored = await tryGetStoredKey(() => ctx.keys?.get_webhook_secret?.());
	const storedId = await tryGetStoredKey(() =>
		ctx.keys?.get_webhook_client_id?.(),
	);
	const expectedId =
		storedId ?? (local ? ctx.options.webhookClientId : undefined);
	const requestId = request.query?.clientId;
	if (expectedId ? expectedId !== requestId : !local || requestId !== undefined)
		return false;
	const secret = stored ?? (local ? ctx.options.webhookSecret : undefined);
	if (!secret) return false;
	const actual = Buffer.from(received);
	const expected = Buffer.from(secret);
	return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export function cleanLeapsomeEvent(
	request: WebhookRequest,
): Absence | undefined {
	const payload = request.payload;
	if (!payload || typeof payload !== 'object') return;
	const parsed = absence.safeParse(payload);
	if (!parsed.success) return;
	for (const field of Object.keys(payload)) {
		if (!Object.hasOwn(parsed.data, field))
			Reflect.deleteProperty(payload, field);
	}
	Object.assign(payload, parsed.data);
	return parsed.data;
}

export const leapsomeWebhooks = {
	absences: {
		changed: {
			match: ({ body }) => isAbsence(body),
			handler: async (ctx, request) => {
				if (!(await authorizeLeapsomeWebhook(ctx, request))) {
					return {
						success: false,
						statusCode: 401,
						error: 'Invalid Leapsome webhook bearer credential or client ID.',
					};
				}
				const parsed = cleanLeapsomeEvent(request);
				if (!parsed)
					return {
						success: false,
						statusCode: 400,
						error: 'Invalid Leapsome absence event.',
					};
				return { success: true, data: parsed };
			},
		} satisfies CorsairWebhook<LeapsomeContext, Absence, Absence>,
	},
};

export const leapsomeWebhookSchemas = {
	'absences.changed': {
		description:
			'Receive an absence payload from a Leapsome Workflow trigger. Creation, update, start and end triggers share the same payload.',
		payload: absence,
		response: absence,
	},
};
