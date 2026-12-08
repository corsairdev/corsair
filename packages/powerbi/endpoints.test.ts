import { ApiError } from 'corsair/http';
import {
	baseUrlOf,
	makePowerBiRequest,
	POWERBI_API_BASE,
	powerbiErrorMessage,
	withoutRequestData,
} from './client';
import { powerbiEndpointsNested } from './endpoints/catalog';
import { powerbiDefinitions, powerbiOperations } from './endpoints/manifest';
import { customerMapKeys } from './endpoints/openapi-schema';
import { queryValue } from './endpoints/operations';
import type { PowerBiContext } from './index';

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
	extraHeaders: Record<string, string> = {},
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
			headers:
				body === undefined
					? extraHeaders
					: { 'content-type': contentType, ...extraHeaders },
		});
	});
}

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const KEY = 'microsoft-test-token';

function ctx(options: Record<string, string> = {}): PowerBiContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as PowerBiContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: PowerBiContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = powerbiEndpointsNested;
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
		current = powerbiDefinitions[current.$ref];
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
	it.each(powerbiOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			if (operation.responseHeader) {
				reply(202, undefined, 'application/json', {
					'x-ms-request-id': '03f22bb5-2e98-4ae8-8113-329bec3987b1',
				});
			} else if (operation.response === 'file') {
				reply(200, new Uint8Array([80, 75, 3, 4]), 'application/octet-stream');
			} else if (operation.response === 'text') {
				reply(200, '# profile', 'text/markdown');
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
			const base = new URL(POWERBI_API_BASE);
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
			const route = operation.path.replace(/\{([^{}]+)\}/g, (_, wire: string) =>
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
			for (const [name, value] of Object.entries(args)) {
				const header = properties[name]?.['x-corsair-header'];
				if (typeof header === 'string')
					expect(calls[0]?.headers[header.toLowerCase()]).toBe(String(value));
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
		for (const o of powerbiOperations) {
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
		if (!found) return;
		const [id, field] = found;
		reply(200, {});
		const args = { ...(docs.apiExamples[id]?.args ?? {}) };
		args[field] = 'a/../b c';
		await endpointFor(id)(ctx(), args).catch(() => undefined);
		expect(calls[0]?.url).toContain('a%2F..%2Fb%20c');
	});

	it('uses the baseUrl option for a self-hosted server or proxy', async () => {
		expect(baseUrlOf({ key: KEY, options: {} })).toBe(POWERBI_API_BASE);
		expect(
			baseUrlOf({
				key: KEY,
				options: { baseUrl: 'https://proxy.example.com/' },
			}),
		).toBe('https://proxy.example.com');
		expect(() =>
			baseUrlOf({ key: KEY, options: { baseUrl: 'file:///etc/passwd' } }),
		).toThrow('https URL');
		// The key goes in a header: never over plain http to another host.
		expect(() =>
			baseUrlOf({ key: KEY, options: { baseUrl: 'http://proxy.example.com' } }),
		).toThrow('https URL');
		expect(
			baseUrlOf({ key: KEY, options: { baseUrl: 'http://localhost:8283/' } }),
		).toBe('http://localhost:8283');
	});

	it('rejects bad input before sending anything', async () => {
		const operation = powerbiOperations.find(
			(o) => (o.input.required as string[] | undefined)?.length,
		);
		if (!operation) return;
		reply(200, {});
		await expect(endpointFor(operation.id)(ctx(), {})).rejects.toThrow(
			/Invalid input/,
		);
		expect(calls).toHaveLength(0);
	});
});

describe('responses', () => {
	it('refuses a JSON route that answers something other than JSON', async () => {
		const operation = powerbiOperations.find((o) => o.response === 'json');
		if (!operation) return;
		reply(200, '<html>proxy</html>', 'text/html');
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/not JSON/);
	});

	it('refuses an object route that answers a list', async () => {
		const operation = powerbiOperations.find(
			(o) =>
				o.response === 'json' &&
				!o.emptyOk &&
				resolveSchema(o.output).type === 'object',
		);
		if (!operation) return;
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
		const operation = powerbiOperations.find((o) => o.request === 'json');
		if (!operation) return;
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('PowerBi 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('scrubs sent strings and the key from the error body', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/things/{id}',
				path: { id: 'thing-42' },
				body: { content: 'my private memory about Ada' },
			},
			{
				url: `${POWERBI_API_BASE}/things/thing-42`,
				ok: false,
				status: 422,
				statusText: 'Unprocessable',
				body: {
					detail: `bad content my private memory about Ada for thing-42 with ${KEY}`,
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('my private memory');
		expect(text).not.toContain('thing-42');
		expect(text).not.toContain(KEY);
		expect(clean.url).toBe(`${POWERBI_API_BASE}/things/{id}`);
		expect(clean.status).toBe(422);
	});

	it('scrubs file names and map keys the caller chose', () => {
		const form = new FormData();
		form.append('note', 'quarterly plan');
		form.append(
			'file',
			new File([new Uint8Array([1])], 'alice@example.test.pdf'),
		);
		const error = new ApiError(
			{ method: 'POST', url: '/upload', formData: undefined, body: form },
			{
				url: `${POWERBI_API_BASE}/upload`,
				ok: false,
				status: 400,
				statusText: 'Bad',
				body: {
					message:
						'alice@example.test.pdf rejected; key bob@example.test unknown; quarterly plan',
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, POWERBI_API_BASE, [
			'bob@example.test',
		]);
		expect(clean.message).not.toContain('alice@example.test');
		expect(clean.message).not.toContain('bob@example.test');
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
				metadata: { 'carol@example.test': 'y' },
			}),
		).toEqual(['carol@example.test']);
	});

	it('sends a single-attempt request once, even on a 429', async () => {
		reply(429, { message: 'daily limit reached' });
		const error = await makePowerBiRequest(
			{ key: 'k', options: {} },
			{ method: 'GET', path: '/single-attempt', singleAttempt: true },
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(429);
		expect(calls).toHaveLength(1);
	});

	it('marks every single-attempt route in the manifest', async () => {
		const operation = powerbiOperations.find((o) => o.singleAttempt);
		if (!operation) return;
		reply(429, { message: 'daily limit reached' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect((error as ApiError).status).toBe(429);
		expect(calls).toHaveLength(1);
	});

	it('refuses a binary body on a text route', async () => {
		const operation = powerbiOperations.find((o) => o.response === 'text');
		if (!operation) return;
		reply(200, new Uint8Array([42]), 'application/octet-stream');
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/not text/);
	});

	it('reads the common error body shapes', () => {
		expect(powerbiErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'PowerBi 404: gone',
		);
		expect(powerbiErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'PowerBi 400: nope',
		);
		expect(
			powerbiErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('PowerBi 400: nested');
		expect(
			powerbiErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('PowerBi 422: name: field required');
		expect(powerbiErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'PowerBi 502: Bad Gateway',
		);
	});
});

describe('Microsoft Learn Power BI requests', () => {
	it('follows workspace pages using the documented top and skip offsets', async () => {
		// Groups - Get Groups
		const first = {
			id: 'f089354e-8366-4e18-aea3-4cb4a3a50b48',
			isReadOnly: false,
			isOnDedicatedCapacity: false,
			name: 'sample group',
		};
		const second = {
			id: '3d9b93c6-7b6d-4801-a491-1738910904fd',
			isReadOnly: false,
			isOnDedicatedCapacity: true,
			name: 'marketing group',
		};
		reply(200, { value: [first] });
		const list = endpointFor('workspaces.list');
		await expect(list(ctx(), { top: 1 })).resolves.toEqual({ value: [first] });
		reply(200, { value: [second] });
		await expect(list(ctx(), { top: 1, skip: 1 })).resolves.toEqual({
			value: [second],
		});
		expect(calls.map(({ method, url }) => [method, url])).toEqual([
			['GET', 'https://api.powerbi.com/v1.0/myorg/groups?%24top=1'],
			['GET', 'https://api.powerbi.com/v1.0/myorg/groups?%24top=1&%24skip=1'],
		]);
	});

	it('preserves the documented expired token response', async () => {
		// Troubleshoot Power BI REST APIs
		reply(403, {
			error: {
				code: 'TokenExpired',
				message: 'Access token has expired, resubmit with a new access token',
			},
		});
		await expect(
			endpointFor('workspaces.list')(ctx(), {}),
		).rejects.toMatchObject({
			name: 'ApiError',
			status: 403,
			message: expect.stringContaining(
				'Access token has expired, resubmit with a new access token',
			),
		});
		expect(calls[0]).toMatchObject({
			method: 'GET',
			url: 'https://api.powerbi.com/v1.0/myorg/groups',
		});
	});

	it('creates a workspace with the documented name body', async () => {
		// Groups - Create Group
		const output = {
			value: [
				{
					id: 'f089354e-8366-4e18-aea3-4cb4a3a50b48',
					isReadOnly: false,
					isOnDedicatedCapacity: false,
					name: 'sample group',
				},
			],
		};
		reply(200, output);
		await expect(
			endpointFor('workspaces.create')(ctx(), { name: 'sample group' }),
		).resolves.toEqual(output);
		expect(calls[0]).toMatchObject({
			method: 'POST',
			url: 'https://api.powerbi.com/v1.0/myorg/groups',
			body: '{"name":"sample group"}',
		});
	});

	it('deletes the requested workspace with no body', async () => {
		// Groups - Delete Group
		reply(200, undefined);
		await expect(
			endpointFor('workspaces.delete')(ctx(), {
				groupId: 'f089354e-8366-4e18-aea3-4cb4a3a50b48',
			}),
		).resolves.toEqual({ success: true });
		expect(calls[0]).toMatchObject({
			method: 'DELETE',
			url: 'https://api.powerbi.com/v1.0/myorg/groups/f089354e-8366-4e18-aea3-4cb4a3a50b48',
			body: undefined,
		});
	});

	it('authorizes a workspace read with a Power BI bearer token', async () => {
		reply(200, {
			value: [
				{
					id: 'f089354e-8366-4e18-aea3-4cb4a3a50b48',
					isOnDedicatedCapacity: false,
					name: 'sample group',
				},
			],
		});
		await expect(
			endpointFor('workspaces.list')(ctx(), {}),
		).resolves.toHaveProperty('value');
		expect(calls[0]).toMatchObject({
			method: 'GET',
			url: 'https://api.powerbi.com/v1.0/myorg/groups',
			headers: { authorization: 'Bearer microsoft-test-token' },
		});
	});
});

describe('Power BI refresh requests', () => {
	it('returns the request ID from an accepted refresh', async () => {
		const datasetId = 'cfafbeb1-8037-4d0c-896e-a46fb27ff229';
		const refreshId = '03f22bb5-2e98-4ae8-8113-329bec3987b1';
		reply(202, undefined, 'application/json', { 'x-ms-request-id': refreshId });
		await expect(
			endpointFor('datasetRefreshes.start')(ctx(), {
				datasetId,
				type: 'full',
				commitMode: 'transactional',
				applyRefreshPolicy: false,
			}),
		).resolves.toEqual(refreshId);
		expect(calls[0]).toMatchObject({
			method: 'POST',
			url: 'https://api.powerbi.com/v1.0/myorg/datasets/cfafbeb1-8037-4d0c-896e-a46fb27ff229/refreshes',
		});
		expect(JSON.parse(String(calls[0]?.body))).toEqual({
			type: 'full',
			commitMode: 'transactional',
			applyRefreshPolicy: false,
		});
	});

	it('requires enhanced refresh requests to leave out notifyOption', async () => {
		await expect(
			endpointFor('datasetRefreshes.start')(ctx(), {
				datasetId: 'cfafbeb1-8037-4d0c-896e-a46fb27ff229',
				type: 'full',
				notifyOption: 'MailOnFailure',
			}),
		).rejects.toThrow('do not accept notifyOption');
		expect(calls).toHaveLength(0);
	});
});

describe('Power BI provider-specific token refresh', () => {
	it('refreshes a stored connection once on a 403 TokenExpired response', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ error: { code: 'TokenExpired' } }, { status: 403 }),
			)
			.mockResolvedValueOnce(Response.json({ value: [] }));
		const refresh = jest.fn(async () => 'refreshed-test-key');
		const context = { ...ctx(), _refreshAuth: refresh };
		await expect(endpointFor('workspaces.list')(context, {})).resolves.toEqual({
			value: [],
		});
		expect(
			fetch.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('authorization'),
			),
		).toEqual(['Bearer microsoft-test-token', 'Bearer refreshed-test-key']);
		expect(refresh).toHaveBeenCalledTimes(1);
	});

	it('preserves permission failures without refreshing', async () => {
		reply(403, {
			error: {
				code: 'PowerBINotAuthorizedException',
				message: 'Permission denied',
			},
		});
		const refresh = jest.fn();
		const context = { ...ctx(), _refreshAuth: refresh };
		await expect(
			endpointFor('workspaces.list')(context, {}),
		).rejects.toMatchObject({ status: 403 });
		expect(refresh).not.toHaveBeenCalled();
		expect(calls).toHaveLength(1);
	});

	it.each([{ id: 42 }, { value: 'not an array' }])(
		'rejects malformed workspace create results',
		async (body) => {
			reply(200, body);
			await expect(
				endpointFor('workspaces.create')(ctx(), { name: 'Test workspace' }),
			).rejects.toThrow('response did not match');
		},
	);
});

