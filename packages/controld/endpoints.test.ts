import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import { CONTROLD_API_BASE, controldErrorMessage } from './client';
import { controldEndpointsNested } from './endpoints/catalog';
import { controldDefinitions, controldOperations } from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { ControlDContext } from './index';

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

const KEY = 'mock-controld-key';

function ctx(
	options: Record<string, string> = {},
	storedOrg?: string,
	tenantId = 'default',
): ControlDContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		tenantId,
		options,
		keys: {
			get_api_key: () => Promise.resolve(KEY),
			get_organization_id: () => Promise.resolve(storedOrg),
		},
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as ControlDContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: ControlDContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = controldEndpointsNested;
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
		current = controldDefinitions[current.$ref];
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
	it.each(controldOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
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
			const base = new URL(CONTROLD_API_BASE);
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
		for (const o of controldOperations) {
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
		const operation = controldOperations.find(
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
		const operation = controldOperations.find(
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
		const operation = controldOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('ControlD 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('reads the common error body shapes', () => {
		expect(controldErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'ControlD 404: gone',
		);
		expect(controldErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'ControlD 400: nope',
		);
		expect(
			controldErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('ControlD 400: nested');
		expect(
			controldErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('ControlD 422: name: field required');
		expect(controldErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'ControlD 502: Bad Gateway',
		);
	});
});

describe('Control D API contract', () => {
	it('sends the configured organization only on scoped routes', async () => {
		reply(200, { success: true, body: { profiles: [] } });
		await endpointFor('profiles.list')(
			ctx({ organizationId: 'fallback_org' }, 'stored_org'),
			{},
		);
		expect(calls[0]?.headers['x-force-org-id']).toBe('stored_org');

		reply(200, { success: true, body: { devices: [] } });
		await endpointFor('endpoints.list')(
			ctx({ organizationId: 'fallback_org' }),
			{},
		);
		expect(calls[1]?.headers['x-force-org-id']).toBe('fallback_org');

		reply(200, { success: true, body: { profiles: [] } });
		await endpointFor('profiles.list')(
			ctx({ organizationId: 'fallback_org' }, undefined, 'other'),
			{},
		);
		expect(calls[2]?.headers['x-force-org-id']).toBeUndefined();

		reply(200, { success: true, body: {} });
		await endpointFor('account.get')(
			ctx({ organizationId: 'fallback_org' }),
			{},
		);
		expect(calls[3]?.headers['x-force-org-id']).toBeUndefined();
	});

	it('writes form fields using the documented media type', async () => {
		reply(200, { success: true });
		await endpointFor('profiles.create')(ctx(), { name: 'My test + profile' });
		const sent = calls[0];
		expect(sent?.headers['content-type']).toBe(
			'application/x-www-form-urlencoded',
		);
		expect(new URLSearchParams(String(sent?.body)).get('name')).toBe(
			'My test + profile',
		);
	});

	it('repeats hostname fields and fixes the action to enabled blocking', async () => {
		reply(200, { success: true });
		await endpointFor('rules.createBlock')(ctx(), {
			profile_id: 'test-profile',
			hostnames: ['one.example', '*.two.example'],
		});
		const form = new URLSearchParams(String(calls[0]?.body));
		expect(form.getAll('hostnames[]')).toEqual([
			'one.example',
			'*.two.example',
		]);
		expect(form.get('do')).toBe('0');
		expect(form.get('status')).toBe('1');
	});

	it('recognizes a soft failure as an API error', async () => {
		reply(200, { success: false, message: 'Profile is locked' });
		await expect(
			endpointFor('profiles.rename')(ctx(), {
				profile_id: 'test-profile',
				name: 'Test',
			}),
		).rejects.toMatchObject({
			name: 'ApiError',
			status: 400,
			message: 'ControlD 400: Profile is locked',
		});
		expect(calls).toHaveLength(1);
	});

	it('acknowledges an empty read and masks an unexpected accepted write body', async () => {
		reply(204, undefined);
		await expect(endpointFor('profiles.list')(ctx(), {})).resolves.toEqual({
			ok: true,
			status: 204,
		});
		reply(202, [
			{
				provisioningUrl: 'https://example.test/mock-provisioning',
				token: KEY,
				accepted: true,
			},
		]);
		await expect(
			endpointFor('profiles.create')(ctx(), { name: 'Isolated profile' }),
		).resolves.toEqual({
			ok: true,
			status: 202,
			responseVerified: false,
			response: [{ accepted: true }],
		});
	});

	it.each(['', ' ', '-'])(
		'keeps the provider error reason intact for sent description %j',
		async (desc) => {
			reply(400, {
				message: 'Endpoint could not be updated, try the dashboard.',
			});
			await expect(
				endpointFor('endpoints.update')(ctx(), {
					device_id: 'test-device',
					desc,
				}),
			).rejects.toThrow(
				'ControlD 400: Endpoint could not be updated, try the dashboard.',
			);
		},
	);
});

it('lists root rules without a folder segment and accepts numeric folder IDs', async () => {
	for (const folder_id of [undefined, 0, '0', 5, '5']) {
		reply(200, { success: true, body: { rules: [] } });
		await endpointFor('rules.list')(ctx(), {
			profile_id: 'test-profile',
			folder_id,
		});
	}
	const root = CONTROLD_API_BASE + '/profiles/test-profile/rules';
	expect(calls.map((call) => call.url)).toEqual([
		root,
		root,
		root,
		root + '/5',
		root + '/5',
	]);
});

it('masks an unexpected provider credential and a short quoted profile name', async () => {
	reply(400, {
		error: {
			message: 'Profile XY is invalid',
			token: 'mock-provider-credential',
		},
	});
	const result = await endpointFor('profiles.create')(ctx(), {
		name: 'XY',
	}).catch((cause: unknown) => cause);
	expect(result).toBeInstanceOf(ApiError);
	expect(String(result)).not.toContain('XY');
	expect(JSON.stringify(result)).not.toContain('mock-provider-credential');
});
