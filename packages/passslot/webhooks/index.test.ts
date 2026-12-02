import { createHmac } from 'node:crypto';
import type { PassslotContext } from '../context';
import { passslotWebhooks } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

const ctx = { key: 'test-secret' } as PassslotContext;

function delivery<const E extends string>(
	type: E,
	data: Record<string, unknown> = {},
) {
	const payload = { type, data };
	const rawBody = JSON.stringify(payload);
	const mac = createHmac('sha1', ctx.key ?? '')
		.update(rawBody)
		.digest('hex');
	return {
		payload,
		rawBody,
		headers: { 'x-passslot-signature': `sha1=${mac}` },
	};
}

it('accepts a signed event without echoing the pass data', async () => {
	const request = delivery('pass.created', { serialNumber: 'test-pass' });
	expect(
		passslotWebhooks.pass.created.match({
			body: request.rawBody,
			headers: request.headers,
		}),
	).toBe(true);
	await expect(
		passslotWebhooks.pass.created.handler(ctx, request),
	).resolves.toEqual({ success: true, data: { received: true } });
});

it('rejects a tampered body and a missing signing secret', async () => {
	const request = delivery('pass.created');
	await expect(
		passslotWebhooks.pass.created.handler(ctx, {
			...request,
			rawBody: request.rawBody + ' ',
		}),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
	await expect(
		passslotWebhooks.pass.created.handler({ ...ctx, key: '' }, request),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});

it('returns the signed registration challenge token to the HTTP adapter', async () => {
	const request = delivery('webhook.verify', { token: 'test-challenge' });
	await expect(
		passslotWebhooks.webhook.verify.handler(ctx, request),
	).resolves.toEqual({
		success: true,
		returnToSender: { validationToken: 'test-challenge' },
	});
});

it('accepts a delivery authenticated upstream by Hub', async () => {
	await expect(
		passslotWebhooks.pass.created.handler(
			{ ...ctx, key: '' },
			{
				payload: { type: 'pass.created' },
				headers: {},
				hubVerified: true,
			},
		),
	).resolves.toEqual({ success: true, data: { received: true } });
});
