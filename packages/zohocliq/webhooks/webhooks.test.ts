import { generateKeyPairSync, sign } from 'node:crypto';
import type { ZohoCliqContext } from '../index';
import {
	matchZohoCliqTenantWebhook,
	verifyZohoCliqSignature,
	zohocliqWebhooks,
} from './index';

it('verifies a Cliq extension callback over its raw bytes and routes by extension ID', async () => {
	// Zoho's published callback shape, signed with a test key for the exact JSON bytes.
	const event = {
		name: 'urlinvokeextension',
		handler: { type: 'execution_handler' },
		response_url:
			'https://cliq.zoho.com/v2/extensions/2305843009213696807/responses/17202824105415695206907020',
		type: 'command',
		timestamp: 1569520690703,
		params: { environment: { data_center: 'US' }, arguments: '', mentions: [] },
	};
	const rawBody = JSON.stringify(event);
	const { publicKey, privateKey } = generateKeyPairSync('rsa', {
		modulusLength: 2048,
	});
	const key = publicKey
		.export({ format: 'der', type: 'spki' })
		.toString('base64');
	const headers = {
		'x-cliq-signature': sign(
			'sha256',
			Buffer.from(rawBody),
			privateKey,
		).toString('base64'),
	};
	const request = { headers, rawBody, payload: event };
	const ctx = { key } as ZohoCliqContext;
	expect(matchZohoCliqTenantWebhook({ headers, body: rawBody })).toEqual({
		linkType: 'extension_id',
		externalId: '2305843009213696807',
	});
	expect(verifyZohoCliqSignature(request, key)).toBe(true);
	expect(
		verifyZohoCliqSignature({ ...request, rawBody: `${rawBody} ` }, key),
	).toBe(false);
	await expect(
		zohocliqWebhooks.extensions.invoked.handler(ctx, request),
	).resolves.toEqual({ success: true, data: event });
	await expect(
		zohocliqWebhooks.extensions.invoked.handler({} as typeof ctx, {
			...request,
			headers: {},
			hubVerified: true,
		}),
	).resolves.toEqual({ success: true, data: event });
	await expect(
		zohocliqWebhooks.extensions.invoked.handler(
			{ ...ctx, key: 'incorrect-key' },
			request,
		),
	).resolves.toMatchObject({ statusCode: 401 });
});
