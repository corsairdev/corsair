import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import {
	AIARK_API_BASE,
	aiarkErrorMessage,
	withoutRequestData,
} from './client';
import { aiarkEndpointsNested } from './endpoints/catalog';
import { aiarkDefinitions, aiarkOperations } from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { AiarkContext } from './index';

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

const KEY = 'mock-aiark-key';

function ctx(options: Record<string, string> = {}): AiarkContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as AiarkContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: AiarkContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = aiarkEndpointsNested;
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
		current = aiarkDefinitions[current.$ref];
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
	it.each(aiarkOperations.map((o) => [o.id, o] as const))(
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
			const base = new URL(AIARK_API_BASE);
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
			expect(calls[0]?.headers['x-token']).toBe(`${KEY}`);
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
		for (const o of aiarkOperations) {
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
		const operation = aiarkOperations.find(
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
		const operation = aiarkOperations.find(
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
		const operation = aiarkOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('AI Ark 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('reads the common error body shapes', () => {
		expect(aiarkErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'AI Ark 404: gone',
		);
		expect(aiarkErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'AI Ark 400: nope',
		);
		expect(
			aiarkErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('AI Ark 400: nested');
		expect(
			aiarkErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('AI Ark 422: name: field required');
		expect(aiarkErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'AI Ark 502: Bad Gateway',
		);
	});
});

import { getAiarkOutputSchema } from './endpoints/openapi-schema';
import responseExamples from './response-fixtures.json';

const trackId = '592439b8-13c7-e31c-296e-b6e2f7339aeb';
const callback = 'https://example.com/hook';

it.each(responseExamples)(
	'parses the published $id example',
	({ id, body }) => {
		const parsed = getAiarkOutputSchema(id).safeParse(body);
		expect(parsed.success).toBe(true);
	},
);

it('sends company filters and returns typed records and pagination', async () => {
	const body = {
		lookalikeDomains: ['raisin.com', 'https://www.linkedin.com/company/n26'],
		account: { location: { any: { include: ['Germany'] } } },
		page: 0,
		size: 25,
	};
	reply(200, {
		content: [{ id: 'example-company', summary: { name: 'Example Company' } }],
		totalElements: 1,
		totalPages: 1,
		size: 25,
	});
	const result = await aiarkEndpointsNested.companies.search(ctx(), body);
	expect(result.content?.[0]?.summary?.name).toBe('Example Company');
	expect(result.totalElements).toBe(1);
	expect(result.totalPages).toBe(1);
	expect(calls[0]).toMatchObject({
		method: 'POST',
		url: 'https://api.ai-ark.com/api/developer-portal/v1/companies',
		headers: { 'x-token': KEY, 'content-type': 'application/json' },
	});
	expect(JSON.parse(String(calls[0]?.body))).toEqual(body);
});

it('returns typed people and job search records', async () => {
	reply(200, {
		content: [{ id: 'example-person', profile: { title: 'Engineer' } }],
		trackId,
	});
	const people = await aiarkEndpointsNested.people.search(ctx(), {
		page: 0,
		size: 1,
	});
	expect(people.content?.[0]?.profile?.title).toBe('Engineer');
	expect(people.trackId).toBe(trackId);

	reply(200, {
		content: [{ id: 'example-job', title: 'Engineer' }],
		totalPages: 2,
	});
	const jobs = await aiarkEndpointsNested.jobs.search(ctx(), {
		page: 0,
		size: 1,
	});
	expect(jobs.content?.[0]?.title).toBe('Engineer');
	expect(jobs.totalPages).toBe(2);
});

it('returns the typed person and phone lookup results', async () => {
	reply(200, { id: 'example-person', profile: { full_name: 'Ada Example' } });
	const person = await aiarkEndpointsNested.people.reverseLookup(ctx(), {
		search: 'ada@example.com',
	});
	expect(person.profile?.full_name).toBe('Ada Example');

	const data = [['+12025550120']];
	reply(200, { data });
	const phone = await endpointFor('phones.find')(
		ctx(),
		docs.apiExamples['phones.find']?.args ?? {},
	);
	expect(phone).toMatchObject({ data });
});

it('starts export and obtains results using the documented zero-based pages', async () => {
	reply(200, { trackId, state: 'PENDING', statistics: { total: 2, found: 0 } });
	await expect(
		aiarkEndpointsNested.exports.start(ctx(), {
			page: 0,
			size: 25,
			webhook: callback,
		}),
	).resolves.toMatchObject({ trackId, state: 'PENDING' });
	expect(calls[0]).toMatchObject({
		method: 'POST',
		url: 'https://api.ai-ark.com/api/developer-portal/v1/people/export',
		body: '{"page":0,"size":25,"webhook":"https://example.com/hook"}',
	});
	reply(200, { trackId, state: 'DONE', statistics: { total: 2, found: 1 } });
	await expect(
		aiarkEndpointsNested.exports.getStatus(ctx(), { trackId }),
	).resolves.toMatchObject({ state: 'DONE' });
	for (const page of [0, 1]) {
		reply(200, { content: [], number: page, totalPages: 2, trackId });
		await expect(
			aiarkEndpointsNested.exports.listResults(ctx(), {
				trackId,
				page,
				size: 1,
			}),
		).resolves.toMatchObject({ number: page, totalPages: 2 });
	}
	expect(calls.slice(1).map(({ url }) => url)).toEqual([
		`https://api.ai-ark.com/api/developer-portal/v1/people/export/${trackId}/statistics`,
		`https://api.ai-ark.com/api/developer-portal/v1/people/export/${trackId}/inquiries?page=0&size=1`,
		`https://api.ai-ark.com/api/developer-portal/v1/people/export/${trackId}/inquiries?page=1&size=1`,
	]);
});

it('preserves Clay null results and returns the charge as a positive number', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(
			JSON.stringify({ status: 200, error: null, data: { id: trackId } }),
			{
				status: 200,
				headers: { 'Content-Type': 'application/json', 'X-Credit': '-1.0' },
			},
		),
	);
	await expect(
		aiarkEndpointsNested.people.enrichForClay(ctx(), { id: trackId }),
	).resolves.toMatchObject({ status: 200, creditsCharged: 1 });
	reply(200, {
		status: 404,
		error: { message: 'Person not found' },
		data: null,
	});
	await expect(
		aiarkEndpointsNested.people.enrichForClay(ctx(), { id: trackId }),
	).resolves.toMatchObject({ data: null });
});

it('rejects redirects without reopening the request with the token', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 302,
			headers: { Location: 'https://example.com/hook' },
		}),
	);
	await expect(
		aiarkEndpointsNested.credits.getBalance(ctx(), {}),
	).rejects.toThrow(/unexpected redirect/);
	expect(fetch).toHaveBeenCalledTimes(1);
	expect(fetch.mock.calls[0]?.[1]?.redirect).toBe('manual');
});

