import * as crypto from 'node:crypto';
import type { WebhookRequest } from 'corsair/core';
import { verifyTwitterWebhookSignature } from './webhooks/types';

function signTwitterBody(rawBody: string, secret: string): string {
	return `sha256=${crypto.createHmac('sha256', secret).update(rawBody, 'utf8').digest('base64')}`;
}

describe('Twitter Webhooks Tests', () => {
	describe('Signature Verification', () => {
		it('verifies a valid sha256=<base64> HMAC-SHA256 signature', () => {
			const rawBody = '{"tweet_create_events":[{"id_str":"123"}]}';
			const secret = 'my-app-secret';
			const mockRequest: WebhookRequest<unknown> = {
				payload: {},
				rawBody,
				headers: {
					'x-twitter-webhooks-signature': signTwitterBody(rawBody, secret),
				},
			};

			const result = verifyTwitterWebhookSignature(mockRequest, secret);
			expect(result.valid).toBe(true);
		});

		it('accepts header values passed as an array', () => {
			const rawBody = '{"tweet_create_events":[]}';
			const secret = 'my-app-secret';
			const mockRequest: WebhookRequest<unknown> = {
				payload: {},
				rawBody,
				headers: {
					'x-twitter-webhooks-signature': [signTwitterBody(rawBody, secret)],
				},
			};

			const result = verifyTwitterWebhookSignature(mockRequest, secret);
			expect(result.valid).toBe(true);
		});

		it('rejects a tampered body or wrong secret', () => {
			const rawBody = '{"tweet_create_events":[{"id_str":"123"}]}';
			const mockRequest: WebhookRequest<unknown> = {
				payload: {},
				rawBody: '{"tweet_create_events":[{"id_str":"456"}]}',
				headers: {
					'x-twitter-webhooks-signature': signTwitterBody(
						rawBody,
						'my-app-secret',
					),
				},
			};

			expect(
				verifyTwitterWebhookSignature(mockRequest, 'my-app-secret'),
			).toEqual({
				valid: false,
				error: 'Invalid webhook signature',
			});
			expect(
				verifyTwitterWebhookSignature(
					{ ...mockRequest, rawBody },
					'wrong-secret',
				),
			).toEqual({
				valid: false,
				error: 'Invalid webhook signature',
			});
		});

		it('rejects a signature missing the sha256= prefix or hex-encoded', () => {
			const rawBody = 'mock-body-string';
			const secret = 'my-app-secret';
			const bareBase64 = crypto
				.createHmac('sha256', secret)
				.update(rawBody, 'utf8')
				.digest('base64');
			const hexSig = crypto
				.createHmac('sha256', secret)
				.update(rawBody, 'utf8')
				.digest('hex');

			expect(
				verifyTwitterWebhookSignature(
					{
						payload: {},
						rawBody,
						headers: { 'x-twitter-webhooks-signature': bareBase64 },
					},
					secret,
				).valid,
			).toBe(false);

			expect(
				verifyTwitterWebhookSignature(
					{
						payload: {},
						rawBody,
						headers: { 'x-twitter-webhooks-signature': hexSig },
					},
					secret,
				).valid,
			).toBe(false);
		});

		it('rejects when webhook secret is missing', () => {
			const mockRequest: WebhookRequest<unknown> = {
				payload: {},
				rawBody: 'mock-body-string',
				headers: {
					'x-twitter-webhooks-signature': signTwitterBody(
						'mock-body-string',
						'my-app-secret',
					),
				},
			};

			const result = verifyTwitterWebhookSignature(mockRequest, '');

			expect(result.valid).toBe(false);
			expect(result.error).toMatch('Missing webhook secret');
		});

		it('rejects when signature is missing with configured secret', () => {
			const mockRequest: WebhookRequest<unknown> = {
				payload: {},
				rawBody: 'mock-body-string',
				headers: {},
			};

			const result = verifyTwitterWebhookSignature(
				mockRequest,
				'my-app-secret',
			);

			expect(result.valid).toBe(false);
			expect(result.error).toMatch(
				'Missing x-twitter-webhooks-signature header',
			);
		});

		it('rejects when both signature and secret missing', () => {
			const mockRequest: WebhookRequest<unknown> = {
				payload: {},
				rawBody: 'mock-body-string',
				headers: {},
			};

			const result = verifyTwitterWebhookSignature(mockRequest, '');

			expect(result.valid).toBe(false);
			expect(result.error).toMatch(
				'Missing x-twitter-webhooks-signature header',
			);
		});
	});
});
