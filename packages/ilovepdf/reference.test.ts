import { createHmac } from 'node:crypto';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError, resolveFileInput } from 'corsair/http';
import {
	makeIlovepdfRequest,
	parseIlovepdfKeys,
	serializeIlovepdfKeys,
	signIlovepdfToken,
	taskServerBase,
} from './client';
import { ilovepdfEndpointMeta } from './endpoints/catalog';
import { ILOVEPDF_PROCESS_TOOLS } from './endpoints/input-checks';
import { ilovepdfOperationFor } from './endpoints/openapi-schema';
import { withoutUrlHost } from './endpoints/operations';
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

describe('tasks.process: what each tool needs', () => {
	const files = [{ server_filename: FILE, filename: 'document.pdf' }];
	const base = { server: SERVER, task: TASK, files };

	async function refused(input: Record<string, unknown>): Promise<string> {
		const sent = answer(() => json({}));
		const error = await failure(
			api.tasks.process({ ...base, ...input } as Parameters<
				typeof api.tasks.process
			>[0]),
		);
		expect(sent).toHaveLength(0);
		jest.restoreAllMocks();
		return error.message;
	}

	async function accepted(input: Record<string, unknown>): Promise<unknown> {
		const sent = answer(() =>
			json({ download_filename: 'document.pdf', status: 'TaskSuccess' }),
		);
		await api.tasks.process({ ...base, ...input } as Parameters<
			typeof api.tasks.process
		>[0]);
		expect(sent).toHaveLength(1);
		const body = JSON.parse(String(sent[0]?.body));
		jest.restoreAllMocks();
		return body;
	}

	it('protect needs password or owner_password, either one', async () => {
		expect(await refused({ tool: 'protect' })).toBe(
			'Invalid input for ilovepdf tasks.process: protect needs password or owner_password',
		);
		await accepted({ tool: 'protect', owner_password: 'owner-only-pass' });
		await accepted({ tool: 'protect', password: 'open-pass' });
	});

	it('refuses a null field the tool does not take', async () => {
		expect(await refused({ tool: 'compress', font_style: null })).toBe(
			'Invalid input for ilovepdf tasks.process: compress does not take font_style; its own fields are compression_level',
		);
		await accepted({ tool: 'pagenumber', font_style: null });
	});

	it("checks the fields the chosen mode requires, with the mode's default", async () => {
		expect(await refused({ tool: 'split' })).toBe(
			'Invalid input for ilovepdf tasks.process: split with split_mode `ranges` needs ranges',
		);
		expect(await refused({ tool: 'split', split_mode: 'remove_pages' })).toBe(
			'Invalid input for ilovepdf tasks.process: split with split_mode `remove_pages` needs remove_pages',
		);
		await accepted({ tool: 'split', ranges: '1-2' });
		expect(await refused({ tool: 'resizeimage', pixels_width: 800 })).toBe(
			'Invalid input for ilovepdf tasks.process: resizeimage with resize_mode `pixels` needs pixels_height',
		);
		await accepted({
			tool: 'resizeimage',
			pixels_width: 800,
			pixels_height: 600,
		});
		await accepted({
			tool: 'resizeimage',
			resize_mode: 'percentage',
			percentage: 50,
		});
		expect(await refused({ tool: 'pagenumber', mode: 'multi' })).toBe(
			'Invalid input for ilovepdf tasks.process: pagenumber with mode `multi` needs elements',
		);
	});

	it("checks dpi against the tool's own range", async () => {
		expect(await refused({ tool: 'pdfjpg', dpi: 550 })).toBe(
			'Invalid input for ilovepdf tasks.process: pdfjpg takes dpi from 24 to 500',
		);
		expect(await refused({ tool: 'pdfocr', dpi: 48 })).toBe(
			'Invalid input for ilovepdf tasks.process: pdfocr takes dpi from 72 to 600',
		);
		await accepted({ tool: 'pdfjpg', dpi: 300 });
		await accepted({ tool: 'pdfocr', dpi: 300 });
	});

	it("checks each element against the tool's element fields", async () => {
		expect(
			await refused({
				tool: 'watermarkimage',
				elements: [{ type: 'text', text: 'Draft' }],
			}),
		).toBe(
			'Invalid input for ilovepdf tasks.process: watermarkimage elements[0] needs x_pos_percent, y_pos_percent, width_percent, height_percent',
		);
		await accepted({
			tool: 'watermarkimage',
			elements: [
				{
					type: 'text',
					text: 'Draft',
					x_pos_percent: 10,
					y_pos_percent: 10,
					width_percent: 30,
					height_percent: 10,
				},
			],
		});
		await accepted({
			tool: 'pagenumber',
			mode: 'multi',
			elements: [{ type: 'text', text: 'Page {n}' }],
		});
	});

	it('refuses a mode the chosen tool does not have', async () => {
		expect(await refused({ tool: 'pagenumber', mode: 'inside' })).toBe(
			'Invalid input for ilovepdf tasks.process: pagenumber takes mode `text` or `multi`',
		);
		await accepted({ tool: 'pagenumber', mode: 'text' });
	});

	it('refuses a files_organize string that is not a map of strings', async () => {
		for (const files_organize of ['{"A":42}', '["A"]', 'A:x.pdf']) {
			expect(
				await refused({ tool: 'organize', files_organize, options: 'A:1' }),
			).toBe(
				'Invalid input for ilovepdf tasks.process: organize takes files_organize as a JSON object whose values are strings',
			);
		}
	});

	it('takes custom metadata as strings only', async () => {
		expect(
			await accepted({
				tool: 'compress',
				meta: { Title: 'Report', Department: 'Finance' },
			}),
		).toMatchObject({ meta: { Title: 'Report', Department: 'Finance' } });
		expect(
			await refused({ tool: 'compress', meta: { Department: 42 } }),
		).toMatch(/meta/);
	});

	it('takes the documented string forms of ocr_languages, files_organize and options', async () => {
		expect(
			await accepted({ tool: 'pdfocr', ocr_languages: 'spa' }),
		).toMatchObject({ ocr_languages: 'spa' });
		expect(
			await accepted({
				tool: 'organize',
				files_organize: '{"A":"cd29201ebe5257c95d9843.pdf"}',
				options: 'A:1-2,A:3#90',
			}),
		).toMatchObject({
			files_organize: '{"A":"cd29201ebe5257c95d9843.pdf"}',
			options: 'A:1-2,A:3#90',
		});
	});
});