it('preserves the rate-limit diagnostic and retry metadata for a long vendor wait', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(JSON.stringify({ message: 'API rate limit exceeded' }), {
			status: 429,
			headers: { 'Content-Type': 'application/json', 'Retry-After': '4668' },
		}),
	);
	await expect(
		aiarkEndpointsNested.credits.getBalance(ctx(), {}),
	).rejects.toMatchObject({
		status: 429,
		retryAfter: 4_668_000,
		message: 'AI Ark 429: API rate limit exceeded',
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('keeps numeric results and rejects empty reads', async () => {
	reply(200, { total: 25 });
	await expect(
		aiarkEndpointsNested.credits.getBalance({ ...ctx(), key: '25' }, {}),
	).resolves.toMatchObject({ total: 25 });
	reply(200, undefined);
	await expect(
		aiarkEndpointsNested.credits.getBalance(ctx(), {}),
	).rejects.toThrow(/empty or unreadable JSON response/);
});

it.each(['25', '?!-'])(
	'scrubs ordinary digit and punctuation credentials from errors',
	async (key) => {
		reply(400, { message: `Token ${key} was rejected.` });
		await expect(
			aiarkEndpointsNested.credits.getBalance({ ...ctx(), key }, {}),
		).rejects.toThrow('AI Ark 400: Token [REDACTED] was rejected.');
	},
);

it('preserves the diagnostic when sent fields and headers are empty', () => {
	const error = new ApiError(
		{
			method: 'POST',
			url: '/v1/people/export/single',
			body: { url: '' },
			headers: { 'X-TOKEN': '' },
		},
		{
			url: 'https://api.ai-ark.com/api/developer-portal/v1/people/export/single',
			ok: false,
			status: 400,
			statusText: '',
			body: { message: 'Specify a person.' },
		},
		'HTTP 400',
	);
	expect(withoutRequestData(error).message).toBe(
		'AI Ark 400: Specify a person.',
	);
});

it('masks coordinates echoed by a provider error', async () => {
	reply(400, { message: 'Cannot search around 53.5511, 9.9937.' });
	await expect(
		aiarkEndpointsNested.companies.search(ctx(), {
			page: 0,
			size: 10,
			account: { geoLocation: { position: { lat: 53.5511, lng: 9.9937 } } },
		}),
	).rejects.toMatchObject({
		status: 400,
		message: expect.stringContaining(
			'Cannot search around [REDACTED], [REDACTED].',
		),
	});
});
