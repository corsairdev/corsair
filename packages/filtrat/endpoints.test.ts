import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import {
	FILTRAT_API_BASE,
	filtratErrorMessage,
	withoutRequestData,
} from './client';
import { filtratEndpointsNested } from './endpoints/catalog';
import { filtratDefinitions, filtratOperations } from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { FiltratContext } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string or a FormData.
	body: unknown;
};

let calls: Captured[] = [];

function reply(
	status: number,
	// `unknown` because each case answers its own JSON body.
	body: unknown,
	contentType = 'application/json',
) {
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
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
			const payload =
				body instanceof Uint8Array
					? body
					: body === undefined
						? null
						: typeof body === 'string' && contentType !== 'application/json'
							? body
							: JSON.stringify(body);
			return new Response(payload, {
				status,
				headers: body === undefined ? {} : { 'content-type': contentType },
			});
		});
}

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const KEY = 'mock-filtrat-key';

function ctx(options: Record<string, string> = {}): FiltratContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as FiltratContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: FiltratContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = filtratEndpointsNested;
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
		current = filtratDefinitions[current.$ref];
	}
	return current ?? {};
}

beforeEach(() => {
	calls = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('every operation', () => {
	it.each(filtratOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			if (operation.response === 'file') {
				reply(200, new Uint8Array([80, 75, 3, 4]), 'application/octet-stream');
			} else if (operation.response === 'empty') {
				reply(204, undefined);
			} else {
				reply(
					200,
					output.type === 'array'
						? []
						: output.type === 'string'
							? 'ok'
							: output.type === 'integer' || output.type === 'number'
								? 1
								: output.type === 'boolean'
									? true
									: {},
				);
			}
			const args = docs.apiExamples[id]?.args ?? {};
			const result = await endpointFor(id)(ctx(), args);
			expect(calls).toHaveLength(1);
			if (operation.response === 'empty') {
				expect(result).toEqual({ success: true });
			}
			const url = new URL(String(calls[0]?.url));
			const base = new URL(FILTRAT_API_BASE);
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const byWire = new Map(
				Object.entries(properties).map(([name, schema]) => [
					(schema['x-corsair-name'] as string | undefined) ?? name,
					name,
				]),
			);
			const route = operation.path.replace(/\{(\w+)\}/g, (_, wire: string) =>
				encodeURIComponent(String(args[byWire.get(wire) ?? wire])),
			);
			expect(url.host).toBe(base.host);
			expect(decodeURIComponent(url.pathname)).toBe(
				decodeURIComponent(`${base.pathname.replace(/\/$/, '')}${route}`),
			);
			expect(calls[0]?.method).toBe(operation.method);
			expect(calls[0]?.headers['authorization']).toBe(`Bearer ${KEY}`);
			if (operation.request === 'json' && !operation.bodyField) {
				const body = JSON.parse(String(calls[0]?.body ?? '{}'));
				for (const [name, value] of Object.entries(args)) {
					const where = properties[name]?.['x-corsair-in'] ?? 'body';
					const wire =
						(properties[name]?.['x-corsair-name'] as string | undefined) ??
						name;
					if (where === 'body') {
						// Every body field of the example goes out as sent.
						expect([wire, body[wire]]).toEqual([wire, value]);
					} else {
						expect(body).not.toHaveProperty(name);
					}
				}
			}
			if (operation.request === 'json' && operation.bodyField) {
				const sent = calls[0]?.body;
				expect(
					sent === undefined ? undefined : JSON.parse(String(sent)),
				).toEqual(args[operation.bodyField]);
			}
			if (operation.request === 'multipart') {
				expect(calls[0]?.body).toBeInstanceOf(FormData);
			}
			// Every query field of the example reaches the URL.
			for (const [name, value] of Object.entries(args)) {
				if (properties[name]?.['x-corsair-in'] !== 'query') continue;
				// Maps go out as name[key]=value; vendor tests check those.
				if (
					typeof value === 'object' &&
					value !== null &&
					!Array.isArray(value)
				)
					continue;
				const wire =
					(properties[name]?.['x-corsair-name'] as string | undefined) ?? name;
				const join = properties[name]?.['x-corsair-join'] as string | undefined;
				const sent = queryValue(value, join);
				expect([wire, url.searchParams.getAll(wire)]).toEqual([
					wire,
					(Array.isArray(sent) ? sent : [sent]).map(String),
				]);
			}
		},
	);
});

describe('requests', () => {
	it('encodes path values so they stay one segment', async () => {
		// A GET whose path field takes free text (no pattern or format).
		let found: [string, string] | undefined;
		for (const o of filtratOperations) {
			if (o.method !== 'GET') continue;
			const free = Object.entries(
				(o.input.properties ?? {}) as Record<
					string,
					// `unknown` because property schemas are raw JSON Schema documents.
					Record<string, unknown>
				>,
			).find(
				([, schema]) =>
					schema['x-corsair-in'] === 'path' &&
					schema.type === 'string' &&
					!schema.pattern &&
					!schema.format &&
					!schema.enum,
			);
			if (free) {
				found = [o.id, free[0]];
				break;
			}
		}
		assert.ok(found);
		const [id, field] = found;
		reply(200, {});
		const args = { ...(docs.apiExamples[id]?.args ?? {}) };
		args[field] = 'a/../b c';
		await endpointFor(id)(ctx(), args).catch(() => undefined);
		expect(calls[0]?.url).toContain('a%2F..%2Fb%20c');
	});

	it('rejects bad input before sending anything', async () => {
		const operation = filtratOperations.find(
			(o) => (o.input.required as string[] | undefined)?.length,
		);
		assert.ok(operation);
		reply(200, {});
		await expect(endpointFor(operation.id)(ctx(), {})).rejects.toThrow(
			/Invalid input/,
		);
		expect(calls).toHaveLength(0);
	});
});

describe('responses', () => {
	it('refuses an object route that answers a list', async () => {
		const operation = filtratOperations.find(
			(o) => o.response === 'json' && resolveSchema(o.output).type === 'object',
		);
		assert.ok(operation);
		reply(200, [1, 2]);
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/did not match its documented schema/);
	});
});

