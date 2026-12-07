import { createHmac } from 'node:crypto';
import type { ZohoCreatorContext } from './index';
import { zohocreator } from './index';
import { recordChanged } from './webhooks';

const payload = {
	event: 'record.changed',
	action: 'created',
	appLinkName: 'Inventory',
	formLinkName: 'Items',
	recordId: '12345',
} as const;
const key = 'fixture-webhook-secret';
const ctx = { key } as ZohoCreatorContext;
const rawBody = JSON.stringify(payload);
const signature = createHmac('sha256', key).update(rawBody).digest('hex');
const headers = { 'x-corsair-zoho-creator-signature': signature };

it('accepts the signed Deluge workflow payload', async () => {
	expect(zohocreator().pluginWebhookMatcher?.({ headers, body: payload })).toBe(
		true,
	);
	await expect(
		recordChanged.handler(ctx, { payload, rawBody, headers }),
	).resolves.toEqual({
		success: true,
		data: payload,
	});
});

it.each(['0'.repeat(64), 'invalid'])(
	'rejects an invalid workflow signature (%s)',
	async (badSignature) => {
		await expect(
			recordChanged.handler(ctx, {
				payload,
				rawBody,
				headers: { 'x-corsair-zoho-creator-signature': badSignature },
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	},
);

it('rejects a signed payload with a missing record ID', async () => {
	const invalid = { ...payload, recordId: '' };
	const body = JSON.stringify(invalid);
	const signed = createHmac('sha256', key).update(body).digest('hex');
	await expect(
		recordChanged.handler(ctx, {
			payload: invalid,
			rawBody: body,
			headers: { 'x-corsair-zoho-creator-signature': signed },
		}),
	).resolves.toMatchObject({ success: false, statusCode: 400 });
});
