import { AuthMissingError } from 'corsair/core';
import { SENDFOX_ROUTES } from './endpoints/operations';
import { sendfox, sendfoxEndpointMeta } from './index';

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

const keyBuilder = (options: Parameters<typeof sendfox>[0] = {}) => {
	const build = sendfox(options).keyBuilder;
	if (!build) throw new Error('missing key builder');
	return build;
};

describe('sendfox plugin', () => {
	it('exposes every route of the OpenAPI as an operation, with metadata', () => {
		const plugin = sendfox();
		expect(plugin.id).toBe('sendfox');
		expect(count(plugin.endpoints as unknown as Record<string, unknown>)).toBe(
			74,
		);
		expect(Object.keys(sendfoxEndpointMeta).sort()).toEqual(
			Object.keys(SENDFOX_ROUTES).sort(),
		);
	});

	it('marks sends, deletes and unsubscribes destructive', () => {
		for (const id of [
			'campaigns.send',
			'campaigns.sendTest',
			'campaigns.create',
			'transactional.send',
			'transactional.sendBatch',
			'contacts.unsubscribe',
			'contacts.delete',
			'contacts.bulkAction',
			'lists.delete',
		] as const) {
			expect(sendfoxEndpointMeta[id].riskLevel).toBe('destructive');
		}
		expect(sendfoxEndpointMeta['lists.list'].riskLevel).toBe('read');
		expect(sendfoxEndpointMeta['contacts.create'].riskLevel).toBe('write');
	});

	it('uses the given or stored api key, and refuses without one', async () => {
		await expect(
			keyBuilder({ key: 'opt' })(
				{ authType: 'api_key', keys: {} } as never,
				'endpoint',
			),
		).resolves.toBe('opt');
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
	});
});
