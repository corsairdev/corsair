import { ApiError } from 'corsair/http';
import { botpenguinOperations } from './endpoints/manifest';
import { botpenguin } from './index';

// `unknown` because each case gives the key builder only the context fields it reads.
type KeyBuilder = (
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof botpenguin>): KeyBuilder {
	// `unknown` because the key builder's real context type is wider than what these cases build.
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function apiError(status: number, method = 'GET', url = '/x'): ApiError {
	return new ApiError(
		{ method: method as 'GET', url },
		{
			url: `https://api.v7.botpenguin.com${url}`,
			ok: false,
			status,
			statusText: 'x',
			body: {},
		},
		`Botpenguin ${status}`,
	);
}

describe('botpenguin plugin', () => {
	it('registers every operation with meta and schemas', () => {
		const plugin = botpenguin();
		expect(plugin.id).toBe('botpenguin');
		const ids = botpenguinOperations.map((o) => o.id).sort();
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(ids);
		expect(Object.keys(plugin.endpointSchemas ?? {}).sort()).toEqual(ids);
		expect(plugin.options?.authType).toBe('api_key');
		expect(plugin.authConfig).toEqual({
			api_key: { account: ['bot_token', 'lead_token', 'whatsapp_api_key'] },
		});
	});
});
