import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import {
	StreamableHTTPClientTransport,
	StreamableHTTPError,
} from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import { ApiError } from 'corsair/http';

const MCP_URL = 'https://mcp.metaview.ai/mcp';
const SECRET_FIELD =
	/^(?:authorization|apikey|api[-_]?key|token|access[-_]?token|refresh[-_]?token|secret|password|passcode|private[-_]?key|ssn|social[-_]?security[-_]?number|bank[-_]?account[-_]?number)$/i;
const SIGNED_QUERY =
	/[?&](?:api[-_]?key|token|access[-_]?token|signature|x-amz-signature|sig)=/i;
const URL_PATTERN = /https?:\/\/[^\s"'<>]+/gi;

function publicResult(value: unknown, depth = 0): unknown {
	if (depth > 64) return undefined;
	if (typeof value === 'string') {
		return value.replace(URL_PATTERN, (url) =>
			SIGNED_QUERY.test(url) ? '[REDACTED]' : url,
		);
	}
	if (Array.isArray(value))
		return value.map((item) => publicResult(item, depth + 1));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([field]) => !SECRET_FIELD.test(field))
			.map(([field, item]) => [field, publicResult(item, depth + 1)]),
	);
}

export async function callMetaviewTool(
	name: string,
	args: Record<string, unknown>,
	key: string,
	timeout: number,
) {
	const client = new Client({ name: 'corsair-metaview', version: '1.0.0' });
	const transport = new StreamableHTTPClientTransport(new URL(MCP_URL), {
		requestInit: {
			headers: { Authorization: `Bearer ${key}` },
			redirect: 'error',
		},
	});
	try {
		await client.connect(transport, { timeout: 15_000 });
		const result = await client.callTool({ name, arguments: args }, undefined, {
			timeout,
		});
		if (result.isError) throw new Error('Metaview reported a tool error.');
		if (result.structuredContent !== undefined)
			return publicResult(result.structuredContent);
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
		return publicResult(data);
	} catch (error) {
		if (error instanceof StreamableHTTPError && error.code && error.code > 0) {
			throw new ApiError(
				{ method: 'POST', url: '/mcp' },
				{
					url: MCP_URL,
					status: error.code,
					ok: false,
					statusText: '',
					body: undefined,
				},
				`Metaview request failed (HTTP ${error.code}).`,
			);
		}
		if (
			error instanceof Error &&
			(error.message === 'Metaview reported a tool error.' ||
				error.message === 'Metaview returned no tool data.')
		)
			throw error;
		throw new Error('Metaview MCP request did not complete.');
	} finally {
		await client.close().catch(() => undefined);
	}
}
