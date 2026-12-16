import type { KeyBuilderContext } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import { scrubErrorText, scrubOutput } from './client';
import { anthropicEndpoints } from './endpoints';
import { createMessage } from './endpoints/schemas';
import type {
	AnthropicContext,
	AnthropicPluginOptions,
	anthropicAuthConfig,
} from './index';
import { anthropic, anthropicEndpointSchemas } from './index';

const key = 'mock-credential';
const modelId = 'claude-opus-5-5';
const batchId = 'msgbatch_013Zva2CMHLNnXjNJJKqJ2EF';
const fileId = 'file_011CNha8iCJcU1wXNR6q4V8w';
const model = {
	type: 'model',
	id: modelId,
	display_name: 'Claude Opus 5.5',
	created_at: '2026-11-02T00:00:00Z',
};
const batch = {
	type: 'message_batch',
	id: batchId,
	processing_status: 'ended',
	request_counts: {
		processing: 0,
		succeeded: 1,
		errored: 0,
		canceled: 0,
		expired: 0,
	},
	created_at: '2024-09-24T18:37:24.100435Z',
	ended_at: '2024-09-24T18:39:53.012319Z',
	expires_at: '2024-09-25T18:37:24.100435Z',
	archived_at: null,
	cancel_initiated_at: null,
	results_url: `https://api.anthropic.com/v1/messages/batches/${batchId}/results`,
};
const file = {
	id: fileId,
	type: 'file',
	filename: 'document.pdf',
	mime_type: 'application/pdf',
	created_at: '2025-01-01T00:00:00Z',
	size_bytes: 65536,
	downloadable: false,
};
const message = {
	id: 'msg_013Zva2CMHLNnXjNJJKqJ2EF',
	type: 'message',
	role: 'assistant',
	model: modelId,
	content: [{ type: 'text', text: 'Hello!' }],
	stop_reason: 'end_turn',
	stop_sequence: null,
	usage: { input_tokens: 12, output_tokens: 6 },
};
const request = {
	model: modelId,
	messages: [{ role: 'user' as const, content: 'Hello, world' }],
};
const tool = {
	name: 'get_weather',
	description: 'Get the current weather in a given location',
	input_schema: {
		type: 'object' as const,
		properties: {
			location: {
				type: 'string',
				description: 'The city and state, e.g. San Francisco, CA',
			},
		},
		required: ['location'],
	},
};

function setup() {
	const client = createCorsair({ plugins: [anthropic({ key })] });
	return client.anthropic.api;
}
function checkWire(
	mock: jest.SpiedFunction<typeof fetch>,
	index: number,
	method: string,
	path: string,
) {
	const [url, options] = mock.mock.calls[index] ?? [];
	expect(String(url)).toBe(`https://api.anthropic.com${path}`);
	expect(options?.method).toBe(method);
	const headers = new Headers(options?.headers);
	expect(headers.get('x-api-key')).toBe(key);
	expect(headers.get('anthropic-version')).toBe('2026-10-21');
	expect(options?.redirect).toBe('error');
	return { options, headers };
}

