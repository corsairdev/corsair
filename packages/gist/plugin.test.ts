import { AuthMissingError } from 'corsair/core';
import { gist } from './index';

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

describe('gist plugin', () => {
	it('exposes 20 operations', () => {
		const plugin = gist();
		expect(plugin.id).toBe('gist');
		expect(count(plugin.endpoints as unknown as Record<string, unknown>)).toBe(
			20,
		);
	});

	it('requires an api key', async () => {
		const plugin = gist();
		const buildKey = plugin.keyBuilder;
		if (!buildKey) throw new Error('missing key builder');
		await expect(
			buildKey(
				{
					authType: 'api_key',
					keys: { get_api_key: async () => undefined },
				} as never,
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
});
