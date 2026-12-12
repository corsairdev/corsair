import { AuthMissingError, createCorsair } from 'corsair/core';
import { definitions } from './endpoints';
import type { MetaviewContext } from './index';
import { metaview } from './index';

const key = 'synthetic-key';
type Message = {
	id?: number;
	method: string;
	params?: {
		name?: string;
		arguments?: Record<string, unknown>;
		protocolVersion?: string;
	};
};

function fixture(
	out: unknown = {
		structuredContent: { id: 'fixture-record', count: 123 },
		content: [],
	},
) {
	const messages: Message[] = [];
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (url, init) => {
			expect(String(url)).toBe('https://mcp.metaview.ai/mcp');
			expect(new Headers(init?.headers).get('authorization')).toBe(
				`Bearer ${key}`,
			);
			if (init?.method === 'GET') return new Response(null, { status: 405 });
			const message = JSON.parse(String(init?.body)) as Message;
			messages.push(message);
			if (message.method === 'notifications/initialized')
				return new Response(null, { status: 202 });
			const result =
				message.method === 'initialize'
					? {
							protocolVersion: message.params?.protocolVersion,
							capabilities: { tools: {} },
							serverInfo: { name: 'mock-metaview', version: '1' },
						}
					: out;
			return Response.json({ jsonrpc: '2.0', id: message.id, result });
		});
	return { messages, mock };
}

const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};
const ctx = { key, tenantId: 'default', db: {} } as unknown as MetaviewContext;
afterEach(() => jest.restoreAllMocks());

it.each(Object.entries(definitions))(
	'%s calls the documented MCP tool with the exact inputs',
	async (id, definition) => {
		const { messages } = fixture();
		const input = docs.apiExamples[id]?.args ?? {};
		expect(definition.input.safeParse(input).success).toBe(true);
		await expect(definition.endpoint(ctx, input as never)).resolves.toEqual({
			data: { id: 'fixture-record', count: 123 },
		});
		expect(messages.filter((m) => m.method === 'tools/call')).toEqual([
			expect.objectContaining({
				params: { name: definition.name, arguments: input },
			}),
		]);
	},
);

it('supports JSON text results and omits credential fields or signed URLs', async () => {
	fixture({
		content: [
			{
				type: 'text',
				text: JSON.stringify({
					total_count: 44,
					data: [
						{
							name: 'Sample',
							access_token: 'fixture-secret',
							document: 'https://example.test/x?token=fixture-secret',
						},
					],
				}),
			},
		],
	});
	const corsair = createCorsair({ plugins: [metaview({ key })] });
	await expect(corsair.metaview.api.workspace.getContext({})).resolves.toEqual({
		data: {
			total_count: 44,
			data: [{ name: 'Sample', document: '[REDACTED]' }],
		},
	});
});

it('drops an 80k vendor error and refuses missing results', async () => {
	const first = fixture({
		isError: true,
		content: [{ type: 'text', text: 'a'.repeat(80_000) }],
	});
	await expect(
		definitions['workspace.getContext'].endpoint(ctx, {}),
	).rejects.toThrow('reported a tool error');
	first.mock.mockRestore();
	fixture({ content: [] });
	await expect(
		definitions['workspace.getContext'].endpoint(ctx, {}),
	).rejects.toThrow('returned no tool data');
});

it('fails invalid required identifiers before connecting', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	await expect(
		definitions['sourcing.getSearch'].endpoint(ctx, { search_id: '' }),
	).rejects.toThrow('Invalid arguments');
	expect(mock).not.toHaveBeenCalled();
});

it('uses the stored credential first and keeps options scoped to the default tenant', async () => {
	const plugin = metaview({ key: 'option-key' });
	const builder = plugin.keyBuilder as (
		ctx: unknown,
		source: 'endpoint',
	) => Promise<string>;
	await expect(
		builder(
			{ tenantId: 'default', keys: { get_api_key: async () => 'stored-key' } },
			'endpoint',
		),
	).resolves.toBe('stored-key');
	await expect(
		builder(
			{ tenantId: 'default', keys: { get_api_key: async () => null } },
			'endpoint',
		),
	).resolves.toBe('option-key');
	await expect(
		builder(
			{ tenantId: 'other', keys: { get_api_key: async () => null } },
			'endpoint',
		),
	).rejects.toBeInstanceOf(AuthMissingError);
});

it('bounds a hung initialized notification and aborts the transport', async () => {
	jest.useFakeTimers();
	try {
		const { mock } = fixture();
		const normalFetch = mock.getMockImplementation();
		let notificationSignal: AbortSignal | null | undefined;
		let onNotification: (() => void) | undefined;
		const received = new Promise<void>((resolve) => {
			onNotification = resolve;
		});
		mock.mockImplementation(async (url, init) => {
			const data = JSON.parse(String(init?.body)) as Message;
			if (data.method !== 'notifications/initialized') {
				if (!normalFetch) throw new Error('Missing fixture');
				return normalFetch(url, init);
			}
			notificationSignal = init?.signal;
			onNotification?.();
			return new Promise<Response>((_, reject) => {
				notificationSignal?.addEventListener(
					'abort',
					() => reject(new Error('aborted')),
					{ once: true },
				);
			});
		});
		const result = definitions['workspace.getContext'].endpoint(ctx, {});
		const expected = expect(result).rejects.toThrow('connection timed out');
		await received;
		await jest.advanceTimersByTimeAsync(15_000);
		await expected;
		expect(notificationSignal?.aborted).toBe(true);
	} finally {
		jest.useRealTimers();
	}
});

it('retries a short HTTP 429 and surfaces a long quota reset', async () => {
	const first = fixture();
	first.mock.mockResolvedValueOnce(
		new Response(null, { status: 429, headers: { 'Retry-After': '0' } }),
	);
	await expect(
		definitions['workspace.getContext'].endpoint(ctx, {}),
	).resolves.toMatchObject({ data: { count: 123 } });
	const posts = first.mock.mock.calls.filter(
		([, init]) => init?.method === 'POST',
	);
	expect(posts).toHaveLength(4);
	expect(posts[0]?.[1]?.body).toBe(posts[1]?.[1]?.body);
	first.mock.mockRestore();

	const second = fixture();
	second.mock.mockResolvedValueOnce(
		new Response(null, { status: 429, headers: { 'Retry-After': '86400' } }),
	);
	await expect(
		definitions['workspace.getContext'].endpoint(ctx, {}),
	).rejects.toMatchObject({ status: 429 });
	expect(second.mock).toHaveBeenCalledTimes(1);
});
