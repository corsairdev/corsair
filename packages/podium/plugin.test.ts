import { podiumOperations } from './endpoints/manifest';
import { podium } from './index';

describe('podium plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = podium();
		expect(plugin.id).toBe('podium');
		const ids = podiumOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('oauth_2');
		expect(plugin.authConfig).toEqual({
			oauth_2: { account: ['webhook_scope_uid', 'webhook_secret'] },
		});
	});
});
