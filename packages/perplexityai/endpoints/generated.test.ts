import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import type { PerplexityAiContext } from '../index';
import { perplexityai } from '../index';
import {
	perplexityAiGeneratedEndpointMeta,
	perplexityAiGeneratedEndpointsNested,
} from './generated/catalog';
import { definitionData } from './generated/manifest-data';
import type { OpenApiSchema } from './manifest';
import {
	definition,
	perplexityAiOperation,
	perplexityAiOperationIds,
} from './manifest';
import { inputSchema, outputSchema } from './openapi-schema';
import {
	carriedSecrets,
	encodePerplexityAiPathValue,
	issueLocation,
	readingRefusal,
} from './operations';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));
const logEvent = jest.fn();
jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: (...args: unknown[]) => logEvent(...args),
}));
const transport = jest.mocked(request);
const plugin = perplexityai();
// Each operation has its own input and output types; the table-driven cases call them all through one loose signature.
type Call = (ctx: PerplexityAiContext, input: unknown) => Promise<unknown>;
const api = plugin.endpoints as unknown as Record<string, Record<string, Call>>;
// A context with only what the generated operations read: the key and the sign-in type.
const context = (authType: string) =>
	({
		key: 'pplx-test-key',
		endpoints: {},
		options: { authType },
		$getAccountId: async () => 'test-account',
		db: {},
	}) as unknown as PerplexityAiContext;
const call = (id: string, input: unknown, authType = 'api_key') => {
	const [group, name] = id.split('.') as [string, string];
	return api[group]![name]!(context(authType), input);
};

const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
beforeEach(() => {
	transport.mockReset();
	transport.mockResolvedValue({});
	warn.mockClear();
	logEvent.mockClear();
});

function lastRequest(): { config: OpenAPIConfig; options: ApiRequestOptions } {
	const [config, options] = transport.mock.calls.at(-1)!;
	return { config, options };
}

/** A value that fits a schema, built from what it requires. */
function sample(schema: OpenApiSchema, key = 'value'): unknown {
	if (schema.$ref) return sample(definition(schema.$ref), key);
	if (schema.enum?.length) return schema.enum[0];
	if (schema.const !== undefined) return schema.const;
	const choice = schema.oneOf ?? schema.anyOf;
	if (choice && !schema.properties) return sample(choice[0]!, key);
	if (schema.allOf && !schema.properties) {
		const parts = schema.allOf.map((part) => sample(part, key));
		// A single value (a model id) wrapped in allOf for its description.
		return typeof parts[0] === 'object'
			? Object.assign({}, ...parts)
			: parts[0];
	}
	if (schema.format === 'binary')
		return { base64: 'aGk=', filename: 'file.txt', contentType: 'text/plain' };
	if (schema.type === 'integer' || schema.type === 'number')
		return schema.minimum ?? 1;
	if (schema.type === 'boolean') return true;
	if (schema.type === 'array')
		return Array.from({ length: Math.max(1, schema.minItems ?? 1) }, (_, i) =>
			sample(schema.items ?? {}, `${key}${i}`),
		);
	if (schema.type === 'object' || schema.properties) {
		const entries = (schema.required ?? []).map((field): [string, unknown] => [
			field,
			sample(schema.properties?.[field] ?? { type: 'string' }, field),
		]);
		// A map that needs an entry (questions) gets one.
		const values = schema.additionalProperties;
		if (schema.minProperties && !entries.length && typeof values === 'object')
			entries.push(['first', sample(values, 'first')]);
		return Object.fromEntries(entries);
	}
	if (key.includes('url')) return 'https://example.com/hook';
	if (key === 'interval') return '1d';
	return `${key}-1`;
}

const generatedIds = Object.keys(perplexityAiGeneratedEndpointMeta).sort();
const meta = plugin.endpointMeta as Record<
	string,
	{ riskLevel: string; irreversible?: boolean; description: string }
>;

