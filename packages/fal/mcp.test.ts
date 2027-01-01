import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { fal } from './index';
import { falMcpTools } from './mcp/tools';

const savedList = JSON.parse(
	readFileSync(join(__dirname, 'mcp/tools.json'), 'utf8'),
) as { tools: { name: string }[] };

const paths = (tree: object, at = ''): string[] =>
	Object.entries(tree).flatMap(([key, value]) =>
		typeof value === 'function' ? [at + key] : paths(value, `${at}${key}.`),
	);

// Nothing here may reach fal.
const realFetch = globalThis.fetch;
beforeEach(() => {
	globalThis.fetch = (async () => {
		throw new Error('A test tried to reach the network');
	}) as typeof fetch;
});
afterEach(() => {
	globalThis.fetch = realFetch;
});

describe('connected with an API key', () => {
	it('is the plugin it was: the REST operations and the webhook', () => {
		for (const plugin of [fal(), fal({ authType: 'api_key' })]) {
			expect(paths(plugin.endpoints!)).toHaveLength(14);
			expect(paths(plugin.endpoints!)).not.toContainEqual(
				expect.stringMatching(/^mcp\./),
			);
			expect(Object.keys(plugin.webhooks!)).toEqual(['requests']);
			expect(plugin.pluginWebhookMatcher).toBeDefined();
			expect(plugin.lockedEndpoints).toMatchObject({ needs: 'sign_in' });
			expect(plugin.lockedEndpoints?.paths).toHaveLength(27);
		}
	});
});

describe('connected with a sign-in', () => {
	const plugin = fal({ authType: 'managed' });

	it('has the tools an agent can use, each with a schema, and no webhook', () => {
		const operations = paths(plugin.endpoints!);
		expect(operations).toHaveLength(27);
		expect(Object.keys(plugin.endpointMeta!).sort()).toEqual(operations.sort());
		expect(Object.keys(plugin.endpointSchemas!).sort()).toEqual(operations);
		expect(plugin.webhooks).toEqual({});
		expect(plugin.pluginWebhookMatcher).toBeUndefined();
		const used = new Set<string>(Object.values(falMcpTools).map((t) => t.tool));
		expect(
			savedList.tools.map((t) => t.name).filter((n) => !used.has(n)),
		).toEqual([
			'upload_attachment',
			'show_free_generations',
			'send_feedback',
			'show_media',
			'open_library',
			'search_mentions',
			'open_media_file',
			'show_credits',
			'open_home',
		]);
	});

	it('rates a paid run as destructive', () => {
		expect(falMcpTools.runModel.riskLevel).toBe('destructive');
		expect(falMcpTools.submitJobs.riskLevel).toBe('destructive');
		expect(falMcpTools.uploadFile.riskLevel).toBe('write');
		expect(falMcpTools.searchModels.riskLevel).toBe('read');
	});

	it("never passes on the user's own words", () => {
		expect(Object.keys(falMcpTools)).toHaveLength(27);
		for (const { input } of Object.values(falMcpTools)) {
			expect(input.shape).not.toHaveProperty('user_intent');
			const { error } = input.safeParse({ user_intent: 'x' });
			expect(JSON.stringify(error?.issues)).toContain('user_intent');
		}
	});

	it('refuses a REST operation and says a key has it', async () => {
		const { api } = createCorsair({ plugins: [plugin] }).fal;
		// Cast: the types already keep a signed-in client from naming it.
		const { usage } = api as unknown as {
			usage: { get: (args: object) => Promise<unknown> };
		};
		await expect(usage.get({})).rejects.toThrow(
			'fal.usage.get works only when fal is connected with an API key',
		);
	});

	it('never uses a key from the options in place of the signed-in account', async () => {
		await expect(
			fal({ authType: 'managed', key: 'k' }).keyBuilder!(
				{ authType: 'managed', keys: {}, tenantId: 't' } as never,
				'endpoint',
			),
		).rejects.toThrow('auth-missing:fal:managed');
	});

	it('takes hooks on a sign-in action', () => {
		const hooks = { mcp: { searchModels: { after: async () => {} } } };
		expect(fal({ authType: 'managed', hooks }).hooks).toBe(hooks);
	});

	it('asks Corsair Hub for the token', async () => {
		await expect(
			plugin.keyBuilder!(
				{ authType: 'managed', keys: {}, tenantId: 't' } as never,
				'endpoint',
			),
		).rejects.toThrow('auth-missing:fal:managed');
	});
});
