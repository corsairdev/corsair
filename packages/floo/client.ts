import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { request } from 'corsair/http';

export const FLOO_MCP_URL = 'https://api.getfloo.com/mcp';

/**
 * Calls one tool on Floo's remote MCP server (Streamable HTTP) using the
 * JSON-RPC `tools/call` method, with the Floo API key (FLOO_KEY) as a
 * bearer token. Returns the tool name and its parsed result: MCP text
 * content that parses as JSON is returned as JSON, otherwise as text.
 */
export async function callFlooTool(
	key: string,
	tool: string,
	args: Record<string, unknown>,
): Promise<{ tool: string; result: unknown }> {
	if (!key?.trim()) throw new AuthMissingError('floo', 'api_key');
	const config: OpenAPIConfig = {
		BASE: 'https://api.getfloo.com',
		VERSION: '1.0.0',
		WITH_CREDENTIALS: false,
		CREDENTIALS: 'omit',
		HEADERS: {
			Authorization: `Bearer ${key}`,
			Accept: 'application/json, text/event-stream',
		},
	};
	const options: ApiRequestOptions = {
		method: 'POST',
		url: '/mcp',
		body: {
			jsonrpc: '2.0',
			id: 1,
			method: 'tools/call',
			params: { name: tool, arguments: args },
		},
		mediaType: 'application/json',
	};
	const raw = await request<unknown>(config, options, {
		rateLimitConfig: {
			enabled: true,
			maxRetries: 3,
			initialRetryDelay: 1000,
			backoffMultiplier: 2,
			headerNames: { retryAfter: 'Retry-After' },
		},
	});
	const text = (
		raw as { result?: { content?: { type?: string; text?: string }[] } }
	)?.result?.content?.find((part) => part.type === 'text')?.text;
	if (text === undefined) return { tool, result: raw };
	try {
		return { tool, result: JSON.parse(text) };
	} catch {
		return { tool, result: text };
	}
}
