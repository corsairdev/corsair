import { AuthMissingError } from 'corsair/core';
import { request } from 'corsair/http';
import { Connectors } from './endpoints';
import type { HydraDbKeyBuilderContext } from './index';
import { hydraDbEndpointSchemas, hydradb } from './index';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = request as jest.MockedFunction<typeof request>;

const OPERATIONS = [
	'byog.createDatabase',
	'byog.deleteCollection',
	'byog.deleteDatabase',
	'byog.listCollections',
	'byog.query',
	'byog.queryManaged',
	'connectors.configure',
	'connectors.create',
	'connectors.createResource',
	'connectors.delete',
	'connectors.deleteResource',
	'connectors.discover',
	'connectors.get',
	'connectors.list',
	'connectors.listResources',
	'connectors.pause',
	'connectors.providers',
	'connectors.resume',
	'connectors.status',
	'connectors.sync',
	'connectors.update',
	'connectors.updateResource',
	'context.delete',
	'context.get',
	'context.getSubgraph',
	'context.ingest',
	'context.list',
	'context.relations',
	'context.status',
	'context.subgraph',
	'context.updateMetadata',
	'databases.create',
	'databases.delete',
	'databases.deleteCollection',
	'databases.getMetadataSchema',
	'databases.list',
	'databases.listCollections',
	'databases.stats',
	'databases.status',
	'databases.updateMetadataSchema',
	'feedback.create',
	'query.search',
	'webhooks.delete',
	'webhooks.disableSigningSecret',
	'webhooks.get',
	'webhooks.getDelivery',
	'webhooks.listDeliveries',
	'webhooks.register',
	'webhooks.retryDelivery',
	'webhooks.setSigningSecret',
	'webhooks.test',
] as const;

const GROUP_SIZES = {
	databases: 9,
	context: 9,
	query: 1,
	byog: 6,
	connectors: 16,
	feedback: 1,
	webhooks: 9,
};

type EndpointMeta = {
	riskLevel: string;
	irreversible?: boolean;
	description?: string;
};
type KeyBuilder = (
	ctx: HydraDbKeyBuilderContext,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

/** Reads a keyBuilder off the plugin without fighting the plugin type. */
// unknown: only some plugin config variants define keyBuilder.
const keyBuilderOf = (candidate: { keyBuilder?: unknown }): KeyBuilder =>
	candidate.keyBuilder as KeyBuilder;

// unknown: the plugin's endpoint tree is untyped on the test side; only the
// group and operation keys matter here.
function flatten(endpoints: Record<string, Record<string, unknown>>): string[] {
	const paths: string[] = [];
	for (const [group, members] of Object.entries(endpoints)) {
		for (const name of Object.keys(members)) {
			paths.push(`${group}.${name}`);
		}
	}
	return paths.sort();
}

describe('hydradb plugin', () => {
	const plugin = hydradb();
	const meta = plugin.endpointMeta as unknown as Record<string, EndpointMeta>; // unknown: test-side cast; the plugin type is looser than this map.

	it('registers as hydradb with api_key auth and no webhooks', () => {
		expect(plugin.id).toBe('hydradb');
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.webhooks).toEqual({});
	});

	it('registers exactly the 51 catalog operations across seven groups', () => {
		const nested = plugin.endpoints as Record<string, Record<string, unknown>>; // unknown: test-side cast; the plugin's endpoint tree is untyped here.
		const sizes = Object.fromEntries(
			Object.entries(nested).map(([group, members]) => [
				group,
				Object.keys(members).length,
			]),
		);
		expect(sizes).toEqual(GROUP_SIZES);
		expect(flatten(nested)).toEqual([...OPERATIONS]);
		expect(Object.keys(hydraDbEndpointSchemas).sort()).toEqual([...OPERATIONS]);
	});

	it('marks deletes and read/write Cypher as irreversible', () => {
		const irreversible = Object.entries(meta)
			.filter(
				([, entry]) =>
					entry.riskLevel === 'destructive' && entry.irreversible === true,
			)
			.map(([name]) => name);

		expect(irreversible.sort()).toEqual(
			[
				'byog.deleteCollection',
				'byog.deleteDatabase',
				'byog.query',
				'connectors.delete',
				'connectors.deleteResource',
				'context.delete',
				'databases.delete',
				'databases.deleteCollection',
				'webhooks.delete',
			].sort(),
		);
		for (const name of irreversible) {
			expect(meta[name]?.irreversible).toBe(true);
		}
	});

	it('classifies outbound webhook sends as destructive without data loss', () => {
		// Re-sending a delivery or a test pings the caller's endpoint, so both
		// need approval, but neither destroys stored data.
		expect(meta['webhooks.retryDelivery']?.riskLevel).toBe('destructive');
		expect(meta['webhooks.retryDelivery']?.irreversible).not.toBe(true);
		expect(meta['webhooks.test']?.riskLevel).toBe('destructive');
		expect(meta['webhooks.test']?.irreversible).not.toBe(true);
	});

	it('classifies query.search as a read', () => {
		expect(meta['query.search']?.riskLevel).toBe('read');
	});

	// discover is a GET route, but it kicks off provider discovery work, so it
	// must never be classified as a free read.
	it('classifies connectors.discover as a write despite its GET', async () => {
		expect(meta['connectors.discover']?.riskLevel).toBe('write');

		const ctx = { key: 'test-key' } as never;
		mockRequest.mockResolvedValueOnce({ resources: [] });
		await Connectors.discover(ctx, { id: 'conn_1' });

		// unknown: mock.calls is a loose tuple; the runtime args are config and options.
		const call = mockRequest.mock.calls.at(-1) as unknown as [
			unknown,
			{ method?: string },
		];
		expect(call[1].method).toBe('GET');
	});

	describe('keyBuilder', () => {
		function keyContext(key?: string | null) {
			const keys = { get_api_key: jest.fn().mockResolvedValue(key ?? null) };
			const ctx = {
				authType: 'api_key',
				keys,
				tenantId: 'default',
			} as unknown as HydraDbKeyBuilderContext; // unknown: test-side cast; the stub only fakes the fields keyBuilder reads.
			return { ctx, keys };
		}

		it('returns the inline key for endpoint calls', async () => {
			const { ctx, keys } = keyContext('stored-key');
			await expect(
				keyBuilderOf(hydradb({ key: 'inline-key' }))(ctx, 'endpoint'),
			).resolves.toBe('inline-key');
			expect(keys.get_api_key).not.toHaveBeenCalled();
		});

		it('falls back to the stored key', async () => {
			const { ctx, keys } = keyContext('stored-key');
			await expect(keyBuilderOf(plugin)(ctx, 'endpoint')).resolves.toBe(
				'stored-key',
			);
			expect(keys.get_api_key).toHaveBeenCalledTimes(1);
		});

		it('throws AuthMissingError when no key is available', async () => {
			const { ctx } = keyContext(null);
			await expect(
				keyBuilderOf(plugin)(ctx, 'endpoint'),
			).rejects.toBeInstanceOf(AuthMissingError);
		});
	});

	it('matches no webhook payloads', () => {
		expect(
			plugin.pluginWebhookMatcher?.({ headers: {}, body: {} } as never),
		).toBe(false);
	});
});
