import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import { larkEndpointsNested } from './endpoints/catalog';
import { larkDefinitions, larkOperations } from './endpoints/manifest';
import {
	getLarkInputSchema,
	larkInputFields,
} from './endpoints/openapi-schema';
import { fileFields, queryValue } from './endpoints/operations';
import type { LarkContext } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string, a FormData or nothing.
	body: unknown;
};

let calls: Captured[] = [];

/** Answers every fetch with one response (and records what was sent). */
function reply(
	status: number,
	// `unknown` because each case answers its own body.
	body: unknown,
	contentType = 'application/json',
	headers: Record<string, string> = {},
) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		record(input, init);
		return response(status, body, contentType, headers);
	});
}

/** Answers each fetch with the next response in the list. */
function replies(
	...answers: {
		status: number;
		// `unknown` because each answer has its own body.
		body: unknown;
		headers?: Record<string, string>;
	}[]
) {
	const queue = [...answers];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		record(input, init);
		const next = queue.shift();
		if (!next) throw new Error('no more mocked Lark answers');
		return response(next.status, next.body, 'application/json', next.headers);
	});
}

function record(input: Parameters<typeof fetch>[0], init?: RequestInit) {
	const headers: Record<string, string> = {};
	new Headers(init?.headers).forEach((value, key) => {
		headers[key] = value;
	});
	calls.push({
		url: String(input),
		method: init?.method ?? 'GET',
		headers,
		body: init?.body,
	});
}

function response(
	status: number,
	// `unknown` because each case answers its own body.
	body: unknown,
	contentType: string,
	headers: Record<string, string> = {},
): Response {
	const payload =
		body instanceof Uint8Array
			? body
			: typeof body === 'string'
				? body
				: JSON.stringify(body);
	return new Response(payload, {
		status,
		headers: { 'content-type': contentType, ...headers },
	});
}

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

// The documented success `data` of each reference page (endpoints/response-examples.json).
const documented = require('./endpoints/response-examples.json') as {
	// `unknown` because each example is Lark's raw JSON.
	examples: Record<string, unknown>;
};

const TENANT = 't-g1044qeGEDXTB6NDJOGV4JQX7test7Hq2';
const USER = 'u-6t3WkZpBp0Fv9k0n8test9Kd4cO1gh5l';
const PDF = new Uint8Array([37, 80, 68, 70, 45, 49, 46, 52, 10]);

function ctx(
	key = TENANT,
	// `unknown` because a test context fills only the option fields the endpoints read.
	options: Record<string, unknown> = {},
	extra: Record<string, unknown> = {},
): LarkContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key,
		options,
		keys: {},
		db: {},
		...extra,
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as LarkContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: LarkContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = larkEndpointsNested;
	for (const part of id.split('.')) {
		node = (node as Record<string, unknown>)[part];
	}
	if (typeof node !== 'function') throw new Error(`no endpoint ${id}`);
	return node as AnyEndpoint;
}

// `unknown` because the schema is raw JSON Schema from the manifest.
function resolveSchema(schema: unknown): Record<string, unknown> {
	let current = schema as Record<string, unknown> | undefined;
	for (let i = 0; i < 10 && typeof current?.$ref === 'string'; i++) {
		current = larkDefinitions[current.$ref];
	}
	return current ?? {};
}

function args(id: string): Record<string, unknown> {
	return { ...(docs.apiExamples[id]?.args ?? {}) };
}

/** The key that route takes: the app token unless only a user token works. */
function keyFor(id: string): string {
	const operation = larkOperations.find((o) => o.id === id);
	return operation?.tokens.includes('tenant') ? TENANT : USER;
}

beforeEach(() => {
	calls = [];
});

