import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { slite, sliteEndpointMeta, sliteEndpointSchemas } from './index';
import { sliteMcpTools } from './mcp/tools';

const savedList = JSON.parse(
	readFileSync(join(__dirname, 'mcp/tools.json'), 'utf8'),
) as { tools: { name: string }[] };
const replies = JSON.parse(
	readFileSync(join(__dirname, 'test-data/mcp-replies.json'), 'utf8'),
) as Record<
	| 'searchNotes'
	| 'searchUsers'
	| 'getUser'
	| 'listChannels'
	| 'missingNote'
	| 'noPermission'
	| 'missingThread',
	string
>;

// Replies Slite's MCP server sent on 2026-12-25 (names and addresses changed).

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

const paths = (tree: object, at = ''): string[] =>
	Object.entries(tree).flatMap(([key, value]) =>
		typeof value === 'function' ? [at + key] : paths(value, `${at}${key}.`),
	);

const fetchMock = jest.fn();
const realFetch = globalThis.fetch;
beforeEach(() => {
	fetchMock.mockReset();
	globalThis.fetch = fetchMock as unknown as typeof fetch;
});
afterEach(() => {
	globalThis.fetch = realFetch;
});
const answer = (body: string) =>
	fetchMock.mockImplementationOnce(
		async () =>
			new Response(body, { headers: { 'content-type': 'text/event-stream' } }),
	);
const { mcp } = slite({ authType: 'managed' }).endpoints!;
const ctx = { key: 'token', $getAccountId: async () => 'a' } as never;

describe('connected with an API key', () => {
	it('is the plugin it was: the REST operations and nothing else', () => {
		for (const plugin of [slite(), slite({ authType: 'api_key' })]) {
			expect(plugin.options?.authType).toBe('api_key');
			expect(paths(plugin.endpoints!).sort()).toEqual(
				Object.keys(sliteEndpointMeta).sort(),
			);
			expect(plugin.endpointMeta).toBe(sliteEndpointMeta);
			expect(plugin.endpointSchemas).toBe(sliteEndpointSchemas);
			expect(Object.keys(plugin.schema!.entities)).toEqual(['notes', 'tags']);
			expect(plugin.lockedEndpoints).toMatchObject({ needs: 'sign_in' });
			expect(plugin.lockedEndpoints?.paths).toHaveLength(49);
		}
	});
});

describe('connected with a sign-in', () => {
	const plugin = slite({ authType: 'managed' });

	it('has every tool but the feedback one, each with a schema', () => {
		const used = new Set<string>(
			Object.values(sliteMcpTools).map((t) => t.tool),
		);
		expect(
			savedList.tools.map((t) => t.name).filter((n) => !used.has(n)),
		).toEqual(['submit-feedback']);
		const operations = paths(plugin.endpoints!);
		expect(operations).toHaveLength(49);
		expect(operations.every((p) => /^mcp\.[a-z][A-Za-z]+$/.test(p))).toBe(true);
		expect(Object.keys(plugin.endpointMeta!).sort()).toEqual(operations.sort());
		expect(Object.keys(plugin.endpointSchemas!).sort()).toEqual(operations);
		expect(plugin.schema!.entities).toEqual({});
		expect(plugin.lockedEndpoints).toEqual({
			appName: 'Slite',
			needs: 'api_key',
			paths: Object.keys(sliteEndpointMeta),
		});
	});

	it('rates what a person can not take back, or others see, as destructive', () => {
		const level = (name: keyof typeof sliteMcpTools) =>
			sliteMcpTools[name].riskLevel;
		expect(level('searchNotes')).toBe('read');
		expect(level('createNote')).toBe('write');
		for (const name of [
			'archiveNote',
			'createCommentThread',
			'deleteComment',
			'deleteCommentThread',
			'editDocument',
			'replyToCommentThread',
			'updateNote',
		] as const) {
			expect(level(name)).toBe('destructive');
		}
	});

	it('refuses a REST operation and says a key has it', async () => {
		const { api } = createCorsair({ plugins: [plugin] }).slite;
		// Cast: the types already keep a signed-in client from naming it.
		const { tags } = api as unknown as {
			tags: { list: (args: object) => Promise<unknown> };
		};
		expect(Object.keys(api)).toEqual(['mcp']);
		await expect(tags.list({})).rejects.toThrow(
			'slite.tags.list works only when Slite is connected with an API key',
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('never uses a key from the options in place of the signed-in account', async () => {
		await expect(
			slite({ authType: 'managed', key: 'k' }).keyBuilder!(
				{ authType: 'managed', keys: {}, tenantId: 't' } as never,
				'endpoint',
			),
		).rejects.toThrow('auth-missing:slite:managed');
	});

	it('asks Corsair Hub for the token', async () => {
		await expect(
			plugin.keyBuilder!(
				{ authType: 'managed', keys: {}, tenantId: 't' } as never,
				'endpoint',
			),
		).rejects.toThrow('auth-missing:slite:managed');
		await expect(
			plugin.keyBuilder!(
				{
					authType: 'api_key',
					keys: { get_api_key: async () => null },
				} as never,
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
});

describe('tools', () => {
	it('sends a search to the MCP server and reads its answer', async () => {
		answer(replies.searchNotes);
		const found = await mcp.searchNotes(ctx, {
			query: 'start',
			hitsPerPage: 3,
		});
		expect(found).toMatchObject({
			data: {
				page: 0,
				nbPages: 7,
				results: [{ title: 'Start here' }, {}, {}],
			},
		});
		expect(found.text).toBeUndefined();
		const [url, init] = fetchMock.mock.calls[0];
		expect(url).toBe('https://api.slite.com/mcp');
		expect(init).toMatchObject({
			method: 'POST',
			redirect: 'manual',
			headers: { Authorization: 'Bearer token' },
		});
		expect(JSON.parse(init.body)).toEqual({
			jsonrpc: '2.0',
			id: 1,
			method: 'tools/call',
			params: {
				name: 'search-notes',
				arguments: { query: 'start', hitsPerPage: 3 },
			},
		});
	});

	it('reads users and empty lists', async () => {
		answer(replies.searchUsers);
		await expect(mcp.searchUsers(ctx, {})).resolves.toMatchObject({
			data: { users: [{ organizationRole: 'owner' }], hasNextPage: false },
		});
		answer(replies.getUser);
		await expect(
			mcp.getUser(ctx, { userId: 'user0000000001' }),
		).resolves.toMatchObject({ data: { id: 'user0000000001' } });
		answer(replies.listChannels);
		await expect(mcp.listChannels(ctx, {})).resolves.toEqual({
			data: { channels: [], nextCursor: null, hasNextPage: false, total: 0 },
		});
	});

	it.each([
		['missingNote', 'not_found'],
		['missingThread', 'not_found'],
		['noPermission', 'not_allowed'],
	] as const)(
		'says what went wrong without the words of %s',
		async (reply, kind) => {
			answer(replies[reply]);
			const error = await mcp
				.getNoteHistory(ctx, { noteId: 'xid_BDKwGCDdiy' })
				.catch((e: unknown) => e);
			expect(error).toMatchObject({ name: 'McpToolAPIError', kind });
			expect((error as Error).message).not.toContain('xid_');
		},
	);

	it('refuses wrong input before anything is sent', async () => {
		await expect(
			mcp.searchNotes(ctx, { query: 'a', hitsPerPage: 500 }),
		).rejects.toThrow(/hitsPerPage/);
		await expect(mcp.getNote(ctx, { note: 'x' } as never)).rejects.toThrow(
			/noteId/,
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});
});
