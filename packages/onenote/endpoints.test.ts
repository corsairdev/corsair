import { ApiError } from 'corsair/http';
import {
	baseUrlOf,
	makeOneNoteRequest,
	ONENOTE_API_BASE,
	onenoteErrorMessage,
	withoutRequestData,
} from './client';
import { onenoteEndpointsNested } from './endpoints/catalog';
import { onenoteDefinitions, onenoteOperations } from './endpoints/manifest';
import { customerMapKeys } from './endpoints/openapi-schema';
import { queryValue } from './endpoints/operations';
import type { OneNoteContext } from './index';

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

function ctx(options: Record<string, string> = {}): OneNoteContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as OneNoteContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: OneNoteContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = onenoteEndpointsNested;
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
		current = onenoteDefinitions[current.$ref];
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
	it.each(onenoteOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			if (operation.responseHeader) {
				reply(202, undefined, 'application/json', {
					[operation.responseHeader]:
						'https://graph.microsoft.com/v1.0/me/onenote/operations/example',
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
			const base = new URL(ONENOTE_API_BASE);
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
			if (operation.responseHeader)
				expect(result).toBe(
					'https://graph.microsoft.com/v1.0/me/onenote/operations/example',
				);
			if (operation.bodyMediaType === 'text/html') {
				expect(calls[0]?.headers['content-type']).toBe('text/html');
				expect(calls[0]?.body).toBe(args.html);
			} else if (operation.request === 'json' && !operation.bodyField) {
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
		for (const o of onenoteOperations) {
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
		expect(baseUrlOf({ key: KEY, options: {} })).toBe(ONENOTE_API_BASE);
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
		const operation = onenoteOperations.find(
			(o) => (o.input.required as string[] | undefined)?.length,
		);
		if (!operation)
			throw new Error('Expected a matching operation in the manifest');
		reply(200, {});
		await expect(endpointFor(operation.id)(ctx(), {})).rejects.toThrow(
			/Invalid input/,
		);
		expect(calls).toHaveLength(0);
	});
});

describe('responses', () => {
	it('refuses a JSON route that answers something other than JSON', async () => {
		const operation = onenoteOperations.find((o) => o.id === 'pages.list');
		if (!operation)
			throw new Error('Expected a matching operation in the manifest');
		reply(200, '<html>proxy</html>', 'text/html');
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/not JSON/);
	});

	it('refuses an object route that answers a list', async () => {
		const operation = onenoteOperations.find(
			(o) =>
				o.response === 'json' &&
				!o.emptyOk &&
				resolveSchema(o.output).type === 'object',
		);
		if (!operation)
			throw new Error('Expected a matching operation in the manifest');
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
		const operation = onenoteOperations.find((o) => o.request === 'json');
		if (!operation)
			throw new Error('Expected a matching operation in the manifest');
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('OneNote 400: bad thing');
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
				url: `${ONENOTE_API_BASE}/things/thing-42`,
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
		expect(clean.url).toBe(`${ONENOTE_API_BASE}/things/{id}`);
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
				url: `${ONENOTE_API_BASE}/upload`,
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
		const clean = withoutRequestData(error, KEY, ONENOTE_API_BASE, [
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
		const error = await makeOneNoteRequest(
			{ key: 'k', options: {} },
			{ method: 'GET', path: '/single-attempt', singleAttempt: true },
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(429);
		expect(calls).toHaveLength(1);
	});

	it('refuses a binary body on a text route', async () => {
		const operation = onenoteOperations.find((o) => o.response === 'text');
		if (!operation)
			throw new Error('Expected a matching operation in the manifest');
		reply(200, new Uint8Array([42]), 'application/octet-stream');
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/not text/);
	});

	it('reads the common error body shapes', () => {
		expect(onenoteErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'OneNote 404: gone',
		);
		expect(onenoteErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'OneNote 400: nope',
		);
		expect(
			onenoteErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('OneNote 400: nested');
		expect(
			onenoteErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('OneNote 422: name: field required');
		expect(onenoteErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'OneNote 502: Bad Gateway',
		);
	});
});

describe('Microsoft Learn OneNote requests', () => {
	it('follows the next page of notes with the provider query intact', async () => {
		// onenote-list-pages documents the response and @odata.nextLink.
		const nextLink =
			'https://graph.microsoft.com/v1.0/me/onenote/pages?$skiptoken=pages%2Bnext';
		const page = {
			title: 'title-value',
			createdByAppId: 'createdByAppId-value',
			links: {
				oneNoteClientUrl: { href: 'href-value' },
				oneNoteWebUrl: { href: 'href-value' },
			},
			contentUrl: 'contentUrl-value',
			lastModifiedDateTime: '2016-10-19T10:37:00Z',
		};
		reply(200, { value: [page], '@odata.nextLink': nextLink });
		const list = endpointFor('pages.list');
		await expect(list(ctx(), { top: 20 })).resolves.toEqual({
			value: [page],
			'@odata.nextLink': nextLink,
		});
		reply(200, { value: [] });
		await expect(list(ctx(), { nextLink })).resolves.toEqual({ value: [] });
		expect(calls.map(({ method, url }) => [method, url])).toEqual([
			['GET', 'https://graph.microsoft.com/v1.0/me/onenote/pages?%24top=20'],
			['GET', nextLink],
		]);
	});

	it('keeps the documented Graph error reason and HTTP status', async () => {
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
		await expect(endpointFor('pages.list')(ctx(), {})).rejects.toMatchObject({
			name: 'ApiError',
			status: 400,
			message: expect.stringContaining(
				'Uploaded fragment overlaps with existing data.',
			),
		});
		expect(calls[0]).toMatchObject({
			method: 'GET',
			url: 'https://graph.microsoft.com/v1.0/me/onenote/pages',
		});
	});

	it('creates a notebook with the documented display name field', async () => {
		// onenote-post-notebooks
		const notebook = {
			id: '1-10143016-70dc-4449-b92a-3015225f800d',
			displayName: 'My Private notebook',
			userRole: 'Owner',
			isShared: false,
		};
		reply(201, notebook);
		await expect(
			endpointFor('notebooks.create')(ctx(), {
				displayName: 'My Private notebook',
			}),
		).resolves.toEqual(notebook);
		expect(calls[0]).toMatchObject({
			method: 'POST',
			url: 'https://graph.microsoft.com/v1.0/me/onenote/notebooks',
			body: '{"displayName":"My Private notebook"}',
			headers: { 'content-type': 'application/json' },
		});
	});

	it('deletes a page without a request body', async () => {
		// page-delete
		reply(204, undefined);
		await expect(
			endpointFor('pages.delete')(ctx(), { onenotePageId: 'page-id' }),
		).resolves.toEqual({ success: true });
		expect(calls[0]).toMatchObject({
			method: 'DELETE',
			url: 'https://graph.microsoft.com/v1.0/me/onenote/pages/page-id',
			body: undefined,
		});
	});

	it('uses a delegated bearer token to read notebooks', async () => {
		reply(200, { value: [] });
		await expect(endpointFor('notebooks.list')(ctx(), {})).resolves.toEqual({
			value: [],
		});
		expect(calls[0]).toMatchObject({
			method: 'GET',
			url: 'https://graph.microsoft.com/v1.0/me/onenote/notebooks',
			headers: { authorization: 'Bearer microsoft-test-token' },
		});
	});
});

describe('OneNote HTML and attachments', () => {
	it('uploads attachment bytes in a named multipart part', async () => {
		reply(201, { id: 'demo-page', title: null });
		const html = '<html><body><img src="name:diagram" /></body></html>';
		await endpointFor('pages.createInSection')(ctx(), {
			onenoteSectionId: 'demo-section',
			html,
			attachments: [
				{
					name: 'diagram',
					file: {
						base64: 'AQID',
						filename: 'diagram.png',
						contentType: 'image/png',
					},
				},
			],
		});
		const form = calls[0]?.body as FormData;
		expect(form).toBeInstanceOf(FormData);
		expect(await (form.get('Presentation') as Blob).text()).toBe(html);
		const file = form.get('diagram') as File;
		expect(file.name).toBe('diagram.png');
		expect(file.type).toBe('image/png');
		expect(new Uint8Array(await file.arrayBuffer())).toEqual(
			new Uint8Array([1, 2, 3]),
		);
	});
});

describe('OneNote response contracts', () => {
	it('handles secrets embedded in HTML returned in an error', async () => {
		reply(400, {
			error: {
				code: 'invalidRequest',
				message: 'Could not parse the title Private project schedule.',
			},
		});
		await expect(
			endpointFor('pages.create')(ctx(), {
				html: `<html><head><title>Private project schedule</title></head><body>${'x'.repeat(128_000)}</body></html>`,
			}),
		).rejects.toMatchObject({
			status: 400,
			message: 'OneNote 400: invalidRequest',
			body: { error: { code: 'invalidRequest' } },
		});
	});

	it('rejects a copy acknowledgement without an operation URL', async () => {
		reply(202, 'Accepted', 'text/plain');
		await expect(
			endpointFor('pages.copyToSection')(ctx(), {
				onenotePageId: 'page-id',
				id: 'section-id',
			}),
		).rejects.toThrow(/did not return an HTTPS operation URL/);
	});

	it('rejects a JSON body on a bodiless delete', async () => {
		reply(200, { error: 'Invalid backend response' });
		await expect(
			endpointFor('pages.delete')(ctx(), { onenotePageId: 'page-id' }),
		).rejects.toThrow('unexpected response body');
	});
});

it('uses the provider API base for a named tenant even when a default proxy is set', () => {
	expect(
		baseUrlOf({
			key: KEY,
			tenantId: 'contoso',
			options: { baseUrl: 'https://proxy.contoso.com' },
		}),
	).not.toBe('https://proxy.contoso.com');
});
