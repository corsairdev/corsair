import { setTimeout as delay } from 'node:timers/promises';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import {
	StreamableHTTPClientTransport,
	StreamableHTTPError,
} from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import { ApiError } from 'corsair/http';

const MCP_URL = 'https://mcp.metaview.ai/mcp';
const CONNECT_TIMEOUT_MS = 15_000;
const MAX_RETRY_WAIT_MS = 10_000;
const SECRET_FIELD =
	/^(?:authorization|apikey|api[-_]?key|token|access[-_]?token|refresh[-_]?token|secret|password|passcode|private[-_]?key|ssn|social[-_]?security[-_]?number|bank[-_]?account[-_]?number)$/i;
const SIGNED_QUERY =
	/[?&](?:api[-_]?key|token|access[-_]?token|signature|x-amz-signature|sig)=/i;
const URL_PATTERN = /https?:\/\/[^\s"'<>]+/gi;

function publicResult(value: unknown, key: string, depth = 0): unknown {
	if (depth > 64) return undefined;
	if (typeof value === 'string') {
		return value
			.replaceAll(key, '[REDACTED]')
			.replace(URL_PATTERN, (url) =>
				SIGNED_QUERY.test(url) ? '[REDACTED]' : url,
			);
	}
	if (Array.isArray(value))
		return value.map((item) => publicResult(item, key, depth + 1));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([field]) => !SECRET_FIELD.test(field))
			.map(([field, item]) => [field, publicResult(item, key, depth + 1)]),
	);
}

function readRetryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const milliseconds = /^\d+$/.test(header)
		? Number(header) * 1000
		: Math.max(0, Date.parse(header) - Date.now());
	return Number.isFinite(milliseconds) ? milliseconds : undefined;
}

function requestError(status: number, retryAfter?: number) {
	return new ApiError(
		{ method: 'POST', url: '/mcp' },
		{ url: MCP_URL, status, ok: false, statusText: '', body: undefined },
		`Metaview request failed (HTTP ${status}).`,
		{ retryAfter },
	);
}

async function fetchMetaview(url: string | URL, init?: RequestInit) {
	let waited = 0;
	for (let attempt = 0; ; attempt++) {
		const response = await fetch(url, init);
		if (response.status !== 429) return response;
		const retryAfter = readRetryAfter(response);
		await response.body?.cancel().catch(() => undefined);
		if (
			attempt >= 3 ||
			retryAfter === undefined ||
			waited + retryAfter > MAX_RETRY_WAIT_MS
		)
			throw requestError(429, retryAfter);
		waited += retryAfter;
		await delay(retryAfter, undefined, { signal: init?.signal ?? undefined });
	}
}

async function connect(
	client: Client,
	transport: StreamableHTTPClientTransport,
) {
	let timer: ReturnType<typeof setTimeout> | undefined;
	try {
		await Promise.race([
			client.connect(transport, { timeout: CONNECT_TIMEOUT_MS }),
			new Promise<never>((_, reject) => {
				timer = setTimeout(
					() => reject(new Error('Metaview MCP connection timed out.')),
					CONNECT_TIMEOUT_MS,
				);
			}),
		]);
	} finally {
		clearTimeout(timer);
	}
}

export async function callMetaviewTool(
	name: string,
	args: Record<string, unknown>,
	key: string,
	timeout: number,
) {
	const client = new Client({ name: 'corsair-metaview', version: '1.0.0' });
	const transport = new StreamableHTTPClientTransport(new URL(MCP_URL), {
		fetch: fetchMetaview,
		requestInit: {
			headers: { Authorization: `Bearer ${key}` },
			redirect: 'error',
		},
	});
	try {
		await connect(client, transport);
		const result = await client.callTool({ name, arguments: args }, undefined, {
			timeout,
		});
		if (result.isError) throw new Error('Metaview reported a tool error.');
		if (result.structuredContent !== undefined)
			return publicResult(result.structuredContent, key);
		if (!Array.isArray(result.content))
			throw new Error('Metaview returned no tool data.');
		const text = result.content
			.flatMap((part) => {
				if (
					part &&
					typeof part === 'object' &&
					'type' in part &&
					part.type === 'text' &&
					'text' in part &&
					typeof part.text === 'string'
				)
					return [part.text];
				return [];
			})
			.join('\n')
			.trim();
		if (!text) throw new Error('Metaview returned no tool data.');
		let data: unknown = text;
		try {
			data = JSON.parse(text) as unknown;
		} catch {
			// MCP tools can include their result as plain text.
		}
		return publicResult(data, key);
	} catch (error) {
		if (error instanceof ApiError) throw error;
		if (error instanceof StreamableHTTPError && error.code && error.code > 0)
			throw requestError(error.code);
		if (
			error instanceof Error &&
			(error.message === 'Metaview reported a tool error.' ||
				error.message === 'Metaview returned no tool data.' ||
				error.message === 'Metaview MCP connection timed out.')
		)
			throw error;
		throw new Error('Metaview MCP request did not complete.');
	} finally {
		await client.close().catch(() => undefined);
	}
}
