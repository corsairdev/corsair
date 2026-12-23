import { createHmac } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import type { MercuryContext } from '../index';
import { mercury } from '../index';
import { matchMercuryTenantWebhook, mercuryWebhooks } from './index';

it('verifies the signature, preserves the JSON Merge Patch, and rejects a stale delivery', async () => {
	const key = 'fixture-mercury-secret';
	const ctx = { key } as MercuryContext;
	const payload = {
		id: 'bfa85eaa-afab-11f0-8fea-17d650f2306e',
		resourceType: 'transaction',
		resourceId: '1d3042b6-af63-11f0-89d2-3503f2fcfef7',
		operationType: 'update',
		resourceVersion: 2,
		occurredAt: '2025-01-01T00:00:00.000000Z',
		changedPaths: ['status', 'postedAt'],
		mergePatch: {
			postedAt: '2025-01-01T00:00:00.000000+00:00',
			status: 'sent',
		},
		previousValues: { postedAt: null, status: 'pending' },
	};
	const { webhooks } = createCorsair({ plugins: [mercury()] }).mercury;
	const delivery = await webhooks.events.receive.handler({
		hubVerified: true,
		headers: {},
		payload,
	});
	expect(delivery).toMatchObject({ success: true, data: payload });
	expect(delivery?.statusCode ?? 200).toBe(200);
	const rawBody = JSON.stringify(payload, null, 2);
	const timestamp = Math.floor(Date.now() / 1000);
	const header = (time: number) => ({
		'Mercury-Signature': `t=${time},v1=${createHmac('sha256', key).update(`${time}.${rawBody}`).digest('hex')}`,
	});
	const headers = header(timestamp);
	const query = { webhook_endpoint_id: 'b7845d2f-9177-42a5-8b6b-de1edcedad54' };
	expect(matchMercuryTenantWebhook({ headers, body: rawBody, query })).toEqual({
		linkType: 'webhook_endpoint_id',
		externalId: 'b7845d2f-9177-42a5-8b6b-de1edcedad54',
	});
	await expect(
		mercuryWebhooks.events.receive.handler(ctx, {
			headers,
			payload,
			rawBody,
			query,
		}),
	).resolves.toEqual({ success: true, data: payload });
	await expect(
		mercuryWebhooks.events.receive.handler(ctx, {
			headers,
			payload,
			rawBody: rawBody + ' ',
			query,
		}),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
	await expect(
		mercuryWebhooks.events.receive.handler(ctx, {
			headers: header(timestamp - 301),
			payload,
			rawBody,
			query,
		}),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});
