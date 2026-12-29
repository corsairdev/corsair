import { AuthMissingError } from 'corsair/core';
import { GRANOLA_ROUTES } from './endpoints/operations';
import { granola, granolaEndpointMeta } from './index';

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

const keyBuilder = (options: Parameters<typeof granola>[0] = {}) => {
	const build = granola(options).keyBuilder;
	if (!build) throw new Error('missing key builder');
	return build;
};

describe('granola plugin', () => {
	it('exposes every route as an operation, with metadata', () => {
		const plugin = granola();
		expect(plugin.id).toBe('granola');
		expect(count(plugin.endpoints as unknown as Record<string, unknown>)).toBe(
			23,
		);
		expect(Object.keys(GRANOLA_ROUTES)).toHaveLength(23);
		expect(Object.keys(granolaEndpointMeta).sort()).toEqual(
			Object.keys(GRANOLA_ROUTES).sort(),
		);
		// Each webhook is { match, handler }: 3 note events.
		expect(count(plugin.webhooks as unknown as Record<string, unknown>)).toBe(
			6,
		);
		expect(Object.keys(plugin.webhookSchemas ?? {})).toHaveLength(3);
	});

	it('marks deletes and hold releases destructive, reads read', () => {
		for (const id of [
			'notes.delete',
			'transcripts.delete',
			'webhookEndpoints.delete',
			'legalHolds.update',
			'legalHolds.release',
			'legalHolds.removeCustodian',
		] as const) {
			expect(granolaEndpointMeta[id].riskLevel).toBe('destructive');
		}
		for (const id of [
			'notes.list',
			'notes.get',
			'notes.search',
			'transcripts.get',
			'transcripts.search',
		] as const) {
			expect(granolaEndpointMeta[id].riskLevel).toBe('read');
		}
		expect(granolaEndpointMeta['webhookEndpoints.create'].riskLevel).toBe(
			'write',
		);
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
			keyBuilder({ webhookSecret: 'whsec_x' })(
				{ keys: {} } as never,
				'webhook',
			),
		).resolves.toBe('whsec_x');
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
