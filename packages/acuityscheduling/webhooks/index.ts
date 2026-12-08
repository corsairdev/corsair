import { createHmac, timingSafeEqual } from 'node:crypto';
import type {
	CorsairWebhook,
	RawWebhookRequest,
	WebhookRequest,
} from 'corsair/core';
import { z } from 'zod';
import type { AcuitySchedulingContext } from '../index';

// Acuity webhooks (developers.acuityscheduling.com/docs/webhooks):
// - Static webhooks are set on Integrations > Webhooks; dynamic ones with
//   `POST /webhooks` (webhookSubscriptions.create), at most 25 per account.
// - Each is an `application/x-www-form-urlencoded` POST: `action` (scheduled,
//   rescheduled, canceled, changed or order.completed), `id` (the appointment
//   or order), and for appointments `calendarID` and `appointmentTypeID`.
//   Live 12-08, a dynamic webhook sent the event name in full
//   (`action=appointment.scheduled`, `appointment.canceled`), signed with the
//   key of the user who created it.
// - `X-Acuity-Signature` is the base64 HMAC-SHA256 of the raw body keyed with
//   an API key: the main admin's for static webhooks, the key of the user who
//   created a dynamic one. The body carries no timestamp, so a captured
//   delivery verifies again; the body only names ids.
// - Acuity retries a 500 or a network error for 24 hours, and disables a
//   webhook after five days of failures.

/** A delivery's `action`, and the events it belongs to. */
const ACTIONS = {
	scheduled: 'appointments.scheduled',
	rescheduled: 'appointments.rescheduled',
	canceled: 'appointments.canceled',
	changed: 'appointments.changed',
	'order.completed': 'orders.completed',
} as const;

type AcuityAction = keyof typeof ACTIONS;

function header(
	headers: RawWebhookRequest['headers'],
	name: string,
): string | undefined {
	for (const [field, value] of Object.entries(headers)) {
		if (field.toLowerCase() !== name) continue;
		if (typeof value === 'string') return value;
		if (Array.isArray(value) && typeof value[0] === 'string') return value[0];
	}
	return undefined;
}

/** What a delivery carries: a raw request (matching) or a handler request. */
type AcuityDelivery = {
	body?: unknown;
	payload?: unknown;
	rawBody?: string;
};

/** The longest body read: Acuity's has four short fields. */
const MAX_BODY_LENGTH = 10_000;

/**
 * The form fields of a delivery, in the order they arrived: from the raw form
 * text, or from a body already parsed (processWebhook parses a string body as
 * JSON, so a server passes Acuity's form as an object, e.g. from
 * express.urlencoded()). Only scalar values are kept; a repeated key keeps its
 * first value.
 */
export function acuityFormFields(
	request: AcuityDelivery,
): Array<[string, string]> {
	const raw =
		typeof request.rawBody === 'string'
			? request.rawBody
			: typeof request.body === 'string'
				? request.body
				: undefined;
	const seen = new Set<string>();
	const out: Array<[string, string]> = [];
	const add = (key: string, value: unknown) => {
		if (seen.has(key) || out.length >= 20) return;
		if (
			typeof value !== 'string' &&
			typeof value !== 'number' &&
			typeof value !== 'boolean'
		) {
			return;
		}
		seen.add(key);
		out.push([key, String(value)]);
	};
	const addAll = (body: unknown) => {
		if (!body || typeof body !== 'object' || Array.isArray(body)) return;
		for (const [key, value] of Object.entries(body)) {
			add(key, Array.isArray(value) ? value[0] : value);
		}
	};
	if (raw !== undefined) {
		if (raw.length > MAX_BODY_LENGTH) return [];
		const text = raw.trim();
		if (text.startsWith('{')) {
			try {
				addAll(JSON.parse(text));
			} catch {
				return [];
			}
			return out;
		}
		for (const [key, value] of new URLSearchParams(text)) add(key, value);
		return out;
	}
	addAll(request.payload ?? request.body);
	return out;
}

/**
 * The text Acuity signed: the raw form as received, or, when the server
 * passed the form as an object, its fields encoded again in their order.
 */
export function acuitySignedText(request: AcuityDelivery): string | undefined {
	const raw = request.rawBody;
	if (typeof raw === 'string' && !raw.trim().startsWith('{')) {
		return raw.length > MAX_BODY_LENGTH ? undefined : raw;
	}
	const fields = acuityFormFields(request);
	return fields.length ? new URLSearchParams(fields).toString() : undefined;
}

/**
 * The action a delivery names. Dynamic webhooks name the event in full
 * (`appointment.scheduled`, seen live), static ones the short form: both are
 * read.
 */