describe('errors', () => {
	it('keeps the status and reason and drops the request data', async () => {
		const operation = filtratOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Filtrat 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('reads the common error body shapes', () => {
		expect(filtratErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'Filtrat 404: gone',
		);
		expect(filtratErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'Filtrat 400: nope',
		);
		expect(
			filtratErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('Filtrat 400: nested');
		expect(
			filtratErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('Filtrat 422: name: field required');
		expect(filtratErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Filtrat 502: Bad Gateway',
		);
	});
});

const jobId = '9a0b940a-ae2d-4c82-b30c-a8039fe2018d';
const exampleJob = {
	job_id: jobId,
	file_name: 'work-email.csv',
	total: 2,
	processed: 0,
	verified: 0,
	catchall: 0,
	invalid: 0,
	unknown: 0,
	skipped: 0,
	status: 'queued',
};

const publishedResponses = require('./response-fixtures.json') as {
	id: string;
	body: unknown;
}[];

it.each(publishedResponses)(
	'parses the published $id response without altering numeric fields',
	async ({ id, body }) => {
		const key = '98';
		reply(200, body);
		await expect(
			endpointFor(id)(
				{ ...ctx(), key },
				{ email: 'jane.doe@acme.com', idempotencyKey: 'verify-jane-dec' },
			),
		).resolves.toMatchObject({
			status: 'verified',
			confidence: 98,
			credits_remaining: 249.5,
		});
		expect(calls).toEqual([
			{
				url: 'https://api.filtrat.io/v1/verify/email',
				method: 'POST',
				headers: expect.objectContaining({
					authorization: `Bearer ${key}`,
					'idempotency-key': 'verify-jane-dec',
				}),
				body: '{"email":"jane.doe@acme.com"}',
			},
		]);
	},
);

it('submits the documented bulk JSON request and pages by next_offset', async () => {
	const body = {
		emails: ['jane@acme.com', 'john@globex.com'],
		auto_resolve_catchall: false,
	};
	reply(202, exampleJob);
	const job = await filtratEndpointsNested.verificationJobs.startFromList(
		ctx(),
		{ ...body, workspaceId: 'Acme' },
	);
	expect(job.job_id).toBe(jobId);
	expect(calls[0]).toMatchObject({
		url: 'https://api.filtrat.io/v1/bulk/jobs/from-list',
		method: 'POST',
		headers: { 'x-workspace-id': 'Acme' },
		body: JSON.stringify(body),
	});
	reply(200, { items: [], total: 2, filtered_total: 2, next_offset: 1 });
	const first = await filtratEndpointsNested.verificationJobs.listRows(ctx(), {
		job_id: jobId,
		offset: 0,
		limit: 1,
	});
	expect(first.next_offset).toBe(1);
	reply(200, { items: [], total: 2, filtered_total: 2, next_offset: null });
	await expect(
		filtratEndpointsNested.verificationJobs.listRows(ctx(), {
			job_id: jobId,
			offset: first.next_offset ?? 0,
			limit: 1,
		}),
	).resolves.toMatchObject({ next_offset: null });
	expect(calls.slice(1).map(({ url, method }) => [method, url])).toEqual([
		[
			'GET',
			`https://api.filtrat.io/v1/bulk/jobs/${jobId}/rows?offset=0&limit=1`,
		],
		[
			'GET',
			`https://api.filtrat.io/v1/bulk/jobs/${jobId}/rows?offset=1&limit=1`,
		],
	]);
});

it('uploads verification CSV as multipart and sends the exact DELETE path', async () => {
	reply(202, exampleJob);
	const csv = 'work_email\njane@acme.com\njohn@globex.com\n';
	const file = {
		base64: Buffer.from(csv).toString('base64'),
		filename: 'work-email.csv',
		contentType: 'text/csv',
	};
	await expect(
		filtratEndpointsNested.verificationJobs.startFromFile(ctx(), {
			file,
			email_column: 'work_email',
		}),
	).resolves.toMatchObject({ status: 'queued' });
	const call = calls[0];
	expect(call).toMatchObject({
		method: 'POST',
		url: 'https://api.filtrat.io/v1/bulk/jobs',
	});
	expect(call?.body).toBeInstanceOf(FormData);
	const form = call?.body as FormData;
	expect(form.get('email_column')).toBe('work_email');
	const attachment = form.get('file');
	expect(attachment).toBeInstanceOf(Blob);
	await expect((attachment as Blob).text()).resolves.toBe(csv);
	reply(204, undefined);
	await expect(
		filtratEndpointsNested.verificationJobs.delete(ctx(), { job_id: jobId }),
	).resolves.toEqual({ success: true });
	expect(calls[1]).toMatchObject({
		method: 'DELETE',
		url: `https://api.filtrat.io/v1/bulk/jobs/${jobId}`,
	});
});

it('preserves the documented unauthorized reason and the machine code', async () => {
	reply(401, {
		error: { code: 'UNAUTHORIZED', message: 'Not authenticated', detail: {} },
	});
	await expect(
		filtratEndpointsNested.credits.getBalance(ctx(), {}),
	).rejects.toMatchObject({
		status: 401,
		message: 'Filtrat 401: Not authenticated (UNAUTHORIZED)',
	});
});

it.each(['98', '!?-'])(
	'scrubs a credential made up of digits or punctuation from errors',
	async (key) => {
		reply(422, {
			error: {
				code: 'INVALID_EMAIL_SYNTAX',
				message: `Credential ${key} was rejected`,
				detail: {},
			},
		});
		await expect(
			filtratEndpointsNested.emails.verify(
				{ ...ctx(), key },
				{ email: 'jane.doe@acme.com' },
			),
		).rejects.toMatchObject({
			status: 422,
			message:
				'Filtrat 422: Credential [REDACTED] was rejected (INVALID_EMAIL_SYNTAX)',
		});
	},
);

it('preserves the full vendor diagnostic for empty caller text and header values', async () => {
	reply(400, {
		error: {
			code: 'VALIDATION_ERROR',
			message: 'Expected a valid filter, or leave it empty.',
			detail: {},
		},
	});
	await expect(
		filtratEndpointsNested.domains.exportCsv(ctx(), { q: '' }),
	).rejects.toThrow(
		'Filtrat 400: Expected a valid filter, or leave it empty. (VALIDATION_ERROR)',
	);
	const error = new ApiError(
		{
			method: 'POST',
			url: '/verify/email',
			headers: { 'Idempotency-Key': '' },
			body: { email: '' },
		},
		{
			url: 'https://api.filtrat.io/v1/verify/email',
			ok: false,
			status: 400,
			statusText: '',
			body: {
				error: { code: 'VALIDATION_ERROR', message: 'Invalid request.' },
			},
		},
		'HTTP 400',
	);
	expect(withoutRequestData(error).message).toBe(
		'Filtrat 400: Invalid request. (VALIDATION_ERROR)',
	);
});

it('rejects a documented read that returns an empty 200', async () => {
	reply(200, undefined);
	await expect(
		filtratEndpointsNested.credits.getBalance(ctx(), {}),
	).rejects.toThrow('Expected a valid JSON response');
});

it('does not wait for the daily LinkedIn cap to reset', async () => {
	reply(429, {
		error: {
			code: 'LINKEDIN_DAILY_CAP',
			message: 'The daily cap was reached.',
			detail: { retry_after: 12 },
		},
	});
	await expect(
		filtratEndpointsNested.linkedin.getProfile(
			ctx(),
			docs.apiExamples['linkedin.getProfile']?.args as never,
		),
	).rejects.toMatchObject({
		status: 429,
		message: 'Filtrat 429: The daily cap was reached. (LINKEDIN_DAILY_CAP)',
	});
	expect(calls).toHaveLength(1);
});

it('removes caller-defined filter map keys from an echoed validation location', async () => {
	reply(422, {
		detail: [
			{
				loc: ['body', 'search_filters', 'private-customer-label'],
				msg: 'Unsupported filter.',
			},
		],
	});
	const request = filtratEndpointsNested.captureJobs.create(ctx(), {
		requested_count: 1,
		search_filters: { 'private-customer-label': 'sensitive-value' },
	});
	await expect(request).rejects.toMatchObject({
		status: 422,
		message: expect.stringContaining(
			'search_filters.[REDACTED]: Unsupported filter.',
		),
	});
});

it.each(['error', 'detail'])(
	'keeps scrubbed string %s error messages',
	async (field) => {
		reply(400, { [field]: 'Choose another plan.' });
		await expect(
			filtratEndpointsNested.credits.getBalance(ctx(), {}),
		).rejects.toMatchObject({
			status: 400,
			message: expect.stringContaining('Choose another plan.'),
		});
	},
);

it('rejects garbage and null on an otherwise untyped JSON response', async () => {
	const args = { watcher_id: '670b75da-e0df-5207-83d1-ea84f00c462e' };
	reply(200, 'upstream unavailable', 'text/plain');
	await expect(
		filtratEndpointsNested.activityWatchers.cancel(ctx(), args),
	).rejects.toThrow('Expected a valid JSON response');
	reply(200, null);
	await expect(
		filtratEndpointsNested.activityWatchers.cancel(ctx(), args),
	).rejects.toThrow(/empty or unreadable JSON response/i);
});

it('rejects invalid API key header characters before constructing request headers', async () => {
	const operation = filtratOperations[0]!;
	await expect(
		endpointFor(operation.id)(
			{ ...ctx(), key: 'bad\nkey' },
			docs.apiExamples[operation.id]?.args ?? {},
		),
	).rejects.toThrow(/^API key contains invalid header characters$/);
	expect(calls).toHaveLength(0);
});

it('normalizes permitted surrounding key whitespace without exposing it', async () => {
	const operation = filtratOperations[0]!;
	reply(400, { message: 'Key fixture-key was rejected.' });
	await expect(
		endpointFor(operation.id)(
			{ ...ctx(), key: '  fixture-key  ' },
			docs.apiExamples[operation.id]?.args ?? {},
		),
	).rejects.toMatchObject({
		status: 400,
		message: expect.stringContaining('Key [REDACTED] was rejected.'),
	});
	expect(calls).toHaveLength(1);
});
