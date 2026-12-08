import { createHmac } from 'node:crypto';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import {
	makeIlovepdfRequest,
	parseIlovepdfKeys,
	serializeIlovepdfKeys,
	signIlovepdfToken,
	taskServerBase,
} from './client';
import { ILOVEPDF_PROCESS_TOOLS } from './endpoints/input-checks';
import { ilovepdfOperationFor } from './endpoints/openapi-schema';
import { ilovepdf } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

// The shapes below are what the live run (2026-12-08) got back from iLovePDF.
const SECRET = 'secret_key_reference_test_0123456789abcdef';
const PUBLIC = 'project_public_reference_test_0123456789abcdef';
const api = createCorsair({
	plugins: [ilovepdf({ key: SECRET, publicKey: PUBLIC })],
}).ilovepdf.api;
const SERVER = 'api84.ilovepdf.com';
const TASK = 'g27d4mrsg3ztmnzAgm5d';
const FILE = 'cd29201ebe5257c95d9843.pdf';

afterEach(() => jest.restoreAllMocks());

type Sent = { url: URL; method: string; headers: Headers; body: unknown };

/** Answers every call with `response` and records what was sent. */
function answer(make: (sent: Sent) => Response): Sent[] {
	const sent: Sent[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const call = {
			url: new URL(String(input)),
			method: init?.method ?? 'GET',
			headers: new Headers(init?.headers),
			body: init?.body,
		};
		sent.push(call);
		return make(call);
	});
	return sent;
}

function json(body: unknown, status = 200): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json; charset=UTF-8' },
	});
}

/** The claims of a Bearer token, after checking it is signed with the secret key. */
function claimsOf(authorization: string | null): Record<string, unknown> {
	const match = /^Bearer ([\w-]+)\.([\w-]+)\.([\w-]+)$/.exec(
		authorization ?? '',
	);
	if (!match) throw new Error('not a Bearer JWT');
	const [, head = '', body = '', signature = ''] = match;
	expect(
		createHmac('sha256', SECRET).update(`${head}.${body}`).digest('base64url'),
	).toBe(signature);
	expect(JSON.parse(Buffer.from(head, 'base64url').toString())).toEqual({
		typ: 'JWT',
		alg: 'HS256',
	});
	return JSON.parse(Buffer.from(body, 'base64url').toString());
}

async function failure(promise: Promise<unknown>): Promise<Error> {
	try {
		await promise;
	} catch (error) {
		if (error instanceof Error) return error;
		throw error;
	}
	throw new Error('expected the call to fail');
}

describe('authentication', () => {
	it('signs a one-hour HS256 token whose jti is the public key', () => {
		const token = signIlovepdfToken(
			{ secretKey: SECRET, publicKey: PUBLIC },
			1_800_000_000,
		);
		expect(claimsOf(`Bearer ${token}`)).toEqual({
			iss: '',
			iat: 1_800_000_000 - 60,
			nbf: 1_800_000_000 - 60,
			exp: 1_800_000_000 + 3600,
			jti: PUBLIC,
		});
	});

	it('sends a fresh signed token, never the keys, on every call', async () => {
		const sent = answer(() =>
			json({ server: SERVER, task: TASK, remaining_credits: 2499 }),
		);
		const before = Math.floor(Date.now() / 1000);
		await expect(api.tasks.start({ tool: 'compress' })).resolves.toEqual({
			server: SERVER,
			task: TASK,
			remaining_credits: 2499,
		});
		expect(sent[0]?.url.href).toBe(
			'https://api.ilovepdf.com/v1/start/compress',
		);
		const claims = claimsOf(sent[0]?.headers.get('authorization') ?? null);
		expect(claims.jti).toBe(PUBLIC);
		expect(claims.exp).toBeGreaterThanOrEqual(before + 3600);
		expect(sent[0]?.headers.get('x-api-key')).toBeNull();
		expect(JSON.stringify([...(sent[0]?.headers ?? [])])).not.toContain(SECRET);
	});

	it('reads only the key pair keyBuilder writes', () => {
		const keys = { secretKey: SECRET, publicKey: PUBLIC };
		expect(parseIlovepdfKeys(serializeIlovepdfKeys(keys))).toEqual(keys);
		for (const bad of [
			'',
			SECRET,
			'{}',
			JSON.stringify({ secretKey: SECRET }),
		]) {
			expect(() => parseIlovepdfKeys(bad)).toThrow(AuthMissingError);
		}
	});
});