describe('every operation', () => {
	it.each(larkOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route, token and fields',
		async (id, operation) => {
			if (operation.response === 'file') {
				reply(200, PDF, 'application/pdf');
			} else {
				const output = resolveSchema(operation.output);
				reply(200, {
					code: 0,
					msg: 'success',
					data: documented.examples[id] ?? (output.type === 'array' ? [] : {}),
				});
			}
			const example = args(id);
			const key = keyFor(id);
			await endpointFor(id)(ctx(key), example);
			expect(calls).toHaveLength(1);
			const sent = calls[0];
			assert.ok(sent);
			const url = new URL(sent.url);
			expect(url.origin).toBe('https://open.larksuite.com');
			const route = operation.path.replace(/\{(\w+)\}/g, (_, name: string) =>
				encodeURIComponent(String(example[name])),
			);
			expect(decodeURIComponent(url.pathname)).toBe(decodeURIComponent(route));
			expect(sent.method).toBe(operation.method);
			expect(sent.headers.authorization).toBe(`Bearer ${key}`);

			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const where = (name: string) =>
				properties[name]?.['x-corsair-in'] ?? 'body';
			const bodyArgs = Object.fromEntries(
				Object.entries(example).filter(([name]) => where(name) === 'body'),
			);
			if (operation.request === 'json') {
				expect(sent.headers['content-type']).toBe(
					'application/json; charset=utf-8',
				);
				// A file in a JSON body (Sheets v2 import, write-image) goes as its bytes.
				for (const name of fileFields(operation)) {
					const file = bodyArgs[name] as { base64: string } | undefined;
					if (file) {
						bodyArgs[name] = Array.from(Buffer.from(file.base64, 'base64'));
					}
				}
				expect(JSON.parse(String(sent.body ?? '{}'))).toEqual(bodyArgs);
			} else if (operation.request === 'multipart') {
				// Each field is its own part (larksuite/node-sdk posts uploads as
				// multipart/form-data); a file is a file part with its name.
				const form = sent.body as FormData;
				expect(form).toBeInstanceOf(FormData);
				const files = fileFields(operation);
				for (const [name, value] of Object.entries(bodyArgs)) {
					const part = form.get(name);
					if (files.has(name)) {
						expect(part).toBeInstanceOf(File);
						expect((part as File).name).toBe(
							(value as { filename: string }).filename,
						);
					} else {
						expect(part).toBe(
							typeof value === 'object' ? JSON.stringify(value) : String(value),
						);
					}
				}
			} else {
				expect(Object.keys(bodyArgs)).toEqual([]);
				expect(sent.body ?? undefined).toBeUndefined();
			}
			for (const [name, value] of Object.entries(example)) {
				if (where(name) !== 'query') continue;
				const value_ = queryValue(value);
				expect([name, url.searchParams.getAll(name)]).toEqual([
					name,
					(Array.isArray(value_) ? value_ : [value_]).map(String),
				]);
			}
		},
	);
});

describe('requests', () => {
	it('encodes path values so they stay one segment', async () => {
		reply(200, { code: 0, msg: 'success', data: {} });
		const input = args('approvalComments.list');
		input.instance_id = 'a/../b c';
		await endpointFor('approvalComments.list')(ctx(), input);
		expect(calls[0]?.url).toContain('/instances/a%2F..%2Fb%20c/comments');
	});

	it('refuses a path value of `..` before sending', async () => {
		const input = args('approvalComments.list');
		input.instance_id = '..';
		await expect(
			endpointFor('approvalComments.list')(ctx(), input),
		).rejects.toThrow(/Invalid Lark path value/);
		expect(calls).toHaveLength(0);
	});

	it('rejects bad input before sending anything', async () => {
		await expect(endpointFor('messages.create')(ctx(), {})).rejects.toThrow(
			/^Invalid input for lark messages\.create: /,
		);
		expect(calls).toHaveLength(0);
	});

	it("keeps zod's reason for a bad field, never the value", async () => {
		const error = (await endpointFor('messages.create')(ctx(), {
			...args('messages.create'),
			content: 4155550199,
		}).catch((e: unknown) => e)) as Error;
		expect(error.message).toBe(
			'Invalid input for lark messages.create: content: Invalid input: expected string, received number',
		);
		expect(error.message).not.toContain('4155550199');
	});

	it('names the message types Lark takes (Y17: the docs list them in prose)', async () => {
		const error = (await endpointFor('messages.create')(ctx(), {
			...args('messages.create'),
			msg_type: 'txt',
		}).catch((e: unknown) => e)) as Error;
		expect(error.message).toBe(
			'Invalid input for lark messages.create: msg_type: Invalid option: expected one of "text"|"post"|"image"|"file"|"audio"|"media"|"sticker"|"interactive"|"share_chat"|"share_user"',
		);
	});

	it('refuses an unknown top-level key and lists the fields instead', async () => {
		const error = (await endpointFor('messages.create')(ctx(), {
			...args('messages.create'),
			recieve_id: 'oc_234jsi43d3ssi993d43545f',
		}).catch((e: unknown) => e)) as Error;
		expect(error.message).toBe(
			'Invalid input for lark messages.create: input: 1 unknown field; this operation takes receive_id_type, receive_id, msg_type, content, uuid',
		);
		expect(calls).toHaveLength(0);
	});

	it('refuses an unknown key deep inside a JSON body (Y36)', async () => {
		const input = args('tasks.create');
		input.members = [
			{
				id: 'ou_2cefb2f014f8d0c6c2d2eb7bafb0e54f',
				type: 'user',
				role: 'assignee',
				notify: true,
			},
		];
		const error = (await endpointFor('tasks.create')(ctx(USER), input).catch(
			(e: unknown) => e,
		)) as Error;
		expect(error.message).toBe(
			'Invalid input for lark tasks.create: members.0: 1 unknown field',
		);
		expect(calls).toHaveLength(0);
	});

	it('fails closed when a call was not mocked (no request reaches Lark)', async () => {
		await expect(
			endpointFor('messages.create')(ctx(), args('messages.create')),
		).rejects.toThrow(/unmocked fetch/);
	});

	it('refuses an app token on a route that acts as the signed-in user', async () => {
		await expect(
			endpointFor('documents.search')(ctx(TENANT), args('documents.search')),
		).rejects.toThrow(
			'Lark documents.search acts as a signed-in user and needs a user token: connect with the oauth_2 sign-in (the api_key sign-in gives an app token)',
		);
		expect(calls).toHaveLength(0);
	});

	it('refuses a user token on a route that only takes the app token', async () => {
		await expect(
			endpointFor('messages.list')(ctx(USER), args('messages.list')),
		).rejects.toThrow(
			'Lark messages.list acts as the app and needs an app (tenant) token: connect with the api_key sign-in (App ID and App Secret)',
		);
		expect(calls).toHaveLength(0);
	});

	it('gives uploads their own timeout and every other call the default', () => {
		const slow = larkOperations
			.filter((o) => o.timeoutSeconds !== undefined)
			.map((o) => o.id)
			.sort();
		expect(slow).toEqual(
			larkOperations
				.filter((o) => o.request === 'multipart')
				.map((o) => o.id)
				.sort(),
		);
	});
});

