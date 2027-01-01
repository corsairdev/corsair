import type { IncomingMessage, ServerResponse } from 'node:http';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { ApiError } from '../async-core/ApiError';
import { setFileSink } from '../async-core/files';
import { withoutRequestRetries } from '../async-core/request';
import type { McpServer, McpToolCall } from '../mcp-tools';
import { callMcpTool, McpToolAPIError } from '../mcp-tools';

// A real HTTP server, so redirects, open streams and dropped connections behave
// as they do in production. Reply texts are ones Slite's MCP server sent on
// 2026-12-25; ids and names are the test workspace's own.

type Seen = {
	token?: string;
	session?: string;
	version?: string;
	method?: string;
	params?: Record<string, unknown>;
};
type Answer = (res: ServerResponse, seen: Seen, count: number) => void;

let answer: Answer;
let seen: Seen[] = [];
let url: string;

const http = createServer((req: IncomingMessage, res) => {
	let body = '';
	req.on('data', (part) => {
		body += part;
	});
	req.on('end', () => {
		const rpc = body ? JSON.parse(body) : {};
		const entry: Seen = {
			token: req.headers.authorization?.replace('Bearer ', ''),
			session: req.headers['mcp-session-id'] as string | undefined,
			version: req.headers['mcp-protocol-version'] as string | undefined,
			method: rpc.method,
			params: rpc.params,
		};
		seen.push(entry);
		answer(res, entry, seen.length);
	});
});

beforeAll(async () => {
	await new Promise<void>((done) => http.listen(0, '127.0.0.1', done));
	url = `http://127.0.0.1:${(http.address() as AddressInfo).port}/mcp`;
});
afterAll(() => {
	http.closeAllConnections();
	http.close();
});
beforeEach(() => {
	seen = [];
});

const result = (value: unknown, id = 1) => ({
	result: value,
	jsonrpc: '2.0',
	id,
});
const textResult = (text: string, isError = false) =>
	result({
		content: [{ type: 'text', text }],
		...(isError ? { isError } : {}),
	});
const sse =
	(message: unknown): Answer =>
	(res) => {
		res.writeHead(200, { 'content-type': 'text/event-stream' });
		res.end(`event: message\ndata: ${JSON.stringify(message)}\n\n`);
	};
const json =
	(message: unknown, headers: Record<string, string> = {}): Answer =>
	(res) => {
		res.writeHead(200, { 'content-type': 'application/json', ...headers });
		res.end(JSON.stringify(message));
	};
const status =
	(code: number, headers: Record<string, string> = {}, body = ''): Answer =>
	(res) => {
		res.writeHead(code, headers);
		res.end(body);
	};
const CHALLENGE = {
	'www-authenticate':
		'Bearer resource_metadata="https://api.slite.com/.well-known/oauth-protected-resource", scope="mcp:read mcp:write", error="invalid_token"',
};

const run = (
	call: Partial<McpToolCall> = {},
	server: Partial<McpServer> = {},
) =>
	callMcpTool(
		{ appName: 'Slite', url, ...server },
		{
			tool: 'get-note',
			args: { noteId: 'n1' },
			token: 'tok',
			readOnly: true,
			...call,
		},
	);
const failureOf = async (
	promise: Promise<unknown>,
): Promise<McpToolAPIError> => {
	const error = await promise.then(
		() => undefined,
		(e: unknown) => e,
	);
	expect(error).toBeInstanceOf(McpToolAPIError);
	return error as McpToolAPIError;
};

