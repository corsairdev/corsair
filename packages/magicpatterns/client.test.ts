import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions, OpenAPIConfig } from 'corsair/http';
import { ApiError, request } from 'corsair/http';
import {
	callMagicpatternsTool,
	MAGICPATTERNS_API_BASE,
	MAGICPATTERNS_MCP_PATH,
	MagicpatternsAPIError,
	redactProviderText,
	toTextResult,
	tryGetStoredKey,
} from './client';

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = jest.mocked(request);

// A rejected promise's value has no static type; each test casts the result
// to the error class it expects, so `unknown` is necessary here.
const caught = (error: unknown) => error;

type RpcBody = { id?: number; method: string };

// `unknown` is necessary because the mocked transport returns whatever each test sets.
type Transport = (body: RpcBody, options: ApiRequestOptions) => unknown;

/**
 * Answers like Magic Patterns: `initialize` returns the session id (core hands
 * back the `mcp-session-id` header when `responseHeader` asks for it), the
 * notification returns nothing, and `tools/call` returns what `toolReply`
 * gives for the request id.
 */
function server(
	// `unknown` is necessary because the tool reply is whatever the test sets.
	toolReply: (id: number) => unknown,
	overrides: Partial<Record<string, Transport>> = {},
) {
	(mockRequest as unknown as jest.Mock<Promise<unknown>>).mockImplementation(
		async (_config: OpenAPIConfig, options: ApiRequestOptions) => {
			const body = options.body as RpcBody;
			const override = overrides[body.method];
			if (override) return override(body, options);
			if (body.method === 'initialize') return 'sess-123';
			if (body.method === 'notifications/initialized') return undefined;
			return toolReply(body.id ?? 0);
		},
	);
}

function sse(frame: object): string {
	return `event: message\ndata: ${JSON.stringify(frame)}\n\n`;
}

// `unknown` is necessary because results differ per tool.
function ok(result: unknown) {
	return (id: number) => sse({ jsonrpc: '2.0', id, result });
}

beforeEach(() => {
	mockRequest.mockReset();
});

