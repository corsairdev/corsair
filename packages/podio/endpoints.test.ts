import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import {
	PODIO_API_BASE,
	PODIO_FILES_BASE,
	podioErrorMessage,
	podioQuery,
	withoutRequestData,
} from './client';
import { podioEndpointsNested } from './endpoints/catalog';
import { podioDefinitions, podioOperations } from './endpoints/manifest';
import { customerMapKeys } from './endpoints/openapi-schema';
import { PODIO_PATH_IN_BODY, queryValue } from './endpoints/operations';
import type { PodioContext } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string, a FormData or a Blob.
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

const KEY = 'podio_test_access_token_4Rk9';

function ctx(options: Record<string, string> = {}): PodioContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as PodioContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: PodioContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = podioEndpointsNested;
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
		current = podioDefinitions[current.$ref];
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
	it.each(podioOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			if (operation.response === 'file') {
				reply(200, new Uint8Array([80, 75, 3, 4]), 'application/octet-stream');
			} else if (operation.response === 'text') {
				reply(200, 'BEGIN:VCALENDAR\r\nEND:VCALENDAR', 'text/calendar');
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
			// A file's bytes come from files.podio.com; everything else from the API host.
			const base = new URL(
				id === 'files.download' ? PODIO_FILES_BASE : PODIO_API_BASE,
			);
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
			expect(calls[0]?.headers['authorization']).toBe(`OAuth2 ${KEY}`);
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
					} else if (!(PODIO_PATH_IN_BODY[id] ?? []).includes(name)) {
						// Path and query values stay out of the body, except the ones
						// a page also lists there (Import app items' `app_id`).
						expect(body).not.toHaveProperty(name);
					}
				}
			}
			if (operation.request === 'json' && operation.bodyField) {
				const body = JSON.parse(String(calls[0]?.body ?? 'null'));
				expect(body).toEqual(args[operation.bodyField]);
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
				// Podio reads booleans in the query as 1 and 0.
				const sent = podioQuery({ value: queryValue(value, join) })?.value;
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
		for (const o of podioOperations) {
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
		const operation = podioOperations.find(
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
		const operation = podioOperations.find(
			(o) =>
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

describe('errors', () => {
	it('keeps the status and reason and drops the request data', async () => {
		const operation = podioOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Podio 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('scrubs sent strings and the key from the error body', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/app_store/{share_id}/install',
				path: { share_id: 'rec-4821' },
				body: { note: 'renewal call with Dana Whitfield' },
			},
			{
				url: `${PODIO_API_BASE}/app_store/rec-4821/install`,
				ok: false,
				status: 422,
				statusText: 'Unprocessable',
				body: {
					detail: `bad note renewal call with Dana Whitfield for rec-4821 with ${KEY}`,
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('Dana Whitfield');
		expect(text).not.toContain('rec-4821');
		expect(text).not.toContain(KEY);
		expect(clean.url).toBe(`${PODIO_API_BASE}/app_store/{share_id}/install`);
		expect(clean.status).toBe(422);
	});

	it('redacts an email that holds a sent value, and scans long text quickly', () => {
		const error = new ApiError(
			{ method: 'POST', url: '/v1/records', body: { company: 'Northwind' } },
			{
				url: `${PODIO_API_BASE}/v1/records`,
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: {
					detail: 'jane.doe@Northwind.example is already a member',
					trace: 'a'.repeat(40_000),
				},
			},
			'x',
		);
		const started = Date.now();
		const clean = withoutRequestData(error, KEY);
		expect(Date.now() - started).toBeLessThan(500);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('jane.doe');
		expect(text).toContain('[email] is already a member');
	});

	it('scrubs file names and map keys the caller chose', () => {
		const form = new FormData();
		form.append('note', 'quarterly plan');
		form.append(
			'file',
			new File([new Uint8Array([1])], 'alice@northwindlabs.co.pdf'),
		);
		const error = new ApiError(
			{
				method: 'POST',
				url: '/file/',
				formData: undefined,
				body: form,
			},
			{
				url: `${PODIO_API_BASE}/file/`,
				ok: false,
				status: 400,
				statusText: 'Bad',
				body: {
					message:
						'alice@northwindlabs.co.pdf rejected; key bob@northwindlabs.co unknown; quarterly plan',
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, PODIO_API_BASE, [
			'bob@northwindlabs.co',
		]);
		expect(clean.message).not.toContain('alice@northwindlabs.co');
		expect(clean.message).not.toContain('bob@northwindlabs.co');
		expect(clean.message).not.toContain('quarterly plan');
	});

	it('finds the keys a caller chose inside map fields', () => {
		const schema = {
			type: 'object',
			properties: {
				name: { type: 'string' },
				metadata: { type: 'object', additionalProperties: { type: 'string' } },
			},
		};
		expect(
			customerMapKeys(schema, {
				name: 'x',
				metadata: { 'carol@northwindlabs.co': 'y' },
			}),
		).toEqual(['carol@northwindlabs.co']);
	});

	it('refuses an HTML page on a text route', async () => {
		const operation = podioOperations.find((o) => o.response === 'text');
		assert.ok(operation);
		reply(200, '<html>login</html>', 'text/html');
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/answered with an HTML page, not an iCal feed/);
	});

	it("reads Podio's error body (podio-php PodioError)", () => {
		expect(
			podioErrorMessage(404, 'Not Found', {
				error: 'not_found',
				error_description: 'Object not found',
				error_detail: null,
				error_parameters: {},
				error_propagate: false,
			}),
		).toBe('Podio 404: Object not found (not_found)');
		expect(
			podioErrorMessage(400, 'Bad Request', {
				error: 'invalid_value',
				error_description: 'Invalid value',
				error_detail: 'The field is required',
				error_parameters: { field: 'title' },
			}),
		).toBe(
			'Podio 400: Invalid value: The field is required (field: title) (invalid_value)',
		);
		expect(
			podioErrorMessage(400, 'Bad Request', { error: 'unauthorized' }),
		).toBe('Podio 400: unauthorized');
		expect(podioErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Podio 502: Bad Gateway',
		);
		expect(
			podioErrorMessage(500, 'Internal Server Error', 'upstream down'),
		).toBe('Podio 500: upstream down');
	});
});