describe('replies', () => {
	it('reads JSON text out of an event stream', async () => {
		answer = sse(
			textResult(
				'{"channels":[],"nextCursor":null,"hasNextPage":false,"total":0}',
			),
		);
		await expect(run()).resolves.toEqual({
			data: { channels: [], nextCursor: null, hasNextPage: false, total: 0 },
		});
		expect(seen).toEqual([
			{
				token: 'tok',
				session: undefined,
				version: '2025-06-18',
				method: 'tools/call',
				params: { name: 'get-note', arguments: { noteId: 'n1' } },
			},
		]);
	});

	it('reads a plain JSON body, and one among a batch', async () => {
		answer = json(textResult('hello'));
		await expect(run()).resolves.toEqual({ text: 'hello' });
		answer = json([
			{ jsonrpc: '2.0', method: 'notifications/progress', params: {} },
			textResult('[1,2]'),
		]);
		await expect(run()).resolves.toEqual({ data: [1, 2] });
	});

	it('skips other messages, joins split chunks and does not wait for the stream to close', async () => {
		answer = (res) => {
			res.writeHead(200, { 'content-type': 'text/event-stream' });
			const event = `event: message\r\ndata: ${JSON.stringify(textResult('é ok'))}\r\n\r\n`;
			const bytes = Buffer.from(event);
			const cut = bytes.indexOf(0xc3) + 1;
			res.write(
				': ping\n\ndata: {"jsonrpc":"2.0","method":"notifications/message"}\n\n',
			);
			res.write(bytes.subarray(0, cut));
			// Left open on purpose.
			setTimeout(() => res.write(bytes.subarray(cut)), 20);
		};
		const started = Date.now();
		await expect(run()).resolves.toEqual({ text: 'é ok' });
		expect(Date.now() - started).toBeLessThan(3000);
	});

	it('prefers structured content and returns bytes as files', async () => {
		answer = json(
			result({
				structuredContent: { a: 1 },
				content: [
					{ type: 'text', text: '{"a":1}' },
					{
						type: 'image',
						data: Buffer.from('png').toString('base64'),
						mimeType: 'image/png',
					},
					{
						type: 'resource_link',
						uri: 'https://x.test/a',
						name: 'A',
						_meta: { t: 1 },
					},
				],
				_meta: { screen: true },
			}),
		);
		await expect(run()).resolves.toEqual({
			data: { a: 1 },
			links: [{ uri: 'https://x.test/a', name: 'A' }],
			files: [
				{
					contentType: 'image/png',
					byteLength: 3,
					contentBase64: Buffer.from('png').toString('base64'),
				},
			],
		});
	});

	const cleaned = async (value: unknown) => {
		answer = json(textResult(JSON.stringify(value)));
		return (await run({ token: 'tok-123456' })).data;
	};
	const HIDDEN = '[hidden by Corsair]';

	it('hides our token, credential fields under any name, and known keys', async () => {
		await expect(
			cleaned({
				echoed: 'Bearer tok-123456',
				nested: [{ access_token: 'abc', 'Client-Secret': 'def', apiKey: '' }],
				http_basic_auth_password: 'x',
				bearer_token_auth: 'x',
				api_keys: ['x'],
				token: 'x',
				anything: 'ghp_abcdefghijklmnop1234',
			}),
		).resolves.toEqual({
			echoed: `Bearer ${HIDDEN}`,
			nested: [{ access_token: HIDDEN, 'Client-Secret': HIDDEN, apiKey: '' }],
			http_basic_auth_password: HIDDEN,
			bearer_token_auth: HIDDEN,
			api_keys: [HIDDEN],
			token: HIDDEN,
			anything: HIDDEN,
		});
	});

	it('hides what sits inside something named like a credential', async () => {
		await expect(
			cleaned({
				secret: { value: 'x', id: 's1' },
				secrets: [{ name: 'DB', value: 'x', created_at: '2026-01-01' }],
				credentials: { github: { pat: 'x', type: 'token', port: 1 } },
				anything: `AIza${'Sy0'.repeat(11)}`,
			}),
		).resolves.toEqual({
			secret: { value: HIDDEN, id: 's1' },
			secrets: [{ name: 'DB', value: HIDDEN, created_at: '2026-01-01' }],
			credentials: { github: { pat: HIDDEN, type: 'token', port: 1 } },
			anything: HIDDEN,
		});
	});

	it('hides a credential that is a number, and no other number', async () => {
		await expect(
			cleaned({ password: 123456, secret: { value: 654321, port: 5432 } }),
		).resolves.toEqual({
			password: HIDDEN,
			secret: { value: HIDDEN, port: 5432 },
		});
	});

	it('hides the token a renewal replaced too, also encoded in a file', async () => {
		const old = 'old/tok+1=';
		answer = (res, { token }) =>
			(token === old
				? status(401)
				: sse(
						result({
							content: [
								{ type: 'text', text: `was ${old}, is fresh-1` },
								{
									type: 'image',
									mimeType: 'text/plain',
									data: Buffer.from(encodeURIComponent(old)).toString('base64'),
								},
							],
						}),
					))(res, {}, 0);
		await expect(
			run({ token: old, renew: async () => 'fresh-1' }),
		).resolves.toMatchObject({
			text: `was ${HIDDEN}, is ${HIDDEN}`,
			files: [{ text: '*'.repeat(encodeURIComponent(old).length) }],
		});
	});

	it('leaves nothing of a token that has the renewed one inside it', async () => {
		answer = (res, { token }) =>
			(token === 'old-token-1'
				? status(401)
				: sse(textResult('was old-token-1')))(res, {}, 0);
		await expect(
			run({ token: 'old-token-1', renew: async () => 'token-1' }),
		).resolves.toEqual({ text: `was ${HIDDEN}` });
	});

	it('still cleans an address that has our token in it', async () => {
		await expect(
			cleaned({
				a: 'https://h.test/?a=tok-123456&api_key=other',
				b: 'https://bob:pw@h.test/tok-123456',
				c: 'https://h.test/files/tok-123456/1',
				d: 'https://h.test/?refresh_token=other',
				'tok-123456': 1,
			}),
		).resolves.toEqual({
			a: `https://h.test/?${HIDDEN}`,
			b: `https://h.test/${HIDDEN}`,
			c: `https://h.test/files/${HIDDEN}/1`,
			d: `https://h.test/?${HIDDEN}`,
			[HIDDEN]: 1,
		});
	});

	it('never repeats a change whose returned file the host could not keep', async () => {
		answer = sse(
			result({
				content: [
					{
						type: 'image',
						mimeType: 'image/png',
						data: Buffer.from('png').toString('base64'),
					},
				],
			}),
		);
		const full = Object.freeze(new Error('The store is full'));
		setFileSink(
			() => () => {
				throw full;
			},
			{ everyFile: true },
		);
		try {
			await expect(run({ readOnly: false })).rejects.toMatchObject({
				message: 'The store is full',
				outcomeUnknown: true,
			});
			// The read after it gets the store's own error, unmarked.
			await expect(run()).rejects.toBe(full);
		} finally {
			setFileSink(() => undefined);
		}
	});

	it('blanks our token in a file, and changes nothing else in it', async () => {
		answer = sse(
			result({
				content: [
					{
						type: 'image',
						mimeType: 'text/plain',
						data: Buffer.from('a tok-123456 b tok-123456').toString('base64'),
					},
					{
						type: 'resource',
						resource: {
							uri: 'https://h.test/tok-123456.bin',
							mimeType: 'x/tok-123456',
							blob: Buffer.from([0, 1, 2]).toString('base64'),
						},
					},
				],
			}),
		);
		const { files } = await run({ token: 'tok-123456' });
		expect(files).toMatchObject([
			{ text: 'a ********** b **********', byteLength: 25 },
			{ filename: `${HIDDEN}.bin`, contentType: 'application/octet-stream' },
		]);
	});

	it('leaves alone what only looks like a secret', async () => {
		const plain = {
			nextPageToken: 'keep',
			page_token: 'keep',
			password_enabled: true,
			apiKeyId: 'k1',
			secretName: 'db',
			tokens: 12,
			id: 'b6589fc6-ab0d-4c82-8f12-099d1c2d40ab',
			note: 'The wifi password is swordfish, see https://x.test/?token=abc',
			url: 'https://app.test/doc/1?tab=history#top',
			uploadUrl: 'https://s3.test/a?X-Amz-Signature=abc&X-Amz-Expires=60',
		};
		await expect(cleaned(plain)).resolves.toEqual(plain);
	});

	it('hides the part of an address that signs someone in', async () => {
		await expect(
			cleaned({
				login: 'https://bob:pw123@host.test/hook?x=1',
				db: 'postgres://bob:pw123@db.test:5432/main',
				invite: 'https://app.test/join?token=abc&team=1',
				webhookUrl: 'https://host.test/hook/s3cr3t?x=1',
				target: 'https://hooks.slack.com/services/T1/B1/abc',
				chat: 'https://discord.com/channels/1/2',
				both: 'https://bob:pw@discord.com/channels/1/2',
				bot: 'https://discord.com/api/webhooks/1/abc',
			}),
		).resolves.toEqual({
			login: `https://host.test/${HIDDEN}`,
			db: `postgres://db.test:5432/${HIDDEN}`,
			invite: `https://app.test/join?${HIDDEN}`,
			webhookUrl: `https://host.test/${HIDDEN}`,
			target: `https://hooks.slack.com/${HIDDEN}`,
			chat: 'https://discord.com/channels/1/2',
			both: `https://discord.com/${HIDDEN}`,
			bot: `https://discord.com/${HIDDEN}`,
		});
	});
});

