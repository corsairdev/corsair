// Hand-written wire tests: literal hosts, query keys and multipart bodies, with
// answers in the shapes of MillionVerifier's API reference
// (developer.millionverifier.com, 2026-12-08) and its documented demo keys.
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import {
	makeMillionVerifierRequest,
	uploadCells,
	withoutRequestData,
} from './client';
import { millionverifierOperations } from './endpoints/manifest';
import { errorHandlers } from './error-handlers';
import { millionverifier } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const KEY = 'mvTestKey4c1d8a2b7e9f3a6c5b0d';
const SINGLE = 'https://api.millionverifier.com';
const BULK = 'https://bulkapi.millionverifier.com';
const api = createCorsair({ plugins: [millionverifier({ key: KEY })] })
	.millionverifier.api;

afterEach(() => jest.restoreAllMocks());

type Seen = {
	url: URL;
	method?: string;
	// `unknown` because a JSON body is checked field by field.
	body: unknown;
	form?: FormData;
};

// `unknown` because each case answers its own JSON body (or CSV text).
type Answer = [number, unknown, string?];

/** Answers each request with the next answer (the last one repeats). */
function respond(...answers: Answer[]): Seen[] {
	const seen: Seen[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const form = init?.body instanceof FormData ? init.body : undefined;
		seen.push({
			url: new URL(String(input)),
			method: init?.method,
			form,
			body:
				init?.body === undefined || form
					? undefined
					: JSON.parse(String(init.body)),
		});
		const [status, answer, type = 'application/json'] = answers[
			Math.min(seen.length, answers.length) - 1
		] ?? [200, {}];
		return new Response(
			typeof answer === 'string' ? answer : JSON.stringify(answer),
			{ status, headers: { 'Content-Type': type } },
		);
	});
	return seen;
}

/** The one request a test made. */
function only(seen: Seen[]): Seen {
	expect(seen).toHaveLength(1);
	const [call] = seen;
	if (!call) throw new Error('no request was sent');
	return call;
}

/** The error a call rejected with. */
async function rejection(promise: Promise<unknown>): Promise<ApiError> {
	try {
		await promise;
	} catch (error) {
		expect(error).toBeInstanceOf(ApiError);
		return error as ApiError;
	}
	throw new Error('expected the call to fail');
}

// `unknown` because the nested API is indexed by operation id here.
function endpointFor(
	client: typeof api,
	id: string,
): (input: unknown) => Promise<unknown> {
	// `unknown` because each level of the nested API is a different object type.
	let current: unknown = client;
	for (const part of id.split('.')) {
		current = (current as Record<string, unknown>)[part];
	}
	return current as (input: unknown) => Promise<unknown>;
}

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

// File ids are UUIDs live (2026-12-08); the docs show numbers, which still pass.
const FILE_ID = '0193a7b2-5c1d-7e4f-9a8b-1c2d3e4f5a6b';

const CSV = 'email,quality,result\nsupport@millionverifier.com,good,ok\n';

// Each operation's docs example on the wire: method, host + route, the query
// without the key, and the answer it gets.
const WIRE: Record<string, [string, string, Record<string, string>, Answer]> = {
	'emails.verify': [
		'GET',
		`${SINGLE}/api/v3`,
		{ email: 'support@millionverifier.com', timeout: '10' },
		[200, { email: 'support@millionverifier.com', result: 'ok', error: '' }],
	],
	'account.getCredits': [
		'GET',
		`${SINGLE}/api/v3/credits`,
		{},
		[200, { credits: 500, bulk_credits: 0, renewing_credits: 0, plan: 1 }],
	],
	'files.upload': [
		'POST',
		`${BULK}/bulkapi/v2/upload`,
		{},
		[
			200,
			{
				file_id: FILE_ID,
				file_name: 'corsair-test.txt',
				status: 'in_progress',
			},
		],
	],
	'files.get': [
		'GET',
		`${BULK}/bulkapi/v2/fileinfo`,
		{ file_id: FILE_ID },
		[200, { file_id: FILE_ID, status: 'finished', percent: 100, error: '' }],
	],
	'files.list': [
		'GET',
		`${BULK}/bulkapi/v2/filelist`,
		{ limit: '25', status: 'finished' },
		[200, { files: [], total: 0 }],
	],
	'files.download': [
		'GET',
		`${BULK}/bulkapi/v2/download`,
		{ file_id: FILE_ID, filter: 'all' },
		[200, CSV, 'application/octet-stream'],
	],
	'files.stop': [
		'GET',
		`${BULK}/bulkapi/stop`,
		{ file_id: FILE_ID },
		[200, { result: 'ok' }],
	],
	'files.delete': [
		'GET',
		`${BULK}/bulkapi/v2/delete`,
		{ file_id: FILE_ID },
		[200, { result: 'ok' }],
	],
};

