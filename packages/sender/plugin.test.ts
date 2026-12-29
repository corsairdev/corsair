import { AuthMissingError } from 'corsair/core';
import { SENDER_ROUTES } from './endpoints/operations';
import { sender, senderEndpointMeta } from './index';

function count(tree: Record<string, unknown>): number {
	let total = 0;
	for (const value of Object.values(tree)) {
		if (typeof value === 'function') total += 1;
		else if (value && typeof value === 'object') {
			total += count(value as Record<string, unknown>);
		}
	}
	return total;
}

const keyBuilder = (options: Parameters<typeof sender>[0] = {}) => {
	const build = sender(options).keyBuilder;
	if (!build) throw new Error('missing key builder');
	return build;
};

describe('sender plugin', () => {
	it('exposes every route as an operation, with metadata', () => {
		const plugin = sender();
		expect(plugin.id).toBe('sender');
		expect(count(plugin.endpoints as unknown as Record<string, unknown>)).toBe(
			66,
		);
		expect(Object.keys(SENDER_ROUTES)).toHaveLength(66);
		expect(Object.keys(senderEndpointMeta).sort()).toEqual(
			Object.keys(SENDER_ROUTES).sort(),
		);
		// Each webhook is { match, handler }: 8 topics.
		expect(count(plugin.webhooks as unknown as Record<string, unknown>)).toBe(
			16,
		);
		expect(Object.keys(plugin.webhookSchemas ?? {})).toHaveLength(8);
	});

	it('marks sends and deletes destructive', () => {
		for (const id of [
			'campaigns.send',
			'campaigns.schedule',
			'transactional.send',
			'messages.send',
			'workflows.start',
			'subscribers.delete',
			'campaigns.delete',
			'groups.delete',
		] as const) {
			expect(senderEndpointMeta[id].riskLevel).toBe('destructive');
		}
		expect(senderEndpointMeta['subscribers.list'].riskLevel).toBe('read');
		expect(senderEndpointMeta['groups.create'].riskLevel).toBe('write');
	});

	it('uses the stored api key, and refuses without one', async () => {
		await expect(
			keyBuilder()(
				{
					authType: 'api_key',
					keys: { get_api_key: async () => 'stored' },
				} as never,
				'endpoint',
			),
		).resolves.toBe('stored');
		await expect(
			keyBuilder()(
				{
					authType: 'api_key',
					keys: { get_api_key: async () => undefined },
				} as never,
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			keyBuilder({ key: 'opt' })(
				{ authType: 'api_key', keys: {} } as never,
				'endpoint',
			),
		).resolves.toBe('opt');
	});

	it('uses the webhook signing secret for webhooks', async () => {
		await expect(
			keyBuilder({ webhookSecret: 'whsec' })({ keys: {} } as never, 'webhook'),
		).resolves.toBe('whsec');
		await expect(
			keyBuilder()(
				{
					keys: { get_webhook_signature: async () => 'stored-secret' },
				} as never,
				'webhook',
			),
		).resolves.toBe('stored-secret');
		await expect(
			keyBuilder()(
				{ keys: { get_webhook_signature: async () => undefined } } as never,
				'webhook',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
});