describe('errors', () => {
	it.each([
		[
			'Requested note not found',
			'not_found',
			"Slite couldn't find something this call names (get-note).",
		],
		[
			'MCP error -32602: Input validation error: Invalid arguments for tool get-note: Invalid input: expected string, received undefined at noteId\nUnrecognized key: "nope"',
			'bad_input',
			'Slite refused an argument of this call (get-note). It names: noteId.',
		],
		[
			'MCP error -32602: Tool no-such-tool not found',
			'tool_gone',
			'Slite no longer offers this tool (get-note).',
		],
		[
			'{"error":"No thread found with this id."}',
			'not_found',
			"Slite couldn't find something this call names (get-note).",
		],
		[
			'{"error":"You don\'t have \\"read\\" permission on note xid_1.","status":403}',
			'not_allowed',
			'Slite says the signed-in account may not do this (get-note).',
		],
		[
			'Subscription sub_1 not found',
			'not_found',
			"Slite couldn't find something this call names (get-note).",
		],
		[
			'You do not have the required permissions',
			'not_allowed',
			'Slite says the signed-in account may not do this (get-note).',
		],
		[
			'Validation failed: additional properties are not allowed',
			'bad_input',
			'Slite refused an argument of this call (get-note).',
		],
		[
			'An active subscription is needed',
			'plan',
			"Slite says the account's plan or balance doesn't cover this (get-note).",
		],
		[
			'Cannot save "Layoffs plan for ana@acme.test"',
			'refused',
			'Slite refused this call without a reason Corsair can pass on (get-note).',
		],
	])(
		'says what kind of failure "%s" is, in our words',
		async (said, kind, message) => {
			answer = sse(textResult(said, true));
			const error = await failureOf(run());
			expect(error.kind).toBe(kind);
			expect(error.message).toBe(message);
			expect(error.body).toEqual({ message });
		},
	);

	it('names an argument that is an ordinary word only where it is set apart', async () => {
		answer = sse(textResult('Your query was invalid', true));
		const args = { query: 'x' };
		expect((await failureOf(run({ args }))).message).not.toContain('It names');
		answer = sse(textResult('Invalid value for "query"', true));
		expect((await failureOf(run({ args }))).message).toContain(
			'It names: query',
		);
	});

	it('keeps the code of a JSON-RPC error and none of its text', async () => {
		answer = json({
			jsonrpc: '2.0',
			id: 1,
			error: { code: -32603, message: 'boom at secret note' },
		});
		const error = await failureOf(run());
		expect(error.code).toBe('-32603');
		expect(error.message).not.toMatch(/boom|secret/);
	});

	it('passes an HTTP failure on as an ApiError without the body', async () => {
		answer = status(
			403,
			{ 'content-type': 'application/json' },
			'{"error":"secret note"}',
		);
		const error = await run().catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status: 403, body: undefined });
		expect(JSON.stringify(error)).not.toMatch(/secret|n1|tok/);
	});

	it('does not follow a redirect, which would carry the token', async () => {
		answer = status(307, { location: `${url}/elsewhere` });
		expect((await failureOf(run())).kind).toBe('redirected');
		expect(seen).toHaveLength(1);
	});

	it('refuses a reply without the answer', async () => {
		answer = json({ jsonrpc: '2.0', id: 99, result: {} });
		expect((await failureOf(run())).kind).toBe('bad_reply');
	});
});

