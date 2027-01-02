import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import {
	openfoodfacts,
	openfoodfactsEndpointMeta,
	openfoodfactsEndpointSchemas,
} from './index';

type Operation = keyof typeof openfoodfactsEndpointSchemas;
type Wire = {
	args: object;
	url: string;
	/** Replies to what the plugin asks before that address. */
	first?: object[];
	accept?: string;
	/** Sent as JSON. Such a call is a POST that only reads. */
	body?: object;
	headers?: Record<string, string>;
	reply: unknown;
	/** Only where the plugin adds to the reply. */
	result?: unknown;
};
// Real replies of the public API, with long lists cut short. `unknown` because each one has its operation's own shape.
const wire: Record<Operation, Wire> = require('./wire.json');
const docs: {
	apiExamples: Record<string, { args: object }>;
} = require('./plugin-docs.yaml');
const operations = Object.keys(wire) as Operation[];

const plugin = openfoodfacts({
	key: 'fixture@corsair.dev',
	permissions: { mode: 'open' },
});
const { api } = createCorsair({ plugins: [plugin] }).openfoodfacts;

// The operation is picked by name at run time, so its reply can have any shape. The tests compare it whole.
function call(id: Operation, args: object): Promise<unknown> {
	const [group = '', action = ''] = id.split('.');
	return Reflect.get(Reflect.get(api, group), action)(args);
}
// Replies differ by operation, and some are wrong on purpose, so no single type fits.
function reply(value: unknown, init?: ResponseInit) {
	const body = typeof value === 'string' ? value : JSON.stringify(value);
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response(body, init));
}
afterEach(() => jest.restoreAllMocks());

it('has a recorded reply and a documented example for every operation', () => {
	const ids = Object.keys(openfoodfactsEndpointSchemas).sort();
	expect(Object.keys(wire).sort()).toEqual(ids);
	expect(Object.keys(docs.apiExamples).sort()).toEqual(ids);
	expect(
		Object.values(openfoodfactsEndpointMeta).every(
			(m) => m.riskLevel === 'read',
		),
	).toBe(true);
});

describe.each(operations)('%s', (id) => {
	it('calls the documented address and returns the whole reply', async () => {
		const sent = reply(wire[id].reply, { headers: wire[id].headers });
		const { first = [] } = wire[id];
		for (const body of first) sent.mockResolvedValueOnce(Response.json(body));
		await expect(call(id, wire[id].args)).resolves.toEqual(
			wire[id].result ?? wire[id].reply,
		);
		expect(sent).toHaveBeenCalledTimes(first.length + 1);
		const [url, init] = sent.mock.calls[first.length] ?? [];
		expect(String(url)).toBe(wire[id].url);
		const { body } = wire[id];
		expect(init).toMatchObject({
			method: body ? 'POST' : 'GET',
			redirect: 'manual',
		});
		expect(init?.body && JSON.parse(String(init.body))).toEqual(body);
		const headers = new Headers(init?.headers);
		expect(headers.get('accept')).toBe(wire[id].accept ?? 'application/json');
		expect(headers.get('user-agent')).toBe(
			'Corsair-OpenFoodFacts/0.1.0 (fixture@corsair.dev)',
		);
	});
	it('takes its documented example and refuses unknown inputs', () => {
		const { input } = openfoodfactsEndpointSchemas[id];
		expect(input.safeParse(docs.apiExamples[id]?.args).success).toBe(true);
		expect(input.safeParse({ ...wire[id].args, nope: 1 }).success).toBe(false);
	});
	it('reads its inputs the same when an adapter has read them before', () => {
		const { input } = openfoodfactsEndpointSchemas[id];
		const once = input.parse(wire[id].args);
		expect(input.parse(once)).toEqual(once);
	});
	it('refuses a reply of the wrong shape', async () => {
		if (wire[id].accept === '*/*') return; // Any bytes are a file.
		reply(wire[id].accept ? '' : 'null');
		await expect(call(id, wire[id].args)).rejects.toThrow('unexpected reply');
	});
});

