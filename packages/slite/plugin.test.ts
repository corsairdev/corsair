import { AuthMissingError } from 'corsair/core';
import { SLITE_ROUTES } from './endpoints/operations';
import { slite, sliteEndpointMeta } from './index';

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

const keyBuilder = (options: Parameters<typeof slite>[0] = {}) => {
	const build = slite(options).keyBuilder;
	if (!build) throw new Error('missing key builder');
	return build;
};

describe('slite plugin', () => {
	it('exposes every route of the OpenAPI as an operation, with metadata', () => {
		const plugin = slite();
		expect(plugin.id).toBe('slite');
		expect(count(plugin.endpoints as unknown as Record<string, unknown>)).toBe(
			33,
		);
		expect(Object.keys(sliteEndpointMeta).sort()).toEqual(
			Object.keys(SLITE_ROUTES).sort(),
		);
	});

	it('marks irreversible deletes and merges destructive', () => {
		for (const id of [
			'notes.delete',
			'tags.delete',
			'tags.merge',
			'ask.deleteContent',
		] as const) {
			expect(sliteEndpointMeta[id].riskLevel).toBe('destructive');
		}
		expect(sliteEndpointMeta['notes.search'].riskLevel).toBe('read');
		expect(sliteEndpointMeta['notes.create'].riskLevel).toBe('write');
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