describe('review fixes: errors', () => {
	it('scrubs each alias and file name of a files_organize JSON string', async () => {
		answer(() =>
			json(
				{
					error: {
						type: 'ProcessingError',
						message:
							'alias contract has no file secret-contract-2026.pdf; ndaterms points to nothing',
					},
				},
				400,
			),
		);
		const error = await failure(
			api.tasks.process({
				server: SERVER,
				task: TASK,
				tool: 'organize',
				files: [{ server_filename: FILE, filename: 'merged.pdf' }],
				files_organize:
					'{"contract":"secret-contract-2026.pdf","ndaterms":"cd29201ebe5257c95d9843.pdf"}',
				options: 'contract:1-2,ndaterms:1',
			}),
		);
		expect(error.message).toBe(
			'iLovePDF 400: ProcessingError: alias [REDACTED] has no file [REDACTED]; [REDACTED] points to nothing',
		);
	});

	it('scrubs a password even when it equals the tool name', async () => {
		answer(() =>
			json(
				{
					error: { type: 'ProcessingError', message: 'weak password: protect' },
				},
				400,
			),
		);
		const error = (await failure(
			api.tasks.process({
				server: SERVER,
				task: TASK,
				tool: 'protect',
				files: [{ server_filename: FILE, filename: 'document.pdf' }],
				password: 'protect',
			}),
		)) as ApiError;
		expect(error.message).toBe(
			'iLovePDF 400: ProcessingError: weak password: [REDACTED]',
		);
		expect(JSON.stringify(error.body)).not.toContain('protect');
	});

	it('never keeps the HTTP reason phrase or contacts the caller did not send', async () => {
		answer(
			() =>
				new Response('', {
					status: 400,
					statusText: 'Blocked for carol@example.com',
				}),
		);
		const first = (await failure(
			api.tasks.start({ tool: 'compress' }),
		)) as ApiError;
		expect(first.message).toBe('iLovePDF 400: Bad Request');
		expect(first.statusText).toBe('Bad Request');
		jest.restoreAllMocks();
		answer(() =>
			json(
				{
					error: {
						type: 'SignatureError',
						message: 'Signer dave@example.org (+34 666 666 666) already signed',
					},
				},
				400,
			),
		);
		const second = (await failure(
			api.signatures.sendReminders({
				token_requester: 'a8b3c2d1e0f9a8b7c6d5e4f3',
			}),
		)) as ApiError;
		const text = `${second.message} ${JSON.stringify(second.body)}`;
		expect(text).not.toContain('dave@example.org');
		expect(text).not.toContain('666 666 666');
		expect(second.message).toContain('iLovePDF 400: SignatureError: Signer');
	});

	it('keeps the file URL host, and a host it redirected to, out of a download failure', async () => {
		const url = 'https://files.acme-customer.invalid/contract.pdf';
		const unresolved = await resolveFileInput(
			url,
			{ maxBytes: 1024 },
			{
				resolve: async () => {
					throw new Error('getaddrinfo ENOTFOUND');
				},
			},
		).then(
			() => undefined,
			(error: unknown) => withoutUrlHost(error, url),
		);
		const redirected = await resolveFileInput(
			url,
			{ maxBytes: 1024 },
			{
				resolve: async (hostname) => {
					if (hostname === 'files.acme-customer.invalid') {
						return ['93.184.215.14'];
					}
					throw new Error('getaddrinfo ENOTFOUND');
				},
				transport: async () => ({
					status: 302,
					headers: { location: 'https://cdn.acme-mirror.invalid/contract.pdf' },
					body: (async function* () {})(),
				}),
			},
		).then(
			() => undefined,
			(error: unknown) => withoutUrlHost(error, url),
		);
		for (const error of [unresolved, redirected]) {
			expect(error).toBeInstanceOf(Error);
			const { message, stack } = error as Error;
			expect(`${message} ${stack}`).not.toMatch(/acme-customer|acme-mirror/);
			expect(message).toBe('Could not resolve a host of the file URL.');
		}
	});

	it('scrubs a bare phone number that ends a sentence, not a decimal', async () => {
		answer(() =>
			json(
				{
					error: {
						type: 'ProcessingError',
						message: 'Call 34666666666. Took 123456789.5 s',
					},
				},
				400,
			),
		);
		const error = (await failure(
			api.tasks.get({ server: SERVER, task: TASK }),
		)) as ApiError;
		const text = `${error.message} ${JSON.stringify(error.body)}`;
		expect(text).not.toContain('34666666666');
		expect(error.message).toContain('Took 123456789.5 s');
	});

	it('retries a 5xx on a read only, never on tasks.start', async () => {
		const start = answer(() => json({ error: { message: 'busy' } }, 503));
		await expect(api.tasks.start({ tool: 'compress' })).rejects.toThrow(
			'iLovePDF 503',
		);
		expect(start).toHaveLength(1);
		jest.restoreAllMocks();
		const startInRegion = answer(() =>
			json({ error: { message: 'busy' } }, 503),
		);
		await expect(
			api.tasks.startInRegion({ tool: 'compress', region: 'eu' }),
		).rejects.toThrow('iLovePDF 503');
		expect(startInRegion).toHaveLength(1);
		jest.restoreAllMocks();
		const get = answer(() => json({ error: { message: 'busy' } }, 503));
		await expect(api.tasks.get({ server: SERVER, task: TASK })).rejects.toThrow(
			'iLovePDF 503',
		);
		expect(get.length).toBeGreaterThan(1);
	}, 30_000);
});

