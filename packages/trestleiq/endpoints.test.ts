import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import { TRESTLEIQ_API_BASE, trestleiqErrorMessage } from './client';
import { trestleiqEndpointsNested } from './endpoints/catalog';
import {
	trestleiqDefinitions,
	trestleiqOperations,
} from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { TrestleiqContext } from './index';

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

const KEY = 'mock-trestleiq-key';

function ctx(options: Record<string, string> = {}): TrestleiqContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as TrestleiqContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: TrestleiqContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = trestleiqEndpointsNested;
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
		current = trestleiqDefinitions[current.$ref];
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
	it.each(trestleiqOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			reply(
				200,
				id === 'phones.submitFeedback'
					? { status: 'success' }
					: output.type === 'array'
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
			const base = new URL(
				id === 'usage.getKeyDetails'
					? 'https://platform.trestleiq.com'
					: TRESTLEIQ_API_BASE,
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
			expect(calls[0]?.headers['x-api-key']).toBe(`${KEY}`);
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
	it('rejects bad input before sending anything', async () => {
		const operation = trestleiqOperations.find(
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
		const operation = trestleiqOperations.find(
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
		const operation = trestleiqOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Trestle 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('reads the common error body shapes', () => {
		expect(trestleiqErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'Trestle 404: gone',
		);
		expect(trestleiqErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'Trestle 400: nope',
		);
		expect(
			trestleiqErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('Trestle 400: nested');
		expect(
			trestleiqErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('Trestle 422: name: field required');
		expect(trestleiqErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Trestle 502: Bad Gateway',
		);
	});
});

it('reads free account usage from the separate platform host and keeps query counts', async () => {
	const payload = {
		status: 'active',
		quota: 25,
		qps: 2,
		usage: [{ product_name: 'Phone Validation API', query_count: 10 }],
		warnings: [],
	};
	reply(200, payload);
	await expect(
		trestleiqEndpointsNested.usage.getKeyDetails(
			{ ...ctx(), key: '25' },
			{
				date_from: '2026-11-01',
				date_to: '2026-11-30',
			},
		),
	).resolves.toEqual(payload);
	expect(calls[0]).toMatchObject({
		url: 'https://platform.trestleiq.com/1.0/get_key_details?date_from=2026-11-01&date_to=2026-11-30',
		method: 'GET',
		headers: { 'x-api-key': '25' },
	});
});

it('uses literal dotted names and boolean wire values for sandbox signals', async () => {
	reply(200, { identity_score: 50, warnings: [] });
	await trestleiqEndpointsNested.identity.getSignals(ctx(), {
		transaction_id: 'test-transaction',
		transaction_time: '2026-06-23 10:00',
		'primary.name': 'Ada Example',
		'primary.phone': '+12025550120',
		is_sandbox: true,
	});
	const url = new URL(calls[0]?.url ?? '');
	expect(url.pathname).toBe('/1.0/decision_signals');
	expect([...url.searchParams]).toEqual(
		expect.arrayContaining([
			['primary.name', 'Ada Example'],
			['primary.phone', '+12025550120'],
			['is_sandbox', 'true'],
		]),
	);
});

it('retains the provider response ID for reporting an actual call outcome', async () => {
	const responseId = 'T_b5d031b8-e8a3-4eef-8fa8-d87d3b7e386f';
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(JSON.stringify({ is_valid: true, activity_score: 75 }), {
			headers: {
				'Content-Type': 'application/json',
				'Response-ID': responseId,
			},
		}),
	);
	const validated = await trestleiqEndpointsNested.phones.validate(ctx(), {
		phone: '+12025550120',
	});
	expect(validated.response_id).toBe(responseId);
	expect(fetch.mock.calls[0]?.[1]?.redirect).toBe('manual');
	reply(200, {
		status: 'failed',
		name: 'Invalid Input',
		message: 'Invalid phone status in request body',
	});
	await expect(
		trestleiqEndpointsNested.phones.submitFeedback(ctx(), {
			phone: '+12025550120',
			response_id: responseId,
			phone_status: 'Connected',
		}),
	).rejects.toMatchObject({
		status: 200,
		message: expect.stringContaining('Invalid phone status in request body'),
	});
});

it('requires positive confirmation and accepts mixed-case phone feedback', async () => {
	reply(200, { status: 'success' });
	const input = { phone: '+12025550120', phone_status: 'dIsConNecTEd' };
	await expect(
		trestleiqEndpointsNested.phones.submitFeedback(ctx(), input),
	).resolves.toMatchObject({ status: 'success' });
	expect(calls[0]?.body).toBe(JSON.stringify(input));

	reply(200, {});
	await expect(
		trestleiqEndpointsNested.phones.submitFeedback(ctx(), input),
	).rejects.toThrow('Trestle did not acknowledge phone feedback');
});

it('keeps the Decision Signals response ID and accepts a primary business name', async () => {
	const responseId = 'T_b5d031b8-e8a3-4eef-8fa8-d87d3b7e386f';
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(JSON.stringify({ identity_score: 50 }), {
			headers: { 'Response-ID': responseId },
		}),
	);
	const result = await trestleiqEndpointsNested.identity.getSignals(ctx(), {
		transaction_id: 'test-transaction',
		transaction_time: '2026-06-23 10:00',
		'primary.business_name': 'Example Business',
		is_sandbox: true,
	});
	expect(result.response_id).toBe(responseId);
});

it('requires a primary name before sending a Decision Signals request', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(
		endpointFor('identity.getSignals')(ctx(), {
			transaction_id: 'test-transaction',
			transaction_time: '2026-06-23 10:00',
		}),
	).rejects.toThrow('primary.name, primary.business_name');
	expect(fetch).not.toHaveBeenCalled();
});

it('preserves Trestle’s warning when the street is missing', async () => {
	const result = { is_valid: false, warnings: ['Missing Input'] };
	reply(200, result);
	await expect(
		trestleiqEndpointsNested.addresses.validate(ctx(), {
			postal_code: '98004',
		}),
	).resolves.toMatchObject(result);
	expect(new URL(calls[0]?.url ?? '').searchParams.has('street_line_1')).toBe(
		false,
	);
});

it.each(['contacts.verify', 'phones.identifyCaller', 'phones.validate'])(
	'%s forwards an oversized source_id and preserves Trestle’s warning',
	async (id) => {
		const source_id = 'x'.repeat(256);
		const result = {
			warnings: ['Could not store source_id. 255 character limit exceeded'],
		};
		reply(200, result);
		await expect(
			endpointFor(id)(ctx(), {
				...docs.apiExamples[id]?.args,
				source_id,
			}),
		).resolves.toMatchObject(result);
		expect(new URL(calls[0]?.url ?? '').searchParams.get('source_id')).toBe(
			source_id,
		);
	},
);

it('returns the monthly quota error on the first refusal', async () => {
	reply(429, {
		errorCode: 'QUOTA_EXCEEDED',
		message: 'Billing period quota exhausted.',
	});
	await expect(
		trestleiqEndpointsNested.phones.validate(ctx(), { phone: '+12025550120' }),
	).rejects.toMatchObject({
		status: 429,
		message: expect.stringContaining('Billing period quota exhausted.'),
	});
	expect(calls).toHaveLength(1);
});

it.each(['25', '?!-'])(
	'redacts credential %s while preserving the vendor reason',
	async (key) => {
		reply(403, {
			errorCode: 'AUTHENTICATION_FAILED',
			message: `Key ${key} expired.`,
		});
		await expect(
			trestleiqEndpointsNested.usage.getKeyDetails({ ...ctx(), key }, {}),
		).rejects.toMatchObject({
			status: 403,
			message: expect.stringContaining('Key [REDACTED] expired.'),
		});
	},
);

it('rejects a bodyless usage response and preserves the diagnostic for blank input', async () => {
	reply(200, undefined);
	await expect(
		trestleiqEndpointsNested.usage.getKeyDetails(ctx(), {}),
	).rejects.toThrow(/empty or unreadable JSON response/i);
	reply(400, { message: 'Choose an active phone.' });
	await expect(
		trestleiqEndpointsNested.contacts.verify(ctx(), {
			name: 'Ada Example',
			phone: '+12025550120',
			source_id: '',
		}),
	).rejects.toMatchObject({
		status: 400,
		message: expect.stringContaining('Choose an active phone.'),
	});
});
