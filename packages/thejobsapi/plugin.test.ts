import { AuthMissingError } from 'corsair/core';
import { thejobsapi, thejobsapiEndpointSchemas } from './index';

const OPERATIONS = ['jobs.get', 'jobs.search', 'stats.get'];

// `unknown` because the endpoint tree is a nested map of functions.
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

const keyBuilder = (options: Parameters<typeof thejobsapi>[0] = {}) => {
	const build = thejobsapi(options).keyBuilder;
	if (!build) throw new Error('missing key builder');
	return build;
};

describe('thejobsapi plugin', () => {
	it('registers as thejobsapi with three operations and no webhooks', () => {
		const plugin = thejobsapi();
		expect(plugin.id).toBe('thejobsapi');
		expect(count(plugin.endpoints as unknown as Record<string, unknown>)).toBe(
			3,
		);
		expect(Object.keys(thejobsapiEndpointSchemas).sort()).toEqual(OPERATIONS);
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(OPERATIONS);
		expect(Object.keys(plugin.webhooks ?? {})).toHaveLength(0);
	});

	it('marks every metered read as read', () => {
		const meta = thejobsapi().endpointMeta;
		for (const operation of OPERATIONS) {
			expect(meta?.[operation as keyof typeof meta]?.riskLevel).toBe('read');
		}
	});

	it('defaults to API key auth and holds no key of its own', () => {
		const plugin = thejobsapi();
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.options?.key).toBeUndefined();
		expect(Object.keys(plugin.authConfig ?? {})).toEqual(['api_key']);
	});

	it('uses the key option, then the stored key', async () => {
		await expect(
			keyBuilder({ key: 'opt' })(
				{ authType: 'api_key', tenantId: 'default', keys: {} } as never,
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
	});

	it.each([
		['an account named in the call', { hasExplicitAccount: true }],
		['another tenant', { tenantId: 'acme' }],
	])('never lends the configured key to %s', async (_, scope) => {
		const build = keyBuilder({ key: 'configured' });
		const selected = (key: string | null) =>
			({
				authType: 'api_key',
				tenantId: 'default',
				...scope,
				keys: { get_api_key: async () => key },
			}) as never;
		await expect(build(selected('stored'), 'endpoint')).resolves.toBe('stored');
		await expect(build(selected(null), 'endpoint')).rejects.toBeInstanceOf(
			AuthMissingError,
		);
	});

	it('raises AuthMissingError, with where to get a key, when none is stored', async () => {
		for (const stored of [null, undefined, '']) {
			const call = keyBuilder()(
				{
					authType: 'api_key',
					keys: { get_api_key: async () => stored },
				} as never,
				'endpoint',
			);
			await expect(call).rejects.toBeInstanceOf(AuthMissingError);
			await expect(call).rejects.toThrow('https://thejobsapi.com');
		}
	});
});