describe('downloads and deletes', () => {
	const PDF = new TextEncoder().encode('%PDF-1.7\n%audit\n');

	it('returns the audit PDF and refuses a JSON body in its place', async () => {
		const sent = answer(
			() =>
				new Response(PDF, {
					status: 200,
					headers: { 'content-type': 'application/pdf' },
				}),
		);
		const file = (await api.signatures.downloadAudit({
			server: SERVER,
			token_requester: 'a8b3c2d1e0f9a8b7c6d5e4f3',
		})) as { contentBase64?: string; contentType: string };
		expect(Buffer.from(file.contentBase64 ?? '', 'base64').toString()).toBe(
			'%PDF-1.7\n%audit\n',
		);
		expect(file.contentType).toBe('application/pdf');
		expect(sent[0]?.url.href).toBe(
			`https://${SERVER}/v1/signature/a8b3c2d1e0f9a8b7c6d5e4f3/download-audit`,
		);
		jest.restoreAllMocks();
		answer(
			() =>
				new Response(JSON.stringify({ error: { message: 'not completed' } }), {
					status: 200,
					headers: { 'content-type': 'application/octet-stream' },
				}),
		);
		await expect(
			api.signatures.downloadAudit({
				server: SERVER,
				token_requester: 'a8b3c2d1e0f9a8b7c6d5e4f3',
			}),
		).rejects.toThrow();
	});

	it('refuses an HTML page that mentions %PDF- in place of the audit PDF', async () => {
		for (const page of [
			'<!doctype html><p>Get a %PDF-1.7 viewer</p>',
			'\ufeff \n<html><body>%PDF-1.7</body></html>',
			'<?xml version="1.0"?><error>%PDF-</error>',
		]) {
			answer(
				() =>
					new Response(page, {
						status: 200,
						headers: { 'content-type': 'application/octet-stream' },
					}),
			);
			await expect(
				api.signatures.downloadAudit({
					server: SERVER,
					token_requester: 'a8b3c2d1e0f9a8b7c6d5e4f3',
				}),
			).rejects.toThrow(
				'iLovePDF signatures.downloadAudit answered without a file',
			);
			jest.restoreAllMocks();
		}
		// A little junk before the header is still a PDF.
		answer(
			() =>
				new Response(new TextEncoder().encode('\n\n%PDF-1.7\n%audit\n'), {
					status: 200,
					headers: { 'content-type': 'application/octet-stream' },
				}),
		);
		await expect(
			api.signatures.downloadAudit({
				server: SERVER,
				token_requester: 'a8b3c2d1e0f9a8b7c6d5e4f3',
			}),
		).resolves.toMatchObject({ contentType: 'application/octet-stream' });
	});

	it('refuses an empty audit body, even sent as a PDF', async () => {
		answer(
			() =>
				new Response(new Uint8Array(), {
					status: 200,
					headers: { 'content-type': 'application/pdf' },
				}),
		);
		await expect(
			api.signatures.downloadAudit({
				server: SERVER,
				token_requester: 'a8b3c2d1e0f9a8b7c6d5e4f3',
			}),
		).rejects.toThrow();
	});

	it('downloads a task result from the task server', async () => {
		const sent = answer(
			() =>
				new Response(PDF, {
					status: 200,
					headers: { 'content-type': 'application/pdf' },
				}),
		);
		const file = (await api.tasks.download({ server: SERVER, task: TASK })) as {
			byteLength: number;
		};
		expect(file.byteLength).toBe(PDF.byteLength);
		expect(sent[0]?.method).toBe('GET');
		expect(sent[0]?.url.href).toBe(`https://${SERVER}/v1/download/${TASK}`);
	});

	it('deletes a task and an uploaded file on the task server', async () => {
		const sent = answer(() => json({}));
		await api.tasks.delete({ server: SERVER, task: TASK });
		await api.files.delete({
			server: SERVER,
			task: TASK,
			server_filename: FILE,
		});
		expect(sent.map((call) => `${call.method} ${call.url.href}`)).toEqual([
			`DELETE https://${SERVER}/v1/task/${TASK}`,
			`DELETE https://${SERVER}/v1/upload/${TASK}/${FILE}`,
		]);
	});
});

describe('catalog', () => {
	it('rates subscribing a webhook URL like unsubscribing it', () => {
		expect(ilovepdfEndpointMeta['webhooks.subscribe'].riskLevel).toBe(
			'destructive',
		);
	});

	it('describes defaults and shapes as iLovePDF documents them', () => {
		const list = ilovepdfEndpointMeta['signatures.list'].description;
		expect(list).toContain('oldest first by default');
		expect(list).toContain("sort_direction: 'desc'");
		const connect = ilovepdfEndpointMeta['tasks.connect'].description;
		expect(connect).toContain('map');
		expect(connect).not.toContain('array of objects');
		expect(ilovepdfEndpointMeta['tasks.start'].description).not.toContain(
			'accepted values',
		);
		expect(ilovepdfEndpointMeta['files.upload'].description).toContain('50 MB');
	});
});
