import { ApiError } from 'corsair/http';
import {
	baseUrlOf,
	MICROSOFTDEFENDER_API_BASE,
	makeMicrosoftDefenderRequest,
	microsoftdefenderErrorMessage,
	withoutRequestData,
} from './client';
import { microsoftdefenderEndpointsNested } from './endpoints/catalog';
import {
	microsoftdefenderDefinitions,
	microsoftdefenderOperations,
} from './endpoints/manifest';
import {
	customerMapKeys,
	getMicrosoftDefenderInputSchema,
	getMicrosoftDefenderOutputSchema,
} from './endpoints/openapi-schema';
import type { MicrosoftDefenderOperationOutputs } from './endpoints/operation-types';
import { queryValue } from './endpoints/operations';
import type { MicrosoftDefenderContext } from './index';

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

function ctx(options: Record<string, string> = {}): MicrosoftDefenderContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as MicrosoftDefenderContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (
	ctx: MicrosoftDefenderContext,
	input: unknown,
) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = microsoftdefenderEndpointsNested;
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
		current = microsoftdefenderDefinitions[current.$ref];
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
	it.each(microsoftdefenderOperations.map((o) => [o.id, o] as const))(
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
			const base = new URL(MICROSOFTDEFENDER_API_BASE);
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
		for (const o of microsoftdefenderOperations) {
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
			MICROSOFTDEFENDER_API_BASE,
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
		const operation = microsoftdefenderOperations.find(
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
		const operation = microsoftdefenderOperations.find(
			(o) => o.response === 'json',
		);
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
		const operation = microsoftdefenderOperations.find(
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
		const operation = microsoftdefenderOperations.find(
			(o) => o.request === 'json',
		);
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
		expect(api.message).toBe('MicrosoftDefender 400: bad thing');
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
				url: `${MICROSOFTDEFENDER_API_BASE}/things/thing-42`,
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
		expect(clean.url).toBe(`${MICROSOFTDEFENDER_API_BASE}/things/{id}`);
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
				url: `${MICROSOFTDEFENDER_API_BASE}/upload`,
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
		const clean = withoutRequestData(error, KEY, MICROSOFTDEFENDER_API_BASE, [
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
		const error = await makeMicrosoftDefenderRequest(
			{ key: 'k', options: {} },
			{ method: 'GET', path: '/single-attempt', singleAttempt: true },
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(429);
		expect(calls).toHaveLength(1);
	});

	it('keeps the quota guard on the hunting operation', () => {
		expect(
			microsoftdefenderOperations
				.filter((operation) => operation.singleAttempt)
				.map((operation) => operation.id),
		).toEqual(['hunting.run']);
	});

	it('marks every single-attempt route in the manifest', async () => {
		const operation = microsoftdefenderOperations.find((o) => o.singleAttempt);
		if (!operation)
			throw new Error('Expected a matching operation in the manifest');
		reply(429, { message: 'daily limit reached' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect((error as ApiError).status).toBe(429);
		expect(calls).toHaveLength(1);
	});

	it('reads the common error body shapes', () => {
		expect(
			microsoftdefenderErrorMessage(404, 'Not Found', { message: 'gone' }),
		).toBe('MicrosoftDefender 404: gone');
		expect(microsoftdefenderErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'MicrosoftDefender 400: nope',
		);
		expect(
			microsoftdefenderErrorMessage(400, 'Bad', {
				error: { message: 'nested' },
			}),
		).toBe('MicrosoftDefender 400: nested');
		expect(
			microsoftdefenderErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('MicrosoftDefender 422: name: field required');
		expect(
			microsoftdefenderErrorMessage(502, 'Bad Gateway', '<html></html>'),
		).toBe('MicrosoftDefender 502: Bad Gateway');
	});
});

describe('Microsoft Learn Defender requests', () => {
	it('uses the provider continuation to read more incidents', async () => {
		// security-list-incidents, with a continuation appended to the sample response.
		const nextLink =
			'https://graph.microsoft.com/v1.0/security/incidents?$skiptoken=incidents%2Bnext';
		const incident = {
			id: '29',
			tenantId: 'cfcdbe43-297b-4c6b-ac7e-8d7f6befb514',
			status: 'active',
			severity: 'high',
			classification: 'truePositive',
			createdDateTime: '2026-01-22T12:09:23.1433333Z',
			lastUpdateDateTime: '2026-02-25T16:29:33.1Z',
			redirectIncidentId: null,
		};
		reply(200, { value: [incident], '@odata.nextLink': nextLink });
		const list = endpointFor('incidents.list');
		await expect(list(ctx(), {})).resolves.toEqual({
			value: [incident],
			'@odata.nextLink': nextLink,
		});
		reply(200, { value: [] });
		await expect(list(ctx(), { nextLink })).resolves.toEqual({ value: [] });
		expect(calls.map(({ method, url }) => [method, url])).toEqual([
			['GET', 'https://graph.microsoft.com/v1.0/security/incidents'],
			['GET', nextLink],
		]);
	});

	it('keeps the documented Graph error reason and status', async () => {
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
		await expect(
			endpointFor('incidents.list')(ctx(), {}),
		).rejects.toMatchObject({
			name: 'ApiError',
			status: 400,
			message: expect.stringContaining(
				'Uploaded fragment overlaps with existing data.',
			),
		});
		expect(calls[0]).toMatchObject({
			method: 'GET',
			url: 'https://graph.microsoft.com/v1.0/security/incidents',
		});
	});

	it('posts the documented incident comment with its type discriminator', async () => {
		// security-incident-post-comments
		const output = {
			value: [
				{
					comment: 'Demo for docs',
					createdByDisplayName: 'secAdmin@contoso.com',
					createdDateTime: '2022-10-13T07:08:50.5821324Z',
				},
			],
		};
		reply(200, output);
		await expect(
			endpointFor('incidents.addComment')(ctx(), {
				incidentId: '3962396',
				'@odata.type': 'microsoft.graph.security.alertComment',
				comment: 'Demo for docs',
			}),
		).resolves.toEqual(output);
		expect(calls[0]).toMatchObject({
			method: 'POST',
			url: 'https://graph.microsoft.com/v1.0/security/incidents/3962396/comments',
		});
		expect(JSON.parse(String(calls[0]?.body))).toEqual({
			'@odata.type': 'microsoft.graph.security.alertComment',
			comment: 'Demo for docs',
		});
	});

	it('does not expose a delete for the documented alert and incident resources', () => {
		expect(
			microsoftdefenderOperations.some((op) => String(op.method) === 'DELETE'),
		).toBe(false);
	});

	it('sends a delegated bearer token when reading alerts', async () => {
		reply(200, { value: [] });
		await expect(endpointFor('alerts.list')(ctx(), {})).resolves.toEqual({
			value: [],
		});
		expect(calls[0]).toMatchObject({
			method: 'GET',
			url: 'https://graph.microsoft.com/v1.0/security/alerts_v2',
			headers: { authorization: 'Bearer microsoft-test-token' },
		});
	});
});

describe('Defender hunting and Secure Score contracts', () => {
	it('does not retry an advanced hunting quota error', async () => {
		reply(429, {
			error: {
				code: 'TooManyRequests',
				message: 'Daily running-time quota reached.',
			},
		});
		await expect(
			endpointFor('hunting.run')(ctx(), {
				query: 'DeviceEvents | summarize count() by ActionType',
			}),
		).rejects.toMatchObject({ status: 429 });
		expect(calls).toHaveLength(1);
	});

	it('accepts a documented bodyless Secure Score update', async () => {
		reply(204, undefined);
		await expect(
			endpointFor('secureScoreControlProfiles.update')(ctx(), {
				secureScoreControlProfileId: 'MFARegistrationV2',
				vendorInformation: {
					vendor: 'Microsoft',
					provider: 'SecureScore',
					providerVersion: null,
					subProvider: null,
				},
			}),
		).resolves.toEqual({ success: true });
		expect(calls[0]).toMatchObject({
			method: 'PATCH',
			url: 'https://graph.microsoft.com/v1.0/security/secureScoreControlProfiles/MFARegistrationV2',
		});
	});
});

describe('Defender typed hunting results and Graph diagnostics', () => {
	it('validates hunting results while preserving dynamic columns', () => {
		const schema = getMicrosoftDefenderOutputSchema('hunting.run');
		const output: MicrosoftDefenderOperationOutputs['hunting.run'] = {
			results: [{ Result: 42 }],
		};
		expect(schema.parse(output)).toEqual(output);
		expect(output.results?.[0]?.Result).toBe(42);
		expect(schema.safeParse({ results: 'not an array' }).success).toBe(false);
		expect(schema.parse({ results: [] })).toEqual({ results: [] });
		for (const query of [undefined, null, '']) {
			expect(
				getMicrosoftDefenderInputSchema('hunting.run').safeParse({ query })
					.success,
			).toBe(false);
		}
	});

	it('redacts addresses exposed by Graph in errors from an incident comment', async () => {
		reply(400, {
			error: {
				code: 'BadRequest',
				message: 'Invalid recipient ada@example.test for analyst@example.test',
			},
		});
		await expect(
			endpointFor('incidents.addComment')(ctx(), {
				incidentId: 'incident-1',
				'@odata.type': 'microsoft.graph.security.alertComment',
				comment: 'Please contact ada@example.test',
			}),
		).rejects.toMatchObject({
			status: 400,
			body: {
				error: {
					code: 'BadRequest',
					message: 'Invalid recipient [REDACTED] for [REDACTED]',
				},
			},
		});
	});
});

it('redacts provider email addresses that overlap with a request value', async () => {
	reply(400, {
		message: 'Cannot use Ada.Lovelace@contoso.example for Contoso',
	});
	await expect(
		endpointFor('incidents.addComment')(ctx(), {
			incidentId: 'incident-1',
			'@odata.type': 'microsoft.graph.security.alertComment',
			comment: 'Contoso',
		}),
	).rejects.toMatchObject({
		status: 400,
		body: { message: 'Cannot use [REDACTED] for [REDACTED]' },
		message: 'MicrosoftDefender 400: Cannot use [REDACTED] for [REDACTED]',
	});
});

it('removes a full echoed incident comment that contains an email address', async () => {
	const comment = 'Confidential case notes: contact ada@example.test';
	reply(400, { message: `Rejected ${comment}; notify analyst@example.test` });
	await expect(
		endpointFor('incidents.addComment')(ctx(), {
			incidentId: 'incident-1',
			'@odata.type': 'microsoft.graph.security.alertComment',
			comment,
		}),
	).rejects.toMatchObject({
		status: 400,
		body: { message: 'Rejected [REDACTED]; notify [REDACTED]' },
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