describe('generated catalog', () => {
	it('covers every generated operation once, beside chat.completions', () => {
		expect(generatedIds).toHaveLength(49);
		expect([...perplexityAiOperationIds].sort()).toEqual(generatedIds);
		const nested = Object.entries(perplexityAiGeneratedEndpointsNested).flatMap(
			([group, ops]) => Object.keys(ops).map((op) => `${group}.${op}`),
		);
		expect(nested.sort()).toEqual(generatedIds);
		expect(Object.keys(meta)).toHaveLength(50);
		expect(Object.keys(plugin.endpointSchemas ?? {})).toHaveLength(50);
		expect(meta['chat.completions']?.riskLevel).toBe('read');
	});

	it('builds the input and output check of every operation', () => {
		for (const id of generatedIds) {
			expect(inputSchema(id)).toBeDefined();
			expect(outputSchema(id)).toBeDefined();
		}
		for (const [name, build] of Object.entries(definitionData))
			expect([name, typeof build()]).toEqual([name, 'object']);
	});

	it('asks before anything that acts, bills on its own, or deletes', () => {
		const destructive = generatedIds.filter(
			(id) => meta[id]?.riskLevel === 'destructive',
		);
		expect(destructive).toEqual([
			'agent.create',
			'agent.createLiveView',
			'batches.create',
			'files.delete',
			'monitors.create',
			'monitors.delete',
			'monitors.resume',
			'monitors.run',
			'monitors.update',
			'skills.delete',
		]);
		expect(generatedIds.filter((id) => meta[id]?.irreversible)).toEqual([
			'files.delete',
			'monitors.delete',
			'skills.delete',
		]);
		for (const id of [
			'agent.ask',
			'agent.getAnswer',
			'search.web',
			'context.fetch',
		])
			expect([id, meta[id]?.riskLevel]).toEqual([id, 'read']);
		// It only reads the web, but starts a paid job that Perplexity keeps.
		expect(meta['agent.research']?.riskLevel).toBe('write');
	});
});

