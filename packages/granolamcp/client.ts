import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { GranolaMcpToolResult } from './endpoints/types';

/**
 * A failure Granola reports inside a 200 reply: a JSON-RPC protocol error
 * (`code` is its JSON-RPC code, e.g. -32602 for an unknown tool) or a tool
 * result with `isError` (paid-plan limits, input Granola rejected). HTTP
 * failures are not wrapped: they stay core's `ApiError`, whose `status` and
 * `retryAfter` drive the 429 handler and the OAuth refresh after a 401.
 */
export class GranolaMcpAPIError extends Error {
	constructor(
		message: string,
		public readonly code?: string,
	) {
		super(message);
		this.name = 'GranolaMcpAPIError';
	}
}

const GRANOLA_MCP_BASE = 'https://mcp.granola.ai';
const GRANOLA_MCP_PATH = '/mcp';

// The revision the Streamable HTTP transport is documented for; Granola
// accepts it (and newer ones) without an `initialize` handshake.
const MCP_PROTOCOL_VERSION = '2025-06-18';

// Granola Chat answers (meetings.query) and long transcript pages take longer
// than core's 20 s default.
const REQUEST_TIMEOUT_MS = 60_000;

const RPC_ID = 1;

type JsonRpcReply = {
	jsonrpc?: string;
	id?: number | string | null;
	// unknown: a tool result is checked against GranolaMcpToolResultSchema by
	// each endpoint; only its envelope is read here.
	result?: unknown;
	error?: { code?: number; message?: string };
};

// Provider messages can quote a transcript line, note text or a search query.
// Only expose fixed guidance and the numeric JSON-RPC code to callers and logs.
function describe(prefix: string, toolName: string, text?: string): string {
	if (toolName === 'create_meeting_note_from_transcript') {
		return (
			prefix +
			'. Check the speaker and timestamp format and split long transcripts into parts of at most 100,000 characters.'
		);
	}
	if (
		typeof text === 'string' &&
		/only available to paid Granola tiers/i.test(text)
	) {
		return prefix + '. This operation requires a paid Granola plan.';
	}
	return prefix;
}

function isRpcReply(value: unknown): value is JsonRpcReply {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// Granola answers a POST with an SSE stream (`event: message` / `data: {...}`)
// that it closes after the reply; core's request() reads that as text. A plain
// JSON reply arrives already parsed. Either way the reply is the frame whose
// id matches the request.
// unknown: request() returns whatever the server sent; this narrows it.
export function parseRpcReply(body: unknown): JsonRpcReply {
	if (isRpcReply(body)) {
		if (body.id !== RPC_ID) {
			throw new GranolaMcpAPIError(
				'Granola MCP returned a mismatched JSON-RPC response ID',
			);
		}
		return body;
	}
	if (typeof body !== 'string') {
		throw new GranolaMcpAPIError('Granola MCP server returned an empty reply');
	}
	for (const frame of body.split(/\r?\n\r?\n/)) {
		const data = frame
			.split(/\r?\n/)
			.filter((line) => line.startsWith('data:'))
			.map((line) => line.slice(5).trim())
			.join('\n');
		if (!data) continue;
		let parsed: unknown;
		try {
			parsed = JSON.parse(data);
		} catch {
			continue;
		}
		if (isRpcReply(parsed) && parsed.id === RPC_ID) return parsed;
	}
	throw new GranolaMcpAPIError(
		'Granola MCP server reply did not contain a JSON-RPC response',
	);
}

/**
 * Calls one Granola MCP tool with `tools/call` and returns its CallToolResult.
 * Granola's server is stateless (it issues no `Mcp-Session-Id`), so each call
 * is a single POST without an `initialize` handshake.
 */
export async function callGranolaMcpTool(
	accessToken: string,
	toolName: string,
	// MCP `tools/call` arguments are an open object; each endpoint validates its
	// documented fields with zod first and forwards the validated object.
	args: Record<string, unknown>,
): Promise<GranolaMcpToolResult> {
	if (!accessToken) {
		throw new AuthMissingError('granolamcp', 'oauth_2');
	}

	const config: OpenAPIConfig = {
		BASE: GRANOLA_MCP_BASE,
		VERSION: MCP_PROTOCOL_VERSION,
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		TOKEN: accessToken,
		TIMEOUT: REQUEST_TIMEOUT_MS,
		HEADERS: {
			Accept: 'application/json, text/event-stream',
			'MCP-Protocol-Version': MCP_PROTOCOL_VERSION,
		},
	};
	const requestOptions: ApiRequestOptions = {
		method: 'POST',
		url: GRANOLA_MCP_PATH,
		body: {
			jsonrpc: '2.0',
			id: RPC_ID,
			method: 'tools/call',
			params: { name: toolName, arguments: args },
		},
		mediaType: 'application/json',
	};

	let raw: unknown;
	try {
		raw = await request<unknown>(config, requestOptions);
	} catch (error) {
		// HTTP errors (401, 429, 5xx) stay core's ApiError so refresh-and-retry
		// and the 429 handler still see status and Retry-After, but without the
		// request body: its tool arguments can hold a whole transcript or note.
		if (error instanceof ApiError) {
			throw new ApiError(
				{ ...error.request, body: undefined },
				{
					url: error.url,
					ok: false,
					status: error.status,
					statusText: error.statusText,
					body: error.body,
				},
				error.message,
				{
					retryAfter: error.retryAfter,
					rateLimitReset: error.rateLimitReset,
					rateLimitRemaining: error.rateLimitRemaining,
					rateLimitLimit: error.rateLimitLimit,
				},
			);
		}
		throw error;
	}
	const reply = parseRpcReply(raw);

	if (reply.error) {
		throw new GranolaMcpAPIError(
			describe('Granola MCP request failed', toolName, reply.error.message),
			typeof reply.error.code === 'number'
				? String(reply.error.code)
				: undefined,
		);
	}

	const result = reply.result as GranolaMcpToolResult | undefined;
	if (!result || !Array.isArray(result.content)) {
		throw new GranolaMcpAPIError(
			`Granola MCP tool ${toolName} returned no result`,
		);
	}
	if (result.isError) {
		const text = result.content
			.filter((block) => block.type === 'text' && block.text)
			.map((block) => block.text)
			.join(' ');
		throw new GranolaMcpAPIError(
			describe(
				`Granola MCP tool ${toolName} reported an error`,
				toolName,
				text,
			),
		);
	}
	return result;
}
