import { createHmac, randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { rapid7 } from './index';
import { webhookContract } from './webhooks';

const webhookSecret = randomBytes(32).toString('hex');
const plugin = rapid7({ webhookSecret });
const { exporter, investigations } = createCorsair({ plugins: [plugin] }).rapid7
	.webhooks;
const timestamp = '2017-11-14T23:09:10.930Z';
const investigationRrn =
	'rrn:investigation:us:3dcb26b5-b70f-4943-bb3c-0681fb2aef15:investigation:DXSGZF59OXJU';
function delivery(event: string, body: object) {
	const rawBody = JSON.stringify({ timestamp, ...body }, null, 2);
	const signature = createHmac('sha256', webhookSecret)
		.update(rawBody)
		.digest('base64');
	return {
		headers: { 'X-Rapid7-Event': event, 'X-Rapid7-Signature': signature },
		rawBody,
		payload: {},
		url: '',
		query: {},
	};
}
it('verifies an exporter test and drops the webhook name', async () => {
	const webhook_id = '204711ea-e38c-4ab5-937b-f6c021fb7750';
	const r = delivery('test', { webhook_id, webhook_name: 'private' });
	expect(plugin.pluginWebhookMatcher?.({ ...r, body: r.rawBody })).toBe(true);
	expect(webhookContract.verify(r, webhookSecret)).toBe(true);
	expect(webhookContract.eventName(r)).toBe('exporter.test');
	await expect(exporter.test.handler(r)).resolves.toEqual({
		success: true,
		statusCode: 200,
		data: { timestamp, webhook_id },
	});
});
it('reads investigation metadata from the signed bytes only', async () => {
	const r = delivery('idr_investigation_created', {
		investigationRrn,
		title: 'private',
		actors: { users: [] },
	});
	expect(webhookContract.eventName(r)).toBe('investigations.created');
	await expect(investigations.created.handler(r)).resolves.toEqual({
		success: true,
		statusCode: 200,
		data: { timestamp, investigationRrn },
	});
});
it('rejects swapped event headers, altered bytes and missing signatures', async () => {
	const r = delivery('idr_investigation_created', { investigationRrn });
	expect(webhookContract.verify(r, 'wrong')).toBe(false);
	await expect(
		exporter.test.handler({
			...r,
			headers: { ...r.headers, 'X-Rapid7-Event': 'test' },
		}),
	).resolves.toMatchObject({ statusCode: 400 });
	for (const change of [
		{ rawBody: undefined },
		{ rawBody: r.rawBody + ' ' },
		{ headers: {} },
		{ headers: { ...r.headers, 'X-Rapid7-Signature': 'bad' } },
	])
		await expect(
			investigations.created.handler({ ...r, ...change }),
		).resolves.toMatchObject({ statusCode: 401 });
});
it('prefers the stored signing secret and isolates explicitly selected accounts', async () => {
	const build = plugin.keyBuilder!;
	const context = (hasExplicitAccount: boolean, secret: string | null) =>
		({
			tenantId: 'default',
			hasExplicitAccount,
			keys: { get_webhook_signature: async () => secret },
		}) as unknown as Parameters<typeof build>[0];
	await expect(build(context(false, 'stored'), 'webhook')).resolves.toBe(
		'stored',
	);
	await expect(build(context(true, null), 'webhook')).resolves.toBe('');
});
