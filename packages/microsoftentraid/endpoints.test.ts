import { ApiError } from 'corsair/http';
import {
	baseUrlOf,
	MICROSOFTENTRAID_API_BASE,
	makeMicrosoftEntraIdRequest,
	microsoftentraidErrorMessage,
	withoutRequestData,
} from './client';
import { microsoftentraidEndpointsNested } from './endpoints/catalog';
import {
	microsoftentraidDefinitions,
	microsoftentraidOperations,
} from './endpoints/manifest';
import { customerMapKeys } from './endpoints/openapi-schema';
import { queryValue } from './endpoints/operations';
import type { MicrosoftEntraIdContext } from './index';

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

const KEY = 'microsoft-test-token';

function ctx(options: Record<string, string> = {}): MicrosoftEntraIdContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as MicrosoftEntraIdContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (
	ctx: MicrosoftEntraIdContext,
	input: unknown,
) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = microsoftentraidEndpointsNested;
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
		current = microsoftentraidDefinitions[current.$ref];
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
	it.each(microsoftentraidOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			if (operation.response === 'file') {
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
			const base = new URL(MICROSOFTENTRAID_API_BASE);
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
		for (const o of microsoftentraidOperations) {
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
		expect(baseUrlOf({ key: KEY, options: {} })).toBe(
			MICROSOFTENTRAID_API_BASE,
		);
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
		const operation = microsoftentraidOperations.find(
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
		const operation = microsoftentraidOperations.find(
			(o) => o.response === 'json',
		);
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
		const operation = microsoftentraidOperations.find(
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
		const operation = microsoftentraidOperations.find(
			(o) => o.request === 'json',
		);
		if (!operation) return;
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('MicrosoftEntraId 400: bad thing');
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
				url: `${MICROSOFTENTRAID_API_BASE}/things/thing-42`,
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
		expect(clean.url).toBe(`${MICROSOFTENTRAID_API_BASE}/things/{id}`);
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
				url: `${MICROSOFTENTRAID_API_BASE}/upload`,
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
		const clean = withoutRequestData(error, KEY, MICROSOFTENTRAID_API_BASE, [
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
		const error = await makeMicrosoftEntraIdRequest(
			{ key: 'k', options: {} },
			{ method: 'GET', path: '/single-attempt', singleAttempt: true },
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(429);
		expect(calls).toHaveLength(1);
	});

	it('marks every single-attempt route in the manifest', async () => {
		const operation = microsoftentraidOperations.find((o) => o.singleAttempt);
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
		const operation = microsoftentraidOperations.find(
			(o) => o.response === 'text',
		);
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
		expect(
			microsoftentraidErrorMessage(404, 'Not Found', { message: 'gone' }),
		).toBe('MicrosoftEntraId 404: gone');
		expect(microsoftentraidErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'MicrosoftEntraId 400: nope',
		);
		expect(
			microsoftentraidErrorMessage(400, 'Bad', {
				error: { message: 'nested' },
			}),
		).toBe('MicrosoftEntraId 400: nested');
		expect(
			microsoftentraidErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('MicrosoftEntraId 422: name: field required');
		expect(
			microsoftentraidErrorMessage(502, 'Bad Gateway', '<html></html>'),
		).toBe('MicrosoftEntraId 502: Bad Gateway');
	});
});

describe('Microsoft Learn directory requests', () => {
	it('follows a user list continuation', async () => {
		// user-list, with a continuation appended to the sample response.
		const nextLink =
			'https://graph.microsoft.com/v1.0/users?$skiptoken=users%2Bnext';
		const user = {
			businessPhones: [],
			displayName: 'Conf Room Adams',
			givenName: null,
			jobTitle: null,
			mail: 'Adams@contoso.com',
			mobilePhone: null,
			officeLocation: null,
			preferredLanguage: null,
			surname: null,
			userPrincipalName: 'Adams@contoso.com',
			id: '6ea91a8d-e32e-41a1-b7bd-d2d185eed0e0',
		};
		reply(200, { value: [user], '@odata.nextLink': nextLink });
		const list = endpointFor('users.list');
		await expect(list(ctx(), {})).resolves.toEqual({
			value: [user],
			'@odata.nextLink': nextLink,
		});
		reply(200, { value: [] });
		await expect(list(ctx(), { nextLink })).resolves.toEqual({ value: [] });
		expect(calls.map(({ method, url }) => [method, url])).toEqual([
			['GET', 'https://graph.microsoft.com/v1.0/users'],
			['GET', nextLink],
		]);
	});

	it('keeps the status and reason from the documented Graph error', async () => {
		reply(400, {
			error: {
				code: 'badRequest',
				message: 'Uploaded fragment overlaps with existing data.',
				innerError: {
					code: 'invalidRange',
					'request-id': 'request-id',
					date: '2019-08-09T17:57:54',
				},
			},
		});
		await expect(endpointFor('users.list')(ctx(), {})).rejects.toMatchObject({
			name: 'ApiError',
			status: 400,
			message: expect.stringContaining(
				'Uploaded fragment overlaps with existing data.',
			),
		});
		expect(calls[0]).toMatchObject({
			method: 'GET',
			url: 'https://graph.microsoft.com/v1.0/users',
		});
	});

	it('creates a group using the documented fields', async () => {
		// group-post-groups
		const output = {
			id: 'b320ee12-b1cd-4cca-b648-a437be61c5cd',
			deletedDateTime: null,
			createdDateTime: '2018-12-22T00:51:37Z',
			description: 'Self help community for library',
			displayName: 'Library Assist',
			groupTypes: ['Unified'],
			mail: 'library7423@contoso.com',
			mailEnabled: true,
			mailNickname: 'library',
			securityEnabled: false,
		};
		reply(201, output);
		await expect(
			endpointFor('groups.create')(ctx(), {
				description: 'Self help community for library',
				displayName: 'Library Assist',
				groupTypes: ['Unified'],
				mailEnabled: true,
				mailNickname: 'library',
				securityEnabled: false,
			}),
		).resolves.toEqual(output);
		expect(calls[0]).toMatchObject({
			method: 'POST',
			url: 'https://graph.microsoft.com/v1.0/groups',
		});
		expect(JSON.parse(String(calls[0]?.body))).toEqual({
			description: 'Self help community for library',
			displayName: 'Library Assist',
			groupTypes: ['Unified'],
			mailEnabled: true,
			mailNickname: 'library',
			securityEnabled: false,
		});
	});

	it('deletes a named user without a request body', async () => {
		// user-delete
		reply(204, undefined);
		await expect(
			endpointFor('users.delete')(ctx(), {
				userId: '6ea91a8d-e32e-41a1-b7bd-d2d185eed0e0',
			}),
		).resolves.toEqual({ success: true });
		expect(calls[0]).toMatchObject({
			method: 'DELETE',
			url: 'https://graph.microsoft.com/v1.0/users/6ea91a8d-e32e-41a1-b7bd-d2d185eed0e0',
			body: undefined,
		});
	});

	it('uses a delegated bearer token when selecting user fields', async () => {
		reply(200, {
			value: [
				{
					displayName: 'John Smith',
					id: '87d349ed-44d7-43e1-9a83-5f2406dee5bd',
				},
			],
		});
		await expect(
			endpointFor('users.list')(ctx(), { select: ['displayName', 'id'] }),
		).resolves.toEqual({
			value: [
				{
					displayName: 'John Smith',
					id: '87d349ed-44d7-43e1-9a83-5f2406dee5bd',
				},
			],
		});
		expect(calls[0]).toMatchObject({
			method: 'GET',
			url: 'https://graph.microsoft.com/v1.0/users?%24select=displayName%2Cid',
			headers: { authorization: 'Bearer microsoft-test-token' },
		});
	});
});

describe('Microsoft Learn directory updates', () => {
	it('accepts the documented no-content user update', async () => {
		reply(204, undefined);
		await expect(
			endpointFor('users.update')(ctx(), {
				userId: '6ea91a8d-e32e-41a1-b7bd-d2d185eed0e0',
				displayName: 'Conf Room Adams',
			}),
		).resolves.toEqual({ success: true });
		expect(calls[0]).toMatchObject({
			method: 'PATCH',
			url: 'https://graph.microsoft.com/v1.0/users/6ea91a8d-e32e-41a1-b7bd-d2d185eed0e0',
			body: '{"displayName":"Conf Room Adams"}',
		});
	});

	it('scrubs a full sent name and email before masking other email addresses', async () => {
		const displayName = 'Ada Example <ada@example.test>';
		reply(400, {
			error: {
				code: 'BadRequest',
				message: `Invalid value ${displayName}; contact admin@example.test`,
			},
		});
		await expect(
			endpointFor('users.update')(ctx(), {
				userId: 'user-1',
				displayName,
			}),
		).rejects.toMatchObject({
			status: 400,
			body: {
				error: {
					code: 'BadRequest',
					message: 'Invalid value [REDACTED]; contact [REDACTED]',
				},
			},
			message:
				'MicrosoftEntraId 400: Invalid value [REDACTED]; contact [REDACTED]',
		});
	});

	it('masks a complete provider address that overlaps with a sent domain', async () => {
		reply(400, {
			error: {
				code: 'BadRequest',
				message: 'Cannot update Ada.Lovelace@contoso.example in Contoso',
			},
		});
		await expect(
			endpointFor('users.update')(ctx(), {
				userId: 'user-1',
				displayName: 'Contoso',
			}),
		).rejects.toMatchObject({
			status: 400,
			body: {
				error: {
					code: 'BadRequest',
					message: 'Cannot update [REDACTED] in [REDACTED]',
				},
			},
			message: 'MicrosoftEntraId 400: Cannot update [REDACTED] in [REDACTED]',
		});
	});

	it('redacts email addresses returned only by Graph', async () => {
		reply(400, {
			error: {
				code: 'badRequest',
				message: 'The directory object belongs to adams@contoso.com.',
			},
		});
		await expect(endpointFor('users.list')(ctx(), {})).rejects.toMatchObject({
			status: 400,
			message: expect.stringContaining(
				'The directory object belongs to [REDACTED].',
			),
			body: {
				error: {
					code: 'badRequest',
					message: 'The directory object belongs to [REDACTED].',
				},
			},
		});
	});
});
