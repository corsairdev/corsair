import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { acuityscheduling } from './index';
import {
	acuityActionOf,
	acuityFormFields,
	acuitySchedulingWebhooksNested,
	acuitySignedText,
	matchAcuitySchedulingWebhook,
	verifyAcuitySignature,
} from './webhooks';

// developers.acuityscheduling.com/docs/webhooks: a form POST (`action=changed&id=13&calendarID=1&
// appointmentTypeID=13`) signed in X-Acuity-Signature with the base64 HMAC-SHA256 of the body,
// keyed with the main admin's API key (static) or the creating user's key (dynamic).
const KEY = 'c9f1e7a24b6d38f05a2e9c71d4b8f362';
const ADMIN_KEY = '5e3b9d1f7a2c48e6b0d4f8a1c3e5b7d9';
const SCHEDULED =
	'action=scheduled&id=1184620539&calendarID=9817342&appointmentTypeID=61423877';
const ORDER = 'action=order.completed&id=48810372';

function sign(body: string, key = KEY): string {
	return createHmac('sha256', key).update(body).digest('base64');
}

function headers(body: string, key = KEY): Record<string, string> {
	return {
		'content-type': 'application/x-www-form-urlencoded',
		'user-agent': 'AcuityScheduling/1.0',
		'x-acuity-signature': sign(body, key),
	};
}

/** What express.urlencoded() hands a route: the form as an object. */
function parsed(body: string): Record<string, string> {
	return Object.fromEntries(new URLSearchParams(body));
}

const ctx = { key: KEY } as never;

describe('Acuity webhook signature', () => {
	it('accepts the documented HMAC of the raw form', () => {
		expect(
			verifyAcuitySignature(
				{ headers: headers(SCHEDULED), rawBody: SCHEDULED },
				KEY,
			),
		).toBe(true);
	});

	it('accepts a form a server already parsed, encoded again in its order', () => {
		const body = parsed(SCHEDULED);
		expect(
			acuitySignedText({ payload: body, rawBody: JSON.stringify(body) }),
		).toBe(SCHEDULED);
		expect(
			verifyAcuitySignature(
				{
					headers: headers(SCHEDULED),
					payload: body,
					rawBody: JSON.stringify(body),
				},
				KEY,
			),
		).toBe(true);
	});

	it('tries every key it is given (the stored main admin key, then the account key)', () => {
		const request = {
			headers: headers(SCHEDULED, ADMIN_KEY),
			rawBody: SCHEDULED,
		};
		expect(verifyAcuitySignature(request, KEY)).toBe(false);
		expect(verifyAcuitySignature(request, `${ADMIN_KEY}\n${KEY}`)).toBe(true);
	});

	it('refuses a changed body, a wrong key, a missing or malformed signature', () => {
		const signedHeaders = headers(SCHEDULED);
		const changed = SCHEDULED.replace('id=1184620539', 'id=1184620540');
		expect(
			verifyAcuitySignature({ headers: signedHeaders, rawBody: changed }, KEY),
		).toBe(false);
		expect(
			verifyAcuitySignature(
				{ headers: signedHeaders, rawBody: SCHEDULED },
				ADMIN_KEY,
			),
		).toBe(false);
		expect(
			verifyAcuitySignature({ headers: {}, rawBody: SCHEDULED }, KEY),
		).toBe(false);
		expect(
			verifyAcuitySignature(
				{
					headers: { 'x-acuity-signature': 'not base64!' },
					rawBody: SCHEDULED,
				},
				KEY,
			),
		).toBe(false);
		expect(
			verifyAcuitySignature({ headers: signedHeaders, rawBody: SCHEDULED }, ''),
		).toBe(false);
	});

	it('refuses fields reordered after signing', () => {
		const reordered =
			'id=1184620539&action=scheduled&calendarID=9817342&appointmentTypeID=61423877';
		const body = parsed(reordered);
		expect(
			verifyAcuitySignature(
				{
					headers: headers(SCHEDULED),
					payload: body,
					rawBody: JSON.stringify(body),
				},
				KEY,
			),
		).toBe(false);
	});

	it('reads the action of static and dynamic deliveries, and nothing else', () => {
		expect(acuityActionOf({ body: SCHEDULED })).toBe('scheduled');
		expect(acuityActionOf({ body: parsed(ORDER) })).toBe('order.completed');
		expect(
			acuityActionOf({ body: { action: 'appointment.canceled', id: '7' } }),
		).toBe('canceled');
		expect(
			acuityActionOf({ body: { action: 'toString', id: '7' } }),
		).toBeUndefined();
		expect(
			acuityActionOf({ body: { action: 'deleted', id: '7' } }),
		).toBeUndefined();
		expect(acuityActionOf({ body: 'x'.repeat(20_000) })).toBeUndefined();
	});

	it('keeps scalar fields in order, first value of a repeated key', () => {
		expect(
			acuityFormFields({ body: 'action=changed&id=13&id=14&calendarID=1' }),
		).toEqual([
			['action', 'changed'],
			['id', '13'],
			['calendarID', '1'],
		]);
		expect(
			acuityFormFields({ body: { action: 'changed', id: { nested: 1 } } }),
		).toEqual([['action', 'changed']]);
	});
});