/** The query a call sent, the key's parameter left out. */
function queryWithout(url: URL, keyName: string): Record<string, string> {
	const query = Object.fromEntries(url.searchParams);
	delete query[keyName];
	return query;
}

describe('every operation', () => {
	it('has a wire case', () => {
		expect(Object.keys(WIRE).sort()).toEqual(
			millionverifierOperations.map((operation) => operation.id).sort(),
		);
	});

	it.each(Object.entries(WIRE))(
		'%s sends its docs example to its host with its key name',
		async (id, [method, route, query, answer]) => {
			const seen = respond(answer);
			const result = await endpointFor(
				api,
				id,
			)(docs.apiExamples[id]?.args ?? {});
			const call = only(seen);
			expect([call.method, `${call.url.origin}${call.url.pathname}`]).toEqual([
				method,
				route,
			]);
			// The Single API reads the key from `api`, the Bulk API from `key`.
			const [keyName, other] =
				new URL(route).origin === BULK ? ['key', 'api'] : ['api', 'key'];
			expect(call.url.searchParams.get(keyName)).toBe(KEY);
			expect(call.url.searchParams.has(other)).toBe(false);
			expect(queryWithout(call.url, keyName)).toEqual(query);
			expect(result).toEqual(
				id === 'files.download'
					? { text: CSV, contentType: 'application/octet-stream' }
					: answer[1],
			);
		},
	);
});

