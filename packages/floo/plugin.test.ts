import { FLOO_MCP_URL } from './client';
import * as schemas from './endpoints/types';
import { floo, flooAuthConfig, flooEndpointSchemas } from './index';

describe('Floo plugin', () => {
	it('registers as floo with api_key auth', () => {
		const plugin = floo({ key: 'test-key' });
		expect(plugin.id).toBe('floo');
		expect(plugin.options).toMatchObject({ authType: 'api_key' });
		expect(flooAuthConfig.api_key.account).toEqual(['tenant_external_id']);
	});

	it('points at the Floo remote MCP server', () => {
		expect(FLOO_MCP_URL).toBe('https://api.getfloo.com/mcp');
	});

	it('exposes the seven MCP-backed operations', () => {
		expect(Object.keys(flooEndpointSchemas).sort()).toEqual([
			'apps.create',
			'apps.list',
			'deploys.list',
			'deploys.plan',
			'envs.set',
			'logs.get',
			'orgs.list',
		]);
	});

	it('validates endpoint inputs', () => {
		expect(schemas.apps_createInput.parse({ name: 'my-app' })).toEqual({
			name: 'my-app',
		});
		expect(
			schemas.envs_setInput.parse({ appId: 'a1', key: 'K', value: 'v' }),
		).toEqual({
			appId: 'a1',
			key: 'K',
			value: 'v',
		});
		expect(() => schemas.deploys_listInput.parse({ appId: '..' })).toThrow();
		expect(() => schemas.apps_createInput.parse({ name: '' })).toThrow();
	});

	it('validates the shared tool output shape', () => {
		expect(
			schemas.apps_listOutput.parse({ tool: 'list_apps', result: [] }),
		).toEqual({ tool: 'list_apps', result: [] });
		expect(() => schemas.apps_listOutput.parse({ result: [] })).toThrow();
	});
});