export function acuityActionOf(
	request: AcuityDelivery,
): AcuityAction | undefined {
	const action = acuityFormFields(request).find(
		([key]) => key === 'action',
	)?.[1];
	if (action === undefined) return undefined;
	const name = action.trim().replace(/^appointment\./, '');
	return Object.hasOwn(ACTIONS, name) ? (name as AcuityAction) : undefined;
}

/** The keys in a webhook secret: one or more API keys, separated by spaces or new lines. */
export function acuityWebhookKeys(secret: string): string[] {
	return secret.split(/\s+/).filter(Boolean);
}

/**
 * Checks `X-Acuity-Signature`: true when it is the base64 HMAC-SHA256 of the
 * form Acuity sent (acuitySignedText) keyed with one of the API keys in
 * `secret`.
 */
export function verifyAcuitySignature(
	request: Pick<WebhookRequest, 'headers'> & AcuityDelivery,
	secret: string,
): boolean {
	const signature = header(request.headers, 'x-acuity-signature')?.trim();
	const keys = acuityWebhookKeys(secret ?? '');
	const text = acuitySignedText(request);
	if (!signature || !keys.length || text === undefined) return false;
	if (!/^[A-Za-z0-9+/]{43}=$/.test(signature)) return false;
	const expected = Buffer.from(signature, 'base64');
	return keys.some((key) =>
		timingSafeEqual(createHmac('sha256', key).update(text).digest(), expected),
	);
}

/** An id as Acuity sends it: digits in a form field. */
const numericId = z.union([
	z.number().int().nonnegative(),
	z
		.string()
		.regex(/^\d{1,18}$/)
		.transform(Number),
]);

const appointmentPayload = z.object({
	action: z.string(),
	id: numericId,
	calendarID: numericId.optional(),
	appointmentTypeID: numericId.optional(),
});
const orderPayload = z.object({ action: z.string(), id: numericId });

function event<Schema extends z.ZodType>(
	action: AcuityAction,
	payload: Schema,
): CorsairWebhook<AcuitySchedulingContext, unknown, z.output<Schema>> {
	return {
		// The action is in the body, so a Hub retry (sent without the signature
		// header) still matches; the handler refuses it unless Hub verified it.
		match: (request) => acuityActionOf(request) === action,
		handler: async (ctx, request) => {
			if (
				request.hubVerified !== true &&
				!verifyAcuitySignature(request, ctx.key)
			) {
				return {
					success: false,
					statusCode: 401,
					error: 'Invalid Acuity signature',
				};
			}
			const parsed = payload.safeParse(
				Object.fromEntries(acuityFormFields(request)),
			);
			if (!parsed.success) {
				return {
					success: false,
					statusCode: 400,
					error: 'Acuity webhook body has no numeric id',
				};
			}
			return { success: true, data: parsed.data };
		},
	};
}

export const acuitySchedulingWebhooksNested = {
	appointments: {
		scheduled: event('scheduled', appointmentPayload),
		rescheduled: event('rescheduled', appointmentPayload),
		canceled: event('canceled', appointmentPayload),
		changed: event('changed', appointmentPayload),
	},
	orders: {
		completed: event('order.completed', orderPayload),
	},
};

/**
 * The plugin-level matcher, used only when no plugin is named: a signed form
 * body whose action is one Acuity sends.
 */
export function matchAcuitySchedulingWebhook(
	request: RawWebhookRequest,
): boolean {
	return (
		header(request.headers, 'x-acuity-signature') !== undefined &&
		acuityActionOf(request) !== undefined
	);
}

const APPOINTMENT_TEXT =
	'The body names the appointment (id), its calendarID and appointmentTypeID; read the rest with appointments.get.';

export const acuitySchedulingWebhookSchemas = {
	'appointments.scheduled': {
		description: `An appointment was booked (action \`scheduled\`). ${APPOINTMENT_TEXT}`,
		payload: appointmentPayload,
	},
	'appointments.rescheduled': {
		description: `An appointment moved to a new time (action \`rescheduled\`). ${APPOINTMENT_TEXT}`,
		payload: appointmentPayload,
	},
	'appointments.canceled': {
		description: `An appointment was canceled (action \`canceled\`). ${APPOINTMENT_TEXT}`,
		payload: appointmentPayload,
	},
	'appointments.changed': {
		description: `An appointment changed in any way, booking, moving and canceling included (action \`changed\`); with the other appointment webhooks on too, Acuity sends both. ${APPOINTMENT_TEXT}`,
		payload: appointmentPayload,
	},
	'orders.completed': {
		description:
			'A package, gift certificate or subscription order was completed (action `order.completed`). The body names the order (id); read it with orders.get.',
		payload: orderPayload,
	},
} as const;
