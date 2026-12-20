import { createHmac } from 'node:crypto';
import type { CorsairWebhook } from 'corsair/core';
import { ExtApiV2DataType, WebhookOperation } from './endpoints/models';
import type { OuraContext } from './index';
import { oura } from './index';
import type { OuraWebhookPayload } from './webhooks/types';
import { names } from './webhooks/types';

const plugin = oura({ webhookVerificationToken: 'verification-value' });
const contract = plugin.webhookContract!;
const secret = 'fixture-secret';
function signed(data_type = 'daily_sleep', event_type = 'update') {
	const rawBody = JSON.stringify({
		data_type,
		event_type,
		object_id: 'abc',
		user_id: 'user',
		event_time: '2026-01-01T00:00:00Z',
	});
	const timestamp = '1770000000';
	const signature = createHmac('sha256', secret)
		.update(timestamp + rawBody)
		.digest('hex')
		.toUpperCase();
	return {
		headers: { 'x-oura-timestamp': timestamp, 'x-oura-signature': signature },
		rawBody,
		query: {},
		url: 'https://example.com/oura',
	};
}
it('accepts a signed event and rejects changes to the raw body, timestamp, or secret', () => {
	const req = signed();
	expect(contract.eventName(req)).toBe('summary.dailySleep');
	expect(contract.verify(req, secret)).toBe(true);
	expect(contract.verify({ ...req, rawBody: req.rawBody + ' ' }, secret)).toBe(
		false,
	);
	expect(
		contract.verify(
			{ ...req, headers: { ...req.headers, 'x-oura-timestamp': '1770000001' } },
			secret,
		),
	).toBe(false);
	expect(contract.verify(req, 'different')).toBe(false);
	expect(contract.verify({ ...req, headers: {} }, secret)).toBe(false);
	expect(contract.eventName(signed('unexpected'))).toBeNull();
	expect(contract.eventName({ ...req, rawBody: '{' })).toBeNull();
});
it('answers only challenges with the configured verification token', () => {
	const req = signed();
	expect(contract.handshake!(req, secret)).toBeNull();
	const ask = (verification_token: string) =>
		contract.handshake!(
			{ ...req, query: { challenge: 'challenge', verification_token } },
			secret,
		);
	expect(ask(secret)?.status).toBe(401);
	expect(ask('verification-value')).toEqual({
		status: 200,
		body: { challenge: 'challenge' },
	});
});
it.each(ExtApiV2DataType.options)(
	'routes every documented operation on %s',
	async (type) => {
		for (const event of WebhookOperation.options) {
			const req = signed(type, event);
			const name = names[type];
			expect(contract.eventName(req)).toBe('summary.' + name);
			const handler: CorsairWebhook<
				OuraContext,
				OuraWebhookPayload,
				OuraWebhookPayload
			> = plugin.webhooks!.summary[name];
			expect(handler.match({ headers: req.headers, body: req.rawBody })).toBe(
				true,
			);
			const payload = JSON.parse(req.rawBody);
			const result = await handler.handler({ key: secret } as OuraContext, {
				...req,
				payload,
			});
			expect(result).toMatchObject({ success: true, data: payload });
		}
	},
);