describe('failures', () => {
	const id: Operation = 'products.get';
	const { args } = wire[id];
	it.each([400, 401, 403, 404, 500])('explains a %s', async (status) => {
		const sent = reply('{}', { status });
		const error = await call(id, args).catch((e: Error) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status });
		expect(String(error)).toMatch(new RegExp(`answered ${status}\\. [A-Z].+`));
		// Corsair Cloud reads the reason here, and cuts it after 200 characters.
		const message = String(error).split(`answered ${status}. `)[1] ?? '';
		expect(error).toMatchObject({ body: { error: { message } } });
		expect(message.length).toBeLessThanOrEqual(200);
		expect(sent).toHaveBeenCalledTimes(1);
	});
	it('asks again when the server is too busy, which passes', async () => {
		jest.useFakeTimers();
		const sent = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response('<html>', { status: 503 }))
			.mockResolvedValueOnce(Response.json(wire[id].reply));
		const answer = call(id, args);
		await jest.advanceTimersByTimeAsync(1_000);
		await expect(answer).resolves.toEqual(wire[id].reply);
		expect(sent).toHaveBeenCalledTimes(2);

		sent.mockImplementation(
			async () => new Response('<html>', { status: 503 }),
		);
		const refused = call(id, args).catch((e: Error) => e);
		await jest.advanceTimersByTimeAsync(3_000);
		expect(String(await refused)).toContain('too busy, for everyone');
		expect(sent).toHaveBeenCalledTimes(5);
		jest.useRealTimers();
	});
	it('keeps the wait time of a 429 and retries only short waits', async () => {
		const error = (seconds: string) => {
			reply('', { status: 429, headers: { 'Retry-After': seconds } });
			const [group = '', action = ''] = id.split('.');
			const run = Reflect.get(
				Reflect.get(plugin.endpoints ?? {}, group),
				action,
			);
			return run({ key: 'fixture@corsair.dev' }, args).catch((e: Error) => e);
		};
		const { handler, match } = errorHandlers.RATE_LIMIT_ERROR;
		const short = await error('2');
		expect(match(short)).toBe(true);
		expect(await handler(short)).toMatchObject({
			maxRetries: 3,
			headersRetryAfterMs: 2000,
		});
		expect(await handler(await error('600'))).toEqual({ maxRetries: 0 });
	});
	it.each([
		['products.get', { barcode: '3017620422003' }, 'with one products.search'],
		// The index has no packaging, so the main server gets this one.
		['products.search', { packaging_tags: 'en:glass' }, '10 searches a minute'],
		['taxonomies.suggest', wire['taxonomies.suggest'].args, 'only some calls'],
	] as const)('says which limit of %s is used up', async (op, input, words) => {
		reply('', { status: 429, headers: { 'Retry-After': '600' } });
		const error = await call(op, input).catch((e: Error) => e);
		expect(error).toMatchObject({
			status: 429,
			body: { error: { message: expect.stringContaining(words) } },
		});
		expect(String(error).length).toBeLessThan(230);
	});
	it('says when the reply is not JSON or the service is out of reach', async () => {
		reply('<html>');
		await expect(call(id, args)).rejects.toThrow('not valid JSON');
		jest.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('secret'));
		await expect(call(id, args)).rejects.toThrow(
			'Could not reach Open Food Facts',
		);
	});
	it('stops reading a reply that is too large', async () => {
		const chunk = new Uint8Array(8 * 1024 * 1024).fill(32);
		let sent = 0;
		const stream = new ReadableStream({
			pull(controller) {
				if (++sent > 40) controller.close();
				else controller.enqueue(chunk);
			},
		});
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(stream));
		await expect(call(id, args)).rejects.toThrow('larger than 32 MB');
		expect(sent).toBeLessThan(40);
	});
});