describe('the task server', () => {
	it('sends task calls to the server tasks.start returned', async () => {
		const sent = answer(() =>
			json({ status: 'TaskWaiting', status_message: 'Waiting for files' }),
		);
		await api.tasks.get({ server: SERVER, task: TASK });
		await api.tasks.get({ server: 'api29.iloveimg.com', task: TASK });
		expect(sent.map((call) => call.url.href)).toEqual([
			`https://${SERVER}/v1/task/${TASK}`,
			`https://api29.iloveimg.com/v1/task/${TASK}`,
		]);
		// The task server checks the same signed token.
		expect(claimsOf(sent[1]?.headers.get('authorization') ?? null).jti).toBe(
			PUBLIC,
		);
	});

	it('refuses any other host before sending the token', async () => {
		const sent = answer(() => json({}));
		for (const server of [
			'evil.example.com',
			'api11.ilovepdf.com.evil.example.com',
			'api11.ilovepdf.com/v1',
			'https://api11.ilovepdf.com',
		]) {
			await expect(api.tasks.get({ server, task: TASK })).rejects.toThrow(
				/Invalid input/,
			);
		}
		expect(() => taskServerBase('evil.example.com')).toThrow(
			/api\*\.ilovepdf\.com/,
		);
		await expect(
			makeIlovepdfRequest(
				{
					key: serializeIlovepdfKeys({ secretKey: SECRET, publicKey: PUBLIC }),
					options: {},
				},
				{ method: 'GET', path: '/v1/task/x', host: 'evil.example.com' },
			),
		).rejects.toThrow(/must be the api\*\.ilovepdf\.com/);
		expect(sent).toHaveLength(0);
	});

	it('keeps task calls on the task server when a proxy baseUrl is set', async () => {
		const proxied = createCorsair({
			plugins: [
				ilovepdf({
					key: SECRET,
					publicKey: PUBLIC,
					baseUrl: 'https://proxy.example.com',
				}),
			],
		}).ilovepdf.api;
		const sent = answer((call) =>
			call.url.pathname.startsWith('/v1/start')
				? json({ server: SERVER, task: TASK })
				: json({ status: 'TaskWaiting' }),
		);
		await proxied.tasks.start({ tool: 'compress' });
		await proxied.tasks.get({ server: SERVER, task: TASK });
		expect(sent.map((call) => call.url.host)).toEqual([
			'proxy.example.com',
			SERVER,
		]);
	});
});

describe('tasks.list', () => {
	it('sends the secret key in the body, never as an input', async () => {
		const sent = answer(() =>
			json([{ task: TASK, tool: 'compress', status: 'TaskSuccess' }]),
		);
		await api.tasks.list({ tool: 'compress', page: 2 });
		expect(sent[0]?.url.href).toBe('https://api.ilovepdf.com/v1/task');
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			tool: 'compress',
			page: 2,
			secret_key: SECRET,
		});
		const input = ilovepdfOperationFor('tasks.list').input.properties as Record<
			string,
			// `unknown` because property schemas are raw JSON Schema.
			unknown
		>;
		expect(input).not.toHaveProperty('secret_key');
		// A caller's own secret_key never wins over the stored one.
		const list = api.tasks.list as (input: unknown) => Promise<unknown>;
		await list({ secret_key: 'caller-value' });
		expect(JSON.parse(String(sent[1]?.body)).secret_key).toBe(SECRET);
	});

	it('reads "Sorry, no tasks to show." as an empty list', async () => {
		answer(() => json('Sorry, no tasks to show.'));
		await expect(api.tasks.list({})).resolves.toEqual([]);
		jest.restoreAllMocks();
		answer(
			() =>
				new Response('Sorry, no tasks to show.', {
					status: 200,
					headers: { 'content-type': 'text/html; charset=UTF-8' },
				}),
		);
		await expect(api.tasks.list({})).resolves.toEqual([]);
	});

	it('still refuses any other string', async () => {
		answer(() => json('Something else happened'));
		await expect(api.tasks.list({})).rejects.toThrow(/did not match/);
	});
});

describe('tasks.process', () => {
	const files = [{ server_filename: FILE, filename: 'document.pdf' }];

	it('sends a tool its own fields', async () => {
		const sent = answer(() =>
			json({ download_filename: 'document.pdf', status: 'TaskSuccess' }),
		);
		await api.tasks.process({
			server: SERVER,
			task: TASK,
			tool: 'compress',
			files,
			compression_level: 'low',
		});
		expect(sent[0]?.url.href).toBe(`https://${SERVER}/v1/process`);
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			task: TASK,
			tool: 'compress',
			files,
			compression_level: 'low',
		});
	});

	it("refuses a field the tool doesn't take, before sending", async () => {
		const sent = answer(() => json({}));
		const error = await failure(
			api.tasks.process({
				server: SERVER,
				task: TASK,
				tool: 'compress',
				files,
				ranges: '1-2',
			}),
		);
		expect(error.message).toBe(
			'Invalid input for ilovepdf tasks.process: compress does not take ranges; its own fields are compression_level',
		);
		expect(sent).toHaveLength(0);
	});

	it('asks for the fields a tool requires', async () => {
		const sent = answer(() => json({}));
		await expect(
			api.tasks.process({
				server: SERVER,
				task: TASK,
				tool: 'splitsmart',
				files,
			}),
		).rejects.toThrow(
			'Invalid input for ilovepdf tasks.process: splitsmart needs prompt',
		);
		expect(sent).toHaveLength(0);
	});

	it('knows every tool the input offers', () => {
		const tool = (
			ilovepdfOperationFor('tasks.process').input.properties as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema.
				Record<string, unknown>
			>
		).tool;
		expect(Object.keys(ILOVEPDF_PROCESS_TOOLS).sort()).toEqual(
			[...(tool?.enum as string[])].sort(),
		);
		expect(ILOVEPDF_PROCESS_TOOLS.merge).toEqual({ fields: [], required: [] });
	});
});