describe('bulk files', () => {
	it('uploads a list as the multipart file_contents text file, with no JSON body', async () => {
		const seen = respond([200, { file_id: '940' }]);
		await api.files.upload({
			file_name: 'corsair-test.txt',
			emails: ['support@millionverifier.com', 'info@millionverifier.com'],
		});
		const call = only(seen);
		expect(call.body).toBeUndefined();
		const file = call.form?.get('file_contents');
		expect(file).toBeInstanceOf(File);
		expect([...(call.form?.keys() ?? [])]).toEqual(['file_contents']);
		const sent = file as File;
		expect(sent.name).toBe('corsair-test.txt');
		expect(sent.type).toBe('text/plain');
		expect(await sent.text()).toBe(
			'support@millionverifier.com\ninfo@millionverifier.com\n',
		);
	});

	it('uploads CSV text as a .csv file, keeping its columns', async () => {
		const seen = respond([200, { file_id: '941' }]);
		const content = 'email,first_name\nsupport@millionverifier.com,Sam\n';
		await api.files.upload({ file_name: 'leads.csv', content });
		const sent = only(seen).form?.get('file_contents') as File;
		expect(sent.name).toBe('leads.csv');
		expect(sent.type).toBe('text/csv');
		expect(await sent.text()).toBe(content);
	});

	it('refuses an upload MillionVerifier would not take, with no call', async () => {
		const seen = respond([200, { file_id: '940' }]);
		for (const input of [
			{ file_name: 'list.txt' },
			{ file_name: 'list.xlsx', emails: ['support@millionverifier.com'] },
			{ file_name: 'a/list.txt', emails: ['support@millionverifier.com'] },
			{ file_name: 'list.txt', emails: [] },
			{
				file_name: 'list.txt',
				emails: ['support@millionverifier.com'],
				content: 'support@millionverifier.com',
			},
			{
				file_name: 'list.txt',
				emails: ['support@millionverifier.com'],
				url: 'x',
			},
			// Two addresses in one entry would be two lines in the file.
			{
				file_name: 'list.txt',
				emails: ['support@millionverifier.com\ninfo@millionverifier.com'],
			},
		]) {
			await expect(endpointFor(api, 'files.upload')(input)).rejects.toThrow(
				/Invalid input for millionverifier files\.upload/,
			);
		}
		expect(seen).toHaveLength(0);
		// Both sources: the schema names the choice.
		await expect(
			endpointFor(
				api,
				'files.upload',
			)({
				file_name: 'list.txt',
				emails: ['support@millionverifier.com'],
				content: 'support@millionverifier.com',
			}),
		).rejects.toThrow('MillionVerifier takes only one of: emails, content');
	});

	it('sends list and report filters joined with commas', async () => {
		const seen = respond([200, { files: [] }], [200, CSV, 'text/csv']);
		await api.files.list({
			id: [FILE_ID, '941'],
			status: ['finished', 'canceled'],
			createdate_from: '2026-12-01 00:00:00',
			has_error: '0',
		});
		await api.files.download({
			file_id: '940',
			filter: 'custom',
			statuses: ['ok', 'catch_all'],
		});
		expect(queryWithout(seen[0]?.url as URL, 'key')).toEqual({
			id: `${FILE_ID},941`,
			status: 'finished,canceled',
			createdate_from: '2026-12-01 00:00:00',
			has_error: '0',
		});
		expect(queryWithout(seen[1]?.url as URL, 'key')).toEqual({
			file_id: '940',
			filter: 'custom',
			statuses: 'ok,catch_all',
		});
	});

	it('refuses a date filter MillionVerifier would silently ignore, and a file id that is not one', async () => {
		const seen = respond([200, { files: [] }]);
		await expect(
			api.files.list({ createdate_from: '2026-12-01' }),
		).rejects.toThrow(/Invalid input for millionverifier files\.list/);
		for (const file_id of ['', '../940', '940&key=x']) {
			await expect(api.files.delete({ file_id })).rejects.toThrow(
				/Invalid input for millionverifier files\.delete/,
			);
		}
		expect(seen).toHaveLength(0);
	});
});

