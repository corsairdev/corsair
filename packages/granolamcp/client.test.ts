import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import {
	callGranolaMcpTool,
	GranolaMcpAPIError,
	parseRpcReply,
} from './client';

// The shared HTTP boundary is core's request(), which calls global fetch.
const fetchMock = jest.fn<
	Promise<Response>,
	Parameters<typeof globalThis.fetch>
>();

// Granola answers tools/call with an SSE stream that it closes after the reply.
function sseResponse(payload: unknown, status = 200): Response {
	return new Response(`event: message\ndata: ${JSON.stringify(payload)}\n\n`, {
		status,
		headers: { 'content-type': 'text/event-stream' },
	});
}

function jsonResponse(payload: unknown, status = 200): Response {
	return new Response(JSON.stringify(payload), {
		status,
		headers: { 'content-type': 'application/json' },
	});
}

const okResult = {
	content: [{ type: 'text', text: '{"templates":[]}' }],
};

beforeEach(() => {
	fetchMock.mockReset();
	globalThis.fetch = fetchMock as typeof globalThis.fetch;
});

describe('callGranolaMcpTool', () => {
	it('sends one tools/call POST to https://mcp.granola.ai/mcp with the bearer token', async () => {
		fetchMock.mockResolvedValueOnce(
			sseResponse({ jsonrpc: '2.0', id: 1, result: okResult }),
		);

		const result = await callGranolaMcpTool('token-123', 'list_templates', {
			include_instructions: false,
		});

		expect(result).toEqual(okResult);
		expect(fetchMock).toHaveBeenCalledTimes(1);
		const [url, init] = fetchMock.mock.calls[0]!;
		expect(String(url)).toBe('https://mcp.granola.ai/mcp');
		expect(init?.method).toBe('POST');
		const headers = new Headers(init?.headers);
		expect(headers.get('authorization')).toBe('Bearer token-123');
		expect(headers.get('accept')).toBe('application/json, text/event-stream');
		expect(headers.get('mcp-protocol-version')).toBe('2025-06-18');
		expect(headers.get('content-type')).toBe('application/json');
		expect(JSON.parse(String(init?.body))).toEqual({
			jsonrpc: '2.0',
			id: 1,
			method: 'tools/call',
			params: {
				name: 'list_templates',
				arguments: { include_instructions: false },
			},
		});
	});

	it('reads a plain JSON reply as well as an SSE reply', async () => {
		fetchMock.mockResolvedValueOnce(
			jsonResponse({ jsonrpc: '2.0', id: 1, result: okResult }),
		);
		await expect(
			callGranolaMcpTool('token-123', 'list_templates', {}),
		).resolves.toEqual(okResult);
	});

	it('raises a JSON-RPC error as GranolaMcpAPIError with its code', async () => {
		fetchMock.mockResolvedValueOnce(
			sseResponse({
				jsonrpc: '2.0',
				id: 1,
				error: { code: -32602, message: 'Tool no_such_tool not found' },
			}),
		);

		const error = await callGranolaMcpTool(
			'token-123',
			'no_such_tool',
			{},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(GranolaMcpAPIError);
		expect((error as GranolaMcpAPIError).code).toBe('-32602');
		expect((error as Error).message).toBe('Granola MCP request failed');
	});

	it('returns safe guidance when a tool requires a paid plan', async () => {
		fetchMock.mockResolvedValueOnce(
			sseResponse({
				jsonrpc: '2.0',
				id: 1,
				result: {
					content: [
						{
							type: 'text',
							text: 'Searching transcripts is only available to paid Granola tiers.',
						},
					],
					isError: true,
				},
			}),
		);

		await expect(
			callGranolaMcpTool('token-123', 'search_transcripts', { query: 'x' }),
		).rejects.toThrow(
			'Granola MCP tool search_transcripts reported an error. This operation requires a paid Granola plan.',
		);
	});

	it.each([
		{ error: { code: -32602, message: 'private transcript line' } },
		{
			result: {
				isError: true,
				content: [{ type: 'text', text: 'private transcript line' }],
			},
		},
	])('keeps rejected transcript lines out of errors', async (reply) => {
		fetchMock.mockResolvedValueOnce(
			sseResponse({ jsonrpc: '2.0', id: 1, ...reply }),
		);
		const call = callGranolaMcpTool(
			't',
			'create_meeting_note_from_transcript',
			{ transcript: 'private transcript line' },
		);
		await expect(call).rejects.toThrow('split long transcripts');
		await expect(call).rejects.not.toThrow('private transcript line');
	});

	it('lets a 401 through as core ApiError so core can refresh the OAuth token', async () => {
		fetchMock.mockResolvedValueOnce(
			jsonResponse({ message: 'Unauthorized' }, 401),
		);

		const error = await callGranolaMcpTool(
			'expired',
			'get_account_info',
			{},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(401);
		// The token never reaches the error message.
		expect((error as Error).message).not.toContain('expired');
	});

	it('keeps tool arguments out of an HTTP error and keeps its status', async () => {
		fetchMock.mockResolvedValueOnce(
			jsonResponse({ message: 'Unauthorized' }, 401),
		);

		const error = await callGranolaMcpTool(
			't',
			'create_meeting_note_from_transcript',
			{ transcript: 'private transcript line' },
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(401);
		expect((error as ApiError).request.body).toBeUndefined();
		expect(JSON.stringify(error)).not.toContain('private transcript line');
	});

	it('throws AuthMissingError without calling Granola when there is no token', async () => {
		await expect(
			callGranolaMcpTool('', 'get_account_info', {}),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('rejects a reply with no result', async () => {
		fetchMock.mockResolvedValueOnce(sseResponse({ jsonrpc: '2.0', id: 1 }));
		await expect(
			callGranolaMcpTool('t', 'get_account_info', {}),
		).rejects.toThrow('Granola MCP tool get_account_info returned no result');
	});
});

describe('parseRpcReply', () => {
	it('picks the frame whose id matches the request and skips other frames', () => {
		const body = [
			'event: message\ndata: {"jsonrpc":"2.0","method":"notifications/progress","params":{}}',
			'event: message\ndata: not json',
			`event: message\ndata: ${JSON.stringify({ jsonrpc: '2.0', id: 1, result: okResult })}`,
			'',
		].join('\n\n');
		expect(parseRpcReply(body).result).toEqual(okResult);
	});

	it('rejects a plain JSON response for a different request', () => {
		expect(() =>
			parseRpcReply({ jsonrpc: '2.0', id: 2, result: okResult }),
		).toThrow('mismatched JSON-RPC response ID');
	});

	it('accepts CRLF line breaks', () => {
		const body = `event: message\r\ndata: ${JSON.stringify({ jsonrpc: '2.0', id: 1, result: okResult })}\r\n\r\n`;
		expect(parseRpcReply(body).result).toEqual(okResult);
	});

	it('throws when the stream holds no JSON-RPC response', () => {
		expect(() => parseRpcReply('event: ping\n\n')).toThrow(GranolaMcpAPIError);
		expect(() => parseRpcReply(undefined)).toThrow(
			'Granola MCP server returned an empty reply',
		);
	});
});
