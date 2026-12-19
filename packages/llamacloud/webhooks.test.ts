import { createHmac, randomBytes } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair, getWebhookSubscription } from 'corsair/core';
import { llamacloud } from './index';
import { webhookSchemas } from './webhooks';

const secret = randomBytes(32).toString('hex');
const plugin = llamacloud({ webhookSecret: secret, key: 'fixture-key' });
const webhookContract = plugin.webhookContract!;
const sdk = createCorsair({ plugins: [plugin] });
const resource = 'a9a57884-921e-4ec2-b555-f4e5a97ec02a';
function delivery(event_type: string) {
	const rawBody = JSON.stringify({
		event_id: '149744dd-9002-4411-a6c7-9635da372caa',
		event_type,
		timestamp: 1753985275.1154444,
		data: { id: resource, job_id: resource, document: 'private' },
	});
	const value = createHmac('sha256', secret).update(rawBody).digest('hex');
	return {
		rawBody,
		query: {},
		headers: { 'LC-Signature': 'sha256=' + value },
		url: 'https://example.org/events',
	};
}
it.each([
	['extract.pending', 'extract.pending'],
	['extract.running', 'extract.running'],
	['extract.success', 'extract.success'],
	['extract.error', 'extract.error'],
	['extract.partial_success', 'extract.partialSuccess'],
	['extract.cancelled', 'extract.cancelled'],
	['parse.pending', 'parse.pending'],
	['parse.running', 'parse.running'],
	['parse.success', 'parse.success'],
	['parse.error', 'parse.error'],
	['parse.partial_success', 'parse.partialSuccess'],
	['parse.cancelled', 'parse.cancelled'],
	['classify.pending', 'classify.pending'],
	['classify.running', 'classify.running'],
	['classify.success', 'classify.success'],
	['classify.partial_success', 'classify.partialSuccess'],
	['classify.error', 'classify.error'],
	['classify.cancelled', 'classify.cancelled'],
	['split.pending', 'split.pending'],
	['split.processing', 'split.processing'],
	['split.success', 'split.success'],
	['split.error', 'split.error'],
	['split.cancelled', 'split.cancelled'],
	['verify.pending', 'verify.pending'],
	['verify.running', 'verify.running'],
	['verify.success', 'verify.success'],
	['verify.error', 'verify.error'],
	['verify.cancelled', 'verify.cancelled'],
	['batch.pending', 'batch.pending'],
	['batch.running', 'batch.running'],
	['batch.success', 'batch.success'],
	['batch.error', 'batch.error'],
])('routes a signed %s event', async (event, path) => {
	const request = delivery(event!);
	expect(await webhookContract.verify(request, secret)).toBe(true);
	expect(webhookContract.eventName(request)).toBe(path);
	expect(
		plugin.pluginWebhookMatcher!({
			headers: request.headers,
			body: JSON.parse(request.rawBody),
		}),
	).toBe(true);
	const result = await processWebhook(
		sdk,
		request.headers,
		request.rawBody,
		undefined,
		{ plugin: 'llamacloud' },
	);
	expect(result).toMatchObject({
		plugin: 'llamacloud',
		action: path,
		response: { success: true },
	});
	expect(JSON.stringify(result.response)).not.toContain('private');
	expect(webhookSchemas[path!]).toBeDefined();
});
it('rejects altered bodies and duplicate, missing or forged signatures', async () => {
	const request = delivery('parse.success');
	expect(
		await webhookContract.verify(
			{ ...request, rawBody: request.rawBody + ' ' },
			secret,
		),
	).toBe(false);
	expect(
		await webhookContract.verify(
			{
				...request,
				headers: {
					...request.headers,
					'lc-signature': request.headers['LC-Signature'],
				},
			},
			secret,
		),
	).toBe(false);
	expect(
		await webhookContract.verify({ ...request, headers: {} }, secret),
	).toBe(false);
	expect(await webhookContract.verify(request, 'wrong')).toBe(false);
	expect(webhookContract.eventName(delivery('unknown'))).toBeNull();
	expect(
		await processWebhook(
			sdk,
			request.headers,
			request.rawBody + ' ',
			undefined,
			{ plugin: 'llamacloud' },
		),
	).toMatchObject({ response: { success: false, statusCode: 401 } });
});
const subscriptions = getWebhookSubscription(sdk.llamacloud)!;
const config = {
	id: 'whc-123',
	tenant_id: resource,
	tenant_type: 'project_default',
	has_secret: true,
};
const request = { resource, secret, target: 'https://example.org/events' };
afterEach(() => jest.restoreAllMocks());
it('creates, updates and removes only the selected project subscription', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(config, { status: 201 }))
		.mockResolvedValueOnce(Response.json(config))
		.mockResolvedValueOnce(new Response(null, { status: 204 }))
		.mockResolvedValueOnce(new Response(null, { status: 404 }));
	const current = { vendorId: config.id };
	await expect(subscriptions.subscribe!(request)).resolves.toEqual(current);
	await expect(
		subscriptions.subscribe!({ ...request, current }),
	).resolves.toEqual(current);
	await subscriptions.unsubscribe!({ ...current, resource });
	await subscriptions.unsubscribe!({ ...current, resource });
	expect(mock.mock.calls.map((x) => x[1]?.method)).toEqual([
		'POST',
		'PUT',
		'DELETE',
		'DELETE',
	]);
	for (const [i, [url, init]] of mock.mock.calls.entries()) {
		expect(String(url)).toBe(
			'https://api.cloud.llamaindex.ai/api/v1/beta/webhook-configs' +
				(i ? '/whc-123' : '') +
				'?project_id=' +
				resource +
				'&tenant_type=project_default',
		);
		expect(init?.redirect).toBe('manual');
		if (i < 2) {
			const body = JSON.parse(String(init?.body));
			expect(body.webhook_signing_secret === secret).toBe(true);
			expect(body.webhook_events).toHaveLength(32);
			expect(body.webhook_output_format).toBe('json');
		}
	}
});
it('refuses unsigned responses and unsafe subscription targets', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ ...config, has_secret: false }));
	await expect(
		subscriptions.subscribe!({ ...request, target: 'http://localhost' }),
	).rejects.toThrow();
	await expect(
		subscriptions.subscribe!({ ...request, resource: '..' }),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
	await expect(subscriptions.subscribe!(request)).rejects.toThrow(
		'did not confirm',
	);
});
