import type { MicrosoftTodoContext } from '../index';
import { microsofttodo } from '../index';
import {
	matchMicrosoftTodoWebhook,
	matchMicrosoftTodoWebhookTenant,
	microsofttodoWebhooks,
} from './graph';

const secret = 'fixture-client-state';
const event = {
	subscriptionId: 'test-subscription',
	resource: 'users/example/todo/lists/example/tasks/example',
	changeType: 'updated' as const,
	clientState: secret,
	resourceData: { id: 'test-resource' },
};
const ctx = { key: secret } as MicrosoftTodoContext;

describe('Microsoft Graph webhooks', () => {
	it('routes and parses a verified notification batch without exposing client state', async () => {
		const payload = {
			value: [event, { ...event, changeType: 'deleted' as const }],
		};
		const request = { headers: {}, body: payload };
		expect(matchMicrosoftTodoWebhook(request)).toBe(true);
		expect(matchMicrosoftTodoWebhookTenant(request)).toEqual({
			linkType: 'subscription_id',
			externalId: event.subscriptionId,
		});
		const outcome = await microsofttodoWebhooks.tasks.changed.handler(ctx, {
			payload,
			headers: {},
		});
		expect(outcome).toEqual({
			success: true,
			data: {
				changes: [
					{
						subscriptionId: event.subscriptionId,
						changeType: 'updated',
						resourceId: 'test-resource',
					},
					{
						subscriptionId: event.subscriptionId,
						changeType: 'deleted',
						resourceId: 'test-resource',
					},
				],
			},
		});
		expect(JSON.stringify(outcome)).not.toContain(secret);
	});

	it('rejects a batch when any client state differs', async () => {
		const payload = {
			value: [event, { ...event, clientState: 'fixture-wrong-secret' }],
		};
		const outcome = await microsofttodoWebhooks.tasks.changed.handler(ctx, {
			payload,
			headers: {},
		});
		expect(outcome.success).toBe(false);
		expect(outcome.statusCode).toBe(401);
	});

	it('only acknowledges validation for the named plugin', async () => {
		const query = {
			corsairPlugin: 'microsofttodo',
			validationToken: 'Graph test token',
		};
		expect(matchMicrosoftTodoWebhook({ headers: {}, body: {}, query })).toBe(
			true,
		);
		expect(
			matchMicrosoftTodoWebhook({
				headers: {},
				body: {},
				query: { validationToken: query.validationToken },
			}),
		).toBe(false);
		const result =
			await microsofttodoWebhooks.subscriptions.subscriptionValidation.handler(
				ctx,
				{ payload: {}, headers: {}, query },
			);
		expect(result.returnToSender).toEqual({
			validationToken: query.validationToken,
		});
		expect(result.responseHeaders?.['content-type']).toMatch(/^text\/plain/);
	});

	it('declines out-of-scope resources and exposes both schemas', () => {
		expect(
			matchMicrosoftTodoWebhook({
				headers: {},
				body: { value: [{ ...event, resource: 'users/test/messages' }] },
			}),
		).toBe(false);
		expect(Object.keys(microsofttodo().webhookSchemas ?? {})).toEqual([
			'subscriptions.subscriptionValidation',
			'tasks.changed',
		]);
	});
});
