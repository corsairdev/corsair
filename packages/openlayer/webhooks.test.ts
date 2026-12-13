import { createHmac } from 'node:crypto';
import type { OpenlayerContext } from './index';
import { openlayer } from './index';
import { matchTenant, webhooks } from './webhooks';

const id = '12345678-1234-4123-8123-123456789012';
const secret = Buffer.alloc(32, 4);
const ctx = {
	key: 'whsec_' + secret.toString('base64'),
	keys: { get_webhook_id: async () => id },
} as unknown as OpenlayerContext;
const handle = webhooks.events.received.handler;
function request(type: string, data: unknown, offset = 0) {
	const payload = { type, data, timestamp: '2026-01-01T00:00:00Z' };
	const rawBody = JSON.stringify(payload, null, 2);
	const time = String(Math.floor(Date.now() / 1000) + offset);
	const signature = createHmac('sha256', secret)
		.update('msg_1.' + time + '.' + rawBody)
		.digest('base64');
	return {
		payload,
		rawBody,
		headers: {
			'webhook-id': 'msg_1',
			'webhook-timestamp': time,
			'webhook-signature': 'v1,old v1,' + signature,
		},
	};
}
const project = { id, name: 'private' };
it.each([
	'project.created',
	'project.updated',
	'project.deleted',
	'project.restored',
	'project.intake.updated',
	'project.risk.assessed',
	'project.risk_exception.updated',
	'project.lifecycle.changed',
	'project.lifecycle.approved',
])('authenticates %s and strips content', async (type) => {
	const req = request(type, { project });
	expect(
		matchTenant({ headers: req.headers, body: req.payload }),
	).toMatchObject({ externalId: id });
	const result = await handle(ctx, req);
	expect(result.success).toBe(true);
	expect(JSON.stringify(result)).not.toContain('private');
});
it('binds suite results to the stored project', async () => {
	const tests = {
		projectId: id,
		projectVersionId: id,
		inferencePipelineId: null,
		total: 1,
		passing: 0,
		failing: 1,
		running: 0,
		skipped: 0,
	};
	const req = request('tests.result.updated', { tests });
	expect((await handle(ctx, req)).data).toMatchObject({ data: { tests } });
	expect(
		(
			await handle(
				{
					...ctx,
					keys: { get_webhook_id: async () => 'other' },
				} as unknown as OpenlayerContext,
				req,
			)
		).success,
	).toBe(false);
});
it('rejects tampering, bad secrets, stale signatures and duplicate headers', async () => {
	const req = request('project.created', { project });
	for (const bad of [
		request('project.created', {}),
		request('project.created', { project }, -400),
		request('project.created', { project }, 400),
		{ ...req, rawBody: undefined },
		{ ...req, rawBody: req.rawBody + ' ' },
		{ ...req, headers: { ...req.headers, 'webhook-id': 'altered' } },
		{ ...req, headers: { ...req.headers, 'Webhook-Id': 'duplicate' } },
	])
		expect((await handle(ctx, bad)).success).toBe(false);
	expect((await handle({ ...ctx, key: 'whsec_invalid' }, req)).success).toBe(
		false,
	);
});

it('prevents option fallback when only the webhook secret is stored', async () => {
	const build = openlayer({ key: 'option' }).keyBuilder!;
	const scope = {
		tenantId: 'default',
		hasExplicitAccount: false,
		keys: { get_webhook_secret: async () => 'only-secret' },
	} as unknown as Parameters<typeof build>[0];
	await expect(build(scope, 'endpoint')).rejects.toThrow();
	await expect(build(scope, 'webhook')).resolves.toBe('only-secret');
});

it('accepts authenticated Hub payloads without a secret and still checks routing and shape', async () => {
	const { payload } = request('project.created', { project });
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
	} as unknown as OpenlayerContext;
	expect(await handle(wrong, delivery)).toMatchObject({
		success: false,
		statusCode: 401,
	});
});
it('uses only the signed bytes for direct delivery and ignores untrusted verification claims', async () => {
	const req = request('project.created', { project });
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