describe('failures the server does not mark', () => {
	it.each([
		'{"success":false,"message":"nope"}',
		'{"ok":false}',
		'{"error":"No thread found with this id."}',
		'{"error":"denied","status":403}',
	])('refuses %s from any tool', async (said) => {
		answer = json(textResult(said));
		await failureOf(run());
		await failureOf(run({ readOnly: false }));
	});

	it.each(['false', '0', 'Failed', 'Error: x'])(
		'does not take "%s" as a change made',
		async (said) => {
			answer = json(textResult(said));
			await failureOf(run({ readOnly: false }));
			await expect(run()).resolves.toEqual({ text: said });
		},
	);

	it('takes an empty reply, and data that has an error among its fields', async () => {
		answer = json(result({ content: [] }));
		await expect(run({ readOnly: false })).resolves.toEqual({});
		answer = json(
			textResult('{"id":"j1","error":"model failed","state":"done"}'),
		);
		await expect(run()).resolves.toMatchObject({ data: { id: 'j1' } });
	});
});

describe('sending again', () => {
	const change = { tool: 'update-note', readOnly: false };

	it('renews once after a 401 and repeats a read', async () => {
		const renew = jest.fn(async () => 'fresh');
		answer = (res, { token }) =>
			(token === 'fresh' ? sse(textResult('ok')) : status(401))(res, {}, 0);
		await expect(run({ renew })).resolves.toEqual({ text: 'ok' });
		expect(seen.map((s) => s.token)).toEqual(['tok', 'fresh']);
	});

	it('keeps one deadline over the renewal and both attempts', async () => {
		answer = status(401);
		// Never done: only the deadline can end the call.
		const renew = jest.fn(() => new Promise<string>(() => {}));
		await expect(run({ renew }, { timeoutMs: 100 })).rejects.toMatchObject({
			name: 'TimeoutError',
		});
		expect(renew).toHaveBeenCalledTimes(1);
		expect(seen).toHaveLength(1);
	});

	it('sends the token only over https, or to this machine', async () => {
		await expect(run({}, { url: 'http://mcp.demo.test/mcp' })).rejects.toThrow(
			'must be https',
		);
	});

	it('gives up after one renewal', async () => {
		const renew = jest.fn(async () => 'fresh');
		answer = status(401, CHALLENGE);
		await expect(run({ renew })).rejects.toMatchObject({ status: 401 });
		expect(renew).toHaveBeenCalledTimes(1);
		expect(seen).toHaveLength(2);
	});

	it('repeats a change only when the sign-in layer refused it', async () => {
		const renew = jest.fn(async () => 'fresh');
		answer = (res, { token }) =>
			(token === 'fresh' ? sse(textResult('ok')) : status(401, CHALLENGE))(
				res,
				{},
				0,
			);
		await expect(run({ ...change, renew })).resolves.toEqual({ text: 'ok' });
		expect(seen).toHaveLength(2);

		seen = [];
		renew.mockClear();
		answer = status(401);
		await expect(run({ ...change, renew })).rejects.toMatchObject({
			status: 401,
		});
		expect(renew).not.toHaveBeenCalled();
		expect(seen).toHaveLength(1);
	});

	it.each<[string, Answer]>([
		['a 502', status(502)],
		['a dropped connection', (res) => res.destroy()],
		['no answer in time', () => {}],
		[
			'a stream that ends without the reply',
			(res) => {
				res.writeHead(200, { 'content-type': 'text/event-stream' });
				res.end(': bye\n\n');
			},
		],
	])(
		'never repeats a change after %s, and says it may have run',
		async (_name, how) => {
			answer = how;
			const error = await failureOf(
				run({ ...change, renew: async () => 'fresh' }, { timeoutMs: 200 }),
			);
			expect(error.kind).toBe('may_have_run');
			expect(error.message).toContain('Look before you run it again');
			expect(seen).toHaveLength(1);
		},
	);

	it('says a change may have been made when the server broke, or answered nothing readable', async () => {
		answer = sse({
			jsonrpc: '2.0',
			id: 1,
			error: { code: -32603, message: 'Internal error' },
		});
		const broke = await failureOf(run(change));
		expect(broke).toMatchObject({ kind: 'may_have_run', outcomeUnknown: true });
		expect((await failureOf(run())).kind).toBe('refused');
		answer = sse({
			jsonrpc: '2.0',
			id: 1,
			error: { code: -32603, message: 'Missing audit record after commit' },
		});
		expect(await failureOf(run(change))).toMatchObject({
			kind: 'bad_input',
			outcomeUnknown: true,
		});
		expect((await failureOf(run())).outcomeUnknown).toBe(false);
		// A code of the server's own, or none, says no more than that.
		for (const error of [
			{ code: -32001, message: 'Failed' },
			{ message: '' },
		]) {
			answer = sse({ jsonrpc: '2.0', id: 1, error });
			expect(await failureOf(run(change))).toMatchObject({
				kind: 'may_have_run',
				outcomeUnknown: true,
			});
		}
		answer = sse({
			jsonrpc: '2.0',
			id: 1,
			error: { code: -32602, message: 'Invalid params' },
		});
		expect((await failureOf(run(change))).outcomeUnknown).toBe(false);
		// The same said inside a result.
		answer = sse(textResult('Internal error after commit', true));
		expect((await failureOf(run(change))).outcomeUnknown).toBe(true);
		expect((await failureOf(run())).outcomeUnknown).toBe(false);
		answer = sse(textResult('Rate limit while saving the audit record', true));
		expect(await failureOf(run(change))).toMatchObject({
			kind: 'rate_limited',
			outcomeUnknown: true,
		});
		// A 401 without the sign-in layer's challenge, then one with it.
		answer = status(401);
		await expect(run(change)).rejects.toMatchObject({
			status: 401,
			outcomeUnknown: true,
		});
		answer = status(401, CHALLENGE);
		await expect(run(change)).rejects.not.toHaveProperty('outcomeUnknown');
		answer = status(408);
		await expect(run(change)).rejects.toMatchObject({ outcomeUnknown: true });
		// The same after a renewal.
		answer = (res, _seen, count) =>
			status(401, count === 1 ? CHALLENGE : {})(res, {}, 0);
		seen = [];
		await expect(
			run({ ...change, renew: async () => 'fresh' }),
		).rejects.toMatchObject({ status: 401, outcomeUnknown: true });
		expect(seen).toHaveLength(2);
		answer = sse({ jsonrpc: '2.0', id: 1, result: null });
		expect((await failureOf(run(change))).kind).toBe('may_have_run');
		expect((await failureOf(run())).kind).toBe('bad_reply');
	});

	it('reads one large event that comes in small pieces', async () => {
		const big = 'x'.repeat(2_000_000);
		answer = (res) => {
			res.writeHead(200, { 'content-type': 'text/event-stream' });
			const all = `event: message\r\ndata: ${JSON.stringify(textResult(big))}\r\n\r\n`;
			for (let at = 0; at < all.length; at += 16_384)
				res.write(all.slice(at, at + 16_384));
			res.end();
		};
		expect((await run()).text).toHaveLength(big.length);
	});

	it('leaves a read that timed out or met a 5xx to the caller', async () => {
		answer = () => {};
		await expect(run({}, { timeoutMs: 100 })).rejects.toMatchObject({
			name: 'TimeoutError',
		});
		answer = status(503);
		await expect(run()).rejects.toMatchObject({ status: 503 });
		expect(seen).toHaveLength(2);
	});

	it('waits out a short 429, and passes a long one on', async () => {
		answer = (res, _seen, count) =>
			(count === 1
				? status(429, { 'retry-after': '0' })
				: sse(textResult('ok')))(res, {}, 0);
		await expect(run(change)).resolves.toEqual({ text: 'ok' });
		expect(seen).toHaveLength(2);

		seen = [];
		answer = status(429, { 'retry-after': '3600' });
		await expect(run()).rejects.toMatchObject({
			status: 429,
			retryAfter: 3_600_000,
		});
		expect(seen).toHaveLength(1);

		// One that ends after the call's own deadline is not started.
		seen = [];
		answer = status(429, { 'retry-after': '3' });
		const started = Date.now();
		await expect(run(change, { timeoutMs: 500 })).rejects.toMatchObject({
			status: 429,
			retryAfter: 3_000,
		});
		expect(Date.now() - started).toBeLessThan(2_500);
		expect(seen).toHaveLength(1);

		seen = [];
		answer = status(429, { 'retry-after': '0' });
		await expect(withoutRequestRetries(() => run())).rejects.toMatchObject({
			status: 429,
		});
		expect(seen).toHaveLength(1);
	});
});

