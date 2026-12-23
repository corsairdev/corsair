import { createHmac } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import type { PinataContext } from './index';
import { pinata } from './index';
import {
	matchPinataTenantWebhook,
	matchPinataWebhook,
	pinataWebhooksNested,
	verifyPinataSignature,
} from './webhooks';

const events = [
	['ipfs.private.file_added', pinataWebhooksNested.privateFiles.added],
	['ipfs.private.file_deleted', pinataWebhooksNested.privateFiles.deleted],
	['ipfs.private.file_updated', pinataWebhooksNested.privateFiles.updated],
	['ipfs.public.file_added', pinataWebhooksNested.publicFiles.added],
	['ipfs.public.file_deleted', pinataWebhooksNested.publicFiles.deleted],
	['ipfs.public.file_updated', pinataWebhooksNested.publicFiles.updated],
	['ipfs.public.car_import_failed', pinataWebhooksNested.carImports.failed],
	[
		'ipfs.public.car_import_succeeded',
		pinataWebhooksNested.carImports.succeeded,
	],
	['ipfs.public.pin_by_cid_added', pinataWebhooksNested.pins.added],
	['ipfs.public.pin_by_cid_failed', pinataWebhooksNested.pins.failed],
	['ipfs.public.pin_by_cid_succeeded', pinataWebhooksNested.pins.succeeded],
] as const;

const key = Buffer.from('pinata-svix-sample-test-key');
const secret = `whsec_${key.toString('base64')}`;
const ctx = { key: secret } as PinataContext;

it.each(events)(
	'routes and verifies the signed %s payload',
	async (name, event) => {
		const payload = {
			[name.includes('car_import') ? 'event' : 'event_type']: name,
			workspace_id: 'fixture-workspace',
			timestamp: '2024-08-28T14:49:31.246596Z',
			data: { id: 'documented-file-id', new_field: true },
		};
		const rawBody = JSON.stringify(payload);
		const timestamp = Math.floor(Date.now() / 1000);
		const signature = createHmac('sha256', key)
			.update(`msg_fixture.${timestamp}.${rawBody}`)
			.digest('base64');
		const headers = {
			'webhook-id': 'msg_fixture',
			'webhook-timestamp': String(timestamp),
			'webhook-signature': `v1,AAAA v1,${signature}`,
		};
		expect(matchPinataWebhook({ body: rawBody, headers })).toBe(true);
		expect(matchPinataTenantWebhook({ body: rawBody, headers })).toEqual({
			linkType: 'workspace_id',
			externalId: 'fixture-workspace',
		});
		// The library dispatch boundary validates and narrows the JSON before invocation.
		const request = { rawBody, payload, headers } as Parameters<
			typeof event.handler
		>[1];
		await expect(event.handler(ctx, request)).resolves.toEqual({
			success: true,
			data: payload,
		});
		await expect(
			event.handler(ctx, { ...request, rawBody: rawBody + ' ' }),
		).resolves.toMatchObject({
			success: false,
			statusCode: 401,
		});
		expect(
			verifyPinataSignature(request, secret, (timestamp + 301) * 1000),
		).toBe(false);
	},
);

it('requires a workspace link and a known event type', () => {
	const headers = {
		'webhook-id': 'message',
		'webhook-timestamp': '1',
		'webhook-signature': 'v1,AAAA',
	};
	expect(
		matchPinataTenantWebhook({
			headers,
			body: { event_type: 'ipfs.private.file_added' },
		}),
	).toBeNull();
	expect(
		matchPinataTenantWebhook({
			headers,
			body: { event_type: 'unknown', workspace_id: 'workspace' },
		}),
	).toBeNull();
});

it.each(events)(
	'accepts a Hub-verified %s without a signing secret',
	async (name, event) => {
		const payload = {
			[name.includes('car_import') ? 'event' : 'event_type']: name,
			workspace_id: 'c7cb0028-f390-4bf1-8d9c-935c2f470d19',
			timestamp: '2024-08-28T14:49:31.246596Z',
			data: {},
		};
		const request = {
			rawBody: JSON.stringify(payload),
			payload,
			headers: {},
			hubVerified: true,
		} as Parameters<typeof event.handler>[1];
		await expect(event.handler({} as PinataContext, request)).resolves.toEqual({
			success: true,
			data: payload,
		});
	},
);

it('acknowledges Hub-verified delivery through the bound webhook without credentials', async () => {
	const corsair = createCorsair({ plugins: [pinata()] });
	const payload = {
		event_type: 'ipfs.public.file_added' as const,
		workspace_id: 'c7cb0028-f390-4bf1-8d9c-935c2f470d19',
		timestamp: '2024-08-28T14:49:31.246596Z',
		data: {},
	};
	const result = await corsair.pinata.webhooks.publicFiles.added.handler({
		rawBody: JSON.stringify(payload),
		payload,
		headers: {},
		hubVerified: true,
	});
	expect(result).toMatchObject({ success: true, data: payload });
	expect(result?.statusCode ?? 200).toBe(200);
});