describe('callMagicpatternsTool', () => {
	it('opens a session, acknowledges it, then calls the tool in it', async () => {
		server(ok({ content: [{ type: 'text', text: 'abc  Demo  (owner)' }] }));

		const result = await callMagicpatternsTool('list_os', {}, 'mp_test', false);

		expect(result).toEqual({ text: 'abc  Demo  (owner)', images: [] });
		expect(mockRequest).toHaveBeenCalledTimes(3);
		const [initCall, notifyCall, toolCall] = mockRequest.mock.calls;

		expect(initCall?.[0]).toMatchObject({
			BASE: MAGICPATTERNS_API_BASE,
			HEADERS: {
				Accept: 'application/json, text/event-stream',
				Authorization: 'Bearer mp_test',
				'x-mp-agent-name': 'corsair',
			},
		});
		expect(initCall?.[0].HEADERS).not.toHaveProperty('mcp-session-id');
		expect(initCall?.[1]).toMatchObject({
			method: 'POST',
			url: MAGICPATTERNS_MCP_PATH,
			responseHeader: 'mcp-session-id',
			body: {
				jsonrpc: '2.0',
				method: 'initialize',
				params: { protocolVersion: '2025-06-18' },
			},
		});

		expect(notifyCall?.[1].body).toEqual({
			jsonrpc: '2.0',
			method: 'notifications/initialized',
		});
		expect(notifyCall?.[0].HEADERS).toMatchObject({
			'mcp-session-id': 'sess-123',
			'mcp-protocol-version': '2025-06-18',
		});

		expect(toolCall?.[0]).toMatchObject({
			TIMEOUT: 120_000,
			HEADERS: {
				Authorization: 'Bearer mp_test',
				'mcp-session-id': 'sess-123',
				'mcp-protocol-version': '2025-06-18',
			},
		});
		expect(toolCall?.[1].body).toMatchObject({
			jsonrpc: '2.0',
			method: 'tools/call',
			params: { name: 'list_os', arguments: {} },
		});
	});

	it('returns structuredContent for a tool with an output schema', async () => {
		server(
			ok({
				content: [{ type: 'text', text: '{"designSystems":[]}' }],
				structuredContent: { designSystems: [] },
			}),
		);
		await expect(
			callMagicpatternsTool('legacy_list_design_systems', {}, 'mp_test', true),
		).resolves.toEqual({ designSystems: [] });
	});

	it('refuses a structured tool reply without structuredContent', async () => {
		server(ok({ content: [{ type: 'text', text: '{}' }] }));
		const error = await callMagicpatternsTool(
			'legacy_get_design_status',
			{ editorId: 'x' },
			'mp_test',
			true,
		).catch(caught);
		expect(error).toBeInstanceOf(MagicpatternsAPIError);
		expect((error as Error).message).toBe(
			'Magic Patterns returned no structured result',
		);
	});

	it('reads a plain JSON reply as well as SSE', async () => {
		server((id) => ({
			jsonrpc: '2.0',
			id,
			result: { content: [{ type: 'text', text: 'hi' }] },
		}));
		await expect(
			callMagicpatternsTool('list_os', {}, 'mp_test', false),
		).resolves.toEqual({ text: 'hi', images: [] });
	});

	it('skips other frames and keep-alives in the stream', async () => {
		server(
			(id) =>
				`: ping\n\n${sse({ jsonrpc: '2.0', method: 'notifications/progress', params: {} })}${sse({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: 'done' }] } })}`,
		);
		await expect(
			callMagicpatternsTool('check', { osId: 'o' }, 'mp_test', false),
		).resolves.toEqual({ text: 'done', images: [] });
	});

	it('throws MagicpatternsAPIError with the text of an isError result', async () => {
		server(
			ok({
				isError: true,
				content: [{ type: 'text', text: 'Project not found.' }],
			}),
		);
		const error = (await callMagicpatternsTool(
			'list_files',
			{ osId: 'missing' },
			'mp_test',
			false,
		).catch(caught)) as MagicpatternsAPIError;
		expect(error).toBeInstanceOf(MagicpatternsAPIError);
		expect(error.message).toBe('Project not found.');
		expect(error.code).toBeUndefined();
	});

	it('keeps the JSON-RPC code Magic Patterns writes into an error text', async () => {
		server(
			ok({
				isError: true,
				content: [
					{ type: 'text', text: 'MCP error -32602: Tool nope not found' },
				],
			}),
		);
		const error = (await callMagicpatternsTool(
			'nope',
			{},
			'mp_test',
			false,
		).catch(caught)) as MagicpatternsAPIError;
		expect(error.code).toBe('-32602');
	});

	it('throws a JSON-RPC protocol error with its code', async () => {
		server((id) =>
			sse({
				jsonrpc: '2.0',
				id,
				error: { code: -32000, message: 'Bad Request: Server not initialized' },
			}),
		);
		const error = (await callMagicpatternsTool(
			'list_os',
			{},
			'mp_test',
			false,
		).catch(caught)) as MagicpatternsAPIError;
		expect(error.message).toBe('Bad Request: Server not initialized');
		expect(error.code).toBe('-32000');
	});

	it('works without a session when initialize sends no session header', async () => {
		server(ok({ content: [{ type: 'text', text: 'ok' }] }), {
			// Core returns the body when the header is absent.
			initialize: (body) =>
				sse({
					jsonrpc: '2.0',
					id: body.id,
					result: { protocolVersion: '2025-06-18' },
				}),
		});
		await callMagicpatternsTool('list_os', {}, 'mp_test', false);
		const toolConfig = mockRequest.mock.calls[2]?.[0];
		expect(toolConfig?.HEADERS).not.toHaveProperty('mcp-session-id');
		expect(toolConfig?.HEADERS).toHaveProperty(
			'mcp-protocol-version',
			'2025-06-18',
		);
	});

	it('surfaces an initialize error instead of calling the tool', async () => {
		server(ok({}), {
			initialize: (body) =>
				sse({
					jsonrpc: '2.0',
					id: body.id,
					error: { code: -32600, message: 'Unsupported protocol version' },
				}),
		});
		await expect(
			callMagicpatternsTool('list_os', {}, 'mp_test', false),
		).rejects.toThrow('Unsupported protocol version');
		expect(mockRequest).toHaveBeenCalledTimes(1);
	});

	it('throws on an unreadable reply', async () => {
		server(() => 'event: message\ndata: not json\n\n');
		await expect(
			callMagicpatternsTool('list_os', {}, 'mp_test', false),
		).rejects.toThrow('Magic Patterns returned an unreadable MCP response');
	});

	it('throws when the reply has neither result nor error', async () => {
		server((id) => sse({ jsonrpc: '2.0', id }));
		await expect(
			callMagicpatternsTool('list_os', {}, 'mp_test', false),
		).rejects.toThrow('Magic Patterns returned no tool result');
	});

	it('caps long error text at 500 characters', async () => {
		server(
			ok({ isError: true, content: [{ type: 'text', text: 'x'.repeat(900) }] }),
		);
		const error = (await callMagicpatternsTool(
			'list_os',
			{},
			'mp_test',
			false,
		).catch(caught)) as Error;
		expect(error.message).toHaveLength(500);
	});

	it('strips the tool arguments from an HTTP ApiError and keeps its status', async () => {
		const apiError = new ApiError(
			{
				method: 'POST',
				url: '/mcp',
				body: { params: { arguments: { content: 'secret design' } } },
			},
			{
				url: 'https://mcp.magicpatterns.com/mcp',
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body: { error: 'rate_limited' },
			},
			'Too Many Requests',
			{ retryAfter: 30 },
		);
		server(
			() => {
				throw apiError;
			},
			{
				'tools/call': () => {
					throw apiError;
				},
			},
		);
		const error = (await callMagicpatternsTool(
			'write_file',
			{ osId: 'o', content: 'secret design' },
			'mp_test',
			false,
		).catch(caught)) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(30);
		expect(error.request.body).toBe('[REDACTED]');
		expect(JSON.stringify(error)).not.toContain('secret design');
	});

	it('strips request data from an ApiError thrown during the handshake', async () => {
		const apiError = new ApiError(
			{ method: 'POST', url: '/mcp', body: { method: 'initialize' } },
			{
				url: 'https://mcp.magicpatterns.com/mcp',
				ok: false,
				status: 401,
				statusText: 'Unauthorized',
				body: { error: { code: -32000 } },
			},
			'Unauthorized',
		);
		server(ok({}), {
			initialize: () => {
				throw apiError;
			},
		});
		const error = (await callMagicpatternsTool(
			'list_os',
			{},
			'mp_test',
			false,
		).catch(caught)) as ApiError;
		expect(error.status).toBe(401);
		expect(error.request.body).toBe('[REDACTED]');
	});

	it('refuses a key a header cannot carry, without calling the server or echoing it', async () => {
		const error = (await callMagicpatternsTool(
			'list_os',
			{},
			'mp_secret\nvalue',
			false,
		).catch(caught)) as MagicpatternsAPIError;
		expect(error).toBeInstanceOf(MagicpatternsAPIError);
		expect(error.code).toBe('invalid_api_key');
		expect(error.message).not.toContain('mp_secret');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('refuses a text tool reply without a content array', async () => {
		server(ok({}));
		await expect(
			callMagicpatternsTool('list_files', { osId: 'o' }, 'mp_test', false),
		).rejects.toThrow('Magic Patterns returned no tool content');
	});

	it('accepts an explicit empty content array as an empty text result', async () => {
		server(ok({ content: [] }));
		await expect(
			callMagicpatternsTool('done', { osId: 'o' }, 'mp_test', false),
		).resolves.toEqual({ text: '', images: [] });
	});

	it('throws AuthMissingError for an empty key without calling the server', async () => {
		await expect(
			callMagicpatternsTool('list_os', {}, '', false),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(mockRequest).not.toHaveBeenCalled();
	});
});

describe('provider error text', () => {
	it('keeps the sentence but redacts addresses, keys and URL queries', async () => {
		server(
			ok({
				isError: true,
				content: [
					{
						type: 'text',
						text: 'No such file: notes/jane@acme.com.md (key: mp_abcdef123456) see https://www.magicpatterns.com/os/abc?token=s3cret',
					},
				],
			}),
		);
		const error = (await callMagicpatternsTool(
			'read_file',
			{ osId: 'o' },
			'mp_test',
			false,
		).catch(caught)) as MagicpatternsAPIError;
		expect(error.message).toContain('No such file:');
		expect(error.message).toContain('[email]');
		expect(error.message).toContain(
			'https://www.magicpatterns.com/os/abc?[redacted]',
		);
		expect(error.message).not.toContain('jane@acme.com');
		expect(error.message).not.toContain('mp_abcdef123456');
		expect(error.message).not.toContain('s3cret');
	});

	it('replaces argument values the error repeats, whatever their shape', async () => {
		server(
			ok({
				isError: true,
				content: [
					{
						type: 'text',
						text: 'No such file: patients/JaneDoe/HIV-diagnosis.md. Use list_files to see this OS.',
					},
				],
			}),
		);
		const error = (await callMagicpatternsTool(
			'read_file',
			{ osId: 'o', path: 'patients/JaneDoe/HIV-diagnosis.md' },
			'mp_test',
			false,
		).catch(caught)) as MagicpatternsAPIError;
		expect(error.message).toBe(
			'No such file: [redacted]. Use list_files to see this OS.',
		);
	});

	it('redacts what stands behind the scheme of an authorization', () => {
		expect(redactProviderText('Authorization: Bearer abc.def failed')).toBe(
			'Authorization [redacted] failed',
		);
	});

	it('redacts many URL starts without a query in linear time', () => {
		const urls = 'https://a/'.repeat(50_000);
		const started = Date.now();
		expect(redactProviderText(urls)).toBe(urls);
		expect(Date.now() - started).toBeLessThan(process.env.CI ? 10_000 : 2000);
		expect(redactProviderText('see https://x.com/a?sig=1 now')).toBe(
			'see https://x.com/a?[redacted] now',
		);
	});

	it('redacts all of a query longer than 2,048 characters', () => {
		const long = `https://x.com/a?${'a'.repeat(5_000)}&sig=privatevalue`;
		const started = Date.now();
		expect(redactProviderText(`see ${long} now`)).toBe(
			'see https://x.com/a?[redacted] now',
		);
		expect(Date.now() - started).toBeLessThan(process.env.CI ? 10_000 : 2000);
	});

	it('redacts a long letter-only error in linear time', () => {
		const run = 'a'.repeat(200_000);
		const started = Date.now();
		expect(redactProviderText(`Bad input ${run}`)).toBe(`Bad input ${run}`);
		expect(redactProviderText('mail jane@acme.com now')).toBe(
			'mail [email] now',
		);
		expect(Date.now() - started).toBeLessThan(process.env.CI ? 10_000 : 2000);
	});

	it('redacts a JSON-RPC error message and keeps its code', async () => {
		server((id) =>
			sse({
				jsonrpc: '2.0',
				id,
				error: {
					code: -32602,
					message: 'Invalid params: owner jane@acme.com',
				},
			}),
		);
		const error = (await callMagicpatternsTool(
			'list_os',
			{},
			'mp_test',
			false,
		).catch(caught)) as MagicpatternsAPIError;
		expect(error.message).toBe('Invalid params: owner [email]');
		expect(error.code).toBe('-32602');
	});
});

describe('toTextResult', () => {
	it('joins text blocks and lists pictures without their bytes', () => {
		// 8 base64 characters with one "=" of padding = 5 bytes.
		const result = toTextResult([
			{
				type: 'text',
				text: 'Live screenshot: https://cdn.magicpatterns.com/a.png',
			},
			{ type: 'image', mimeType: 'image/png', data: 'aGVsbG8=' },
			{ type: 'resource_link', uri: 'https://www.magicpatterns.com/os/abc' },
		]);
		expect(result).toEqual({
			text: 'Live screenshot: https://cdn.magicpatterns.com/a.png\n\nhttps://www.magicpatterns.com/os/abc',
			images: [{ mimeType: 'image/png', byteLength: 5 }],
		});
		expect(JSON.stringify(result)).not.toContain('aGVsbG8');
	});

	it('rejects a text block whose text is not a string', () => {
		expect(() => toTextResult([{ type: 'text', text: 123 as never }])).toThrow(
			'Magic Patterns returned a text block without text',
		);
	});

	it('rejects an image block without data', () => {
		expect(() =>
			toTextResult([{ type: 'image', mimeType: 'image/png' }]),
		).toThrow('Magic Patterns returned an image block without data');
	});

	it('returns empty text for no content', () => {
		expect(toTextResult(undefined)).toEqual({ text: '', images: [] });
	});
});

describe('tryGetStoredKey', () => {
	it('returns the stored key', async () => {
		await expect(tryGetStoredKey(async () => 'mp_key')).resolves.toBe('mp_key');
	});

	it('treats a missing DEK as no stored key', async () => {
		await expect(
			tryGetStoredKey(async () => {
				throw new Error('No DEK found for account (tenant: "t")');
			}),
		).resolves.toBeUndefined();
	});

	it('rethrows any other failure', async () => {
		await expect(
			tryGetStoredKey(async () => {
				throw new Error('decryption failed');
			}),
		).rejects.toThrow('decryption failed');
	});
});

/** JSON as it stands inside a text, and inside a text in that one. */
const inside = (text: string, times: number): string =>
	times ? inside(JSON.stringify(text).slice(1, -1), times - 1) : text;
const hide = (text: string, known: string[] = []) =>
	redactProviderText(text, { known });
const PASSWORDS = [
	'open sesame',
	'prefix,SecretTail9',
	'a"SECRETTAIL',
	"a'SECRETTAIL",
	'ends\\',
	'',
	'[redacted]',
];

describe.each([0, 1, 2])('JSON escaped %i times', (times) => {
	it.each(PASSWORDS)(
		'hides all of the password %j up to the next space',
		(password) => {
			const [start, end] = ['{"user":"bob","password', ', "id":1}'];
			const shown = hide(
				inside(`${start}":${JSON.stringify(password)}${end}`, times),
			);
			expect(shown).toBe(
				`${inside(start, times)} [redacted]${inside(' "id":1}', times)}`,
			);
			expect(hide(shown)).toBe(shown);
		},
	);

	it.each(PASSWORDS)(
		'hides the known password %j beside a known part of its name',
		(password) => {
			const text = `{"user":"bob","password":${JSON.stringify(password)}, "id":1}`;
			const shown = hide(inside(text, times), ['word', password]);
			expect(shown).toBe(
				inside('{"user":"bob","pass[redacted] [redacted] "id":1}', times),
			);
			expect(hide(shown, ['word', password])).toBe(shown);
		},
	);
});

describe.each([0, 1])(
	'a known part of a name in JSON escaped %i times',
	(times) => {
		it.each(['word', 'password', 'Bear'])(
			'leaves no other secret: %s',
			(known) => {
				const text = `{"log":"password=hunter2 authorization: Bearer hunter3", "token":"hunter4"}`;
				const shown = hide(inside(text, times), [known]);
				expect(shown).not.toContain('hunter');
				expect(hide(shown, [known])).toBe(shown);
			},
		);
	},
);

it.each([
	['one, 12 times', Array<string>(12).fill('acte')],
	['one, 200 times', Array<string>(200).fill('acte')],
	['all its parts', ['[red', 'reda', 'edac', 'dact', 'acte', 'cted', 'ted]']],
])(
	'keeps the marker whole when known secrets are in it: %s',
	(_name, known) => {
		const line = 'password=foo acted token: foo ';
		for (const text of ['password=foo', line, line.repeat(5000)]) {
			const before = process.cpuUsage();
			const shown = hide(text, known);
			expect(process.cpuUsage(before).user).toBeLessThan(2_000_000);
			expect(shown.length).toBeLessThanOrEqual(
				text.length * '[redacted]'.length,
			);
			expect(shown.replaceAll('[redacted]', '')).not.toMatch(/foo|[[\]]/);
			expect(hide(shown, known)).toBe(shown);
		}
	},
);

it('hides known secrets that overlap, and very long ones', () => {
	expect(hide('no 12345678 here', ['123456', '345678'])).toBe(
		'no [redacted] here',
	);
	const long = 'a "long" one\n'.repeat(5000);
	expect(hide(`no ${long} here`, [long])).toBe('no [redacted] here');
	expect(hide(JSON.stringify({ note: long }), [long])).toBe(
		'{"note":"[redacted]"}',
	);
});
