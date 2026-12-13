import { createHmac } from 'node:crypto';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { tidycal } from './index';
import {
	bookingHandlers,
	matchTidyCalWebhook,
	verifyTidyCalSignature,
} from './webhooks';

const ctx = { key: 'whsec_' + 'mock-signing-key' };
const created_at = '2026-10-21T15:04:05+00:00';
const data = {
	id: 101,
	booking_type_id: 7,
	starts_at: '2026-10-28T16:00:00.000000Z',
	ends_at: '2026-10-28T16:30:00.000000Z',
	created_at,
};
const base = {
	id: '6f1b7c52-0f4e-4d0e-9d5e-0a4a8b1f2c33',
	type: 'booking.created',
	created_at,
	data,
};
// Malformed fixtures exercise validation before a payload type can be assigned.
function signed(
	payload: unknown,
	seconds = Math.floor(Date.now() / 1000),
	rawBody = JSON.stringify(payload, null, 2),
) {
	const digest = createHmac('sha256', ctx.key)
		.update(Buffer.from(`${seconds}.${rawBody}`))
		.digest('hex');
	return {
		headers: { 'TidyCal-Signature': `t=${seconds},v1=${digest}` },
		body: payload,
		rawBody,
		payload,
	};
}

for (const [action, fields] of [
	['created', {}],
	['cancelled', { cancelled_at: created_at }],
	['approved', { approved_at: created_at }],
	['rescheduled', { previous_starts_at: created_at }],
] as const) {
	it(`routes booking.${action} and omits contact, location and payment details`, async () => {
		const event = {
			...base,
			type: 'booking.' + action,
			data: { ...data, ...fields },
		};
		const request = signed({
			...event,
			data: {
				...event.data,
				contact: { name: 'Sample' },
				meeting_url: 'private',
				location: 'private',
				payment: { id: 1 },
			},
		});
		const hook = bookingHandlers[action];
		expect(matchTidyCalWebhook(request)).toBe(true);
		expect(hook.match({ ...request, body: request.rawBody })).toBe(true);
		expect(await hook.handler(ctx, request)).toEqual({
			success: true,
			data: event,
		});
		const contract = tidycal().webhookContract!;
		const source = { ...request, url: 'https://example.org', query: {} };
		expect(await contract.verify(source, ctx.key)).toBe(true);
		expect(contract.eventName(source)).toBe(event.type);
	});
}
it('authenticates raw bytes and uses only the signed booking', async () => {
	const request = signed(base);
	const changed = { ...base, data: { ...data, id: 444 } };
	expect(
		await bookingHandlers.created.handler(ctx, {
			...request,
			payload: changed,
		}),
	).toEqual({ success: true, data: base });
	expect(
		(await bookingHandlers.approved.handler(ctx, request)).statusCode,
	).toBe(400);
	expect(
		(
			await bookingHandlers.created.handler(ctx, {
				...request,
				rawBody: JSON.stringify(base),
			})
		).statusCode,
	).toBe(401);
	expect(
		(await bookingHandlers.created.handler(ctx, signed(base, undefined, '{')))
			.statusCode,
	).toBe(400);
});
it('rejects expired, future, missing and ambiguous signatures', async () => {
	const request = signed(base);
	const header = request.headers['TidyCal-Signature'];
	const now = Math.floor(Date.now() / 1000);
	expect(verifyTidyCalSignature(request, ctx.key.slice(6))).toBe(false);
	expect(verifyTidyCalSignature(request, ctx.key + '-rotated')).toBe(false);
	for (const candidate of [
		signed(base, now - 301),
		signed(base, now + 301),
		{ ...request, rawBody: undefined },
		{ ...request, headers: {} },
		{ ...request, headers: { 'tidycal-signature': header + ',v1=bad' } },
		{ ...request, headers: { 'tidycal-signature': [header, header] } },
		{
			...request,
			headers: { 'tidycal-signature': header, ...request.headers },
		},
	]) {
		expect(
			(await bookingHandlers.created.handler(ctx, candidate)).statusCode,
		).toBe(401);
	}
});
it('requires event-specific timestamps and rejects unsupported events', async () => {
	expect(
		(
			await bookingHandlers.cancelled.handler(
				ctx,
				signed({ ...base, type: 'booking.cancelled' }),
			)
		).statusCode,
	).toBe(400);
	expect(
		(
			await bookingHandlers.approved.handler(
				ctx,
				signed({ ...base, type: 'booking.approved' }),
			)
		).statusCode,
	).toBe(400);
	expect(
		(
			await bookingHandlers.rescheduled.handler(
				ctx,
				signed({ ...base, type: 'booking.rescheduled' }),
			)
		).statusCode,
	).toBe(400);
	expect(matchTidyCalWebhook(signed({ ...base, type: 'webhook.test' }))).toBe(
		false,
	);
	expect(matchTidyCalWebhook(signed({ ...base, type: 'constructor' }))).toBe(
		false,
	);
});
it('validates trusted Hub events and ignores trust flags inside the body', async () => {
	const request = { headers: {}, payload: base, hubVerified: true };
	expect(await bookingHandlers.created.handler({ key: '' }, request)).toEqual({
		success: true,
		data: base,
	});
	expect(
		(await bookingHandlers.created.handler(ctx, { ...request, payload: {} }))
			.statusCode,
	).toBe(400);
	expect(
		(
			await bookingHandlers.created.handler(ctx, {
				headers: {},
				payload: { ...base, hubVerified: true },
			})
		).statusCode,
	).toBe(401);
});
it.each(['api_key', 'oauth_2'] as const)(
	'does not use the %s credential to verify a webhook',
	async (authType) => {
		const app = createCorsair({
			plugins: [tidycal({ authType, key: 'personal' })],
		});
		const hook = app.tidycal.webhooks.booking.created;
		await expect(
			hook.handler({
				...signed(base),
				payload: { ...base, type: 'booking.created' },
			}),
		).rejects.toBeInstanceOf(AuthMissingError);
	},
);
