import { z } from 'zod';
import { createCorsair, OperationLockedError } from '../core';
import { getSchema, listOperations } from '../core/inspect';
import { resolveCall } from '../core/management/call';
import { runReadonly } from '../core/permissions';
import type { CorsairPlugin } from '../core/plugins';
import { getCorsairInternal } from '../core/utils/corsair-instance';
import type { McpToolTable } from '../mcp-tools';
import { mcpOperations, pickWay } from '../mcp-tools';

const tools = {
	searchNotes: {
		tool: 'search-notes',
		riskLevel: 'read',
		description: 'Search notes by keywords.',
		input: z.strictObject({
			query: z.string(),
			hitsPerPage: z.int().min(1).max(100).optional(),
		}),
	},
	deleteComment: {
		tool: 'delete-comment',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a comment.',
		input: z.strictObject({ commentId: z.string() }),
	},
} as const satisfies McpToolTable;

const signIn = mcpOperations(
	{ plugin: 'demo', appName: 'Demo', url: 'https://mcp.demo.test/mcp' },
	tools,
);
const key = {
	endpoints: { notes: { search: async () => 'rest' } },
	endpointMeta: {
		'notes.search': { riskLevel: 'read' as const, description: 'REST' },
	},
	endpointSchemas: { 'notes.search': { input: z.object({}) } },
};
const ways = { appName: 'Demo', key, signIn };

// Cast: a made-up id, so no real plugin's operations leak in.
const demo = (authType: 'api_key' | 'managed', withKey?: string[]) =>
	({
		id: 'demo',
		options: {
			authType,
			permissions: { mode: 'cautious' },
		},
		schema: { version: '1', entities: {} },
		keyBuilder: async () => 'tok',
		...pickWay(authType, { ...ways, ...(withKey ? { withKey } : {}) }),
	}) as unknown as CorsairPlugin;

type Api = Record<string, Record<string, (args: unknown) => Promise<unknown>>>;
const api = (plugin: CorsairPlugin): Api =>
	(createCorsair({ plugins: [plugin] }) as unknown as { demo: { api: Api } })
		.demo.api;

const fetchMock = jest.fn(
	async (_url: string, _init: RequestInit) =>
		new Response(
			JSON.stringify({
				jsonrpc: '2.0',
				id: 1,
				result: { content: [{ type: 'text', text: '{"results":[]}' }] },
			}),
			{ headers: { 'content-type': 'application/json' } },
		),
);
const realFetch = globalThis.fetch;
beforeEach(() => {
	fetchMock.mockClear();
	globalThis.fetch = fetchMock as unknown as typeof fetch;
});
afterEach(() => {
	globalThis.fetch = realFetch;
});