describe('Claude API requests', () => {
	it('follows the model cursor supplied by the previous page', async () => {
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({
					data: [model],
					first_id: modelId,
					last_id: modelId,
					has_more: true,
				}),
			)
			.mockResolvedValueOnce(
				Response.json({
					data: [],
					first_id: null,
					last_id: null,
					has_more: false,
				}),
			);
		const api = setup();
		const first = await api.models.list({ limit: 1 });
		expect(first).toHaveProperty('data.0.id', modelId);
		if (!('last_id' in first) || !first.last_id)
			throw new Error('Expected a cursor');
		await expect(
			api.models.list({ limit: 1, after_id: first.last_id }),
		).resolves.toHaveProperty('has_more', false);
		checkWire(mock, 0, 'GET', '/v1/models?limit=1');
		checkWire(mock, 1, 'GET', `/v1/models?limit=1&after_id=${modelId}`);
	});

	it('resolves a Claude model alias', async () => {
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(model));
		await expect(
			setup().models.get({ id: 'claude-opus-5-5' }),
		).resolves.toHaveProperty('display_name', 'Claude Opus 5.5');
		checkWire(mock, 0, 'GET', '/v1/models/claude-opus-5-5');
	});

	it('creates a nonstreaming Message with a custom tool and a profile header', async () => {
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(message));
		const result = await setup().messages.create({
			...request,
			max_tokens: 1024,
			stream: false,
			tools: [tool],
			user_profile_id: 'upro_011CZkZaBF1tNoB5wlCeusgy',
		});
		expect(result).toHaveProperty('content.0.text', 'Hello!');
		const { options, headers } = checkWire(mock, 0, 'POST', '/v1/messages');
		expect(headers.get('anthropic-user-profile-id')).toBe(
			'upro_011CZkZaBF1tNoB5wlCeusgy',
		);
		expect(JSON.parse(String(options?.body))).toEqual({
			...request,
			max_tokens: 1024,
			stream: false,
			tools: [tool],
		});
	});

	it('counts tokens without requesting generation', async () => {
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ input_tokens: 14 }));
		await expect(setup().messages.countTokens(request)).resolves.toEqual({
			input_tokens: 14,
		});
		expect(
			JSON.parse(
				String(
					checkWire(mock, 0, 'POST', '/v1/messages/count_tokens').options?.body,
				),
			),
		).toEqual(request);
	});

	it('creates a paid batch with nested Messages parameters', async () => {
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(batch));
		const args = {
			requests: [
				{
					custom_id: 'my-first-request',
					params: { ...request, max_tokens: 1024 },
				},
			],
		};
		await expect(setup().batches.create(args)).resolves.toMatchObject({
			id: batchId,
		});
		expect(
			JSON.parse(
				String(
					checkWire(mock, 0, 'POST', '/v1/messages/batches').options?.body,
				),
			),
		).toEqual(args);
	});

	it('lists, retrieves, and downloads completed batch results', async () => {
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({
					data: [batch],
					first_id: batchId,
					last_id: batchId,
					has_more: false,
				}),
			)
			.mockResolvedValueOnce(Response.json(batch))
			.mockResolvedValueOnce(
				new Response(
					JSON.stringify({
						custom_id: 'my-first-request',
						result: { type: 'succeeded', message },
					}) +
						'\n' +
						JSON.stringify({
							custom_id: 'my-second-request',
							result: { type: 'expired' },
						}) +
						'\n',
				),
			);
		const api = setup();
		await expect(api.batches.list({ limit: 20 })).resolves.toHaveProperty(
			'data.0.processing_status',
			'ended',
		);
		const info = await api.batches.get({ id: batchId });
		expect(info).toHaveProperty('id', batchId);
		expect(info).not.toHaveProperty('results_url');
		await expect(
			api.batches.getResults({ id: batchId }),
		).resolves.toHaveProperty('results.1.result.type', 'expired');
		checkWire(mock, 0, 'GET', '/v1/messages/batches?limit=20');
		checkWire(mock, 1, 'GET', `/v1/messages/batches/${batchId}`);
		expect(
			checkWire(
				mock,
				2,
				'GET',
				`/v1/messages/batches/${batchId}/results`,
			).headers.get('Accept'),
		).toBe('application/binary');
	});

	it('cancels and deletes a batch by ID', async () => {
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ ...batch, processing_status: 'canceling' }),
			)
			.mockResolvedValueOnce(
				Response.json({ id: batchId, type: 'message_batch_deleted' }),
			);
		const api = setup();
		await expect(api.batches.cancel({ id: batchId })).resolves.toHaveProperty(
			'processing_status',
			'canceling',
		);
		await expect(api.batches.delete({ id: batchId })).resolves.toEqual({
			id: batchId,
			type: 'message_batch_deleted',
		});
		expect(
			checkWire(mock, 0, 'POST', `/v1/messages/batches/${batchId}/cancel`)
				.options?.body,
		).toBeUndefined();
		checkWire(mock, 1, 'DELETE', `/v1/messages/batches/${batchId}`);
	});

	it('uploads a file with the documented multipart fields', async () => {
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(file));
		await expect(
			setup().files.upload({
				file: {
					base64: 'dGVzdA==',
					filename: 'document.pdf',
					contentType: 'application/pdf',
				},
				expires_in_seconds: 3600,
			}),
		).resolves.toHaveProperty('filename', 'document.pdf');
		const { options, headers } = checkWire(mock, 0, 'POST', '/v1/files');
		expect(headers.has('content-type')).toBe(false);
		expect(options?.body).toBeInstanceOf(FormData);
		const body = options?.body as FormData;
		expect(body.get('expires_in_seconds')).toBe('3600');
		const part = body.get('file') as File;
		expect(part.name).toBe('document.pdf');
		expect(part.type).toBe('application/pdf');
		expect(await part.text()).toBe('test');
	});

	it('uses next_page and the SDK bracket encoding for multiple file IDs', async () => {
		const other = 'file_011CNha8iCJcU1wXNR6q4V9w';
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ data: [file], next_page: 'next+cursor' }),
			)
			.mockResolvedValueOnce(Response.json({ data: [], next_page: null }))
			.mockResolvedValueOnce(
				Response.json({
					data: [file, { ...file, id: other }],
					next_page: null,
				}),
			);
		const api = setup();
		const first = await api.files.list({ limit: 1 });
		if (!('next_page' in first) || !first.next_page)
			throw new Error('Expected a cursor');
		await expect(
			api.files.list({ page: first.next_page }),
		).resolves.toHaveProperty('next_page', null);
		await expect(
			api.files.list({ ids: [fileId, other] }),
		).resolves.toHaveProperty('data.1.id', other);
		checkWire(mock, 0, 'GET', '/v1/files?limit=1');
		checkWire(mock, 1, 'GET', '/v1/files?page=next%2Bcursor');
		checkWire(
			mock,
			2,
			'GET',
			`/v1/files?ids%5B%5D=${fileId}&ids%5B%5D=${other}`,
		);
	});

	it('retrieves metadata, downloads generated content, and deletes a file', async () => {
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(file))
			.mockResolvedValueOnce(
				new Response('PDF', { headers: { 'Content-Type': 'application/pdf' } }),
			)
			.mockResolvedValueOnce(
				Response.json({ id: fileId, type: 'file_deleted' }),
			);
		const api = setup();
		await expect(api.files.get({ id: fileId })).resolves.toHaveProperty(
			'mime_type',
			'application/pdf',
		);
		await expect(api.files.download({ id: fileId })).resolves.toMatchObject({
			contentType: 'application/pdf',
			byteLength: 3,
			contentBase64: 'UERG',
		});
		await expect(api.files.delete({ id: fileId })).resolves.toEqual({
			id: fileId,
			type: 'file_deleted',
		});
		checkWire(mock, 0, 'GET', `/v1/files/${fileId}`);
		checkWire(mock, 1, 'GET', `/v1/files/${fileId}/content`);
		checkWire(mock, 2, 'DELETE', `/v1/files/${fileId}`);
	});

	it('preserves a documented error while scrubbing echoes, contacts, and punctuation-only secrets', async () => {
		const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json(
				{
					type: 'error',
					error: {
						type: 'invalid_request_error',
						message:
							'Invalid request. *** sent sk-ant-mock; ask support@anthropic.com, not person@example.net.',
					},
				},
				{ status: 400 },
			),
		);
		await expect(
			setup().messages.create({
				...request,
				max_tokens: 3,
				messages: [
					{
						role: 'assistant',
						content: [
							{ type: 'thinking', signature: '***', thinking: '' },
							{ type: 'text', text: '' },
						],
					},
				],
			}),
		).rejects.toThrow(
			'Claude API 400: Invalid request. [REDACTED] sent [REDACTED]; ask support@anthropic.com, not [REDACTED]. (invalid_request_error)',
		);
		expect(mock).toHaveBeenCalledTimes(1);
	});

	it('refuses nested unknown inputs and traversal before fetch', async () => {
		const api = setup();
		await expect(
			api.messages.create({
				...request,
				max_tokens: 1024,
				messages: [
					{
						role: 'user',
						content: [{ type: 'text', text: 'Hello', unexpected: true }],
					},
				],
			} as never),
		).rejects.toThrow('contains unknown fields');
		await expect(api.files.get({ id: '../models' })).rejects.toThrow(
			'Invalid Claude input',
		);
	});

	it('uses saved key and workspace first, then default-only fallback with a storage object', async () => {
		const plugin = anthropic({ key, workspaceId: 'wrkspc_default' });
		const built = plugin.keyBuilder as
			| ((
					ctx: KeyBuilderContext<
						AnthropicPluginOptions,
						typeof anthropicAuthConfig
					>,
					source: 'endpoint',
			  ) => Promise<string>)
			| undefined;
		if (!built) throw new Error('Missing key builder');
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(model))
			.mockResolvedValueOnce(Response.json(model));
		const store = (storedKey: string | null, workspace: string | null) => ({
			get_api_key: async () => storedKey,
			get_workspace_id: async () => workspace,
		});
		const defaultKeys = store(null, null);
		const storedKeys = store('stored-credential', 'wrkspc_stored');
		const ctx = (tenantId: string, keys: ReturnType<typeof store>) =>
			({
				tenantId,
				keys,
				options: plugin.options,
			}) as unknown as AnthropicContext;
		const defaultCtx = ctx('default', defaultKeys);
		const namedCtx = ctx('named', storedKeys);
		const keyCtx = (context: AnthropicContext) =>
			context as unknown as KeyBuilderContext<
				AnthropicPluginOptions,
				typeof anthropicAuthConfig
			>;
		const fallback = await built(keyCtx(defaultCtx), 'endpoint');
		const stored = await built(keyCtx(namedCtx), 'endpoint');
		expect(fallback).toBe(key);
		expect(stored).toBe('stored-credential');
		await anthropicEndpoints.models.get(
			{ ...defaultCtx, key: fallback },
			{ id: modelId },
		);
		await anthropicEndpoints.models.get(
			{ ...namedCtx, key: stored },
			{ id: modelId },
		);
		expect(
			new Headers(mock.mock.calls[0]?.[1]?.headers).get(
				'anthropic-workspace-id',
			),
		).toBe('wrkspc_default');
		expect(
			new Headers(mock.mock.calls[1]?.[1]?.headers).get(
				'anthropic-workspace-id',
			),
		).toBe('wrkspc_stored');
		await expect(
			built(keyCtx(ctx('named', defaultKeys)), 'endpoint'),
		).rejects.toThrow();
	});

	it('acknowledges empty successes and masks an unverified accepted mutation', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 204 }))
			.mockResolvedValueOnce(new Response(null, { status: 200 }))
			.mockResolvedValueOnce(
				Response.json(
					{
						api_key: 'mock-secret',
						detail: 'sk-ant-echo',
						message: 'person@example.net',
					},
					{ status: 201 },
				),
			);
		const api = setup();
		await expect(api.files.delete({ id: fileId })).resolves.toEqual({
			ok: true,
			status: 204,
		});
		await expect(api.models.list({})).resolves.toEqual({
			ok: true,
			status: 200,
		});
		await expect(
			api.messages.create({ ...request, max_tokens: 8 }),
		).resolves.toEqual({
			ok: true,
			status: 201,
			responseVerified: false,
			response: { detail: '[REDACTED]', message: '[REDACTED]' },
		});
	});

	it('keeps a long rate-limit wait on the error without sleeping or replaying', async () => {
		const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json(
				{
					type: 'error',
					error: { type: 'rate_limit_error', message: 'Rate limited.' },
				},
				{ status: 429, headers: { 'Retry-After': '120' } },
			),
		);
		await expect(setup().models.list({})).rejects.toMatchObject({
			status: 429,
			retryAfter: 120_000,
		});
		expect(mock).toHaveBeenCalledTimes(1);
	});

	it('exposes output validators for the documented example shapes', () => {
		expect(
			anthropicEndpointSchemas['messages.create'].output.safeParse(message)
				.success,
		).toBe(true);
		expect(
			anthropicEndpointSchemas['models.get'].output.safeParse(model).success,
		).toBe(true);
		expect(
			anthropicEndpointSchemas['batches.get'].output.safeParse(batch).success,
		).toBe(true);
		expect(
			anthropicEndpointSchemas['files.get'].output.safeParse(file).success,
		).toBe(true);
	});
});