describe('errors in 200 answers', () => {
	it.each([
		[
			'the Single API key',
			'emails.verify',
			{ email: 'x@millionverifier.com' },
			{
				email: 'x@millionverifier.com',
				result: 'error',
				resultcode: 4,
				error: 'Apikey not found',
			},
			401,
			'Apikey not found',
		],
		[
			'the credits key',
			'account.getCredits',
			{},
			{ error: 'apikey_not_found' },
			401,
			'apikey_not_found',
		],
		[
			'the Bulk API key',
			'files.get',
			{ file_id: '940' },
			{ error: 'invalid_api_key' },
			401,
			'invalid_api_key',
		],
		[
			'no credits for a list',
			'files.upload',
			{ file_name: 'list.txt', emails: ['x@millionverifier.com'] },
			{ error: 'insufficient_credits', unique_emails: 250000, credits: 500 },
			402,
			'insufficient_credits',
		],
		[
			'no credits for one email',
			'emails.verify',
			{ email: 'x@millionverifier.com' },
			{ result: 'error', resultcode: 4, error: 'Insufficient credits' },
			402,
			'Insufficient credits',
		],
		[
			'a blocked IP',
			'emails.verify',
			{ email: 'x@millionverifier.com' },
			{ result: 'error', resultcode: 4, error: 'IP address blocked' },
			403,
			'IP address blocked',
		],
		[
			'an unknown file',
			'files.stop',
			{ file_id: '1' },
			{ error: 'file_not_found' },
			404,
			'file_not_found',
		],
		[
			'a bad filter',
			'files.download',
			{ file_id: '940', filter: 'all' },
			{ error: 'unsupported filter value' },
			400,
			'unsupported filter value',
		],
		[
			'an internal error',
			'emails.verify',
			{ email: 'x@millionverifier.com' },
			{ result: 'error', resultcode: 4, error: 'Internal error' },
			500,
			'Internal error',
		],
	])(
		'raises %s as a %s error',
		async (_name, id, input, answer, status, reason) => {
			respond([200, answer]);
			const error = await rejection(endpointFor(api, id as string)(input));
			expect(error.status).toBe(status);
			expect(error.message).toBe(`MillionVerifier ${status}: ${reason}`);
			expect(error.request.headers).toBeUndefined();
			expect(error.request.formData).toBeUndefined();
			expect(JSON.stringify(error)).not.toContain(KEY);
			expect(JSON.stringify(error)).not.toContain('x@millionverifier.com');
			expect(error.url).not.toContain(KEY);
		},
	);

	it('returns records that carry their own error field', async () => {
		// A queued file's own error field, as files.list answered live.
		const file = {
			file_id: FILE_ID,
			status: 'in_queue_to_start',
			error: 'monitor_pending',
		};
		respond(
			[200, file],
			[200, { files: [file] }],
			[200, { result: 'ok', error: '' }],
		);
		await expect(api.files.get({ file_id: FILE_ID })).resolves.toEqual(file);
		await expect(api.files.list({})).resolves.toEqual({ files: [file] });
		await expect(api.files.delete({ file_id: FILE_ID })).resolves.toEqual({
			result: 'ok',
			error: '',
		});
	});

	it('raises a verification whose result is error even with no reason', async () => {
		respond([200, { result: 'error', resultcode: 4, error: '' }]);
		const error = await rejection(
			api.emails.verify({ email: 'x@millionverifier.com' }),
		);
		expect(error.status).toBe(400);
		expect(error.message).toBe(
			'MillionVerifier 400: the verification failed with no reason given',
		);
	});

	it('refuses a verification answer whose documented fields have the wrong type', async () => {
		respond([200, { result: 'ok', resultcode: 'not-an-integer' }]);
		await expect(
			api.emails.verify({ email: 'x@millionverifier.com' }),
		).rejects.toThrow(/did not match its documented schema/);
	});

	it('returns an invalid email as a result, not an error', async () => {
		const answer = {
			email: 'bademail@gmal.com',
			quality: 'bad',
			result: 'invalid',
			resultcode: 6,
			subresult: 'dns_no_mx',
			error: '',
		};
		respond([200, answer]);
		await expect(
			api.emails.verify({ email: 'bademail@gmal.com' }),
		).resolves.toEqual(answer);
	});

	it('scrubs the uploaded emails and file name from an error', async () => {
		respond([
			200,
			{ error: 'cannot read lead@millionverifier.com in secret-list.txt' },
		]);
		const error = await rejection(
			api.files.upload({
				file_name: 'secret-list.txt',
				content: 'email\nlead@millionverifier.com\n',
			}),
		);
		expect(error.message).toBe(
			'MillionVerifier 400: cannot read [REDACTED] in [REDACTED]',
		);
	});

	it('scrubs every cell of an uploaded CSV, not only the emails', async () => {
		respond([
			200,
			{
				error:
					'row 2: Samantha at Acme Rockets has no lead@millionverifier.com',
			},
		]);
		const error = await rejection(
			api.files.upload({
				file_name: 'leads.csv',
				content:
					'email,first_name,company\nlead@millionverifier.com,Samantha,"Acme Rockets"\n',
			}),
		);
		expect(error.message).toBe(
			'MillionVerifier 400: row 2: [REDACTED] at [REDACTED] has no [REDACTED]',
		);
	});

	it('strips the quotes around a cell in linear time and keeps the ones inside', () => {
		const cell = `a${"'".repeat(200_000)}b`;
		const started = Date.now();
		expect(uploadCells(`"${cell}",'lead@millionverifier.com'`)).toEqual([
			cell,
			'lead@millionverifier.com',
		]);
		expect(Date.now() - started).toBeLessThan(1000);
	});

	it('masks an email the call never sent in an error', async () => {
		respond([200, { error: 'file belongs to owner@example.test.' }]);
		const error = await rejection(api.files.get({ file_id: FILE_ID }));
		expect(error.message).toBe('MillionVerifier 400: file belongs to [email].');
		expect(JSON.stringify(error.body)).not.toContain('owner@example.test');
	});

	it('takes at most 10,000 emails per upload, so one call spends at most 10,000 credits', async () => {
		const seen = respond([200, { file_id: '942' }]);
		const rows = (count: number) =>
			Array.from(
				{ length: count },
				(_, index) => `lead${index}@millionverifier.com`,
			);
		await expect(
			endpointFor(
				api,
				'files.upload',
			)({ file_name: 'list.txt', emails: rows(10_001) }),
		).rejects.toThrow(
			/Invalid input for millionverifier files\.upload: emails/,
		);
		await expect(
			api.files.upload({
				file_name: 'list.csv',
				content: `email\n${rows(10_001).join('\n')}\n`,
			}),
		).rejects.toThrow(
			'Invalid input for millionverifier files.upload: content holds more than 10,000 rows with an email; split it into several uploads',
		);
		await expect(
			endpointFor(
				api,
				'files.upload',
			)({ file_name: 'list.csv', content: 'x'.repeat(5_000_001) }),
		).rejects.toThrow(
			/Invalid input for millionverifier files\.upload: content: Too long/,
		);
		expect(seen).toHaveLength(0);
		// 10,000 rows under a header go out as one file.
		await api.files.upload({
			file_name: 'list.csv',
			content: `email\n${rows(10_000).join('\n')}\n`,
		});
		expect(seen).toHaveLength(1);
	});
});

