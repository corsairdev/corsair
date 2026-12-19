import { AuthMissingError } from 'corsair/core';
import { mnemoverse, mnemoverseEndpointSchemas } from './index';

const OPS = [
	'memory.feedback',
	'memory.read',
	'memory.recent',
	'memory.stats',
	'memory.write',
	'memory.writeBatch',
];

// The plugin type marks keyBuilder optional and types its context by the
// plugin's generics, so it is narrowed here to call it from a test.
// unknown: keyBuilder is optional on the public type, so it is probed first.
function keyBuilderOf(plugin: { keyBuilder?: unknown }) {
	const keyBuilder = plugin.keyBuilder;
	if (typeof keyBuilder !== 'function') {
		throw new Error('keyBuilder is not registered');
	}
	return keyBuilder as (
		// unknown: the fake context only carries the fields keyBuilder reads.
		ctx: unknown,
		source: string,
	) => Promise<string>;
}

function context(tenantId: string, storedKey: string | null) {
	return {
		tenantId,
		authType: 'api_key',
		options: {},
		keys: { get_api_key: jest.fn().mockResolvedValue(storedKey) },
	};
}

describe('mnemoverse plugin', () => {
	it('registers every operation with metadata and schemas', () => {
		const plugin = mnemoverse();
		expect(plugin.id).toBe('mnemoverse');
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(OPS);
		expect(Object.keys(mnemoverseEndpointSchemas).sort()).toEqual(OPS);
		expect(Object.keys(plugin.endpoints?.memory ?? {}).sort()).toEqual([
			'feedback',
			'read',
			'recent',
			'stats',
			'write',
			'writeBatch',
		]);
	});

	it('marks reads as read and changes as write', () => {
		const meta = mnemoverse().endpointMeta ?? {};
		expect(meta['memory.read']?.riskLevel).toBe('read');
		expect(meta['memory.recent']?.riskLevel).toBe('read');
		expect(meta['memory.stats']?.riskLevel).toBe('read');
		expect(meta['memory.write']?.riskLevel).toBe('write');
		expect(meta['memory.writeBatch']?.riskLevel).toBe('write');
		expect(meta['memory.feedback']?.riskLevel).toBe('write');
	});

	it('puts caller error handlers first and keeps DEFAULT last', () => {
		const callerAuth = { match: () => true, handler: async () => ({}) };
		const plugin = mnemoverse({ errorHandlers: { AUTH_ERROR: callerAuth } });
		const names = Object.keys(plugin.errorHandlers ?? {});
		expect(names[0]).toBe('AUTH_ERROR');
		expect(plugin.errorHandlers?.AUTH_ERROR).toBe(callerAuth);
		expect(names.at(-1)).toBe('DEFAULT');
	});

	it('uses a key passed in code for the default tenant only', async () => {
		const keyBuilder = keyBuilderOf(mnemoverse({ key: 'test-key-from-code' }));
		await expect(
			keyBuilder(context('default', 'test-key-stored'), 'endpoint'),
		).resolves.toBe('test-key-from-code');
		await expect(
			keyBuilder(context('tenant-b', 'test-key-stored-b'), 'endpoint'),
		).resolves.toBe('test-key-stored-b');
	});

	it('asks the tenant to connect when no key is stored', async () => {
		const keyBuilder = keyBuilderOf(mnemoverse());
		await expect(
			keyBuilder(context('tenant-c', null), 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('returns no key for webhooks, which this plugin does not receive', async () => {
		const keyBuilder = keyBuilderOf(mnemoverse({ key: 'test-key-from-code' }));
		await expect(
			keyBuilder(context('default', 'test-key-stored'), 'webhook'),
		).resolves.toBe('');
	});
});
