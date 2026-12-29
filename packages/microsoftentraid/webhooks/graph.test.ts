import type { MicrosoftEntraIdContext } from '../index';
import { microsoftentraid } from '../index';
import {
	matchMicrosoftEntraIdWebhook,
	matchMicrosoftEntraIdWebhookTenant,
	microsoftentraidWebhooks,
} from './graph';

const secret = 'fixture-client-state';
const event = {
	subscriptionId: 'test-subscription',
	resource: 'users/6580d62e-9ad3-4306-9d1a-fbfb96e5faf2',
	changeType: 'updated' as const,
	clientState: secret,
	subscriptionExpirationDateTime: '2020-04-09T13:37:01.1722025+00:00',
	tenantId: '9c4f9c96-0caa-4f2c-9d2b-b23f78c38213',
	resourceData: {
		id: 'test-resource',
		'@odata.type': '#Microsoft.Graph.TodoTask',
	},
};
const ctx = { key: secret } as MicrosoftEntraIdContext;

describe('Microsoft Graph webhooks', () => {
	it('accepts a Hub-verified notification with no webhook key', async () => {
		const { clientState: _clientState, ...notification } = event;
		await expect(
			microsoftentraidWebhooks.directory.changed.handler(
				{} as MicrosoftEntraIdContext,
				{ payload: { value: [notification] }, headers: {}, hubVerified: true },
			),
		).resolves.toMatchObject({
			success: true,
			statusCode: 200,
			data: { value: [notification] },
		});
	});

	it('routes and parses a verified notification batch without exposing client state', async () => {
		const payload = {
			value: [event, { ...event, changeType: 'deleted' as const }],
		};
		const request = { headers: {}, body: payload };
		expect(matchMicrosoftEntraIdWebhook(request)).toBe(true);
		expect(matchMicrosoftEntraIdWebhookTenant(request)).toEqual({
			linkType: 'subscription_id',
			externalId: event.subscriptionId,
		});
		const outcome = await microsoftentraidWebhooks.directory.changed.handler(
			ctx,
			{ payload, headers: {} },
		);
		const { clientState: _secret, ...data } = event;
		expect(outcome).toEqual({
			success: true,
			statusCode: 200,
			data: { value: [data, { ...data, changeType: 'deleted' }] },
		});
		expect(JSON.stringify(outcome)).not.toContain(secret);
	});

	it('does not route or deliver a mixed-subscription batch to a single tenant', async () => {
		const payload = {
			value: [event, { ...event, subscriptionId: 'other-subscription' }],
		};
		expect(
			matchMicrosoftEntraIdWebhookTenant({ headers: {}, body: payload }),
		).toBeNull();
		await expect(
			microsoftentraidWebhooks.directory.changed.handler(ctx, {
				payload,
				headers: {},
				hubVerified: true,
			}),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
	});

	it('rejects a batch when any client state differs', async () => {
		const payload = {
			value: [event, { ...event, clientState: 'fixture-wrong-secret' }],
		};
		const outcome = await microsoftentraidWebhooks.directory.changed.handler(
			ctx,
			{ payload, headers: {} },
		);
		expect(outcome.success).toBe(false);
		expect(outcome.statusCode).toBe(401);
	});

	it('only acknowledges validation for the named plugin', async () => {
		const query = {
			corsairPlugin: 'microsoftentraid',
			validationToken: 'Graph test token',
		};
		expect(matchMicrosoftEntraIdWebhook({ headers: {}, body: {}, query })).toBe(
			true,
		);
		expect(
			matchMicrosoftEntraIdWebhook({
				headers: {},
				body: {},
				query: { validationToken: query.validationToken },
			}),
		).toBe(false);
		const result =
			await microsoftentraidWebhooks.subscriptions.subscriptionValidation.handler(
				{} as MicrosoftEntraIdContext,
				{ payload: {}, headers: {}, query, hubVerified: true },
			);
		expect(result.statusCode).toBe(200);
		expect(result.returnToSender).toEqual({
			validationToken: query.validationToken,
		});
		expect(result.responseHeaders?.['content-type']).toMatch(/^text\/plain/);
	});

	it('declines out-of-scope resources and exposes both schemas', () => {
		expect(
			matchMicrosoftEntraIdWebhook({
				headers: {},
				body: { value: [{ ...event, resource: 'users/test/messages' }] },
			}),
		).toBe(false);
		expect(Object.keys(microsoftentraid().webhookSchemas ?? {})).toEqual([
			'subscriptions.subscriptionValidation',
			'directory.changed',
		]);
	});
});
