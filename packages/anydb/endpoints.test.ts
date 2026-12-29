import assert from 'node:assert/strict';
import { ApiError, downloadPublicFile } from 'corsair/http';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	downloadPublicFile: jest.fn(),
}));

import { ANYDB_API_BASE, anydbErrorMessage } from './client';
import { anydbEndpointsNested } from './endpoints/catalog';
import { anydbDefinitions, anydbOperations } from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { AnyDBContext } from './index';

// Every call goes through the real client; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string or a Blob.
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

const KEY = 'mock-anydb-key';

function ctx(options: Record<string, string> = {}): AnyDBContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: JSON.stringify({ apiKey: KEY, email: 'fixture@example.test' }),
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as AnyDBContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: AnyDBContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = anydbEndpointsNested;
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
		current = anydbDefinitions[current.$ref];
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
	it.each(
		anydbOperations
			.filter((o) => !o.id.startsWith('files.'))
			.map((o) => [o.id, o] as const),
	)('%s sends its documented method, route and auth', async (id, operation) => {
		const output = resolveSchema(operation.output);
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
		const args = docs.apiExamples[id]?.args ?? {};
		const result = await endpointFor(id)(ctx(), args);
		expect(calls).toHaveLength(1);
		const url = new URL(String(calls[0]?.url));
		const base = new URL(ANYDB_API_BASE);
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
		expect(calls[0]?.headers['x-anydb-api-key']).toBe(KEY);
		expect(calls[0]?.headers['x-anydb-email']).toBe('fixture@example.test');
		if (operation.request === 'json' && !operation.bodyField) {
			const body = JSON.parse(String(calls[0]?.body ?? '{}'));
			for (const [name, value] of Object.entries(args)) {
				const where = properties[name]?.['x-corsair-in'] ?? 'body';
				const wire =
					(properties[name]?.['x-corsair-name'] as string | undefined) ?? name;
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
			if (typeof value === 'object' && value !== null && !Array.isArray(value))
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
	});
});

