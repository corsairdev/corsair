import { createHmac, randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { appcues } from './index';
import { webhookContract as contract, webhookSchemas } from './webhooks';

const secret = randomBytes(24).toString('hex');
it('checks the documented signature before running hooks', async () => {
	const after = jest.fn();
	const app = createCorsair({
		plugins: [
			appcues({
				webhookSecret: secret,
				webhookHooks: { flows: { started: { after } } },
			}),
		],
	});

	// https://docs.appcues.com/webhooks-management, "Webhook security": base64 of the HMAC of timestamp:body
	const rawBody = JSON.stringify({
		account_id: '94742',
		attributes: {
			feedback: 'private@example.org',
			flowId: 'c32fb928',
			flowName: 'NPS Survey',
		},
		context: { url: 'https://example.org' },
		group_id: null,
		id: '7ed17098',
		ingested_at: 1684439316408,
		name: 'appcues:flow_started',
		source: null,
		timestamp: 1684439316293,
		user_id: 'anon:a24a',
	});
	const at = String(Date.now());
	const headers = {
		'X-Apc-Signature': createHmac('sha256', secret)
			.update(at + ':' + rawBody)
			.digest('base64'),
		'X-Apc-Timestamp': at,
	};
	const expected = {
		eventId: '7ed17098',
		occurredAt: 1684439316293,
		userId: 'anon:a24a',
		flowId: 'c32fb928',
	};

	const req = { headers, rawBody, query: {}, url: 'https://example.org/hook' };
	expect(await contract.verify(req, secret)).toBe(true);
	expect(await contract.verify(req, 'wrong')).toBe(false);
	expect(contract.eventName(req)).toBe('flows.started');
	const result = await processWebhook(app, headers, rawBody);
	expect(result.response).toMatchObject({ success: true });
	expect(after).toHaveBeenCalledTimes(1);
	expect(after.mock.calls[0]![1]).toMatchObject({ data: expected });
	expect(JSON.stringify(after.mock.calls[0]![1].data)).not.toContain(
		'private@example.org',
	);
});

it('refuses an old, altered or unsigned delivery', async () => {
	const rawBody = JSON.stringify({
		id: 'e1',
		account_id: '1',
		name: 'appcues:flow_started',
	});
	const signed = (at: number) => ({
		'x-apc-timestamp': String(at),
		'x-apc-signature': createHmac('sha256', secret)
			.update(at + ':' + rawBody)
			.digest('base64'),
	});
	const req = {
		headers: signed(Date.now()),
		rawBody,
		query: {},
		url: 'https://example.org',
	};
	expect(await contract.verify(req, secret)).toBe(true);
	expect(
		await contract.verify(
			{ ...req, rawBody: rawBody.replace('e1', 'e2') },
			secret,
		),
	).toBe(false);
	expect(
		await contract.verify(
			{ ...req, headers: signed(Date.now() - 300_001) },
			secret,
		),
	).toBe(false);
	expect(
		await contract.verify(
			{ ...req, headers: { 'x-apc-timestamp': String(Date.now()) } },
			secret,
		),
	).toBe(false);
});

it('publishes the record a before hook receives, for every event', async () => {
	const bodies = JSON.parse(
		readFileSync(join(__dirname, 'webhook-examples.json'), 'utf8'),
	) as { name: string }[];
	const seen = new Set<string>();
	for (const body of bodies) {
		const rawBody = JSON.stringify(body);
		const path = contract.eventName({
			headers: {},
			rawBody,
			query: {},
			url: 'https://example.org',
		})!;
		const [group, action] = path.split('.');
		const before = jest.fn(async (ctx, args) => ({ ctx, args }));
		const app = createCorsair({
			plugins: [
				appcues({
					webhookSecret: secret,
					webhookHooks: { [group!]: { [action!]: { before } } },
				}),
			],
		});
		const { response } = await processWebhook(
			app,
			((at: string) => ({
				'x-apc-timestamp': at,
				'x-apc-signature': createHmac('sha256', secret)
					.update(at + ':' + rawBody)
					.digest('base64'),
			}))(String(Date.now())),
			rawBody,
		);
		expect(response).toMatchObject({ success: true });
		const { payload } = before.mock.calls[0]![1];
		expect(webhookSchemas[path]!.payload.parse(payload)).toEqual(payload);
		seen.add(path);
	}
	expect([...seen].sort()).toEqual(Object.keys(webhookSchemas).sort());
});
