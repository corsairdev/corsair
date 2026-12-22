import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import { ADAFRUITIO_API_BASE, adafruitioErrorMessage } from './client';
import { adafruitioEndpointsNested } from './endpoints/catalog';
import {
	adafruitioDefinitions,
	adafruitioOperations,
} from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { AdafruitIOContext } from './index';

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

const KEY = 'mock-adafruitio-key';

function ctx(
	options: Record<string, string> = { username: 'sensor_lab' },
	stored?: string,
	tenantId = 'default',
): AdafruitIOContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		tenantId,
		options,
		keys: {
			get_api_key: () => Promise.resolve(KEY),
			get_username: () => Promise.resolve(stored),
		},
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as AdafruitIOContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: AdafruitIOContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = adafruitioEndpointsNested;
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
		current = adafruitioDefinitions[current.$ref];
	}
	return current ?? {};
}

beforeEach(() => {
	calls = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

test.each(['first', 'last', 'next', 'previous'])(
	'rejects the reserved %s route as a datum ID before sending a request',
	async (id) => {
		const fetcher = jest.spyOn(globalThis, 'fetch');
		await expect(
			adafruitioEndpointsNested.data.get(ctx(), { feed_key: 'weather', id }),
		).rejects.toThrow(/reserved feed route/);
		expect(fetcher).not.toHaveBeenCalled();
	},
);

describe('every operation', () => {
	it.each(adafruitioOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			if (operation.response === 'empty') {
				reply(204, undefined);
			} else {
				reply(
					200,
					id === 'data.list' ||
						id === 'groups.listFeedData' ||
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
			const base = new URL(ADAFRUITIO_API_BASE);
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
				decodeURIComponent(
					`${base.pathname}${route === '/user' ? '' : '/sensor_lab'}${route}`,
				),
			);
			expect(calls[0]?.method).toBe(operation.method);
			expect(calls[0]?.headers['x-aio-key']).toBe(`${KEY}`);
			if (id === 'groups.addFeed' || id === 'groups.removeFeed') {
				expect((calls[0]?.body as FormData).get('feed_key')).toBe(
					args.feed_key,
				);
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
		for (const o of adafruitioOperations) {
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
		const operation = adafruitioOperations.find(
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
		const operation = adafruitioOperations.find(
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
		const operation = adafruitioOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('AdafruitIO 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('reads the common error body shapes', () => {
		expect(adafruitioErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'AdafruitIO 404: gone',
		);
		expect(adafruitioErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'AdafruitIO 400: nope',
		);
		expect(
			adafruitioErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('AdafruitIO 400: nested');
		expect(
			adafruitioErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('AdafruitIO 422: name: field required');
		expect(adafruitioErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'AdafruitIO 502: Bad Gateway',
		);
	});
});
describe('Adafruit IO contract', () => {
	it('prefers the stored username over the default option', async () => {
		reply(200, []);
		await endpointFor('feeds.list')(
			ctx({ username: 'option_lab' }, 'stored_lab'),
			{},
		);
		expect(calls[0]?.url).toBe(ADAFRUITIO_API_BASE + '/stored_lab/feeds');
	});

	it('does not borrow the default username for another tenant', async () => {
		reply(200, []);
		await expect(
			endpointFor('feeds.list')(
				ctx({ username: 'option_lab' }, undefined, 'other'),
				{},
			),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
	});

	it('does not follow redirects carrying a custom API key', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response(null, {
				status: 302,
				headers: { Location: 'https://example.com/' },
			}),
		);
		await expect(endpointFor('feeds.list')(ctx(), {})).rejects.toMatchObject({
			status: 302,
		});
		expect(fetch).toHaveBeenCalledTimes(1);
		expect(fetch.mock.calls[0]?.[1]?.redirect).toBe('error');
	});

	it('uses the documented next time from the same feed and sends the next query', async () => {
		const prior = '2026-12-01T00:00:00.000Z';
		const next = '2019-05-03T17:35:13.000Z';
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response(JSON.stringify([{ value: '23.5', lat: null }]), {
				headers: {
					Link: '<https://io.adafruit.com/api/v2/sensor_lab/feeds/temperature/data?end_time=2019-05-03+17%3A35%3A13+UTC&limit=1>;rel="next"',
				},
			}),
		);
		await expect(
			endpointFor('data.list')(ctx(), {
				feed_key: 'temperature',
				limit: 1,
				end_time: prior,
			}),
		).resolves.toEqual({
			records: [{ value: '23.5', lat: null }],
			nextEndTime: next,
		});
		reply(200, []);
		await endpointFor('data.list')(ctx(), {
			feed_key: 'temperature',
			limit: 1,
			end_time: next,
		});
		expect(new URL(calls[0]?.url ?? '').searchParams.get('end_time')).toBe(
			next,
		);
	});

	it('acknowledges an empty read and a completed write with an unexpected shape', async () => {
		reply(204, undefined);
		await expect(endpointFor('account.get')(ctx(), {})).resolves.toEqual({
			ok: true,
			status: 204,
		});
		reply(202, [{ token: 'mock-secret', accepted: true }]);
		await expect(
			endpointFor('data.create')(ctx(), {
				feed_key: 'temperature',
				value: '21.5',
			}),
		).resolves.toEqual({
			ok: true,
			status: 202,
			response: [{ accepted: true }],
		});
		expect(calls).toHaveLength(2);
	});

	it('accepts the documented plain text delete acknowledgement', async () => {
		reply(200, 'Deleted feed successfully', 'text/plain');
		await expect(
			endpointFor('feeds.delete')(ctx(), { feed_key: 'temperature' }),
		).resolves.toEqual({ success: true });
	});

	it.each(['', ' ', '-'])(
		'keeps an error reason when the sent reading and description are %j',
		async (value) => {
			reply(422, { error: 'Feed value is invalid' });
			await expect(
				endpointFor('data.create')(ctx(), { feed_key: 'temperature', value }),
			).rejects.toThrow('AdafruitIO 422: Feed value is invalid');
			reply(400, { error: 'Invalid input, try again.' });
			await expect(
				endpointFor('feeds.update')(ctx(), {
					feed_key: 'temperature',
					feed: { description: value },
				}),
			).rejects.toThrow('AdafruitIO 400: Invalid input, try again.');
		},
	);
});

it('uses the second URL in the documented Adafruit IO Link header', async () => {
	const current = '2019-05-03T17:35:13.000Z';
	const route = ADAFRUITIO_API_BASE + '/sensor_lab/feeds/temperature/data';
	const send = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response('[]', {
			headers: {
				Link: `<${route}?end_time=2019-05-03+17%3A35%3A13+UTC>;rel="next", <${route}?before=mock-boundary&end_time=2019-05-03+17%3A35%3A13+UTC>`,
			},
		}),
	);
	await expect(
		endpointFor('data.list')(ctx(), {
			feed_key: 'temperature',
			end_time: current,
		}),
	).resolves.toEqual({
		records: [],
		nextEndTime: current,
		nextBefore: 'mock-boundary',
	});
	reply(200, []);
	await endpointFor('data.list')(ctx(), {
		feed_key: 'temperature',
		end_time: current,
		before: 'mock-boundary',
	});
	expect(
		new URL(String(send.mock.calls[1]?.[0])).searchParams.get('before'),
	).toBe('mock-boundary');
});

it('accepts documented coordinates and epoch and scrubs a quoted coordinate pair', async () => {
	reply(422, { error: 'Invalid coordinate: 22.59, 40.2' });
	const result = await endpointFor('data.create')(ctx(), {
		feed_key: 'temperature',
		value: 23,
		epoch: 1700000000,
		lat: '22.59',
		lon: 40.2,
	}).catch((cause: unknown) => cause);
	expect(result).toBeInstanceOf(ApiError);
	expect(String(result)).not.toMatch(/22\.59|40\.2/);
	expect(JSON.parse(String(calls[0]?.body))).toMatchObject({
		epoch: 1700000000,
		lat: '22.59',
		lon: 40.2,
	});
});
