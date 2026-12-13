import { createHmac } from 'node:crypto';
import type { StatusPalContext } from './index';
import { statuspal } from './index';
import { matchTenant, webhooks } from './webhooks';

const key = 'test-only';
const ctx = {
	key,
	keys: { get_webhook_id: async () => 'demo' },
} as unknown as StatusPalContext;
const notice = { id: 'item', type: 'incident', status: 'investigating' };
const handle = webhooks.events.received.handler;
function request(event: string, data: unknown, seconds = 0) {
	const payload = {
		event,
		data,
		status_page: { subdomain: 'demo' },
		occurred_at: '2026-01-01T00:00:00Z',
		other: 'discard',
	};
	const rawBody = JSON.stringify(payload, null, 2);
	const time = Math.floor(Date.now() / 1000) + seconds;
	const signature = createHmac('sha256', key)
		.update(time + '.' + rawBody)
		.digest('hex');
	return {
		payload,
		rawBody,
		headers: { 'X-StatusPal-Signature': 't=' + time + ',v1=' + signature },
	};
}
it.each([
	request('notice.created', { notice }),
	request('notice.updated', { notice }),
	request('notice.update_posted', {
		notice,
		update: { id: 'update', status: 'resolved' },
		service_statuses: [],
	}),
	request('service.status_changed', {
		service: { slug: 'api' },
		container: null,
		old_status: 'ok',
		new_status: 'minor',
	}),
])('checks the raw body of $payload.event', async (req) => {
	expect(
		matchTenant({ body: req.payload, headers: req.headers }),
	).toMatchObject({ externalId: 'demo' });
	const result = await handle(ctx, req);
	expect(result.success).toBe(true);
	expect(result.data).not.toHaveProperty('other');
	expect((await handle({ ...ctx, key: 'wrong' }, req)).success).toBe(false);
	expect(
		(
			await handle(
				{
					...ctx,
					keys: { get_webhook_id: async () => 'other' },
				} as unknown as StatusPalContext,
				req,
			)
		).success,
	).toBe(false);
});
it('rejects replay outside the window, duplicates, tampering and malformed events', async () => {
	const req = request('notice.created', { notice });
	for (const bad of [
		request('notice.created', {}),
		request('notice.created', { notice }, -600),
		request('notice.created', { notice }, 600),
		{ ...req, rawBody: undefined },
		{ ...req, rawBody: req.rawBody + ' ' },
		{
			...req,
			headers: { ...req.headers, 'x-statuspal-signature': 'duplicate' },
		},
	])
		expect((await handle(ctx, bad)).success).toBe(false);
});

it('prevents option fallback when only the webhook secret is stored', async () => {
	const build = statuspal({ key: 'option' }).keyBuilder!;
	const scope = {
		tenantId: 'default',
		hasExplicitAccount: false,
		keys: { get_webhook_secret: async () => 'only-secret' },
	} as unknown as Parameters<typeof build>[0];
	await expect(build(scope, 'endpoint')).rejects.toThrow();
	await expect(build(scope, 'webhook')).resolves.toBe('only-secret');
});

it('accepts authenticated Hub payloads without a secret and still checks routing and shape', async () => {
	const { payload } = request('notice.created', { notice });
	const delivery = { headers: {}, payload, hubVerified: true };
	const local = { ...ctx, key: '' };
	expect(await handle(local, delivery)).toMatchObject({
		success: true,
		statusCode: 200,
	});
	expect(await handle(local, { ...delivery, payload: {} })).toMatchObject({
		success: false,
		statusCode: 400,
	});
	const wrong = {
		...local,
		keys: { get_webhook_id: async () => 'other' },
	} as unknown as StatusPalContext;
	expect(await handle(wrong, delivery)).toMatchObject({
		success: false,
		statusCode: 401,
	});
});
it('uses only the signed bytes for direct delivery and ignores untrusted verification claims', async () => {
	const req = request('notice.created', { notice });
	expect(await handle(ctx, { ...req, payload: {} })).toMatchObject({
		success: true,
	});
	const claimed = {
		headers: { hubVerified: 'true' },
		payload: { ...req.payload, hubVerified: true },
	};
	expect(await handle(ctx, claimed)).toMatchObject({
		success: false,
		statusCode: 401,
	});
	expect(
		await handle(ctx, { ...claimed, hubVerified: false, rawBody: req.rawBody }),
	).toMatchObject({ success: false, statusCode: 401 });
});