describe('what each way offers', () => {
	it('lists only what the connection can run', () => {
		expect(listOperations([demo('api_key')], { plugin: 'demo' })).toEqual([
			'demo.api.notes.search',
		]);
		expect(listOperations([demo('managed')], { plugin: 'demo' })).toEqual([
			'demo.api.mcp.searchNotes',
			'demo.api.mcp.deleteComment',
		]);
	});

	it('leaves the key operations as the same functions', () => {
		const plugin = pickWay('api_key', ways);
		expect(plugin.endpoints).toBe(key.endpoints);
		expect(plugin.endpointMeta).toBe(key.endpointMeta);
		for (const other of [undefined, 'oauth_2', 'managed_pricing'] as const) {
			expect(pickWay(other, ways).endpoints).toBe(key.endpoints);
		}
	});

	it('describes a locked operation by the way that unlocks it', () => {
		expect(getSchema([demo('managed')], 'demo.api.notes.search')).toBe(
			'demo.notes.search works only when Demo is connected with an API key, and this connection uses a sign-in. See what this connection can do with list_operations, or connect Demo with an API key instead, which replaces the current connection.',
		);
		expect(getSchema([demo('api_key')], 'demo.api.mcp.searchNotes')).toContain(
			'only when Demo is connected with a sign-in, and this connection uses an API key',
		);
	});

	it('refuses a call to one without reaching the app, and keeps it out of sight', async () => {
		const signedIn = api(demo('managed'));
		expect(Object.keys(signedIn)).toEqual(['mcp']);
		await expect(signedIn.notes!.search!({})).rejects.toMatchObject({
			name: 'OperationLockedError',
			needs: 'api_key',
			operation: 'notes.search',
		});
		const keyed = api(demo('api_key'));
		expect(Object.keys(keyed)).toEqual(['notes']);
		await expect(keyed.notes!.search!({})).resolves.toBe('rest');
		// Destructive, yet no approval is asked for: it can't run either way.
		await expect(
			keyed.mcp!.deleteComment!({ commentId: 'c' }),
		).rejects.toMatchObject({
			name: 'OperationLockedError',
			needs: 'sign_in',
		});
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('locks by the endpoints, also where the plugin gives no metadata', async () => {
		const bare = pickWay('managed', {
			...ways,
			key: { ...key, endpointMeta: {} },
		});
		expect(bare.lockedEndpoints.paths).toEqual(['notes.search']);
	});

	it('still says why when a connection can run nothing itself', async () => {
		const empty = { endpoints: {}, endpointMeta: {}, endpointSchemas: {} };
		const plugin = {
			...demo('managed'),
			...pickWay('managed', { ...ways, signIn: empty }),
		} as unknown as CorsairPlugin;
		await expect(api(plugin).notes!.search!({})).rejects.toBeInstanceOf(
			OperationLockedError,
		);
	});

	it('answers /call for a locked operation with its reason', async () => {
		const corsair = createCorsair({ plugins: [demo('managed')] });
		await expect(
			resolveCall(corsair, getCorsairInternal(corsair)!, {
				plugin: 'demo',
				op: 'notes.search',
			}),
		).rejects.toMatchObject({ status: 400, code: 'operation_locked' });
	});

	it('can give a key chosen tools as well', async () => {
		const plugin = demo('api_key', ['searchNotes']);
		expect(listOperations([plugin], { plugin: 'demo' })).toEqual([
			'demo.api.notes.search',
			'demo.api.mcp.searchNotes',
		]);
		expect(plugin.lockedEndpoints?.paths).toEqual(['mcp.deleteComment']);
		expect(demo('managed', ['searchNotes']).lockedEndpoints?.paths).toEqual([
			'notes.search',
		]);
		await expect(
			api(plugin).mcp!.searchNotes!({ query: 'a' }),
		).resolves.toEqual({
			data: { results: [] },
		});
		expect(() => demo('api_key', ['nope'])).toThrow('No MCP tool named nope');
	});

	it("keeps 'mcp' for tools", () => {
		expect(() =>
			pickWay('api_key', { ...ways, key: { ...key, endpoints: { mcp: {} } } }),
		).toThrow('reserved');
	});
});

describe('running a tool', () => {
	it('checks the input, then calls the tool with the connection token', async () => {
		const { mcp } = api(demo('managed'));
		await expect(mcp!.searchNotes!({ query: 'a', nope: 1 })).rejects.toThrow(
			/nope/,
		);
		expect(fetchMock).not.toHaveBeenCalled();
		await expect(mcp!.searchNotes!({ query: 'a' })).resolves.toEqual({
			data: { results: [] },
		});
		const [url, init] = fetchMock.mock.calls[0]!;
		expect(url).toBe('https://mcp.demo.test/mcp');
		expect(init.headers).toMatchObject({ Authorization: 'Bearer tok' });
		expect(JSON.parse(String(init.body)).params).toEqual({
			name: 'search-notes',
			arguments: { query: 'a' },
		});
	});

	it('goes through approvals and read-only scopes by its risk level', async () => {
		const { mcp } = api(demo('managed'));
		await expect(mcp!.deleteComment!({ commentId: 'c' })).rejects.toMatchObject(
			{
				name: 'PermissionRequiredError',
			},
		);
		await expect(
			runReadonly(() => mcp!.deleteComment!({ commentId: 'c' })),
		).rejects.toMatchObject({ name: 'ReadonlyForbiddenError' });
		await expect(
			runReadonly(() => mcp!.searchNotes!({ query: 'a' })),
		).resolves.toBeDefined();
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it('never sends a change again that may have been made, whatever the handler asks', async () => {
		fetchMock.mockImplementation(async () => new Response('', { status: 502 }));
		const again = {
			ANY: { match: () => true, handler: async () => ({ maxRetries: 2 }) },
		};
		const plugin = (id: string) =>
			({
				...demo('managed'),
				options: { authType: 'managed', permissions: { mode: 'open' } },
				errorHandlers: again,
				id,
			}) as unknown as CorsairPlugin;
		await expect(
			api(plugin('demo')).mcp!.deleteComment!({ commentId: 'c' }),
		).rejects.toMatchObject({ kind: 'may_have_run' });
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it('never writes back a value Corsair hid', async () => {
		const open = {
			...demo('managed'),
			options: { authType: 'managed' },
		} as unknown as CorsairPlugin;
		await expect(
			api(open).mcp!.deleteComment!({ commentId: 'a [hidden by Corsair]' }),
		).rejects.toMatchObject({ kind: 'hidden_value' });
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('refuses an address that is not https', () => {
		expect(() =>
			mcpOperations(
				{ plugin: 'demo', appName: 'Demo', url: 'http://x.test' },
				tools,
			),
		).toThrow('https');
	});
});
