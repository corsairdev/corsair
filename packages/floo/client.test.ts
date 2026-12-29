import { ApiError } from 'corsair/http';
import { callFlooTool, FLOO_MCP_URL } from './client';

type Sent = { url: string; headers: Record<string, string>; body: unknown };

function jsonReply(body: unknown, headers: Record<string, string> = {}) {
	return new Response(JSON.stringify(body), {
		status: 200,
		headers: { 'content-type': 'application/json', ...headers },
	});
}

function sseReply(frames: unknown[]) {
	const text = frames
		.map((f) => `event: message\ndata: ${JSON.stringify(f)}\n\n`)
		.join('');
	return new Response(text, {
		status: 200,
		headers: { 'content-type': 'text/event-stream' },
	});
}

const initOk = (headers: Record<string, string> = {}) =>
	jsonReply(
		{
			jsonrpc: '2.0',
			id: 1,
			result: { protocolVersion: '2025-06-18', capabilities: {} },
		},
		headers,
	);
const accepted = () => new Response(null, { status: 202 });

function mockFetch(replies: Response[]) {
	const sent: Sent[] = [];
	const fn = jest.fn(async (url: string, init: RequestInit) => {
		sent.push({
			url,
			headers: init.headers as Record<string, string>,
			body: JSON.parse(String(init.body)),
		});
		const next = replies.shift();
		if (!next) throw new Error('unexpected request');
		return next;
	});
	global.fetch = fn as unknown as typeof fetch;
	return sent;
}

const realFetch = global.fetch;
afterEach(() => {
	global.fetch = realFetch;
});

describe('callFlooTool', () => {
	it('initializes a session, then calls the tool with the session header', async () => {
		const sent = mockFetch([
			initOk({ 'mcp-session-id': 'sess-1' }),
			accepted(),
			jsonReply({
				jsonrpc: '2.0',
				id: 2,
				result: { content: [{ type: 'text', text: '[{"id":"app_1"}]' }] },
			}),
		]);
		const out = await callFlooTool('k-test', 'list_apps', { org_id: 'o1' });
		expect(out).toEqual({ tool: 'list_apps', result: [{ id: 'app_1' }] });
		expect(sent.map((s) => (s.body as { method: string }).method)).toEqual([
			'initialize',
			'notifications/initialized',
			'tools/call',
		]);
		expect(sent.every((s) => s.url === FLOO_MCP_URL)).toBe(true);
		expect(sent[0]?.headers.Authorization).toBe('Bearer k-test');
		expect(sent[0]?.headers['mcp-session-id']).toBeUndefined();
		expect(sent[2]?.headers['mcp-session-id']).toBe('sess-1');
		expect(sent[2]?.headers['mcp-protocol-version']).toBe('2025-06-18');
		expect(sent[2]?.body).toEqual({
			jsonrpc: '2.0',
			id: 2,
			method: 'tools/call',
			params: { name: 'list_apps', arguments: { org_id: 'o1' } },
		});
	});

	it('reads replies sent as an SSE stream', async () => {
		mockFetch([
			sseReply([{ jsonrpc: '2.0', id: 1, result: {} }]),
			accepted(),
			sseReply([
				{ jsonrpc: '2.0', method: 'notifications/progress', params: {} },
				{
					jsonrpc: '2.0',
					id: 2,
					result: { content: [{ type: 'text', text: 'plain text' }] },
				},
			]),
		]);
		await expect(
			callFlooTool('k-test', 'get_logs', { app_id: 'a1' }),
		).resolves.toEqual({
			tool: 'get_logs',
			result: 'plain text',
		});
	});

	it('throws on a JSON-RPC error instead of returning it as a result', async () => {
		mockFetch([
			initOk(),
			accepted(),
			jsonReply({
				jsonrpc: '2.0',
				id: 2,
				error: { code: -32602, message: 'Unknown tool' },
			}),
		]);
		await expect(callFlooTool('k-test', 'nope', {})).rejects.toThrow(
			'Floo MCP request failed: Unknown tool',
		);
	});

	it('throws when the tool result is marked isError', async () => {
		mockFetch([
			initOk(),
			accepted(),
			jsonReply({
				jsonrpc: '2.0',
				id: 2,
				result: {
					isError: true,
					content: [{ type: 'text', text: 'app not found' }],
				},
			}),
		]);
		await expect(
			callFlooTool('k-test', 'list_deploys', { app_id: 'x' }),
		).rejects.toThrow('Floo tool reported an error: app not found');
	});

	it('turns an HTTP 401 or 429 into an ApiError with its status', async () => {
		mockFetch([new Response('{"detail":"Invalid API key."}', { status: 401 })]);
		const error = await callFlooTool('k-test', 'list_orgs', {}).catch((e) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(401);

		mockFetch([
			new Response('', { status: 429, headers: { 'retry-after': '3' } }),
		]);
		const limited = await callFlooTool('k-test', 'list_orgs', {}).catch(
			(e) => e,
		);
		expect(limited).toBeInstanceOf(ApiError);
		expect(limited.status).toBe(429);
		expect(limited.retryAfter).toBe(3000);
	});

	it('never puts the key or the request body in an error message', async () => {
		mockFetch([new Response('', { status: 500 })]);
		const error = await callFlooTool('k-secret', 'set_env_var', {
			app_id: 'a1',
			key: 'DB_PASSWORD',
			value: 'hunter2',
		}).catch((e) => e);
		expect(String(error.message)).not.toContain('k-secret');
		expect(JSON.stringify(error)).not.toContain('hunter2');
	});

	it('refuses an empty key before any request', async () => {
		const sent = mockFetch([]);
		await expect(callFlooTool('  ', 'list_orgs', {})).rejects.toThrow();
		expect(sent).toHaveLength(0);
	});
	it('keeps the server text out of errors for a sensitive call', async () => {
		mockFetch([
			initOk(),
			accepted(),
			jsonReply({
				jsonrpc: '2.0',
				id: 2,
				result: {
					isError: true,
					content: [{ type: 'text', text: 'value sample-secret rejected' }],
				},
			}),
		]);
		const error = (await callFlooTool(
			'k-test',
			'set_env_var',
			{ body: { key: 'TOKEN', value: 'sample-secret' } },
			{ sensitive: true },
		).catch((caught: unknown) => caught)) as Error;
		expect(error.message).toBe('Floo tool reported an error');
		expect(error.message).not.toContain('sample-secret');
	});

	it('keeps a JSON-RPC error message out of a sensitive call', async () => {
		mockFetch([
			initOk(),
			accepted(),
			jsonReply({
				jsonrpc: '2.0',
				id: 2,
				error: { code: -32602, message: 'bad value sample-secret' },
			}),
		]);
		await expect(
			callFlooTool(
				'k-test',
				'set_env_var',
				{ body: { key: 'TOKEN', value: 'sample-secret' } },
				{ sensitive: true },
			),
		).rejects.toThrow(/^Floo MCP request failed$/);
	});
});