describe('region (Y37: one source for sign-in, exchange, refresh and API)', () => {
	const ok = { code: 0, msg: 'success', data: { items: [] } };

	it('sends a Feishu default tenant to open.feishu.cn', async () => {
		reply(200, ok);
		await endpointFor('messages.list')(
			ctx(TENANT, { region: 'feishu', key: TENANT }),
			args('messages.list'),
		);
		expect(new URL(String(calls[0]?.url)).origin).toBe(
			'https://open.feishu.cn',
		);
	});

	it("sends a named api_key tenant to its account's stored region", async () => {
		reply(200, ok);
		await endpointFor('messages.list')(
			ctx(
				TENANT,
				{ region: 'lark' },
				{
					tenantId: 'acme',
					keys: { get_region: () => Promise.resolve('feishu') },
				},
			),
			args('messages.list'),
		);
		expect(new URL(String(calls[0]?.url)).origin).toBe(
			'https://open.feishu.cn',
		);
	});

	it("sends every oauth_2 tenant to the app's region, whatever an account stored", async () => {
		reply(200, ok);
		await endpointFor('tasks.list')(
			ctx(
				USER,
				{ authType: 'oauth_2', region: 'feishu' },
				{
					tenantId: 'acme',
					keys: { get_region: () => Promise.resolve('lark') },
				},
			),
			args('tasks.list'),
		);
		expect(new URL(String(calls[0]?.url)).origin).toBe(
			'https://open.feishu.cn',
		);
	});

	it('refuses a stored region that is neither lark nor feishu, before any call', async () => {
		await expect(
			endpointFor('messages.list')(
				ctx(
					TENANT,
					{},
					{
						tenantId: 'acme',
						keys: { get_region: () => Promise.resolve('cn') },
					},
				),
				args('messages.list'),
			),
		).rejects.toThrow('Lark account region must be "lark" or "feishu"');
		expect(calls).toHaveLength(0);
	});
});