describe('Power BI refresh and diagnostic wire details', () => {
	it.each(['error', 'TokenExpired'])(
		'classifies token expiry even when the request sends %s',
		async (name) => {
			const fetch = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(
					Response.json({ error: { code: 'TokenExpired' } }, { status: 403 }),
				)
				.mockResolvedValueOnce(Response.json({ name }));
			const refresh = jest.fn(async () => 'refreshed-test-key');
			const context = { ...ctx(), _refreshAuth: refresh };
			await expect(
				endpointFor('workspaces.create')(context, { name }),
			).resolves.toEqual({ name });
			expect(fetch).toHaveBeenCalledTimes(2);
			expect(refresh).toHaveBeenCalledTimes(1);
		},
	);

	it('keeps the full sent value private when it contains an address', async () => {
		const name = 'Ada Example <ada@contoso.example>';
		reply(400, {
			error: {
				code: 'BadRequest',
				message: `Rejected ${name}; contact support@example.test`,
			},
		});
		await expect(
			endpointFor('workspaces.create')(ctx(), { name }),
		).rejects.toMatchObject({
			status: 400,
			body: {
				error: {
					code: 'BadRequest',
					message: 'Rejected [REDACTED]; contact [REDACTED]',
				},
			},
		});
	});

	it.each(['datasetRefreshes.start', 'workspaceDatasetRefreshes.start'])(
		'distinguishes an empty %s result from an unexpected body',
		async (operation) => {
			const args = {
				datasetId: 'cfafbeb1-8037-4d0c-896e-a46fb27ff229',
				...(operation.startsWith('workspace')
					? { groupId: 'f089354e-8366-4e18-aea3-4cb4a3a50b48' }
					: {}),
			};
			reply(202, undefined);
			await expect(endpointFor(operation)(ctx(), args)).resolves.toEqual({
				success: true,
			});
			reply(200, 'ok');
			await expect(endpointFor(operation)(ctx(), args)).rejects.toThrow(
				'returned an unexpected response body',
			);
		},
	);
});