describe('files.upload', () => {
	it('sends a public URL as cloud_file in a form', async () => {
		const sent = answer(() => json({ server_filename: FILE }));
		await expect(
			api.files.upload({
				server: SERVER,
				task: TASK,
				cloud_file: 'https://example.com/document.pdf',
			}),
		).resolves.toEqual({ server_filename: FILE });
		expect(sent[0]?.url.href).toBe(`https://${SERVER}/v1/upload`);
		const form = sent[0]?.body as FormData;
		expect(form).toBeInstanceOf(FormData);
		expect(Object.fromEntries(form.entries())).toEqual({
			task: TASK,
			cloud_file: 'https://example.com/document.pdf',
		});
	});

	it('takes exactly one of file and cloud_file', async () => {
		const sent = answer(() => json({ server_filename: FILE }));
		for (const input of [
			{ server: SERVER, task: TASK },
			{
				server: SERVER,
				task: TASK,
				cloud_file: 'https://example.com/document.pdf',
				file: { base64: 'JVBERi0=', filename: 'document.pdf' },
			},
		]) {
			await expect(api.files.upload(input)).rejects.toThrow(
				'send `file` (the content) or `cloud_file` (a public URL), exactly one',
			);
		}
		expect(sent).toHaveLength(0);
	});
});

describe('errors', () => {
	it("names iLovePDF's error type and the fields it rejected", async () => {
		answer(() =>
			json(
				{
					error: {
						type: 'ProcessingError',
						message: 'Invalid parameters',
						code: '0',
						param: { compression_level: ['Compression Level is invalid.'] },
					},
				},
				400,
			),
		);
		const error = await failure(
			api.tasks.process({
				server: SERVER,
				task: TASK,
				tool: 'compress',
				files: [{ server_filename: FILE, filename: 'document.pdf' }],
				compression_level: 'low',
			}),
		);
		expect(error).toBeInstanceOf(ApiError);
		expect(error.message).toBe(
			'iLovePDF 400: ProcessingError: Invalid parameters (compression_level: Compression Level is invalid.)',
		);
	});

	it('keeps fixed choices but scrubs what the caller sent', async () => {
		answer(() =>
			json(
				{
					error: {
						type: 'ProcessingError',
						message: `compress failed on ${TASK} for secret-report.pdf`,
					},
				},
				400,
			),
		);
		const error = await failure(
			api.tasks.process({
				server: SERVER,
				task: TASK,
				tool: 'compress',
				files: [{ server_filename: FILE, filename: 'secret-report.pdf' }],
			}),
		);
		expect(error.message).toBe(
			'iLovePDF 400: ProcessingError: compress failed on [REDACTED] for [REDACTED]',
		);
	});

	it('reads the 401 body and a tool the start route refuses', async () => {
		answer(() =>
			json(
				{
					name: 'Unauthorized',
					message: 'Your request was made with invalid credentials.',
					code: 0,
					status: 401,
				},
				401,
			),
		);
		expect((await failure(api.tasks.start({ tool: 'compress' }))).message).toBe(
			'iLovePDF 401: Your request was made with invalid credentials.',
		);
		jest.restoreAllMocks();
		answer(() =>
			json(
				{
					error: {
						type: 'StartError',
						message: 'Invalid tool',
						param: { tool: ['The requested tool does not exist.'] },
					},
				},
				400,
			),
		);
		expect((await failure(api.tasks.start({ tool: 'merge' }))).message).toBe(
			'iLovePDF 400: StartError: Invalid tool (tool: The requested tool does not exist.)',
		);
	});

	it('scrubs the secret key, the public key and the token from errors', async () => {
		answer((call) =>
			json(
				{
					error: {
						type: 'BadRequest',
						message: `rejected ${SECRET} ${PUBLIC} ${call.headers.get('authorization')}`,
					},
				},
				400,
			),
		);
		const error = (await failure(api.tasks.list({}))) as ApiError;
		const text = `${error.message} ${JSON.stringify(error.body)} ${JSON.stringify(error.request)}`;
		expect(text).not.toContain(SECRET);
		expect(text).not.toContain(PUBLIC);
		expect(text).not.toMatch(/eyJ[\w-]+\.[\w-]+\.[\w-]+/);
		expect(error.message).toContain('iLovePDF 400: BadRequest: rejected');
	});
});