describe('responses', () => {
	it("returns the envelope's data (im-v1/message/create response example)", async () => {
		reply(200, {
			code: 0,
			msg: 'success',
			data: documented.examples['messages.create'],
		});
		const result = (await endpointFor('messages.create')(
			ctx(),
			args('messages.create'),
		)) as { message_id: string; msg_type: string };
		expect(result.message_id).toBe('om_dc13264520392913993dd051dba21dcf');
		expect(result.msg_type).toBe('card');
	});

	it('returns {} for a success without data', async () => {
		reply(200, { code: 0, msg: 'success' });
		await expect(
			endpointFor('messages.recall')(ctx(), args('messages.recall')),
		).resolves.toEqual({});
	});

	it('refuses a read answered without the { code, msg, data } envelope', async () => {
		reply(200, { message_id: 'om_dc13264520392913993dd051dba21dcf' });
		await expect(
			endpointFor('messages.get')(ctx(), args('messages.get')),
		).rejects.toThrow('Lark answered without its { code, msg, data } envelope');
	});

	it('refuses a read that answers an HTML page', async () => {
		reply(200, '<html>proxy</html>', 'text/html');
		await expect(
			endpointFor('messages.get')(ctx(), args('messages.get')),
		).rejects.toThrow('Lark answered without its { code, msg, data } envelope');
	});

	describe('an empty 2xx is a success (Y105)', () => {
		it('returns {} for a 204 or an empty 200 on a read', async () => {
			jest
				.spyOn(globalThis, 'fetch')
				.mockImplementation(async (input, init) => {
					record(input, init);
					return new Response(null, { status: 204 });
				});
			await expect(
				endpointFor('chats.get')(ctx(), args('chats.get')),
			).resolves.toEqual({});
			reply(200, '', 'application/json');
			await expect(
				endpointFor('chats.get')(ctx(), args('chats.get')),
			).resolves.toEqual({});
		});

		it('returns {} for a 204 on a write', async () => {
			jest
				.spyOn(globalThis, 'fetch')
				.mockImplementation(async (input, init) => {
					record(input, init);
					return new Response(null, { status: 204 });
				});
			await expect(
				endpointFor('pins.delete')(ctx(), args('pins.delete')),
			).resolves.toEqual({});
		});
	});

	it('refuses read data of the wrong shape', async () => {
		reply(200, { code: 0, msg: 'success', data: [1, 2] });
		await expect(
			endpointFor('messages.get')(ctx(), args('messages.get')),
		).rejects.toThrow(
			/^Lark messages\.get response did not match its documented schema: /,
		);
	});

	describe('a refused token gets one refresh and one replay, on any method (Y94)', () => {
		const FRESH = 'u-fresh7QX2refreshedUserAccessToken01';
		const refusedThenSent = () =>
			replies(
				{ status: 401, body: { code: 99991677, msg: 'token expire' } },
				{
					status: 200,
					body: {
						code: 0,
						msg: 'success',
						data: documented.examples['messages.create'],
					},
				},
			);

		it('replays a write once with the refreshed token', async () => {
			refusedThenSent();
			const refresh = jest.fn(() => Promise.resolve(FRESH));
			const result = (await endpointFor('messages.create')(
				ctx(TENANT, {}, { _refreshAuth: refresh }),
				args('messages.create'),
			)) as { message_id: string };
			expect(result.message_id).toBe('om_dc13264520392913993dd051dba21dcf');
			expect(refresh).toHaveBeenCalledTimes(1);
			expect(calls.map((call) => call.headers.authorization)).toEqual([
				`Bearer ${TENANT}`,
				`Bearer ${FRESH}`,
			]);
		});

		it('replays only once, and not at all without a way to refresh', async () => {
			replies(
				{ status: 401, body: { code: 99991677, msg: 'token expire' } },
				{ status: 401, body: { code: 99991677, msg: 'token expire' } },
			);
			const refresh = jest.fn(() => Promise.resolve(FRESH));
			await expect(
				endpointFor('messages.create')(
					ctx(TENANT, {}, { _refreshAuth: refresh }),
					args('messages.create'),
				),
			).rejects.toThrow('token expire');
			expect(refresh).toHaveBeenCalledTimes(1);
			expect(calls).toHaveLength(2);
			calls.length = 0;
			replies({ status: 401, body: { code: 99991677, msg: 'token expire' } });
			await expect(
				endpointFor('messages.create')(ctx(), args('messages.create')),
			).rejects.toThrow('token expire');
			expect(calls).toHaveLength(1);
		});
	});

	describe('a landed write is never thrown (Y90)', () => {
		it('returns an answer without the envelope as it came', async () => {
			reply(200, { message_id: 'om_dc13264520392913993dd051dba21dcf' });
			await expect(
				endpointFor('messages.create')(ctx(), args('messages.create')),
			).resolves.toEqual({ message_id: 'om_dc13264520392913993dd051dba21dcf' });
		});

		it('returns an HTML page or an empty body as it came', async () => {
			reply(200, '<html>proxy</html>', 'text/html');
			await expect(
				endpointFor('messages.create')(ctx(), args('messages.create')),
			).resolves.toBe('<html>proxy</html>');
			reply(200, '', 'text/plain');
			await expect(
				endpointFor('messages.recall')(ctx(), args('messages.recall')),
			).resolves.toEqual({});
		});

		it('returns data of an unexpected shape as it came', async () => {
			reply(200, { code: 0, msg: 'success', data: [1, 2] });
			await expect(
				endpointFor('messages.create')(ctx(), args('messages.create')),
			).resolves.toEqual([1, 2]);
		});

		it('drops omitted secrets from an answer of an unexpected shape (Y110)', async () => {
			// `event_id` as a number fails the schema, so the schema's own drop
			// of the meeting password never runs on this answer.
			reply(200, {
				code: 0,
				msg: 'success',
				data: {
					event: {
						event_id: 7,
						summary: 'Weekly sync',
						vchat: {
							vc_type: 'third_party',
							meeting_url: 'https://example.com/j/337736498',
							meeting_settings: {
								owner_id: 'ou_7d8a6e6df7621556ce0d21922b676706ccs',
								password: 'MEETING-PW-4471',
							},
						},
					},
				},
			});
			const result = await endpointFor('events.create')(
				ctx(USER),
				args('events.create'),
			);
			expect(JSON.stringify(result)).not.toContain('MEETING-PW-4471');
			expect(result).toEqual({
				event: {
					event_id: 7,
					summary: 'Weekly sync',
					vchat: {
						vc_type: 'third_party',
						meeting_url: 'https://example.com/j/337736498',
						meeting_settings: {
							owner_id: 'ou_7d8a6e6df7621556ce0d21922b676706ccs',
						},
					},
				},
			});
		});

		it('drops an omitted share link at any depth of an unexpected answer (Y110)', async () => {
			reply(200, {
				code: 0,
				msg: 'success',
				data: {
					record: {
						record_id: 9,
						shared_url: 'https://example.com/record/recX1?token=SHARE-SECRET',
					},
				},
			});
			const result = await endpointFor('baseRecords.create')(
				ctx(),
				args('baseRecords.create'),
			);
			expect(result).toEqual({ record: { record_id: 9 } });
		});

		it('still raises a non-zero code on a write', async () => {
			reply(200, {
				code: 230002,
				msg: 'The bot can not be outside the group.',
			});
			await expect(
				endpointFor('messages.create')(ctx(), args('messages.create')),
			).rejects.toThrow('The bot can not be outside the group.');
		});
	});

	it('returns a download as a file named after the operation', async () => {
		reply(200, PDF, 'application/pdf');
		const file = (await endpointFor('files.download')(
			ctx(),
			args('files.download'),
		)) as { filename: string; contentType: string; byteLength: number };
		expect(file.filename).toBe('lark-files-download.pdf');
		expect(file.contentType).toBe('application/pdf');
		expect(file.byteLength).toBe(PDF.byteLength);
	});

	it('turns a download that answers an error envelope into an error', async () => {
		// Drive's documented "forbidden." (1061004) as a JSON answer to a download.
		reply(200, { code: 1061004, msg: 'forbidden.' });
		const error = (await endpointFor('files.download')(
			ctx(),
			args('files.download'),
		).catch((e: unknown) => e)) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.message).toBe('Lark 400: forbidden. (code 1061004)');
	});

	it('refuses a download that answers an HTML page', async () => {
		reply(200, '<!doctype html><html>login</html>', 'application/octet-stream');
		await expect(
			endpointFor('files.download')(ctx(), args('files.download')),
		).rejects.toThrow('Lark files.download answered without a file');
	});
});