describe('error text', () => {
	it('uses a fixed status phrase, not the one the response carried', async () => {
		jest.spyOn(globalThis, 'fetch').mockImplementation(
			async () =>
				new Response('', {
					status: 400,
					statusText: 'Rejected private@example.test',
				}),
		);
		const error = await rejection(api.account.getCredits({}));
		expect(error.status).toBe(400);
		expect(error.statusText).toBe('Bad Request');
		expect(error.message).toBe('MillionVerifier 400: Bad Request');
		expect(JSON.stringify(error)).not.toContain('private@example.test');
	});

	it('withholds an error body too large to copy, keeping the status and retry', () => {
		const huge = Array.from({ length: 20_000 }, (_, index) => ({
			[`field${index}`]: `value ${index}`,
		}));
		const error = withoutRequestData(
			new ApiError(
				{ method: 'GET', url: '/api/v3/credits' },
				{
					url: 'https://api.millionverifier.com/api/v3/credits',
					ok: false,
					status: 429,
					statusText: 'Too Many Requests',
					body: { error: 'Too many requests', details: huge },
				},
				'Too Many Requests',
				{ retryAfter: 7000, rateLimitRemaining: 0 },
			),
			KEY,
		);
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(7000);
		expect(error.rateLimitRemaining).toBe(0);
		expect(error.body).toBe('[REDACTED]');
		expect(error.message).toBe(
			'MillionVerifier 429: error details withheld (the error body is too large to check)',
		);
	});
});

describe('retries', () => {
	it('retries a 5xx for a read, never for stop, delete or an upload that is charged', async () => {
		respond([503, { error: 'Service unavailable' }]);
		const read = await rejection(
			makeMillionVerifierRequest(
				{ key: KEY },
				{ method: 'GET', path: '/api/v3/credits' },
			),
		);
		await expect(errorHandlers.SERVER_ERROR.handler(read)).resolves.toEqual({
			maxRetries: 2,
			retryStrategy: 'exponential_backoff',
		});
		for (const [method, path] of [
			['GET', '/bulkapi/stop'],
			['GET', '/bulkapi/v2/delete'],
			['POST', '/bulkapi/v2/upload'],
		] as const) {
			const error = await rejection(
				makeMillionVerifierRequest(
					{ key: KEY },
					{
						method,
						path,
						query: { file_id: '940' },
						...(method === 'POST'
							? {
									upload: {
										fileName: 'list.txt',
										text: 'x@millionverifier.com\n',
									},
								}
							: {}),
					},
				),
			);
			expect(error.status).toBe(503);
			await expect(errorHandlers.SERVER_ERROR.handler(error)).resolves.toEqual({
				maxRetries: 0,
			});
		}
	});

	it('does not retry a 429 again after core', async () => {
		await expect(errorHandlers.RATE_LIMIT_ERROR.handler()).resolves.toEqual({
			maxRetries: 0,
		});
	});
});