describe('requests', () => {
	it.each(generatedIds)(
		'%s sends each value where Perplexity reads it',
		async (id) => {
			const operation = perplexityAiOperation(id);
			const input = sample(operation.input) as Record<string, unknown>;
			if (id === 'agent.ask') input.effort = 'low';
			if (operation.response === 'file')
				transport.mockResolvedValue({
					bytes: new TextEncoder().encode('hi'),
					contentType: 'text/plain',
				});
			await call(id, input);
			const { config, options } = lastRequest();
			expect(options.method).toBe(operation.method);
			expect(options.url).not.toMatch(/[{}]/);
			expect((config.HEADERS as Record<string, string>).Authorization).toBe(
				'Bearer pplx-test-key',
			);
			const placed = {
				body: options.body,
				query: options.query,
				form: options.formData,
				header: options.headers,
			} as Record<string, Record<string, unknown> | undefined>;
			for (const [field, location, wire] of operation.fields) {
				if (input[field] === undefined) continue;
				if (location === 'path')
					expect(options.url).toContain(
						encodeURIComponent(String(input[field])),
					);
				else expect(placed[location]).toHaveProperty([wire]);
			}
			// A file goes out as multipart, so fetch has to write the Content-Type.
			expect('Content-Type' in (config.HEADERS as object)).toBe(
				operation.request !== 'multipart',
			);
		},
	);

	it('keeps a path value inside its segment', () => {
		expect(encodePerplexityAiPathValue('id', 'a/../b')).toBe('a%2F..%2Fb');
		for (const value of ['', '.', '..'])
			expect(() => encodePerplexityAiPathValue('id', value)).toThrow(/path/);
	});

	it('waits long enough for answers, files and slow pages', async () => {
		await call('agent.ask', { input: 'x', effort: 'low' });
		expect(lastRequest().config.TIMEOUT).toBe(300_000);
		await call('context.fetch', {
			urls: ['https://example.com'],
			timeout_ms: 120_000,
		});
		expect(lastRequest().config.TIMEOUT).toBe(130_000);
		await call('search.web', { query: 'x' });
		expect(lastRequest().config.TIMEOUT).toBe(60_000);
	});

	it('returns batch files as text, and says when a delete is done', async () => {
		transport.mockResolvedValue({
			bytes: new TextEncoder().encode('{"a":1}\n'),
			contentType: 'application/octet-stream',
		});
		await expect(
			call('files.download', { file_id: 'file_1' }),
		).resolves.toMatchObject({ text: '{"a":1}\n', filename: 'file_1.jsonl' });
		expect(lastRequest().options.responseType).toBe('binary');
		transport.mockResolvedValue(undefined);
		await expect(
			call('skills.delete', { skill_id: 's', expected_revision: '1' }),
		).resolves.toEqual({ deleted: true });
	});

	it('names what is wrong without repeating it, and sends nothing', async () => {
		await expect(call('search.web', { querry: 'my secret' })).rejects.toThrow(
			/search\.web takes query/,
		);
		const failure = await call('search.web', {
			query: 'my secret',
			max_results: 900,
		}).catch((error: Error) => error.message);
		expect(failure).toContain('max_results');
		expect(failure).not.toContain('my secret');
		expect(transport).not.toHaveBeenCalled();
		expect(issueLocation(['metadata', 'my key'])).toBe('metadata');
		expect(issueLocation(['answers', 'alice_smith', 'type'])).toBe('answers');
		expect(
			issueLocation(['answers', 'x', 'probabilities', 'alice_smith']),
		).toBe('answers');
		expect(issueLocation(['probabilities', 'alice_smith'])).toBe(
			'probabilities',
		);
	});

	it('refuses a map that needs an entry and has none', async () => {
		const ask = (questions: unknown) =>
			inputSchema('decisions.create').safeParse({
				model: 'pplx-decider-latest',
				state: 'x',
				questions,
			}).success;
		expect(ask({})).toBe(false);
		expect(ask({ kind: { type: 'choice', criteria: {} } })).toBe(false);
		expect(
			ask({ kind: { type: 'choice', criteria: { a: 'first', b: 'second' } } }),
		).toBe(true);
	});

	it('never logs a name the caller chose, from an answer either', async () => {
		transport.mockResolvedValue({ answers: { alice_smith: 'nope' } });
		await call('decisions.create', {
			model: 'pplx-decider-latest',
			state: 'x',
			questions: { alice_smith: { type: 'noul', instructions: 'Is it?' } },
		});
		expect(warn).toHaveBeenCalled();
		expect(JSON.stringify(warn.mock.calls)).not.toContain('alice_smith');
	});

	it('returns a large file whole to a caller that keeps no files', async () => {
		const bytes = new TextEncoder().encode('{"a":1}\n'.repeat(120_000));
		transport.mockResolvedValue({
			bytes,
			contentType: 'application/octet-stream',
		});
		const file = (await call('files.download', { file_id: 'f' })) as {
			text?: string;
			byteLength: number;
		};
		expect(file.byteLength).toBe(960_000);
		expect(file.text).toHaveLength(960_000);
	});

	it('returns an answer that does not fit the description, with a warning', async () => {
		transport.mockResolvedValue({ results: 'nope' });
		await expect(call('search.web', { query: 'x' })).resolves.toEqual({
			results: 'nope',
		});
		expect(warn).toHaveBeenCalledWith(
			expect.stringContaining('Unexpected Perplexity response for search.web'),
		);
	});

	it('logs ids, never the question', async () => {
		await call('agent.ask', { input: 'my private question', effort: 'low' });
		await call('agent.get', { id: 'resp_1' });
		expect(logEvent.mock.calls.map((args) => args[2])).toEqual([
			{},
			{ id: 'resp_1' },
		]);
	});
});

describe('agent.ask', () => {
	it.each(['fast', 'low', 'low@2026-10-16.0'])('takes effort %s', (effort) => {
		expect(
			inputSchema('agent.ask').safeParse({ input: 'x', effort }).success,
		).toBe(true);
	});

	it('sends effort medium to agent.research', async () => {
		const refused = call('agent.ask', { input: 'x', effort: 'medium' });
		await expect(refused).rejects.toThrow('agent.research');
		expect(transport).not.toHaveBeenCalled();
	});
});