// Error bodies are Lark's: the `{ code, msg, error }` shape larksuite/oapi-sdk-go
// reads as CodeError (core/apiresp.go), with codes and messages from the global
// error table (server-docs/getting-started/server-error-codes) and each route's
// own table (the spec's x-lark-errors).
describe('errors', () => {
	it('keeps the message whole when a sent value has no letter or digit (Y106)', async () => {
		// ' ' under a person's name and '-' under an id: scrubbing either
		// would cut Lark's own text apart.
		reply(400, {
			code: 40003,
			msg: 'department name " " is blank - parent "-" not found',
		});
		const error = (await endpointFor('departments.create')(ctx(), {
			name: ' ',
			parent_department_id: '-',
		}).catch((e: unknown) => e)) as Error;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.message).toBe(
			'Lark 400: department name " " is blank - parent "-" not found (code 40003)',
		);
	});

	it('reads a missing scope (99991672) as 403 and keeps the scopes, log_id and troubleshooter', async () => {
		// A real 99991672 answer (quoted in m1heng/clawdbot-feishu#149; the app id
		// replaced): HTTP 400, the scopes in `msg` and `error.permission_violations`.
		const logId = '2026020317214479BBF5C203459EA7E320';
		reply(400, {
			code: 99991672,
			msg: 'Access denied. One of the following scopes is required: [contact:contact.base:readonly, contact:contact:readonly_as_app].',
			error: {
				message:
					'Refer to the documentation to fix the error: https://open.larksuite.com/document/uAjLw4CM/ugTN1YjL4UTN24CO1UjN/trouble-shooting/how-to-fix-the-99991672-error',
				log_id: logId,
				troubleshooter: `Troubleshooting suggestions: https://open.larksuite.com/search?from=openapi&log_id=${logId}&code=99991672&method_id=6925375841992245275`,
				permission_violations: [
					{
						type: 'action_privilege_required',
						subject: 'contact:contact.base:readonly',
					},
					{
						type: 'action_privilege_required',
						subject: 'contact:contact:readonly_as_app',
					},
				],
			},
		});
		const error = (await endpointFor('users.get')(
			ctx(),
			args('users.get'),
		).catch((e: unknown) => e)) as ApiError;
		expect(error.status).toBe(403);
		expect(error.message).toBe(
			`Lark 403: Access denied. One of the following scopes is required: [contact:contact.base:readonly, contact:contact:readonly_as_app]. (code 99991672). needs one of: contact:contact.base:readonly; contact:contact:readonly_as_app. log_id ${logId}. Refer to the documentation to fix the error: https://open.larksuite.com/document/uAjLw4CM/ugTN1YjL4UTN24CO1UjN/trouble-shooting/how-to-fix-the-99991672-error. troubleshooter: Troubleshooting suggestions: https://open.larksuite.com/search?from=openapi&log_id=${logId}&code=99991672&method_id=6925375841992245275`,
		);
	});

	it('names the missing scope early when a sign-in lacks one (99991679), and what to do', async () => {
		// Lark's answer on 2026-12-28 to a user token signed in with offline_access alone.
		reply(400, {
			code: 99991679,
			msg: 'Unauthorized. You do not have permission to perform the requested operation on the resource. Please request user re-authorization and try again. required one of these privileges under the user identity: [mail:user_mailbox.message:readonly]',
			error: {
				log_id: '20261228151512A5CA',
				permission_violations: [
					{
						type: 'action_privilege_required',
						subject: 'mail:user_mailbox.message:readonly',
					},
				],
			},
		});
		const error = (await endpointFor('mailMessages.list')(
			ctx(),
			args('mailMessages.list'),
		).catch((e: unknown) => e)) as ApiError;
		expect(error.status).toBe(403);
		const said =
			'This sign-in lacks a permission. Turn on one of these user scopes in the Lark app, then sign in to Lark again: mail:user_mailbox.message:readonly';
		expect(error.body).toMatchObject({ code: 99991679, msg: said });
		expect(said.length).toBeLessThan(200);
		expect(error.message).toBe(
			`Lark 403: ${said} (code 99991679). needs one of: mail:user_mailbox.message:readonly. log_id 20261228151512A5CA`,
		);
	});

	it('reads a refused token (99991663 "tenant token invalid") as 401', async () => {
		reply(400, { code: 99991663, msg: 'tenant token invalid' });
		const error = (await endpointFor('messages.list')(
			ctx(),
			args('messages.list'),
		).catch((e: unknown) => e)) as ApiError;
		expect(error.status).toBe(401);
		expect(error.message).toBe(
			'Lark 401: tenant token invalid (code 99991663)',
		);
		expect(JSON.stringify(error)).not.toContain(TENANT);
	});

	it('reads a user token users.getMe refuses on HTTP 200 (20005) as 401', async () => {
		reply(200, {
			code: 20005,
			msg: 'The user access token passed is invalid. Please check the value',
		});
		const error = (await endpointFor('users.getMe')(ctx(USER), {}).catch(
			(e: unknown) => e,
		)) as ApiError;
		expect(error.status).toBe(401);
		expect(error.message).toBe(
			'Lark 401: The user access token passed is invalid. Please check the value (code 20005)',
		);
	});

	it('keeps a route error from its table (230002) with its status', async () => {
		reply(400, { code: 230002, msg: 'The bot can not be outside the group.' });
		const error = (await endpointFor('messages.create')(
			ctx(),
			args('messages.create'),
		).catch((e: unknown) => e)) as ApiError;
		expect(error.status).toBe(400);
		expect(error.message).toBe(
			'Lark 400: The bot can not be outside the group. (code 230002)',
		);
		expect(error.url).toBe(
			'https://open.larksuite.com/open-apis/im/v1/messages?[REDACTED]',
		);
		expect(error.request.headers).toBeUndefined();
		expect(JSON.stringify(error.request)).not.toContain('Deploy finished');
	});

	it('keeps the field and reason of a validation error (99992402) and drops the value', async () => {
		reply(400, {
			code: 99992402,
			msg: 'field validation failed',
			error: {
				log_id: '20261210103045B2A8C3D3E3F4A5B6C7D8',
				field_violations: [
					{
						field: 'receive_id',
						value: 'oc_234jsi43d3ssi993d43545f',
						description: 'receive_id is invalid',
					},
				],
			},
		});
		const error = (await endpointFor('messages.create')(
			ctx(),
			args('messages.create'),
		).catch((e: unknown) => e)) as ApiError;
		expect(error.message).toBe(
			'Lark 400: field validation failed (code 99992402). fields: receive_id: receive_id is invalid. log_id 20261210103045B2A8C3D3E3F4A5B6C7D8',
		);
		expect(JSON.stringify(error)).not.toContain('oc_234jsi43d3ssi993d43545f');
	});

	it('keeps an enum value Lark quotes back, but scrubs the ids sent (Y49)', async () => {
		// "these open ids not existed: %v" (global table, 99992351) names the ids;
		// `open_id` is the documented receive_id_type, not user data.
		reply(400, {
			code: 99992351,
			msg: 'these open ids not existed: [ou_7d8a6e6df7621556ce0d21922b676706ccs] (receive_id_type open_id)',
		});
		const error = (await endpointFor('messages.create')(ctx(), {
			...args('messages.create'),
			receive_id_type: 'open_id',
			receive_id: 'ou_7d8a6e6df7621556ce0d21922b676706ccs',
		}).catch((e: unknown) => e)) as ApiError;
		expect(error.message).toBe(
			'Lark 400: these open ids not existed: [[REDACTED]] (receive_id_type open_id) (code 99992351)',
		);
	});

	it('scrubs an email address and a token Lark quotes back, sent or not', async () => {
		reply(400, {
			code: 99992402,
			msg: `field validation failed for zhangsan@larksuite.com with ${USER}`,
		});
		const error = (await endpointFor('messages.create')(
			ctx(),
			args('messages.create'),
		).catch((e: unknown) => e)) as ApiError;
		expect(error.message).toBe(
			'Lark 400: field validation failed for [email] with [REDACTED] (code 99992402)',
		);
	});

	it('retries the rate limit (99991400) after x-ogw-ratelimit-reset', async () => {
		replies(
			{
				status: 429,
				body: { code: 99991400, msg: 'request trigger frequency limit' },
				headers: { 'x-ogw-ratelimit-reset': '1' },
			},
			{ status: 200, body: { code: 0, msg: 'success', data: { items: [] } } },
		);
		const started = Date.now();
		await expect(
			endpointFor('messages.list')(ctx(), args('messages.list')),
		).resolves.toEqual({ items: [] });
		expect(calls).toHaveLength(2);
		expect(Date.now() - started).toBeGreaterThanOrEqual(900);
	});

	it("retries Messenger's own frequency limit (230020 on HTTP 400)", async () => {
		replies(
			{
				status: 400,
				body: {
					code: 230020,
					msg: 'This operation triggers the frequency limit.',
				},
				headers: { 'x-ogw-ratelimit-reset': '1' },
			},
			{
				status: 200,
				body: {
					code: 0,
					msg: 'success',
					data: documented.examples['messages.create'],
				},
			},
		);
		await endpointFor('messages.create')(ctx(), args('messages.create'));
		expect(calls).toHaveLength(2);
	});

	it('gives up at once on a reset longer than a minute, keeping retryAfter', async () => {
		reply(
			429,
			{ code: 99991400, msg: 'request trigger frequency limit' },
			'application/json',
			{ 'x-ogw-ratelimit-reset': '120' },
		);
		const error = (await endpointFor('messages.list')(
			ctx(),
			args('messages.list'),
		).catch((e: unknown) => e)) as ApiError;
		expect(calls).toHaveLength(1);
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(120_000);
		expect(error.message).toBe(
			'Lark 429: request trigger frequency limit (code 99991400)',
		);
	});

	it('stops retrying once the waits of one call pass a minute (Y64)', async () => {
		jest.useFakeTimers({ doNotFake: ['nextTick', 'queueMicrotask'] });
		try {
			reply(
				429,
				{ code: 99991400, msg: 'request trigger frequency limit' },
				'application/json',
				{ 'x-ogw-ratelimit-reset': '40' },
			);
			const pending = endpointFor('messages.list')(
				ctx(),
				args('messages.list'),
			).catch((e: unknown) => e);
			await jest.advanceTimersByTimeAsync(41_000);
			const error = (await pending) as ApiError;
			// One wait of 40 s; a second would make 80 s, so the call fails.
			expect(calls).toHaveLength(2);
			expect(error.status).toBe(429);
		} finally {
			jest.useRealTimers();
		}
	});

	it('does not resend a write after a server error (the client never retries a 5xx)', async () => {
		replies(
			{ status: 503, body: { code: 1, msg: 'service unavailable' } },
			{ status: 200, body: { code: 0, msg: 'success', data: {} } },
		);
		await expect(
			endpointFor('messages.create')(ctx(), args('messages.create')),
		).rejects.toMatchObject({ status: 503 });
		expect(calls).toHaveLength(1);
	});

	it("keeps the status line, not a gateway's HTML page", async () => {
		reply(502, '<html><body>502 Bad Gateway</body></html>', 'text/html');
		const error = (await endpointFor('messages.list')(
			ctx(),
			args('messages.list'),
		).catch((e: unknown) => e)) as ApiError;
		expect(error.status).toBe(502);
		expect(error.message).toBe('Lark 502: Bad Gateway');
	});
});

