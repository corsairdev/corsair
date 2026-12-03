import { AuthMissingError } from 'corsair/core';
import { sender } from './index';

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

describe('sender plugin', () => {
	it('exposes 8 operations', () => {
		const plugin = sender();
		expect(plugin.id).toBe('sender');
		expect(count(plugin.endpoints as unknown as Record<string, unknown>)).toBe(
			8,
		);
	});

	it('requires an api key', async () => {
		const plugin = sender();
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