describe.each(['agent.ask', 'agent.research'])('%s only reads', (id) => {
	it.each([
		['effort high', { effort: 'high' }],
		['effort xhigh', { effort: 'xhigh@latest' }],
		['effort ultra', { effort: 'ultra' }],
		['the browser tool', { tools: [{ type: 'browser' }] }],
		['the sandbox tool', { tools: [{ type: 'sandbox' }] }],
		[
			'the mcp tool',
			{
				tools: [
					{ type: 'web_search' },
					{ type: 'mcp', server_label: 'a', server_url: 'https://a.example' },
				],
			},
		],
		['the connector tool', { tools: [{ type: 'connector', id: 'c' }] }],
		[
			'the programmatic_tool_calling tool',
			{ tools: [{ type: 'programmatic_tool_calling' }] },
		],
		[
			'file_search with read_write',
			{
				tools: [
					{
						type: 'file_search',
						namespaces: [{ namespace: 'n', permission: 'read_write' }],
					},
				],
			},
		],
		[
			'an MCP approval',
			{
				input: [
					{
						type: 'mcp_approval_response',
						approval_request_id: 'r',
						approve: true,
					},
				],
			},
		],
		['skills', { skills: [] }],
		['profile', { profile: { type: 'custom', id: 'p' } }],
		['multi_agent', { multi_agent: { enabled: true } }],
	])('refuses %s and names agent.create', async (named, extra) => {
		const refused = call(id, { input: 'x', ...extra });
		await expect(refused).rejects.toThrow(named);
		await expect(refused).rejects.toThrow('agent.create');
		expect(transport).not.toHaveBeenCalled();
		// The schema refuses it too, so a check that never reaches the plugin holds as well.
		expect(inputSchema(id).safeParse({ input: 'x', ...extra }).success).toBe(
			false,
		);
	});

	it('refuses an unknown effort or tool, which could act', () => {
		for (const extra of [
			{ effort: 'max' },
			{ effort: 'low-high' },
			{ tools: [{ type: 'computer' }] },
			{ tools: [{ type: 'web_search', act_on_pages: true }] },
			{ tools: [{ type: 'web_search', type_too: 'browser' }] },
			{ input: [{ type: 'mcp_call', id: 'c' }] },
		])
			expect(inputSchema(id).safeParse({ input: 'x', ...extra }).success).toBe(
				false,
			);
	});

	it('takes the tools that read', () => {
		const tools = [
			{ type: 'web_search' },
			{ type: 'fetch_url' },
			{ type: 'finance_search' },
			{ type: 'people_search' },
			...(id === 'agent.ask'
				? [
						{ type: 'image_search' },
						{ type: 'function', name: 'mine', description: 'Mine' },
					]
				: []),
			{
				type: 'file_search',
				namespaces: ['n', { namespace: 'm', permission: 'read' }],
			},
		];
		expect(readingRefusal(id, { effort: 'low', tools })).toBeUndefined();
		expect(
			inputSchema(id).safeParse({ input: 'x', effort: 'low', tools }).success,
		).toBe(true);
	});
});

describe("on Corsair's key", () => {
	it('never reads or changes what is stored at Perplexity', async () => {
		for (const id of generatedIds.filter((name) =>
			/^(agent|monitors|skills|batches|files)\./.test(name),
		))
			await expect(call(id, {}, 'managed_pricing')).rejects.toThrow(
				/isn't available on authType 'managed_pricing'/,
			);
		expect(transport).not.toHaveBeenCalled();
	});
});

describe('errors', () => {
	it('never repeats a credential the call carries', async () => {
		const input = {
			input: 'x',
			effort: 'low',
			tools: [
				{
					type: 'mcp',
					server_label: 'crm',
					server_url: 'https://crm.example/mcp',
					authorization: 'crm-token-1',
					headers: { 'X-Tenant': 'tenant-secret-2' },
				},
			],
		};
		expect(carriedSecrets(input)).toEqual(['crm-token-1', 'tenant-secret-2']);
		transport.mockRejectedValue(
			new ApiError(
				{ method: 'POST', url: '/v1/agent' },
				{
					url: 'https://api.perplexity.ai/v1/agent',
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: {
						error: {
							message:
								'crm-token-1 and tenant-secret-2 failed for pplx-test-key',
							type: 'invalid_request',
						},
					},
				},
				'Bad Request',
			),
		);
		const error = await call('agent.create', input).catch((e: ApiError) => e);
		const text = `${(error as ApiError).message} ${JSON.stringify(error)}`;
		expect(text).toContain('invalid_request');
		for (const value of ['crm-token-1', 'tenant-secret-2', 'pplx-test-key'])
			expect(text).not.toContain(value);
	});
});