// The documented request example of each nested body, sent as Lark's page
// shows it (Y13, Y102): the converter once dropped every field called `name`
// and nested `frozenRowCount` inside `hidden`.
const pageExamples = require('./endpoints/request-examples.json') as {
	// `unknown` because each example is a free-form JSON body.
	examples: Record<string, Record<string, unknown>>;
};

// Y102: the docs pages were converted to a spec by a script, so the spec is
// not a source of truth for itself. Each page's own request example (saved
// word for word by the kit, endpoints/request-examples.json) must pass the
// built input schema: a field the converter lost (`name`) or nested wrongly
// (`hidden` holding the freeze counts) fails here.

/** A file the page writes as its JSON list of byte values (Sheets v2). */
// `unknown` because the value is any JSON.
function isByteList(value: unknown): value is number[] {
	return (
		Array.isArray(value) &&
		value.length > 0 &&
		value.every((item) => Number.isInteger(item) && item >= 0 && item <= 255)
	);
}

/**
 * The docs example as one input: its body, plus the path and query values
 * of the operation's plugin-docs.yaml example (the page's example carries
 * only the body). A file the page sends as byte values is given as
 * `{ base64 }`: the plugin takes a file and sends its bytes as that list.
 */
function inputFor(id: string): Record<string, unknown> {
	const args = docs.apiExamples[id]?.args ?? {};
	// `unknown` because path and query values are any validated scalars.
	const outside: Record<string, unknown> = {};
	for (const field of larkInputFields(id)) {
		if (field.in !== 'body' && field.name in args) {
			outside[field.name] = args[field.name];
		}
	}
	// `unknown` because each body field keeps its documented JSON value.
	const body: Record<string, unknown> = { ...pageExamples.examples[id] };
	for (const [name, value] of Object.entries(body)) {
		if (isByteList(value) && value.length > 16) {
			body[name] = { base64: Buffer.from(value).toString('base64') };
		}
	}
	return { ...outside, ...body };
}