describe('Acuity webhook events', () => {
	it('matches each action to its event on the body alone (no signature header)', () => {
		const { appointments, orders } = acuitySchedulingWebhooksNested;
		const bare = (body: string) => ({ headers: {}, body: parsed(body) });
		expect(appointments.scheduled.match(bare(SCHEDULED))).toBe(true);
		expect(appointments.changed.match(bare(SCHEDULED))).toBe(false);
		expect(
			appointments.rescheduled.match(
				bare(SCHEDULED.replace('scheduled', 'rescheduled')),
			),
		).toBe(true);
		expect(
			appointments.canceled.match(
				bare(SCHEDULED.replace('scheduled', 'canceled')),
			),
		).toBe(true);
		expect(orders.completed.match(bare(ORDER))).toBe(true);
	});

	it('returns the ids as numbers for a signed delivery', async () => {
		const result =
			await acuitySchedulingWebhooksNested.appointments.scheduled.handler(ctx, {
				headers: headers(SCHEDULED),
				payload: parsed(SCHEDULED),
				rawBody: SCHEDULED,
			});
		expect(result).toEqual({
			success: true,
			data: {
				action: 'scheduled',
				id: 1184620539,
				calendarID: 9817342,
				appointmentTypeID: 61423877,
			},
		});
		const order = await acuitySchedulingWebhooksNested.orders.completed.handler(
			ctx,
			{
				headers: headers(ORDER),
				payload: parsed(ORDER),
				rawBody: ORDER,
			},
		);
		expect(order).toEqual({
			success: true,
			data: { action: 'order.completed', id: 48810372 },
		});
	});

	it('refuses an unsigned delivery unless Hub verified it', async () => {
		const handler =
			acuitySchedulingWebhooksNested.appointments.scheduled.handler;
		const unsigned = {
			headers: {},
			payload: parsed(SCHEDULED),
			rawBody: SCHEDULED,
		};
		await expect(handler(ctx, unsigned)).resolves.toMatchObject({
			success: false,
			statusCode: 401,
		});
		await expect(
			handler(ctx, { ...unsigned, hubVerified: true }),
		).resolves.toMatchObject({
			success: true,
		});
	});

	it('refuses a signed body without a numeric id', async () => {
		const body = 'action=scheduled&id=abc';
		await expect(
			acuitySchedulingWebhooksNested.appointments.scheduled.handler(ctx, {
				headers: headers(body),
				payload: parsed(body),
				rawBody: body,
			}),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
	});

	it('claims only signed form bodies with an Acuity action when no plugin is named', () => {
		expect(
			matchAcuitySchedulingWebhook({
				headers: headers(SCHEDULED),
				body: parsed(SCHEDULED),
			}),
		).toBe(true);
		expect(
			matchAcuitySchedulingWebhook({ headers: {}, body: parsed(SCHEDULED) }),
		).toBe(false);
		expect(
			matchAcuitySchedulingWebhook({
				headers: headers(SCHEDULED),
				body: { action: 'deploy', id: '1' },
			}),
		).toBe(false);
	});
});

describe('a delivery through processWebhook', () => {
	it('verifies the form a server parsed with the key from options', async () => {
		const corsair = createCorsair({
			plugins: [acuityscheduling({ key: KEY, userId: '24681357' })],
		});
		await expect(
			processWebhook(corsair, headers(SCHEDULED), parsed(SCHEDULED)),
		).resolves.toMatchObject({
			plugin: 'acuityscheduling',
			action: 'appointments.scheduled',
			response: { success: true },
		});
		await expect(
			processWebhook(corsair, headers(SCHEDULED, ADMIN_KEY), parsed(SCHEDULED)),
		).resolves.toMatchObject({
			plugin: 'acuityscheduling',
			response: { success: false, statusCode: 401 },
		});
	});
});
