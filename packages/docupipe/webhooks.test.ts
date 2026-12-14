import { createHmac } from 'node:crypto';
import type { RawWebhookRequest, WebhookRequest } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import { docupipe } from './index';
import {
	documentHandlers,
	matchDocuPipeWebhook,
	verifyDocuPipeSignature,
} from './webhooks';

// Svix's scheme, written out here from https://docs.svix.com/receiving/verifying-payloads/how-manual.
const KEY = Buffer.from('docupipe-test-signing-key-0123456789').toString(
	'base64',
);
const SECRET = `whsec_${KEY}`;

function signed<T>(
	payload: T,
	options: { secret?: string; timestamp?: number; id?: string } = {},
): WebhookRequest<T> & RawWebhookRequest {
	const rawBody = JSON.stringify(payload);
	const id = options.id ?? 'msg_2abc';
	const timestamp = String(options.timestamp ?? Math.floor(Date.now() / 1000));
	const key = Buffer.from((options.secret ?? SECRET).slice(6), 'base64');
	const signature = createHmac('sha256', key)
		.update(`${id}.${timestamp}.${rawBody}`)
		.digest('base64');
	return {
		headers: {
			'svix-id': id,
			'svix-timestamp': timestamp,
			'svix-signature': `v1,${signature}`,
			'content-type': 'application/json',
		},
		body: payload,
		rawBody,
		payload,
	};
}

const payload = {
	documentId: 'doc',
	jobId: 'job',
	eventType: 'document.processed.success',
};
const ctx = { key: SECRET };
const { processed, failed } = documentHandlers;
it('routes signed success and error notifications', async () => {
	const event = signed(payload);
	expect(matchDocuPipeWebhook(event)).toBe(true);
	expect(processed.match(event)).toBe(true);
	expect(failed.match(event)).toBe(false);
	expect(await processed.handler(ctx, event)).toEqual({
		success: true,
		data: payload,
	});
	const error = {
		...payload,
		eventType: 'document.processed.error',
		errorMessage: 'Unreadable',
	};
	expect(await failed.handler(ctx, signed(error))).toEqual({
		success: true,
		data: error,
	});
});
it('trusts only the verified bytes', async () => {
	const request = {
		...signed(payload),
		body: { ...payload, documentId: 'changed' },
		payload: { ...payload, documentId: 'changed' },
	};
	expect((await processed.handler(ctx, request)).data).toEqual(payload);
	expect((await failed.handler(ctx, request)).success).toBe(false);
});
it('rejects tampering, expired deliveries, malformed events, and wrong secrets', async () => {
	const event = signed(payload);
	expect(verifyDocuPipeSignature(event, 'whsec_YWJj')).toBe(false);
	for (const req of [
		signed(payload, { timestamp: 1 }),
		signed({ ...payload, jobId: '' }),
		{ ...event, rawBody: event.rawBody + ' ' },
		{ ...event, rawBody: undefined },
		{ ...event, headers: {} },
	]) {
		expect((await processed.handler(ctx, req)).success).toBe(false);
	}
	expect(matchDocuPipeWebhook(signed({ eventType: 'constructor' }))).toBe(
		false,
	);
});
it('never substitutes the API key for the account webhook secret', async () => {
	const build = docupipe({ authType: 'api_key', key: 'configured' })
		.keyBuilder!;
	const context = (v: string): Parameters<typeof build>[0] => ({
		authType: 'api_key',
		options: { authType: 'api_key', key: 'configured' },
		keys: {
			get_dek: jest.fn(),
			issue_new_dek: jest.fn(),
			get_api_key: async () => 'configured',
			set_api_key: jest.fn(),
			get_webhook_signature: async () => v,
			set_webhook_signature: jest.fn(),
		},
		tenantId: 'default',
		hasExplicitAccount: false,
	});
	await expect(build(context(''), 'webhook')).rejects.toThrow();
	await expect(build(context(SECRET), 'webhook')).resolves.toBe(SECRET);
});

it('accepts signed failure payloads without a diagnostic or with null', async () => {
	const event = { ...payload, eventType: 'document.processed.error' };
	for (const body of [event, { ...event, errorMessage: null }]) {
		expect(await failed.handler(ctx, signed(body))).toEqual({
			success: true,
			data: body,
		});
	}
});
it('accepts authenticated Hub deliveries only with a valid document payload', async () => {
	const headers = {};
	const trusted = { headers, payload, hubVerified: true };
	expect(await processed.handler({ key: '' }, trusted)).toEqual({
		success: true,
		data: payload,
	});
	expect(
		(await processed.handler({ key: '' }, { ...trusted, payload: {} })).success,
	).toBe(false);
	expect(
		(
			await processed.handler(ctx, {
				headers,
				payload: { ...payload, hubVerified: true },
			})
		).success,
	).toBe(false);
});

it('exposes both handlers through the bound client', () => {
	const client = createCorsair({ plugins: [docupipe()] });
	expect(client.docupipe.webhooks.documents.processed.handler).toBeInstanceOf(
		Function,
	);
	expect(client.docupipe.webhooks.documents.failed.handler).toBeInstanceOf(
		Function,
	);
});