describe('requests', () => {
	it('rejects bad input before sending anything', async () => {
		const operation = anydbOperations.find(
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
		reply(200, [1, 2]);
		await expect(endpointFor('teams.list')(ctx(), {})).rejects.toThrow(
			/did not match its documented schema/,
		);
	});
});

describe('errors', () => {
	it('keeps the status and reason and drops the request data', async () => {
		const operation = anydbOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('AnyDB 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('reads the common error body shapes', () => {
		expect(anydbErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'AnyDB 404: gone',
		);
		expect(anydbErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'AnyDB 400: nope',
		);
		expect(
			anydbErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('AnyDB 400: nested');
		expect(
			anydbErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('AnyDB 422: name: field required');
		expect(anydbErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'AnyDB 502: Bad Gateway',
		);
	});
});

it('keeps AnyDB header authentication on the API calls and away from signed storage', async () => {
	const url =
		'https://files.s3.us-east-1.amazonaws.com/cell?X-Amz-Signature=fixture-secret';
	reply(200, { status: 'success', data: { url } });
	reply(200, undefined);
	reply(200, { status: 'success' });
	const where = {
		teamid: 'team-1',
		adbid: 'workspace-1',
		adoid: 'record-1',
		cellpos: 'A1',
	};
	await expect(
		endpointFor('files.upload')(ctx(), {
			...where,
			file: { base64: 'YWJj', filename: 'cell.txt', contentType: 'text/plain' },
		}),
	).resolves.toEqual({ status: 'success' });
	const first = calls[0],
		second = calls[1],
		third = calls[2];
	expect(first).toMatchObject({
		method: 'GET',
		headers: {
			'x-anydb-api-key': KEY,
			'x-anydb-email': 'fixture@example.test',
		},
	});
	expect(new URL(String(first?.url)).searchParams.get('filesize')).toBe('3');
	expect(second).toMatchObject({
		url,
		method: 'PUT',
		headers: { 'content-type': 'text/plain' },
	});
	expect(second?.headers['x-anydb-email']).toBeUndefined();
	expect(await (second?.body as Blob).text()).toBe('abc');
	expect(third).toMatchObject({
		url: 'https://app.anydb.com/api/integrations/ext/completeupload',
		method: 'PUT',
	});
	expect(JSON.parse(String(third?.body))).toEqual({ ...where, filesize: 3 });
});

it('sends SDK-compatible cell maps when creating or updating records', async () => {
	const ids = { teamid: 'team-1', adbid: 'workspace-1' };
	const content = {
		A1: { pos: 'A1', value: 'Done' },
		A2: { pos: 'A2', value: null },
	};
	const create = { ...ids, name: 'Project notes', content };
	const update = { meta: { ...ids, adoid: 'record-1' }, content };
	reply(200, { status: 'success' });
	reply(200, { status: 'success' });
	await anydbEndpointsNested.records.create(ctx(), create);
	await anydbEndpointsNested.records.update(ctx(), update);
	expect(JSON.parse(String(calls[0]?.body))).toEqual(create);
	expect(JSON.parse(String(calls[1]?.body))).toEqual(update);
});

it('masks echoed request labels in error body property names', async () => {
	const name = 'Fixture Account Label';
	reply(422, {
		detail: [{ loc: ['body', 'name'], msg: 'field required' }],
		[name]: name,
	});
	const result = await anydbEndpointsNested.records
		.create(ctx(), { teamid: 'team-1', adbid: 'workspace-1', name })
		.catch((error) => error);
	expect(result).toMatchObject({
		status: 422,
		message: 'AnyDB 422: name: field required',
	});
	expect(JSON.stringify(result.body)).not.toContain(name);
});

it.each([
	[{ status: 'error', message: 'Upload session expired' }, { status: 422 }],
	[undefined, { ok: true, status: 200, completionUnconfirmed: true }],
] as const)(
	'reports the upload outcome from the completion response %j',
	async (body, result) => {
		reply(200, {
			status: 'success',
			data: {
				url: 'https://files.s3.amazonaws.com/cell?X-Amz-Signature=fixture',
			},
		});
		reply(200, undefined);
		reply(200, body);
		const upload = anydbEndpointsNested.files.upload(ctx(), {
			teamid: 'team-1',
			adbid: 'workspace-1',
			adoid: 'record-1',
			cellpos: 'A1',
			file: { base64: 'YWJj', filename: 'cell.txt' },
		});
		if ('ok' in result) await expect(upload).resolves.toEqual(result);
		else await expect(upload).rejects.toMatchObject(result);
		expect(calls).toHaveLength(3);
	},
);

it('downloads the record file without exposing the storage URL', async () => {
	const url =
		'https://files.s3.us-east-1.amazonaws.com/cell?X-Amz-Signature=fixture-secret';
	reply(200, { status: 'success', data: { url } });
	jest.mocked(downloadPublicFile).mockResolvedValueOnce({
		url,
		bytes: new Uint8Array([37, 80, 68, 70]),
		contentType: 'application/pdf',
		filename: 'record.pdf',
	} as Awaited<ReturnType<typeof downloadPublicFile>>);
	await expect(
		endpointFor('files.download')(ctx(), {
			teamid: 'team-1',
			adbid: 'workspace-1',
			adoid: 'record-1',
			cellpos: 'A1',
		}),
	).resolves.toEqual({
		byteLength: 4,
		contentType: 'application/pdf',
		filename: 'record.pdf',
		contentBase64: 'JVBERg==',
	});
	expect(jest.mocked(downloadPublicFile).mock.calls[0]?.[0]).toBe(url);
	expect(new URL(String(calls[0]?.url)).searchParams.get('redirect')).toBe('0');
});

it('uses the configured tenant service origin and retains both credential headers', async () => {
	reply(200, { status: 'success', data: [] });
	const context = {
		...ctx(),
		tenantId: 'default',
		options: { apiOrigin: 'https://anydb.example.test/api' },
		keys: { ...ctx().keys, get_api_origin: async () => null },
	} as AnyDBContext;
	await endpointFor('teams.list')(context, {});
	expect(calls[0]).toMatchObject({
		url: 'https://anydb.example.test/api/integrations/ext/listteams',
		headers: {
			'x-anydb-api-key': KEY,
			'x-anydb-email': 'fixture@example.test',
		},
	});
});

it('scrubs a numeric API key and ordinary empty inputs cannot garble failure reasons', async () => {
	reply(403, {
		message: 'The supplied key 4182 was rejected',
		details: [4182, 52],
	});
	const context = {
		...ctx(),
		key: JSON.stringify({ apiKey: '4182', email: 'fixture@example.test' }),
	};
	await expect(endpointFor('teams.list')(context, {})).rejects.toMatchObject({
		status: 403,
		message: 'AnyDB 403: The supplied key [REDACTED] was rejected',
		body: { details: ['[REDACTED]', 52] },
	});
});

it('scrubs numeric and keyed customer data echoed from record cells', async () => {
	const label = 'Confidential Project Label';
	const latitude = 37.774929;
	reply(422, {
		message: `Cell ${label} has an invalid coordinate ${latitude}`,
		details: [latitude, 271],
		[label]: latitude,
	});
	const result = await anydbEndpointsNested.records
		.create(ctx(), {
			teamid: 'team-1',
			adbid: 'workspace-1',
			name: 'Project notes',
			content: { A1: { pos: 'A1', value: { [label]: latitude } } },
		})
		.catch((error) => error);
	expect(result).toMatchObject({
		status: 422,
		message: 'AnyDB 422: Cell [REDACTED] has an invalid coordinate [REDACTED]',
		body: { details: ['[REDACTED]', 271] },
	});
	expect(JSON.stringify(result.body)).not.toContain(label);
});
