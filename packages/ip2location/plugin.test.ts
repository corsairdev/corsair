import { ip2location, ip2locationEndpointSchemas } from './index';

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

const keyBuilder = (options: Parameters<typeof ip2location>[0] = {}) => {
	const build = ip2location(options).keyBuilder;
	if (!build) throw new Error('missing key builder');
	return build;
};

describe('ip2location plugin', () => {
	it('registers as ip2location with both operations and no webhooks', () => {
		const plugin = ip2location();
		expect(plugin.id).toBe('ip2location');
		expect(count(plugin.endpoints as unknown as Record<string, unknown>)).toBe(
			2,
		);
		expect(Object.keys(ip2locationEndpointSchemas).sort()).toEqual([
			'ip.lookup',
			'ip.lookupBulk',
		]);
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual([
			'ip.lookup',
			'ip.lookupBulk',
		]);
		expect(Object.keys(plugin.webhooks ?? {})).toHaveLength(0);
	});

	it('marks both metered lookups as read', () => {
		const meta = ip2location().endpointMeta;
		expect(meta?.['ip.lookup']?.riskLevel).toBe('read');
		expect(meta?.['ip.lookupBulk']?.riskLevel).toBe('read');
	});

	it('uses the key option, then the stored key, then no key', async () => {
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
		// No key is not an error: ip.lookup then runs keyless.
		await expect(
			keyBuilder()(
				{
					authType: 'api_key',
					keys: { get_api_key: async () => undefined },
				} as never,
				'endpoint',
			),
		).resolves.toBe('');
	});
});