/**
 * Pages whose own example breaks their own table, each checked against the
 * page (Y57): the schema follows the table, so the example is wrong, not the
 * converter.
 */
const PAGE_EXAMPLE_ERRORS: Record<string, string> = {
	'approvalInstances.searchCc':
		'`read_status: "read"`; the table lists READ, UNREAD and ALL.',
	'directoryEmployees.create':
		'`employment_type: "1"` as text where the table types it a number, and a custom field without its `enum_ids`.',
	'baseViews.update':
		'`hidden_fields: null`; the table types it a list of field ids.',
	'externalApprovals.syncInstance':
		'`end_time: 0` as a number; the table types it a string of milliseconds, as `start_time` is in the same example.',
	'mailMessages.getMany':
		'`format: "Full"`; the table lists full, plain_text_full and metadata (lower case).',
	'roomScopeConfigs.set': '`material_type` outside the listed 1, 2 and 3.',
	'whiteboards.createNodes':
		'The example is a read of a board: `children`, `start_object`, `end_object` and the other read-only fields are not in the create table.',
	'wikiNodes.create':
		'Placeholders `obj_type: "doc/sheet/mindnote"` and `node_type: "origin/shortcut"` stand for one value each.',
};

describe('docs request examples parse with the built input schemas (Y102)', () => {
	it('has the documented request body of every JSON route that shows one', () => {
		expect(Object.keys(pageExamples.examples).length).toBeGreaterThan(200);
	});

	it('accepts every page example, except the listed page errors', () => {
		const failed: Record<string, string> = {};
		for (const id of Object.keys(pageExamples.examples)) {
			const parsed = getLarkInputSchema(id).safeParse(inputFor(id));
			if (!parsed.success) {
				failed[id] = parsed.error.issues
					.slice(0, 2)
					.map((issue) => `${issue.path.join('.')}: ${issue.message}`)
					.join('; ');
			}
		}
		expect(Object.keys(failed).sort()).toEqual(
			Object.keys(PAGE_EXAMPLE_ERRORS).sort(),
		);
	});
});