describe('Claude 2026-10-21 compatibility', () => {
	it('replays cited text and custom tool-use arguments through a follow-up request', async () => {
		const text = {
			type: 'text',
			text: 'Checking this.',
			citations: [
				{
					type: 'char_location',
					cited_text: 'Example',
					document_index: 0,
					document_title: 'Sample',
					start_char_index: 0,
					end_char_index: 7,
				},
			],
		};
		const toolUse = {
			type: 'tool_use',
			id: 'toolu_test',
			name: 'record_sample',
			input: {
				signature: 'fixture-signature',
				nested: { results_url: 'https://example.com' },
				credentialEcho: key,
			},
			caller: { type: 'direct' },
			toolset_name: null,
		};
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({
					...message,
					content: [text, toolUse],
					stop_reason: 'tool_use',
				}),
			)
			.mockResolvedValueOnce(Response.json(message));
		const api = setup();
		const first = await api.messages.create({ ...request, max_tokens: 256 });
		if (!('content' in first))
			throw new Error('Expected Claude to return message content');
		const args = createMessage.parse({
			...request,
			max_tokens: 256,
			messages: [
				...request.messages,
				{ role: 'assistant', content: first.content },
				{
					role: 'user',
					content: [
						{ type: 'tool_result', tool_use_id: toolUse.id, content: 'Saved.' },
					],
				},
			],
		});
		await api.messages.create(args);
		const { options } = checkWire(mock, 1, 'POST', '/v1/messages');
		expect(JSON.parse(String(options?.body)).messages[1].content).toEqual([
			text,
			{ ...toolUse, input: { ...toolUse.input, credentialEcho: '[REDACTED]' } },
		]);
	});

	it('accepts zero tokens to warm the cache and rejects a zero-token batch', async () => {
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ ...message, content: [] }));
		await expect(
			setup().messages.create({ ...request, max_tokens: 0 }),
		).resolves.toHaveProperty('content', []);
		expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body))).toHaveProperty(
			'max_tokens',
			0,
		);
		await expect(
			setup().batches.create({
				requests: [
					{ custom_id: 'test', params: { ...request, max_tokens: 0 } },
				],
			}),
		).rejects.toThrow('Invalid Claude input');
	});

	it('surfaces an exhausted spend cap without a retry', async () => {
		const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json(
				{
					error: {
						type: 'rate_limit_error',
						message: 'Spend cap reached',
						details: { error_code: 'enforced_spend_limit_reached' },
					},
				},
				{ status: 429 },
			),
		);
		await expect(
			setup().messages.create({ ...request, max_tokens: 256 }),
		).rejects.toThrow('enforced_spend_limit_reached');
		expect(mock).toHaveBeenCalledTimes(1);
	});

	it('returns a file beyond the shared inline default when called without a sink', async () => {
		const bytes = new Uint8Array(800_000).fill(42);
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response(bytes, { headers: { 'Content-Type': 'application/pdf' } }),
			);
		await expect(
			setup().files.download({ id: fileId }),
		).resolves.toHaveProperty(
			'contentBase64',
			Buffer.from(bytes).toString('base64'),
		);
	});
});

it('redacts numeric and punctuation credentials without masking unrelated numeric IDs', () => {
	expect(
		scrubErrorText('Rejected [!@!] and 117314.', [
			{ value: '!@!', secret: true },
			{ value: '117314', secret: true },
		]),
	).toBe('Rejected [[REDACTED]] and [REDACTED].');
	expect(scrubOutput({ echoed: 117314, id: 117315 }, '117314')).toEqual({
		echoed: '[REDACTED]',
		id: 117315,
	});
});
