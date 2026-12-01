import { AuthMissingError } from 'corsair/core';
import { boxdOperations } from './endpoints';
import { operationKey } from './endpoints/shared';
import { boxd } from './index';

type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof boxd>): KeyBuilder {
	// The real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

describe('boxd plugin', () => {
	it('registers every operation with meta and schemas, and no webhooks', () => {
		const plugin = boxd();
		const ids = boxdOperations.map(operationKey).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.endpoints?.machines.exec).toEqual(expect.any(Function));
		expect(plugin.webhooks).toEqual({});
		expect(plugin.pluginWebhookMatcher?.({} as never)).toBe(false);
		expect(plugin.options?.authType).toBe('api_key');
	});

	it('uses the key option, else the stored key, else asks to connect', async () => {
		expect(await keyBuilderOf(boxd({ key: 'key_1' }))({}, 'endpoint')).toBe(
			'key_1',
		);
		const stored = {
			authType: 'api_key',
			keys: { get_api_key: async () => 'key_stored' },
		};
		expect(await keyBuilderOf(boxd())(stored, 'endpoint')).toBe('key_stored');
		await expect(
			keyBuilderOf(boxd())(
				{ authType: 'api_key', keys: { get_api_key: async () => null } },
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			keyBuilderOf(boxd({ key: 'key_1' }))({ authType: 'api_key' }, 'webhook'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});

	it('keeps custom error handlers and the default last', () => {
		const custom = {
			match: () => true,
			handler: async () => ({ maxRetries: 1 }),
		};
		const plugin = boxd({ errorHandlers: { DEFAULT: custom } });
		const keys = Object.keys(plugin.errorHandlers ?? {});
		expect(keys[keys.length - 1]).toBe('DEFAULT');
		expect(plugin.errorHandlers?.DEFAULT).toBe(custom);
		expect(keys).toContain('RATE_LIMIT_ERROR');
	});
});