describe('handshake', () => {
	const server = { handshake: true };
	const hello: Answer = json(
		result({ protocolVersion: '2025-06-18', capabilities: {} }, 0),
		{ 'mcp-session-id': 's-1' },
	);

	it('opens a session and keeps its id', async () => {
		answer = (res, { method }) => {
			if (method === 'initialize') return hello(res, {}, 0);
			if (method === 'notifications/initialized')
				return status(202)(res, {}, 0);
			return sse(textResult('ok'))(res, {}, 0);
		};
		await expect(run({}, server)).resolves.toEqual({ text: 'ok' });
		expect(seen.map((s) => [s.method, s.session])).toEqual([
			['initialize', undefined],
			['notifications/initialized', 's-1'],
			['tools/call', 's-1'],
		]);
	});

	it('names the revision the server picked, and refuses one it does not speak', async () => {
		let picks = '2025-03-26';
		answer = (res, { method, version }) => {
			if (method === 'initialize')
				return json(result({ protocolVersion: picks }, 0))(res, {}, 0);
			if (version !== picks) return status(400)(res, {}, 0);
			if (method === 'notifications/initialized')
				return status(202)(res, {}, 0);
			return sse(textResult('ok'))(res, {}, 0);
		};
		await expect(run({}, server)).resolves.toEqual({ text: 'ok' });
		picks = '2031-01-01';
		seen = [];
		expect((await failureOf(run({}, server))).kind).toBe('bad_reply');
		expect(seen).toHaveLength(1);
	});

	it('renews for a change too when `initialize` is refused: nothing ran yet', async () => {
		answer = (res, { method, token }) => {
			if (token !== 'fresh') return status(401)(res, {}, 0);
			if (method === 'initialize') return hello(res, {}, 0);
			if (method === 'notifications/initialized')
				return status(202)(res, {}, 0);
			return sse(textResult('ok'))(res, {}, 0);
		};
		await expect(
			run({ readOnly: false, renew: async () => 'fresh' }, server),
		).resolves.toEqual({ text: 'ok' });
	});
});
