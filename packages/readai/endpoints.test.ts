import { ApiError } from 'corsair/http';
import {
	baseUrlOf,
	encodeReadaiPathValue,
	READAI_API_BASE,
	READAI_EU_API_BASE,
	READAI_RATE_LIMIT_CONFIG,
	readaiErrorMessage,
	regionOf,
	withoutRequestData,
} from './client';
import { readaiEndpointsNested } from './endpoints/catalog';
import { readaiOperations } from './endpoints/manifest';
import { customerMapKeys } from './endpoints/openapi-schema';
import { withoutRecordingLinks } from './endpoints/operations';
import type { ReadaiContext } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
};

let calls: Captured[] = [];

function reply(
	status: number,
	// `unknown` because each case answers its own JSON body.
	body: unknown,
	contentType = 'application/json',
) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		calls.push({ url: String(input), method: init?.method ?? 'GET', headers });
		return new Response(
			typeof body === 'string' ? body : JSON.stringify(body),
			{ status, headers: { 'content-type': contentType } },
		);
	});
}

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const KEY = 'fixture-access-token';
const MEETING = '01HFYH0A6JM4R7MZ2E6X5T9BNP';

function ctx(options: Record<string, string> = {}): ReadaiContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as ReadaiContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: ReadaiContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = readaiEndpointsNested;
	for (const part of id.split('.')) {
		node = (node as Record<string, unknown>)[part];
	}
	if (typeof node !== 'function') throw new Error(`no endpoint ${id}`);
	return node as AnyEndpoint;
}

const meeting = { id: MEETING, start_time_ms: 1733800000000 };

