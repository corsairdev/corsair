import { netapi, netapiEndpointSchemas } from './index';
import { NetapiSchema } from './schema';

describe('NetAPI schema', () => {
	it('stores nothing locally', () => {
		expect(NetapiSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
		expect(Object.keys(NetapiSchema.entities)).toEqual([]);
	});

	it('declares an input and output schema for every endpoint', () => {
		expect(Object.keys(netapiEndpointSchemas).sort()).toEqual([
			'compromised.check',
			'domains.lookup',
			'domains.rank',
			'ips.lookup',
		]);
	});

	it('registers as netapi with the api_key auth type', () => {
		const plugin = netapi();
		expect(plugin.id).toBe('netapi');
		expect(plugin.options?.authType).toBe('api_key');
		expect(Object.keys(plugin.webhooks ?? {})).toEqual([]);
	});
});
