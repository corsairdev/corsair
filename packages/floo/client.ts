import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

export const FLOO_MCP_URL = 'https://api.getfloo.com/mcp';

// Streamable HTTP: the client sends `initialize` first and then carries the
// session the server assigns (Mcp-Session-Id) and the negotiated revision on
// every later request.
const MCP_PROTOCOL_VERSION = '2025-06-18';
const MCP_CLIENT_INFO = { name: 'corsair-floo', version: '0.1.0' };
const REQUEST_TIMEOUT_MS = 60_000;
const MAX_ERROR_TEXT = 500;

type JsonRpcResponse = {
	jsonrpc?: string;
	id?: number;
	// unknown: each Floo tool returns its own shape; callers narrow it.
	result?: unknown;
	error?: { code?: number; message?: string };
};

type ToolResult = {
	isError?: boolean;
	content?: { type?: string; text?: string }[];
};

function describe(prefix: string, text: string | undefined): string {
	const detail = text?.replace(/\s+/g, ' ').trim().slice(0, MAX_ERROR_TEXT);
	return detail ? `${prefix}: ${detail}` : prefix;
}

function retryAfterMs(header: string | null): number | undefined {
	if (!header) return undefined;
	const seconds = Number(header);
	return Number.isFinite(seconds) ? seconds * 1000 : undefined;
}

// An HTTP failure becomes core's ApiError, so the 401 and 429 handlers and
// core's token refresh see its status. Only the method and URL are kept: the
// request body can hold an env var value.
function apiError(
	status: number,
	statusText: string,
	message: string,
	retryAfter?: number,
) {
	return new ApiError(
		{ method: 'POST', url: FLOO_MCP_URL },
		{ url: FLOO_MCP_URL, ok: false, status, statusText, body: undefined },
		message,
		{ retryAfter },
	);
}

async function postRpc(
	key: string,
	body: Record<string, unknown>,
	session: Record<string, string> = {},
): Promise<Response> {
	let response: Response;
	try {
		response = await fetch(FLOO_MCP_URL, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Accept: 'application/json, text/event-stream',
				Authorization: `Bearer ${key}`,
				...session,
			},
			body: JSON.stringify(body),
			signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
		});
	} catch {
		// fetch's own message can quote header values, so it is not copied.
		throw new Error('Failed to reach the Floo MCP server');
	}
	if (!response.ok) {
		await response.body?.cancel().catch(() => undefined);
		throw apiError(
			response.status,
			response.statusText,
			`Floo MCP server returned HTTP ${response.status}`,
			retryAfterMs(response.headers.get('retry-after')),
		);
	}
	return response;
}

// The server may answer with one JSON document or an SSE stream whose `data:`
// frames carry the JSON-RPC reply; the stream can stay open after the reply,
// so it is read until the matching id arrives and then cancelled.
async function readRpcResponse(
	response: Response,
	expectedId: number,
): Promise<JsonRpcResponse> {
	const contentType = response.headers.get('content-type') ?? '';
	if (!contentType.includes('text/event-stream')) {
		let payload: JsonRpcResponse;
		try {
			payload = (await response.json()) as JsonRpcResponse;
		} catch {
			throw new Error('Failed to parse the Floo MCP response');
		}
		if (payload.id !== expectedId) {
			throw new Error(`Floo MCP server sent no reply to request ${expectedId}`);
		}
		return payload;
	}
	const reader = response.body?.getReader();
	if (!reader) throw new Error('Floo MCP server sent an empty SSE response');
	const decoder = new TextDecoder();
	let buffer = '';
	try {
		for (;;) {
			const { done, value } = await reader.read();
			buffer += decoder.decode(value ?? new Uint8Array(), { stream: !done });
			const frames = buffer.split(/\r?\n\r?\n/);
			buffer = done ? '' : (frames.pop() ?? '');
			for (const frame of frames) {
				const data = frame
					.split(/\r?\n/)
					.filter((line) => line.startsWith('data:'))
					.map((line) => line.slice(5).trim());
				if (!data.length) continue;
				let parsed: JsonRpcResponse;
				try {
					parsed = JSON.parse(data.join('\n')) as JsonRpcResponse;
				} catch {
					continue;
				}
				if (
					parsed.id === expectedId &&
					(parsed.result !== undefined || parsed.error !== undefined)
				) {
					return parsed;
				}
			}
			if (done) break;
		}
	} finally {
		reader.cancel().catch(() => undefined);
	}
	throw new Error(`Floo MCP server sent no reply to request ${expectedId}`);
}

// `sensitive` drops the server's text from the error: a call that carries a
// secret (set_env_var's value) can have it echoed back in that text.
function assertRpcOk(payload: JsonRpcResponse, sensitive = false): unknown {
	if (payload.error) {
		throw new Error(
			sensitive
				? 'Floo MCP request failed'
				: describe('Floo MCP request failed', payload.error.message),
		);
	}
	return payload.result;
}

/**
 * Calls one tool on Floo's remote MCP server (Streamable HTTP) with the Floo
 * API key (FLOO_KEY) as a bearer token: `initialize`, the
 * `notifications/initialized` acknowledgement, then `tools/call`, in a fresh
 * session per operation. Returns the tool name and its parsed result: MCP text
 * content that parses as JSON is returned as JSON, otherwise as text. A
 * JSON-RPC error or a tool result marked `isError` throws. With `sensitive`,
 * the error carries no server text, since it may quote an argument.
 */
export async function callFlooTool(
	key: string,
	tool: string,
	args: Record<string, unknown>,
	options: { sensitive?: boolean } = {},
): Promise<{ tool: string; result: unknown }> {
	if (!key?.trim()) throw new AuthMissingError('floo', 'api_key');

	const init = await postRpc(key, {
		jsonrpc: '2.0',
		id: 1,
		method: 'initialize',
		params: {
			protocolVersion: MCP_PROTOCOL_VERSION,
			capabilities: {},
			clientInfo: MCP_CLIENT_INFO,
		},
	});
	assertRpcOk(await readRpcResponse(init, 1));
	const sessionId = init.headers.get('mcp-session-id');
	const session: Record<string, string> = {
		...(sessionId ? { 'mcp-session-id': sessionId } : {}),
		'mcp-protocol-version': MCP_PROTOCOL_VERSION,
	};

	const ack = await postRpc(
		key,
		{ jsonrpc: '2.0', method: 'notifications/initialized' },
		session,
	);
	await ack.body?.cancel().catch(() => undefined);

	const call = await postRpc(
		key,
		{
			jsonrpc: '2.0',
			id: 2,
			method: 'tools/call',
			params: { name: tool, arguments: args },
		},
		session,
	);
	const result = assertRpcOk(
		await readRpcResponse(call, 2),
		options.sensitive,
	) as ToolResult | undefined;
	const texts = (result?.content ?? [])
		.filter((part) => part.type === 'text' && typeof part.text === 'string')
		.map((part) => part.text as string);
	if (result?.isError) {
		throw new Error(
			options.sensitive
				? 'Floo tool reported an error'
				: describe('Floo tool reported an error', texts.join(' ')),
		);
	}
	const text = texts[0];
	if (text === undefined) return { tool, result };
	try {
		return { tool, result: JSON.parse(text) };
	} catch {
		return { tool, result: text };
	}
}
