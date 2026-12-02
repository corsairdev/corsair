import { createHmac } from 'node:crypto';
import type { FormcarryContext } from '../context';
import { formcarryWebhooks } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

const ctx = { key: 'test-secret' } as FormcarryContext;
const payload = { email: 'test@example.com' };
const raw = JSON.stringify(payload);

function request(timestamp: number, rawBody = raw) {
	const mac = createHmac('sha256', ctx.key ?? '')
		.update(`${timestamp}.${raw}`)
		.digest('hex');
	return {
		headers: { 'x-formcarry-signature': `t=${timestamp},v1=${mac}` },
		payload,
		rawBody,
	};
}

it('accepts a signed, fresh delivery without echoing the submission', async () => {
	await expect(
		formcarryWebhooks.submission.created.handler(
			ctx,
			request(Math.floor(Date.now() / 1000)),
		),
	).resolves.toEqual({ success: true, data: { received: true } });
});

it.each([
	[-301, raw],
	[301, raw],
	[0, raw + ' '],
])('rejects stale, future and altered deliveries', async (offset, rawBody) => {
	const delivery = request(Math.floor(Date.now() / 1000) + offset, rawBody);
	await expect(
		formcarryWebhooks.submission.created.handler(ctx, delivery),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});

it('accepts a delivery authenticated upstream by Hub', async () => {
	await expect(
		formcarryWebhooks.submission.created.handler(
			{ ...ctx, key: '' },
			{
				payload: {},
				headers: {},
				hubVerified: true,
			},
		),
	).resolves.toEqual({ success: true, data: { received: true } });
});

it('accepts deliveries signed by any of several stored form secrets', async () => {
	const timestamp = Math.floor(Date.now() / 1000);
	const stored = { key: 'first-form-secret\nsecond-form-secret\n' };
	for (const secret of ['first-form-secret', 'second-form-secret']) {
		const mac = createHmac('sha256', secret)
			.update(`${timestamp}.${raw}`)
			.digest('hex');
		await expect(
			formcarryWebhooks.submission.created.handler(stored as FormcarryContext, {
				headers: { 'x-formcarry-signature': `t=${timestamp},v1=${mac}` },
				payload,
				rawBody: raw,
			}),
		).resolves.toEqual({ success: true, data: { received: true } });
	}
	const other = createHmac('sha256', 'other-secret')
		.update(`${timestamp}.${raw}`)
		.digest('hex');
	await expect(
		formcarryWebhooks.submission.created.handler(stored as FormcarryContext, {
			headers: { 'x-formcarry-signature': `t=${timestamp},v1=${other}` },
			payload,
			rawBody: raw,
		}),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});