beforeEach(() => {
	calls = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('every operation', () => {
	it.each(readaiOperations.map((o) => [o.id, o] as const))(
		'%s sends a GET with the Bearer token and its docs example',
		async (id, operation) => {
			reply(
				200,
				id === 'meetings.list' ? { object: 'list', data: [meeting] } : meeting,
			);
			const args = docs.apiExamples[id]?.args ?? {};
			await endpointFor(id)(ctx(), args);
			expect(calls).toHaveLength(1);
			const call = calls[0]!;
			expect(call.method).toBe('GET');
			expect(call.headers.authorization).toBe(`Bearer ${KEY}`);
			expect(call.headers.accept).toBe('application/json');
			const url = new URL(call.url);
			expect(`${url.origin}${url.pathname}`).toBe(
				`${READAI_API_BASE}${operation.path.replace('{id}', MEETING)}`,
			);
		},
	);
});

describe('query parameters', () => {
	it('sends the renamed inputs under their wire names, expand[] repeated', async () => {
		reply(200, { object: 'list', has_more: false, data: [] });
		await endpointFor('meetings.list')(ctx(), {
			limit: 5,
			start_time_ms_gt: 1,
			start_time_ms_gte: 2,
			start_time_ms_lt: 3,
			start_time_ms_lte: 4,
			cursor: '01KG4JRNA0EEFAJTM0S3PMDARK',
			expand: ['summary', 'metrics'],
		});
		const url = new URL(calls[0]!.url);
		expect([...url.searchParams]).toEqual([
			['limit', '5'],
			['start_time_ms.gt', '1'],
			['start_time_ms.gte', '2'],
			['start_time_ms.lt', '3'],
			['start_time_ms.lte', '4'],
			['cursor', '01KG4JRNA0EEFAJTM0S3PMDARK'],
			['expand[]', 'summary'],
			['expand[]', 'metrics'],
		]);
	});

	it('sends nothing for left-out inputs', async () => {
		reply(200, { object: 'list', data: [] });
		await endpointFor('meetings.list')(ctx(), {});
		expect(calls[0]!.url).toBe(`${READAI_API_BASE}/meetings`);
	});

	it('refuses bad input before sending anything', async () => {
		reply(200, meeting);
		const bad: [string, Record<string, unknown>][] = [
			['meetings.list', { limit: 11 }],
			['meetings.list', { limit: 0 }],
			['meetings.list', { cursor: 'short' }],
			['meetings.list', { expand: ['recording_download'] }],
			['meetings.list', { unknown: true }],
			['meetings.get', {}],
			['meetings.get', { id: '../meetings' }],
			['meetings.get', { id: MEETING, expand: ['recording_download'] }],
			['meetings.getLive', { id: MEETING, expand: ['summary'] }],
			['meetings.getLive', { id: MEETING, start_time_ms_lt: 5 }],
		];
		for (const [id, input] of bad) {
			await expect(endpointFor(id)(ctx(), input)).rejects.toThrow(
				`Invalid input for readai ${id}`,
			);
		}
		expect(calls).toHaveLength(0);
	});

	it('encodes path values and refuses dot segments', () => {
		expect(encodeReadaiPathValue('a/b?c')).toBe('a%2Fb%3Fc');
		expect(() => encodeReadaiPathValue('..')).toThrow('Invalid Read AI path');
		expect(() => encodeReadaiPathValue('')).toThrow('Invalid Read AI path');
	});
});

describe('region', () => {
	it('uses the US host by default and the EU host for eu', async () => {
		expect(baseUrlOf({ key: KEY, options: {} })).toBe(READAI_API_BASE);
		expect(baseUrlOf({ key: KEY, options: { region: 'us' } })).toBe(
			READAI_API_BASE,
		);
		expect(baseUrlOf({ key: KEY, options: { region: 'eu' } })).toBe(
			'https://prod-eu-api.read.ai/v1',
		);
		reply(200, meeting);
		await endpointFor('meetings.get')(ctx({ region: 'eu' }), { id: MEETING });
		expect(calls[0]!.url).toBe(`${READAI_EU_API_BASE}/meetings/${MEETING}`);
	});

	it('refuses any other region', () => {
		expect(regionOf(undefined)).toBe('us');
		expect(() => regionOf('apac')).toThrow("region must be 'us' or 'eu'");
	});
});

describe('answers', () => {
	it('removes recording_download from a meeting and from every meeting on a page', async () => {
		const link = {
			url: 'https://readai-recordings-production.s3.amazonaws.com/x.mp4?x-amz-security-token=t',
			expires_in: 3600,
		};
		reply(200, { ...meeting, recording_download: link });
		const one = await endpointFor('meetings.get')(ctx(), { id: MEETING });
		expect(one).toEqual(meeting);
		reply(200, {
			object: 'list',
			has_more: false,
			data: [{ ...meeting, recording_download: link }, meeting],
		});
		const page = await endpointFor('meetings.list')(ctx(), {});
		expect(JSON.stringify(page)).not.toContain('recording');
		expect(withoutRecordingLinks('text')).toBe('text');
		expect(withoutRecordingLinks([1])).toEqual([1]);
	});

	it('refuses an HTML page, a non-JSON body and a wrong shape', async () => {
		reply(200, '<!doctype html><p>sign in</p>', 'text/html');
		await expect(
			endpointFor('meetings.get')(ctx(), { id: MEETING }),
		).rejects.toThrow('answered with an HTML page');
		reply(200, 'ok', 'text/plain');
		await expect(
			endpointFor('meetings.get')(ctx(), { id: MEETING }),
		).rejects.toThrow('without a valid JSON body');
		reply(200, { object: 'list', data: 'nope' });
		await expect(endpointFor('meetings.list')(ctx(), {})).rejects.toThrow(
			'did not match its documented schema',
		);
	});

	it('asks for a connection without a token', async () => {
		reply(200, meeting);
		const noKey = { ...ctx(), key: '' } as ReadaiContext;
		await expect(
			endpointFor('meetings.get')(noKey, { id: MEETING }),
		).rejects.toMatchObject({ name: 'AuthMissingError' });
		expect(calls).toHaveLength(0);
	});
});

describe('errors', () => {
	it.each([
		[401, { detail: 'Not authenticated' }, 'Read AI 401: Not authenticated'],
		[
			403,
			{
				detail: {
					error: 'insufficient_scope',
					error_description: 'Token missing required scopes: email',
				},
			},
			'Read AI 403: Token missing required scopes: email',
		],
		[
			422,
			{
				status_code: 422,
				message: 'Validation error',
				data: [
					{
						loc: ['query', 'limit'],
						msg: 'Input should be less than or equal to 10',
						type: 'less_than_equal',
					},
				],
			},
			'Read AI 422: Validation error (limit: Input should be less than or equal to 10)',
		],
		[502, '', 'Read AI 502: Bad Gateway'],
		[502, '<html>bad gateway</html>', 'Read AI 502: Bad Gateway'],
	])('%i reads the reason from %j', (status, body, message) => {
		expect(
			readaiErrorMessage(status, status === 502 ? 'Bad Gateway' : '', body),
		).toBe(message);
	});

	it('scrubs the id it sent from a 404 and keeps no request data', async () => {
		reply(404, {
			type: 'MeetingException.not_found',
			status: 404,
			title: 'MeetingException not_found',
			detail: `Meeting ${MEETING} not found`,
			error_reason: 'not_found',
		});
		const error = (await endpointFor('meetings.get')(ctx(), {
			id: MEETING,
			expand: ['summary'],
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(404);
		expect(error.message).toBe('Read AI 404: Meeting [REDACTED] not found');
		expect(JSON.stringify(error)).not.toContain(MEETING);
		expect(JSON.stringify(error)).not.toContain(KEY);
		expect(error.url).toBe(`${READAI_API_BASE}/meetings/{id}?[REDACTED]`);
		expect(error.request.headers).toBeUndefined();
	});

	it('drops echoed values and scrubs the key from any error', () => {
		const raw = new ApiError(
			{
				method: 'GET',
				url: '/meetings',
				query: { cursor: '01KG4JRNA0EEFAJTM0S3PMDARK' },
				headers: { Authorization: `Bearer ${KEY}` },
			},
			{
				url: `${READAI_API_BASE}/meetings?cursor=01KG4JRNA0EEFAJTM0S3PMDARK`,
				ok: false,
				status: 422,
				statusText: 'Unprocessable Entity',
				body: {
					message: `bad cursor 01KG4JRNA0EEFAJTM0S3PMDARK for ${KEY}`,
					data: [{ loc: ['query', 'cursor'], msg: 'bad', input: 'x' }],
				},
			},
			'raw',
		);
		const clean = withoutRequestData(raw, KEY);
		const text = JSON.stringify(clean);
		expect(text).not.toContain(KEY);
		expect(text).not.toContain('01KG4JRNA0EEFAJTM0S3PMDARK');
		expect(text).not.toContain('"input"');
		expect(clean.message).toBe(
			'Read AI 422: bad cursor [REDACTED] for [REDACTED] (cursor: bad)',
		);
	});

	it('replaces email addresses it never sent with [email], and numbers masked keys in order', () => {
		const fields: Record<string, string> = {
			'sam.k@acme.test': 'owner',
			'ops@acme.test': 'admin',
			plain: 'kept',
		};
		const error = new ApiError(
			{ method: 'GET', url: '/meetings' },
			{
				url: `${READAI_API_BASE}/forms`,
				ok: false,
				status: 403,
				statusText: 'Forbidden',
				body: {
					detail: 'Owned by sam.k@acme.test (ask ops@acme.test.)',
					fields,
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, READAI_API_BASE);
		expect(clean.message).toContain('Owned by [email] (ask [email].)');
		expect(`${clean.message} ${JSON.stringify(clean.body)}`).not.toContain(
			'acme.test',
		);
		expect((clean.body as { fields: unknown }).fields).toEqual({
			'[REDACTED]#0': 'owner',
			'[REDACTED]#1': 'admin',
			plain: 'kept',
		});
	});

	it('redacts an address next to punctuation or after a key= prefix, and keeps the punctuation', () => {
		const error = new ApiError(
			{ method: 'GET', url: '/meetings' },
			{
				url: `${READAI_API_BASE}/forms`,
				ok: false,
				status: 403,
				statusText: 'Forbidden',
				body: {
					detail:
						'email=sam.k@acme.test! (ops@acme.test). Not x@y or z@@, but a@b.test.',
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, READAI_API_BASE);
		expect(clean.message).toContain(
			'email=[email]! ([email]). Not x@y or z@@, but [email].',
		);
		expect(JSON.stringify(clean.body)).not.toContain('acme.test');
	});

	it('scans long text with many @ signs in one pass', () => {
		const noise = `${'a'.repeat(50_000)}${'@'.repeat(50_000)}${'b.'.repeat(50_000)}`;
		const error = new ApiError(
			{ method: 'GET', url: '/meetings' },
			{
				url: `${READAI_API_BASE}/forms`,
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: { detail: `${noise} sam@acme.test` },
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, READAI_API_BASE);
		expect(JSON.stringify(clean.body)).toContain('[email]');
		expect(JSON.stringify(clean.body)).not.toContain('sam@acme.test');
	});

	it('masks thousands of keys that hold a sent value without rescanning the body', () => {
		const fields: Record<string, number> = {};
		for (let i = 0; i < 20_000; i += 1) fields[`k${i}-${KEY}`] = i;
		const error = new ApiError(
			{ method: 'GET', url: '/meetings' },
			{
				url: `${READAI_API_BASE}/forms`,
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: { fields },
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, READAI_API_BASE);
		const masked = (clean.body as { fields: Record<string, number> }).fields;
		expect(Object.keys(masked)).toHaveLength(20_000);
		expect(masked['[REDACTED]#19999']).toBe(19_999);
		expect(JSON.stringify(masked)).not.toContain(KEY);
	});
});

describe('rate limits', () => {
	it('waits 10, 20 and 40 seconds on a 429 and reads only Retry-After', () => {
		expect(READAI_RATE_LIMIT_CONFIG).toMatchObject({
			enabled: true,
			maxRetries: 3,
			initialRetryDelay: 10_000,
			backoffMultiplier: 2,
		});
		expect(READAI_RATE_LIMIT_CONFIG.headerNames).toEqual({
			retryAfter: 'retry-after',
		});
	});
});

describe('email scrubbing edge cases (CodeRabbit 12-09)', () => {
	function failed(message: string) {
		return new ApiError(
			{ method: 'GET', url: '/x' },
			{
				url: `${READAI_API_BASE}/x`,
				ok: false,
				status: 400,
				statusText: 'Error',
				body: { message },
			},
			'x',
		);
	}

	it('redacts a local part with !, a quoted local part, and an address before consecutive dots', () => {
		const clean = withoutRequestData(
			failed(
				'Contact sam!@acme.test, "sam smith"@acme.test or ops@acme.test...already exists. Not x@y, but a.b@c.test.',
			),
			KEY,
			READAI_API_BASE,
		);
		const text = JSON.stringify(clean.body);
		expect(text).toContain(
			'Contact [email], [email] or [email]...already exists. Not x@y, but [email].',
		);
		expect(`${clean.message} ${text}`).not.toContain('acme.test');
		expect(`${clean.message} ${text}`).not.toContain('sam');
	});

	it('scans long text with many quotes and @ signs in one pass', () => {
		const noise = `${'"x'.repeat(40_000)}${'"@'.repeat(40_000)}${'a.'.repeat(40_000)}`;
		const clean = withoutRequestData(
			failed(`${noise} "sam"@acme.test`),
			KEY,
			READAI_API_BASE,
		);
		expect(JSON.stringify(clean.body)).toContain('[email]');
		expect(JSON.stringify(clean.body)).not.toContain('acme.test');
	});

	it('skips escaped quotes and keeps an apostrophe inside a local part, not one around the address', () => {
		const clean = withoutRequestData(
			failed(
				'Contact "sam\\"smith"@acme.test, owned by "Alice \\"Jones"@acme.test or samantha.o\'connor@acme.test; \'ops@acme.test\' and key=\'ops@acme.test\' stay quoted.',
			),
			KEY,
			READAI_API_BASE,
		);
		const text = JSON.stringify(clean.body);
		expect(clean.body).toEqual({
			message:
				"Contact [email], owned by [email] or [email]; '[email]' and key='[email]' stay quoted.",
		});
		expect(`${clean.message} ${text}`).not.toContain('acme.test');
		for (const part of ['sam', 'Alice', 'Jones', 'samantha', 'connor']) {
			expect(`${clean.message} ${text}`).not.toContain(part);
		}
	});

	it('scans long text with many backslashes and quotes in one pass', () => {
		const noise = `${'\\"'.repeat(40_000)}${'\\\\"@'.repeat(20_000)}${"a'".repeat(40_000)}`;
		const clean = withoutRequestData(
			failed(`${noise} "sam"@acme.test`),
			KEY,
			READAI_API_BASE,
		);
		expect(JSON.stringify(clean.body)).toContain('[email]');
		expect(JSON.stringify(clean.body)).not.toContain('acme.test');
	});
});

describe('map keys (CodeRabbit 12-09)', () => {
	it('collects the keys of a very wide map without spreading them as arguments', () => {
		const schema = {
			type: 'object',
			properties: {
				metadata: {
					type: 'object',
					additionalProperties: {
						type: 'object',
						additionalProperties: { type: 'string' },
					},
				},
			},
		};
		const inner: Record<string, string> = {};
		for (let i = 0; i < 200_000; i += 1) inner[`k${i}`] = 'v';
		const keys = customerMapKeys(schema, { metadata: { outer: inner } });
		expect(keys).toHaveLength(200_001);
		expect(keys[0]).toBe('outer');
		expect(keys[200_000]).toBe('k199999');
	});
});
