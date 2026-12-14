import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import { REVERSECONTACT_API_BASE, reversecontactErrorMessage } from './client';
import { reversecontactEndpointsNested } from './endpoints/catalog';
import {
	reversecontactDefinitions,
	reversecontactOperations,
} from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { ReversecontactContext } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string.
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

const KEY = 'mock-reversecontact-key';

function ctx(options: Record<string, string> = {}): ReversecontactContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as ReversecontactContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (
	ctx: ReversecontactContext,
	input: unknown,
) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = reversecontactEndpointsNested;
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
		current = reversecontactDefinitions[current.$ref];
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
	it.each(reversecontactOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			if (operation.response === 'file') {
				reply(200, new Uint8Array([80, 75, 3, 4]), 'text/csv');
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
			const url = new URL(String(calls[0]?.url));
			const base = new URL(REVERSECONTACT_API_BASE);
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
				const body = JSON.parse(String(calls[0]?.body ?? 'null'));
				expect(body).toEqual(args[operation.bodyField]);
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
		for (const o of reversecontactOperations) {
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
		const operation = reversecontactOperations.find(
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

describe('responses', () => {});

describe('errors', () => {
	it('keeps the status and reason and drops the request data', async () => {
		const operation = reversecontactOperations.find(
			(o) => o.request === 'json',
		);
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Reverse Contact 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('reads the common error body shapes', () => {
		expect(
			reversecontactErrorMessage(404, 'Not Found', { message: 'gone' }),
		).toBe('Reverse Contact 404: gone');
		expect(reversecontactErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'Reverse Contact 400: nope',
		);
		expect(
			reversecontactErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('Reverse Contact 400: nested');
		expect(
			reversecontactErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('Reverse Contact 422: name: field required');
		expect(
			reversecontactErrorMessage(502, 'Bad Gateway', '<html></html>'),
		).toBe('Reverse Contact 502: Bad Gateway');
	});
});

const lookupId = '0195be44-1a0d-718a-967b-042c9d17ffd7';

it('submits a contact job with a replay key and polls the documented result route', async () => {
	const pollUrl = `/v2/webhooks/${lookupId}`;
	const ack = {
		success: true,
		data: { status: 'created', webhookId: lookupId, pollUrl },
		error: null,
	};
	reply(200, ack);
	await expect(
		reversecontactEndpointsNested.contacts.startEmailSearch(ctx(), {
			url: 'https://www.linkedin.com/in/example-person',
			emailType: 'professional',
			idempotencyKey: 'mock-replay-key',
		}),
	).resolves.toMatchObject(ack);
	expect(calls[0]).toMatchObject({
		method: 'POST',
		url: 'https://api.reversecontact.com/v2/contact/email',
		headers: {
			authorization: `Bearer ${KEY}`,
			'idempotency-key': 'mock-replay-key',
		},
	});
	expect(JSON.parse(String(calls[0]?.body))).toEqual({
		emailType: 'professional',
		url: 'https://www.linkedin.com/in/example-person',
	});
	reply(200, {
		success: true,
		data: { status: 'succeeded', webhookId: lookupId, result: [] },
		error: null,
	});
	await expect(
		reversecontactEndpointsNested.lookups.getResult(ctx(), {
			webhookId: lookupId,
			wait: 10,
		}),
	).resolves.toMatchObject({
		data: { status: 'succeeded', webhookId: lookupId },
	});
	expect(calls[1]).toMatchObject({
		method: 'GET',
		url: `https://api.reversecontact.com${pollUrl}?wait=10`,
	});
});

it('returns standalone NDJSON downloads above the default inline limit', async () => {
	const file = '{"row":1}\n'.repeat(80_000);
	reply(200, file, 'application/x-ndjson');
	await expect(
		reversecontactEndpointsNested.tasks.downloadResults(ctx(), {
			taskId: lookupId,
			format: 'ndjson',
		}),
	).resolves.toMatchObject({ contentType: 'application/x-ndjson', text: file });
	expect(calls[0]).toMatchObject({
		url: `https://api.reversecontact.com/v2/tasks/${lookupId}/results?format=ndjson`,
		headers: { accept: 'application/x-ndjson' },
	});
});

it('returns the daily key credit reason without replay', async () => {
	reply(429, {
		success: false,
		error: {
			code: 'KEY_CREDIT_LIMIT_REACHED',
			message: 'The daily key credit limit was reached.',
			details: { retryAfter: 2 },
		},
	});
	await expect(
		reversecontactEndpointsNested.credits.getUsage(ctx(), {}),
	).rejects.toMatchObject({
		status: 429,
		retryAfter: 2000,
		message: expect.stringContaining('The daily key credit limit was reached.'),
	});
	expect(calls).toHaveLength(1);
});

it.each(['25', '?!-'])(
	'masks error credential %s without changing the reason',
	async (key) => {
		reply(402, {
			success: false,
			error: {
				code: 'INSUFFICIENT_CREDITS',
				message: `Key ${key} needs more credits.`,
			},
		});
		await expect(
			reversecontactEndpointsNested.credits.getUsage({ ...ctx(), key }, {}),
		).rejects.toMatchObject({
			status: 402,
			message: expect.stringContaining('Key [REDACTED] needs more credits.'),
		});
	},
);

it('preserves numeric balances and rejects a usage response without JSON', async () => {
	reply(200, {
		success: true,
		data: null,
		quotas: { workspace: { credits: { left: 25 } } },
	});
	await expect(
		reversecontactEndpointsNested.credits.getUsage({ ...ctx(), key: '25' }, {}),
	).resolves.toMatchObject({
		quotas: { workspace: { credits: { left: 25 } } },
	});
	reply(200, undefined);
	await expect(
		reversecontactEndpointsNested.credits.getUsage(ctx(), {}),
	).rejects.toThrow(/empty or unreadable JSON response/i);
});

it('requests usage history and returns the daily cached allowance', async () => {
	const cachedAllowance = {
		day: '2026-12-07',
		allowance: 3000,
		used: 1240,
		billedResults: 0,
		remaining: 1760,
		resetsAt: '2026-12-08T00:00:00.000Z',
		history: [
			{ day: '2026-12-06', allowance: 3000, used: 3000, billedResults: 412 },
		],
	};
	reply(200, { success: true, data: { cachedAllowance }, error: null });
	const usage = await reversecontactEndpointsNested.credits.getUsage(ctx(), {
		historyDays: 7,
	});
	expect(usage.data?.cachedAllowance).toEqual(cachedAllowance);
	expect(calls[0]?.url).toBe(
		'https://api.reversecontact.com/v2/usage?historyDays=7',
	);
});

it('rejects a failed usage envelope returned with HTTP 200', async () => {
	reply(200, { success: false, data: null });
	await expect(
		reversecontactEndpointsNested.credits.getUsage(ctx(), {}),
	).rejects.toThrow(/schema: success/i);
});

it('keeps the diagnostic when an optional opaque query field is empty', async () => {
	reply(400, {
		success: false,
		error: { code: 'INVALID_REQUEST', message: 'Choose a valid page.' },
	});
	await expect(
		reversecontactEndpointsNested.lists.list(ctx(), { cursor: '' }),
	).rejects.toMatchObject({
		status: 400,
		message: expect.stringContaining('Choose a valid page.'),
	});
});

it('rejects invalid API key header characters before constructing request headers', async () => {
	const operation = reversecontactOperations[0]!;
	await expect(
		endpointFor(operation.id)(
			{ ...ctx(), key: 'bad\nkey' },
			docs.apiExamples[operation.id]?.args ?? {},
		),
	).rejects.toThrow(/^API key contains invalid header characters$/);
	expect(calls).toHaveLength(0);
});

it('normalizes permitted surrounding key whitespace without exposing it', async () => {
	const operation = reversecontactOperations[0]!;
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
