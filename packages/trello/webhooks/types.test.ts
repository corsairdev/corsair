import * as crypto from 'node:crypto';
import type { WebhookRequest } from 'corsair/core';
import { verifyTrelloWebhookSignature } from './types';

describe('verifyTrelloWebhookSignature', () => {
	const secret = 'my-trello-secret';

	const callbackURL = 'https://example.com/trello/webhook';
	const payload = {
		webhook: {
			callbackURL,
		},
	};

	const rawBody = JSON.stringify(payload);
	const sign = (key: string, content: string = rawBody + callbackURL): string =>
		crypto.createHmac('sha1', key).update(content).digest('base64');

	// WebhookRequest payload is unknown because verification only reads
	// webhook.callbackURL off the untyped Trello body
	const requestWith = (
		headers: Record<string, string | string[] | undefined>,
		overrides: Partial<WebhookRequest<unknown>> = {},
	): WebhookRequest<unknown> => ({
		payload,
		headers,
		rawBody,
		...overrides,
	});

	it('should fail closed when secret is missing', () => {
		const result = verifyTrelloWebhookSignature(
			requestWith({ 'x-trello-webhook': sign(secret) }),
			'',
		);
		expect(result).toEqual({
			valid: false,
			error: 'Missing webhook secret',
		});
	});

	it('should return invalid if the signature header is missing', () => {
		const result = verifyTrelloWebhookSignature(requestWith({}), secret);
		expect(result).toEqual({
			valid: false,
			error: 'Missing x-trello-webhook header',
		});
	});

	it('should return invalid if raw body is missing', () => {
		const result = verifyTrelloWebhookSignature(
			requestWith({ 'x-trello-webhook': sign(secret) }, { rawBody: '' }),
			secret,
		);
		expect(result).toEqual({
			valid: false,
			error: 'Missing raw body for signature verification',
		});
	});

	it('should return invalid if the signature does not match', () => {
		const result = verifyTrelloWebhookSignature(
			requestWith({ 'x-trello-webhook': sign('a-different-secret') }),
			secret,
		);
		expect(result).toEqual({
			valid: false,
			error: 'Invalid signature',
		});
	});

	it('should return invalid if the signature length does not match', () => {
		const result = verifyTrelloWebhookSignature(
			requestWith({ 'x-trello-webhook': 'wrong-signature' }),
			secret,
		);
		expect(result).toEqual({
			valid: false,
			error: 'Invalid signature',
		});
	});

	it('should return valid for a correct HMAC-SHA1 signature over rawBody + callbackURL', () => {
		const result = verifyTrelloWebhookSignature(
			requestWith({ 'x-trello-webhook': sign(secret) }),
			secret,
		);
		expect(result).toEqual({ valid: true });
	});

	it('should use the first value of a repeated signature header', () => {
		const result = verifyTrelloWebhookSignature(
			requestWith({ 'x-trello-webhook': [sign(secret), 'ignored'] }),
			secret,
		);
		expect(result).toEqual({ valid: true });
	});

	it('rejects a body-only signature when the callback URL is missing', () => {
		const request = requestWith(
			{ 'x-trello-webhook': sign(secret, '{}') },
			{ payload: {}, rawBody: '{}' },
		);
		expect(verifyTrelloWebhookSignature(request, secret).valid).toBe(false);
	});

	it('checks the configured URL even when the delivery claims another one', () => {
		const request = requestWith({ 'x-trello-webhook': sign(secret) });
		expect(
			verifyTrelloWebhookSignature(request, secret, 'https://example.com/other')
				.valid,
		).toBe(false);
	});

	it('only trusts the verified Hub flag without a secret', () => {
		expect(
			verifyTrelloWebhookSignature(
				requestWith({}, { hubVerified: true }),
				undefined,
			),
		).toEqual({ valid: true });
		expect(
			verifyTrelloWebhookSignature(
				requestWith({ 'x-corsair-signature': 'untrusted' }),
				undefined,
			).valid,
		).toBe(false);
	});
});
