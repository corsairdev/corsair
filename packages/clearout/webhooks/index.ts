import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	BeforeHookResult,
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
	WebhookTenantMatch,
} from 'corsair/core';
import { firstString, readBodyRecord } from 'corsair/core';
import { z } from 'zod';
import { sanitizeClearoutLinks } from '../client';
import type { ClearoutContext, InternalClearoutPlugin } from '../index';

const signatureHeader = 'x-co-webhook-signature';
const accountHeader = 'x-clearout-account';

export function matchClearoutTenantWebhook(
	request: RawWebhookRequest,
): WebhookTenantMatch | null {
	const externalId = firstString([request.headers[accountHeader]]);
	return externalId && /^[A-Za-z0-9_-]{1,128}$/.test(externalId)
		? { linkType: 'webhook_routing_id', externalId }
		: null;
}

export function verifyClearoutSignature(
	request: WebhookRequest,
	secret: string,
	now = Date.now(),
): boolean {
	const signature = firstString([request.headers[signatureHeader]]);
	const parts = signature?.match(/^t=(\d{1,12}),\s*v1=([a-f0-9]{64})$/i);
	if (!parts || !secret || request.rawBody === undefined) return false;
	const [, timestamp, digest] = parts;
	if (!timestamp || !digest) return false;
	const age = Math.floor(now / 1000) - Number(timestamp);
	if (age < -120 || age > 120) return false;
	// Clearout signs the exact body bytes after the Unix timestamp and a dot.
	const expected = createHmac('sha256', secret)
		.update(timestamp)
		.update('.')
		.update(request.rawBody)
		.digest();
	return timingSafeEqual(expected, Buffer.from(digest, 'hex'));
}

const eventSchema = z.looseObject({
	event_id: z.string().min(1),
	event_mode: z.string().nullish(),
	event_created_on: z.string().nullish(),
	payload: z.looseObject({
		status: z.string().nullish(),
		data: z.unknown().optional(),
	}),
});

function defineEvent<T extends string>(type: T) {
	const payload = eventSchema.extend({ event_type: z.literal(type) });
	const webhook: CorsairWebhook<
		ClearoutContext,
		unknown,
		z.output<typeof payload>
	> = {
		match: (request) => readBodyRecord(request)?.event_type === type,
		handler: async (ctx, request) => {
			if (!request.hubVerified && !verifyClearoutSignature(request, ctx.key)) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Clearout signature',
				};
			}
			const parsed = payload.safeParse(sanitizeClearoutLinks(request.payload));
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Invalid Clearout webhook payload',
				};
			}
			return { success: true, data: parsed.data };
		},
	};
	return { payload, webhook };
}

const instantVerification = defineEvent('email_verifier.instant.completed');
const bulkVerification = defineEvent('email_verifier.bulk.completed');
const instantFinder = defineEvent('email_finder.instant.completed');
const bulkFinder = defineEvent('email_finder.bulk.completed');
const emailValidation = defineEvent('form_guard.email_validation.completed');
const phoneValidation = defineEvent('form_guard.phone_validation.completed');
const nameValidation = defineEvent('form_guard.name_validation.completed');

export const clearoutWebhooksNested = {
	emailVerifier: {
		instantCompleted: instantVerification.webhook,
		bulkCompleted: bulkVerification.webhook,
	},
	emailFinder: {
		instantCompleted: instantFinder.webhook,
		bulkCompleted: bulkFinder.webhook,
	},
	formGuard: {
		emailValidated: emailValidation.webhook,
		phoneValidated: phoneValidation.webhook,
		nameValidated: nameValidation.webhook,
	},
};

export const clearoutWebhookSchemas = {
	'emailVerifier.instantCompleted': {
		description: 'Clearout finished verifying one email address.',
		payload: instantVerification.payload,
	},
	'emailVerifier.bulkCompleted': {
		description: 'Clearout finished verifying a bulk list.',
		payload: bulkVerification.payload,
	},
	'emailFinder.instantCompleted': {
		description: 'Clearout finished looking up one email address.',
		payload: instantFinder.payload,
	},
	'emailFinder.bulkCompleted': {
		description:
			'Clearout finished discovering email addresses for a bulk list.',
		payload: bulkFinder.payload,
	},
	'formGuard.emailValidated': {
		description: 'Form Guard completed email validation.',
		payload: emailValidation.payload,
	},
	'formGuard.phoneValidated': {
		description: 'Form Guard completed phone validation.',
		payload: phoneValidation.payload,
	},
	'formGuard.nameValidated': {
		description: 'Form Guard completed name validation.',
		payload: nameValidation.payload,
	},
};

export function matchClearoutWebhook(request: RawWebhookRequest): boolean {
	return (
		Boolean(firstString([request.headers[signatureHeader]])) &&
		Object.values(clearoutWebhooksNested).some((group) =>
			Object.values(group).some((event) => event.match(request)),
		)
	);
}

type Hooks = InternalClearoutPlugin['webhookHooks'];
type Before = (
	ctx: ClearoutContext,
	request: WebhookRequest,
) =>
	| BeforeHookResult<ClearoutContext, WebhookRequest>
	| Promise<BeforeHookResult<ClearoutContext, WebhookRequest>>;

function guardHook<T extends { before?: Before }>(hook: T | undefined) {
	const before = hook?.before;
	if (!before) return hook;
	return {
		...hook,
		before(ctx: ClearoutContext, request: WebhookRequest) {
			if (request.hubVerified || verifyClearoutSignature(request, ctx.key))
				return before(ctx, request);
			return { ctx, args: request, continue: true as const };
		},
	};
}

export function protectClearoutWebhookHooks(hooks: Hooks): Hooks {
	if (!hooks) return hooks;
	return {
		emailVerifier: {
			instantCompleted: guardHook(hooks.emailVerifier?.instantCompleted),
			bulkCompleted: guardHook(hooks.emailVerifier?.bulkCompleted),
		},
		emailFinder: {
			instantCompleted: guardHook(hooks.emailFinder?.instantCompleted),
			bulkCompleted: guardHook(hooks.emailFinder?.bulkCompleted),
		},
		formGuard: {
			emailValidated: guardHook(hooks.formGuard?.emailValidated),
			phoneValidated: guardHook(hooks.formGuard?.phoneValidated),
			nameValidated: guardHook(hooks.formGuard?.nameValidated),
		},
	};
}
