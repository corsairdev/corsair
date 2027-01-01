import type { SavedTool } from './plan.ts';

const PROTOCOL = '2025-06-18';
const SPOKEN = ['2025-03-26', PROTOCOL, '2025-11-25'];

// unknown in this file: JSON-RPC, whose params and results differ by method.
type Reply = { result?: Record<string, unknown>; error?: { code?: number } };

/** The messages in a reply, each as soon as it is complete. */
async function* messagesOf(response: Response): AsyncGenerator<string> {
	if (
		!/^\s*text\/event-stream/i.test(response.headers.get('content-type') ?? '')
	) {
		yield await response.text();
		return;
	}
	const dataOf = (event: string) =>
		event
			.split(/\r?\n/)
			.filter((line) => line.startsWith('data:'))
			.map((line) => line.slice(5))
			.join('\n')
			.trim();
	const decoder = new TextDecoder();
	let pending = '';
	for await (const chunk of response.body ?? []) {
		pending += decoder.decode(chunk, { stream: true });
		const events = pending.split(/\r?\n\r?\n/);
		pending = events.pop() ?? '';
		for (const data of events.map(dataOf)) if (data) yield data;
	}
	const last = dataOf(pending + decoder.decode());
	if (last) yield last;
}

/** Every tool the server lists. The token goes to `url` only, never past a redirect. */
export async function fetchTools(
	url: string,
	token: string,
): Promise<SavedTool[]> {
	if (new URL(url).protocol !== 'https:') throw new Error('https only');
	let session: string | null = null;
	let version = PROTOCOL;
	const send = async (
		method: string,
		params: Record<string, unknown>,
		id?: number,
	): Promise<Reply> => {
		const response = await fetch(url, {
			method: 'POST',
			redirect: 'error',
			signal: AbortSignal.timeout(60_000),
			headers: {
				Accept: 'application/json, text/event-stream',
				'Content-Type': 'application/json',
				Authorization: `Bearer ${token}`,
				...(method === 'initialize' ? {} : { 'MCP-Protocol-Version': version }),
				...(session ? { 'Mcp-Session-Id': session } : {}),
			},
			body: JSON.stringify({
				jsonrpc: '2.0',
				...(id === undefined ? {} : { id }),
				method,
				params,
			}),
		});
		if (!response.ok) throw new Error(`${method} answered ${response.status}`);
		session = response.headers.get('mcp-session-id') ?? session;
		if (id === undefined) return {};
		for await (const message of messagesOf(response)) {
			const reply = JSON.parse(message) as Reply & { id?: unknown };
			// Leaving the loop ends the request: a server may keep its stream open.
			if (reply.id === id) return reply;
		}
		throw new Error(`${method} got no reply`);
	};

	const hello = await send(
		'initialize',
		{
			protocolVersion: PROTOCOL,
			capabilities: {},
			clientInfo: { name: 'Corsair', version: '1.0.0' },
		},
		0,
	);
	// The server may pick another revision, and refuses requests that don't name it.
	version = String(hello.result?.protocolVersion ?? PROTOCOL);
	if (!SPOKEN.includes(version))
		throw new Error(`The server speaks MCP ${version}, which this doesn't`);
	await send('notifications/initialized', {});
	const tools: SavedTool[] = [];
	let cursor: unknown;
	for (let page = 1; page <= 50; page++) {
		const { result, error } = await send(
			'tools/list',
			cursor ? { cursor } : {},
			page,
		);
		if (!result) throw new Error(`tools/list failed (${error?.code})`);
		for (const tool of result.tools as SavedTool[]) {
			// Only what the generator reads: icons and the like stay behind.
			tools.push({
				name: tool.name,
				...(tool.title ? { title: tool.title } : {}),
				...(tool.description ? { description: tool.description } : {}),
				inputSchema: tool.inputSchema,
				...(tool.outputSchema ? { outputSchema: tool.outputSchema } : {}),
				...(tool.annotations ? { annotations: tool.annotations } : {}),
				...(tool._meta?.ui ? { _meta: { ui: tool._meta.ui } } : {}),
			});
		}
		cursor = result.nextCursor;
		if (!cursor) {
			if (tools.length === 0) throw new Error('tools/list is empty');
			return tools;
		}
	}
	throw new Error('tools/list never ended');
}
