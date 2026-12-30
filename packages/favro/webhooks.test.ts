import { createHmac } from 'node:crypto';
import type { FavroContext } from './index';
import { favroWebhooks, matchFavroTenant, matchFavroWebhook } from './webhooks';

const callbackUrl = 'https://example.com/incoming/favro';
const webhookSecret = 'secret with spaces';
const organizationId = 'org-test';
const payloadId = 'ZnvqwjdLh1wmbnEj6vOfHhv8ARY=';
const signature = createHmac('sha1', webhookSecret)
	.update(payloadId + callbackUrl, 'utf8')
	.digest('base64');
const headers = { 'X-Favro-Webhook': signature };
const ctx = {
	key: webhookSecret,
	tenantId: 'default',
	hasExplicitAccount: false,
	options: { callbackUrl, organizationId },
} as unknown as FavroContext;
const event = {
	payloadId,
	action: 'created',
	card: { cardId: 'card-test', organizationId, description: 'Discard this' },
};

describe('Favro signed callbacks', () => {
	it('identifies a card event and lets the sender know it was handled', async () => {
		expect(matchFavroWebhook({ headers, body: event })).toBe(true);
		expect(matchFavroTenant({ headers, body: event })).toEqual({
			linkType: 'organization_id',
			externalId: organizationId,
		});
		await expect(
			favroWebhooks.cards.created.handler(ctx, { headers, payload: event }),
		).resolves.toEqual({
			success: true,
			statusCode: 200,
			data: {
				payloadId,
				action: 'created',
				card: { cardId: 'card-test', organizationId },
			},
		});
	});
	it('distinguishes a comment from a card with the same action', async () => {
		const comment = {
			...event,
			comment: {
				commentId: 'comment-test',
				organizationId,
				text: 'Discard this too',
			},
		};
		expect(favroWebhooks.cards.created.match({ headers, body: comment })).toBe(
			false,
		);
		expect(
			favroWebhooks.comments.created.match({ headers, body: comment }),
		).toBe(true);
		await expect(
			favroWebhooks.comments.created.handler(ctx, {
				headers,
				payload: comment,
			}),
		).resolves.toMatchObject({
			success: true,
			statusCode: 200,
			data: { comment: { commentId: 'comment-test' } },
		});
	});
	it('authenticates ping using the exact callback, with no organization required', async () => {
		const ping = {
			payloadId,
			action: 'ping',
			hookId: 'hook-test',
			hook: { url: callbackUrl },
		};
		expect(matchFavroTenant({ headers, body: ping })).toEqual({
			linkType: 'callback_url',
			externalId: callbackUrl,
		});
		await expect(
			favroWebhooks.subscriptions.ping.handler(ctx, { headers, payload: ping }),
		).resolves.toMatchObject({
			success: true,
			statusCode: 200,
			data: { hook: { url: '[REDACTED]' } },
		});
		await expect(
			favroWebhooks.subscriptions.ping.handler(ctx, {
				headers,
				payload: { ...ping, hook: { url: callbackUrl + '/' } },
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	});
	it('rejects a changed payload ID, wrong organization, unsigned request, or duplicate signatures', async () => {
		for (const request of [
			{ headers, payload: { ...event, payloadId: 'ZZZZZZZZZZ=' } },
			{
				headers,
				payload: {
					...event,
					card: { ...event.card, organizationId: 'other-org' },
				},
			},
			{ headers: {}, payload: event },
			{ headers: { ...headers, 'x-favro-webhook': signature }, payload: event },
		]) {
			await expect(
				favroWebhooks.cards.created.handler(ctx, request),
			).resolves.toMatchObject({ success: false, statusCode: 401 });
		}
	});
});