/** What the last call sent as JSON. */
function sentJson(): Record<string, unknown> {
	const sent = calls.at(-1);
	assert.ok(sent);
	return JSON.parse(String(sent.body)) as Record<string, unknown>;
}

describe('docs request examples reach Lark as the page shows them', () => {
	it('departments.create sends the department name (contact-v3/department/create)', async () => {
		reply(200, { code: 0, msg: 'success', data: {} });
		await endpointFor('departments.create')(ctx(), {
			name: 'Sales',
			parent_department_id: '0',
		});
		expect(sentJson()).toEqual({ name: 'Sales', parent_department_id: '0' });
	});

	it.each([
		['departments.create'],
		['departments.replace'],
		['users.replace'],
		['userGroups.create'],
		['userGroups.update'],
		['wikiSpaces.create'],
		['approvalComments.create'],
	])('%s keeps every `name` of its page example', async (id) => {
		reply(200, { code: 0, msg: 'success', data: {} });
		const example = pageExamples.examples[id];
		assert.ok(example, `no page example for ${id}`);
		const outside = args(id);
		for (const key of Object.keys(example)) delete outside[key];
		await endpointFor(id)(ctx(keyFor(id)), { ...outside, ...example });
		const names = (value: unknown): string[] =>
			Array.isArray(value)
				? value.flatMap(names)
				: value && typeof value === 'object'
					? Object.entries(value).flatMap(([key, inner]) =>
							key === 'name' ? [String(inner)] : names(inner),
						)
					: [];
		expect(names(sentJson())).toEqual(names(example));
		expect(names(example).length).toBeGreaterThan(0);
	});

	it('sheets.batchUpdate hides a sheet and freezes rows as siblings (sheets-v3 update-sheet-properties)', async () => {
		// The page's cURL example (its body example is only type names, and
		// the cURL one misses a comma after "Lock Test"), with `hidden` from
		// the body example's field list.
		reply(200, { code: 0, msg: 'success', data: { replies: [] } });
		const body = {
			requests: [
				{
					updateSheet: {
						properties: {
							sheetId: 'zajIJ',
							title: '',
							index: 0,
							hidden: true,
							frozenColCount: 10,
							frozenRowCount: 20,
							protect: {
								lock: 'LOCK',
								lockInfo: 'Lock Test',
								userIDs: ['ou_xxxxxxxxxxxxx'],
							},
						},
					},
				},
			],
		};
		await endpointFor('sheets.batchUpdate')(ctx(), {
			spreadsheetToken: 'shtcngNygNfuqhxTBf588jwgWbJ',
			user_id_type: 'open_id',
			...body,
		});
		expect(sentJson()).toEqual(body);
		expect(new URL(calls[0]?.url ?? '').search).toBe('?user_id_type=open_id');
	});

	it('sheets.batchUpdate refuses a lock value other than LOCK or UNLOCK', async () => {
		reply(200, { code: 0, msg: 'success', data: {} });
		await expect(
			endpointFor('sheets.batchUpdate')(ctx(), {
				spreadsheetToken: 'shtcngNygNfuqhxTBf588jwgWbJ',
				requests: [
					{
						updateSheet: {
							properties: { sheetId: '2jm6f6', protect: { lock: 'lock' } },
						},
					},
				],
			}),
		).rejects.toThrow(/lock/);
		expect(calls).toHaveLength(0);
	});

	it.each([
		['values.writeImage'],
		['calendars.create'],
		['approvalInstances.create'],
	])('%s sends its page example field for field', async (id) => {
		reply(200, { code: 0, msg: 'success', data: {} });
		const example = pageExamples.examples[id];
		assert.ok(example, `no page example for ${id}`);
		const input = inputFor(id);
		await endpointFor(id)(ctx(keyFor(id)), input);
		const sent = sentJson();
		for (const field of larkInputFields(id)) {
			if (field.in !== 'body') delete sent[field.name];
		}
		// A file goes as its byte values, the way the page writes it.
		expect(sent).toEqual(example);
	});
});
