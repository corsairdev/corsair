import { ApiError } from 'corsair/http';
import { z } from 'zod';

type Query = Record<
	string,
	string | number | boolean | readonly string[] | undefined
>;
export type Request = {
	method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
	body?: object;
	path: string;
	query?: Query;
	tool?:
		| 'list_knowledge_bases'
		| 'list_knowledge_base_documents'
		| 'get_knowledge_base_document'
		| 'search_knowledge_base';
	args?: object;
	rpc?: object;
	session?: string;
	version?: string;
};
function retryAfter(response: Response) {
	const value = response.headers.get('retry-after');
	if (!value) return undefined;
	const delay = /^\d+$/.test(value)
		? Number(value) * 1000
		: Date.parse(value) - Date.now();
	return Number.isFinite(delay) ? Math.max(0, delay) : undefined;
}

// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function send(
	credential: string,
	request: Request,
): Promise<unknown> {
	if (request.tool) return knowledge(credential, request.tool, request.args);
	const url = new URL('https://api.greptile.com/' + request.path);
	const headers: Record<string, string> = {
		Authorization: 'Bearer ' + credential,
		Accept: 'application/json',
	};
	for (const [name, value] of Object.entries(request.query ?? {})) {
		if (value === undefined) continue;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(name, String(item));
	}
	const { method } = request;
	if (request.body) headers['Content-Type'] = 'application/json';
	if (request.rpc) {
		headers.Accept = 'application/json, text/event-stream';
		headers['Content-Type'] = 'application/json';
		if (request.session) headers['Mcp-Session-Id'] = request.session;
		if (request.version) headers['MCP-Protocol-Version'] = request.version;
	}
	let response: Response;
	try {
		response = await fetch(url, {
			method,
			headers,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(30000),
			body: JSON.stringify(request.rpc ?? request.body),
		});
	} catch {
		throw new Error('Greptile request failed.');
	}
	if (!response.ok) {
		await response.body?.cancel().catch(() => {});
		throw new ApiError(
			{ url: '/', method },
			{
				url: '/',
				status: response.status,
				statusText: 'Request failed',
				ok: false,
				body: undefined,
			},
			'Greptile request failed (' + response.status + ').',
			{ retryAfter: retryAfter(response) },
		);
	}
	if (method === 'DELETE' && response.status === 204) return { deleted: true };
	if (request.rpc) {
		if (!('id' in request.rpc)) {
			await response.body?.cancel().catch(() => {});
			return undefined;
		}
		try {
			const envelope = await readRpc(response, request.rpc.id);
			return {
				session: response.headers.get('mcp-session-id') ?? undefined,
				result: envelope,
			};
		} catch {
			throw new Error('Unexpected Greptile MCP response.');
		}
	}
	try {
		// Keep the decoded value untrusted until its schema succeeds.
		return (await response.json()) as unknown;
	} catch {
		throw new Error('Expected JSON from Greptile.');
	}
}

const envelope = z.object({
	jsonrpc: z.literal('2.0'),
	id: z.int(),
	// Each MCP tool defines its own result keys. The tool-specific schema runs after unwrapping the envelope.
	result: z.record(z.string(), z.unknown()),
});
// The JSON-RPC caller supplies the correlation ID. Compare it by identity without coercion.
async function readRpc(response: Response, id: unknown) {
	if (!response.headers.get('content-type')?.includes('text/event-stream')) {
		const message = envelope.parse(await response.json());
		if (message.id !== id) throw new Error();
		return message.result;
	}
	// Ignore progress events. Stop as soon as the matching JSON-RPC result arrives.
	const reader = response.body?.getReader();
	if (!reader) throw new Error();
	const decoder = new TextDecoder();
	let buffer = '';
	try {
		for (;;) {
			const chunk = await reader.read();
			buffer += decoder.decode(chunk.value, { stream: !chunk.done });
			const events = buffer.split(/\r?\n\r?\n/);
			buffer = chunk.done ? '' : (events.pop() ?? '');
			for (const event of events) {
				const data = event
					.split(/\r?\n/)
					.filter((line) => line.startsWith('data:'))
					.map((line) => line.slice(5).trimStart())
					.join('\n');
				if (!data) continue;
				const message = envelope.safeParse(JSON.parse(data));
				if (message.success && message.data.id === id)
					return message.data.result;
			}
			if (chunk.done) throw new Error();
		}
	} finally {
		await reader.cancel().catch(() => {});
	}
}
const initialized = z.object({
	session: z.string().optional(),
	result: z.object({
		protocolVersion: z.enum(['2025-11-25', '2025-06-18', '2025-03-26']),
	}),
});
const result = z.object({
	result: z.object({
		isError: z.literal(false).optional(),
		structuredContent: z.record(z.string(), z.unknown()).optional(),
		content: z
			.array(z.object({ type: z.literal('text'), text: z.string() }))
			.optional(),
	}),
});
async function knowledge(
	key: string,
	tool: NonNullable<Request['tool']>,
	args: object | undefined,
) {
	const target = { method: 'POST', path: 'mcp' } as const;
	const start = initialized.safeParse(
		await send(key, {
			...target,
			rpc: {
				jsonrpc: '2.0',
				id: 1,
				method: 'initialize',
				params: {
					protocolVersion: '2025-11-25',
					capabilities: {},
					clientInfo: { name: 'corsair', version: '0.1.0' },
				},
			},
		}),
	);
	if (!start.success) throw new Error('Unsupported Greptile MCP session.');
	const session = {
		...target,
		session: start.data.session,
		version: start.data.result.protocolVersion,
	};
	await send(key, {
		...session,
		rpc: { jsonrpc: '2.0', method: 'notifications/initialized' },
	});
	const call = result.safeParse(
		await send(key, {
			...session,
			rpc: {
				jsonrpc: '2.0',
				id: 2,
				method: 'tools/call',
				params: { name: tool, arguments: args },
			},
		}),
	);
	if (!call.success) throw new Error('Greptile knowledge query failed.');
	const value = call.data.result;
	if (value.structuredContent) return value.structuredContent;
	try {
		// Keep the decoded value untrusted until its schema succeeds.
		return JSON.parse(value.content?.[0]?.text ?? '') as unknown;
	} catch {
		throw new Error('Invalid Greptile knowledge response.');
	}
}
