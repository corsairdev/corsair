import assert from 'node:assert/strict';
import { DEEL_API_BASE } from './client';
import { deelEndpointMeta, deelEndpointsNested } from './endpoints/catalog';
import { deelDefinitions, deelOperations } from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { DeelContext } from './index';
import {
	DEEL_FORM_UPLOADS,
	DEEL_LINK_DOWNLOADS,
	DEEL_RECORD_DOWNLOADS,
} from './transfers';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is whatever fetch was given (a JSON string).
	body: unknown;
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

const KEY = 'deel-test-token-7d2c4b';

function ctx(options: Record<string, string> = {}): DeelContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as DeelContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: DeelContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = deelEndpointsNested;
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
		current = deelDefinitions[current.$ref];
	}
	return current ?? {};
}

beforeEach(() => {
	calls = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

// Signed-link downloads, record downloads and form uploads make two requests
// each (transfers.test.ts, review8.test.ts).
const singleRequest = deelOperations.filter(
	(o) =>
		!DEEL_LINK_DOWNLOADS.has(o.id) &&
		!DEEL_FORM_UPLOADS.has(o.id) &&
		!(o.id in DEEL_RECORD_DOWNLOADS),
);

describe('every operation', () => {
	it.each(singleRequest.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			if (operation.response === 'file') {
				reply(200, new Uint8Array([80, 75, 3, 4]), 'application/octet-stream');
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
			const base = new URL(DEEL_API_BASE);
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
			if (operation.request === 'json') {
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
				const sent = queryValue(value);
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
		// An operation whose path field takes free text (no pattern or format).
		let found: [string, string] | undefined;
		for (const o of deelOperations) {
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
		const operation = deelOperations.find(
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
	it('refuses a JSON route that answers something other than JSON', async () => {
		// A read: a write that landed returns the page instead (Y90).
		const operation = deelOperations.find(
			(o) => o.method === 'GET' && o.response === 'json' && o.emptyOk,
		);
		assert.ok(operation);
		reply(200, '<html>proxy</html>', 'text/html');
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/not JSON/);
	});

	it('refuses an object route that answers a list', async () => {
		// A read: a write that landed returns its answer instead (Y90).
		const operation = singleRequest.find(
			(o) =>
				o.method === 'GET' &&
				o.response === 'json' &&
				!o.emptyOk &&
				resolveSchema(o.output).type === 'object',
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

// `unknown` because the landed answer is checked field by field.
function noteOf(result: unknown): string {
	return String((result as { note?: unknown } | undefined)?.note);
}

function isWrite(id: string): boolean {
	return (
		deelEndpointMeta[id as keyof typeof deelEndpointMeta].riskLevel !== 'read'
	);
}

describe('a landed write (Y90)', () => {
	// A write answered with a 2xx went through: an answer of another shape comes
	// back as it came, never as an error that invites sending it again.
	const write = singleRequest.find(
		(o) =>
			!o.emptyOk &&
			isWrite(o.id) &&
			o.method !== 'GET' &&
			o.response === 'json' &&
			!o.id.startsWith('webhook') &&
			resolveSchema(o.output).type === 'object',
	);
	const read = singleRequest.find(
		(o) =>
			!o.emptyOk &&
			o.method === 'GET' &&
			o.response === 'json' &&
			resolveSchema(o.output).type === 'object',
	);
	// `unknown` because each case answers its own body.
	const answers: [string, number, unknown, string, RegExp][] = [
		[
			'an HTML page',
			200,
			'<!doctype html><p>Saved</p>',
			'text/html',
			/an HTML page/,
		],
		[
			'a list where an object is documented',
			200,
			[1, 2],
			'application/json',
			/not the documented shape/,
		],
		[
			'no body',
			204,
			undefined,
			'application/json',
			/no JSON body|not the documented shape/,
		],
	];

	it.each(answers)(
		'returns %s with the status and a note',
		async (_, status, body, contentType, why) => {
			assert.ok(write);
			reply(status, body, contentType);
			const result = await endpointFor(write.id)(
				ctx(),
				docs.apiExamples[write.id]?.args ?? {},
			);
			expect(calls).toHaveLength(1);
			expect(result).toMatchObject({
				landed: true,
				status: '2xx',
				// Text can't be checked for secrets, so Deel's answer leaves it out (Y110).
				answer: typeof body === 'string' ? null : (body ?? null),
			});
			expect(noteOf(result)).toMatch(why);
			if (typeof body === 'string') {
				expect(noteOf(result)).toMatch(
					/left out because it can't be checked for secrets/,
				);
			}
			expect(noteOf(result)).toMatch(/Don't send it again/);
		},
	);

	it('still refuses an HTML page or a list on a read', async () => {
		assert.ok(read);
		const args = docs.apiExamples[read.id]?.args ?? {};
		reply(200, '<!doctype html><p>Sign in</p>', 'text/html');
		await expect(endpointFor(read.id)(ctx(), args)).rejects.toThrow(
			/HTML page/,
		);
		reply(200, [1, 2]);
		await expect(endpointFor(read.id)(ctx(), args)).rejects.toThrow(
			/did not match its documented schema/,
		);
	});
});

describe('an empty 2xx answer (Y105)', () => {
	const read = deelOperations.find(
		(o) =>
			!o.emptyOk &&
			o.method === 'GET' &&
			o.response === 'json' &&
			resolveSchema(o.output).type === 'object',
	);
	const write = deelOperations.find(
		(o) =>
			!o.emptyOk &&
			isWrite(o.id) &&
			o.method !== 'GET' &&
			o.response === 'json' &&
			!o.id.startsWith('webhook') &&
			resolveSchema(o.output).type === 'object',
	);

	it.each([204, 200])(
		'returns ok on a read answered %i with no body',
		async (status) => {
			assert.ok(read);
			reply(status, undefined);
			const result = await endpointFor(read.id)(
				ctx(),
				docs.apiExamples[read.id]?.args ?? {},
			);
			expect(result).toEqual({
				ok: true,
				status: '2xx',
				note: `Deel answered ${read.id} with a 2xx and no body.`,
			});
		},
	);

	it.each([204, 200])(
		'returns the landed answer on a write answered %i with no body',
		async (status) => {
			assert.ok(write);
			reply(status, undefined);
			const result = await endpointFor(write.id)(
				ctx(),
				docs.apiExamples[write.id]?.args ?? {},
			);
			expect(result).toMatchObject({
				landed: true,
				status: '2xx',
				answer: null,
			});
		},
	);
});
