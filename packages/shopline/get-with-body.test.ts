import type { IncomingHttpHeaders, ServerResponse } from 'node:http';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { ApiError } from 'corsair/http';
import { shoplineEndpointsNested } from './endpoints/catalog';
import { shoplineOperations } from './endpoints/manifest';
import { sendGetWithBody } from './get-with-body';
import type { ShoplineContext } from './index';

// Only the address is changed: calls to SHOPLINE's host go to a server on this
// machine, through Node's real fetch and http client. A fake fetch takes any
// request, so it can't show one that Node refuses to send.

type Received = {
	host: string;
	method: string;
	url: string;
	headers: IncomingHttpHeaders;
	body: string;
};

let received: Received[] = [];
let answers: ((response: ServerResponse) => void)[] = [];
let mockOrigin = '';
let mockHost = '';

function mockToServer(input: string | URL): URL {
	const url = new URL(input);
	mockHost = url.host;
	return new URL(url.pathname + url.search, mockOrigin);
}

jest.mock('node:https', () => ({
	...jest.requireActual<typeof import('node:https')>('node:https'),
	request: (
		url: URL,
		options: import('node:http').RequestOptions,
		answer: (response: import('node:http').IncomingMessage) => void,
	) =>
		jest
			.requireActual<typeof import('node:http')>('node:http')
			.request(mockToServer(url), options, answer),
}));

const server = createServer((request, response) => {
	let body = '';
	request.on('data', (chunk: Buffer) => {
		body += chunk.toString();
	});
	request.on('end', () => {
		received.push({
			host: mockHost,
			method: request.method ?? '',
			url: request.url ?? '',
			headers: request.headers,
			body,
		});
		const answer = answers.shift();
		if (answer) answer(response);
		else response.writeHead(500).end();
	});
});

/** Queues one JSON answer. */
function reply(
	// `unknown` because each case answers its own JSON body.
	body: unknown,
	status = 200,
	headers: Record<string, string> = {},
) {
	answers.push((response) => {
		response.writeHead(status, {
			'content-type': 'application/json',
			...headers,
		});
		response.end(JSON.stringify(body));
	});
}

const realFetch = globalThis.fetch;

beforeAll(async () => {
	await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
	mockOrigin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});

beforeEach(() => {
	received = [];
	answers = [];
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation((input, init) =>
			realFetch(mockToServer(input as string | URL), init),
		);
});

afterEach(() => {
	jest.restoreAllMocks();
});

afterAll(async () => {
	await new Promise((resolve) => server.close(resolve));
});

const KEY = 'mock-shopline-token';

function ctx(key = KEY): ShoplineContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key,
		options: { shopHandle: 'acme' },
		keys: {},
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as ShoplineContext;
}

const call = (key = KEY) =>
	shoplineEndpointsNested.store.getActiveStorePlans(ctx(key), {
		include_trial: true,
	});

it('marks no other GET or HEAD with a body', () => {
	expect(
		shoplineOperations
			.filter((o) => /^(GET|HEAD)$/.test(o.method) && o.request !== 'none')
			.map((o) => o.id),
	).toEqual(['store.getActiveStorePlans']);
});

describe('store.getActiveStorePlans', () => {
	it('sends include_trial in the body of a GET', async () => {
		reply({ data: [{ sub_id: 'SUB1', billing_cycle: '1year' }] });
		await expect(call()).resolves.toEqual({
			data: [{ sub_id: 'SUB1', billing_cycle: '1year' }],
		});
		expect(received).toHaveLength(1);
		expect(received[0]).toMatchObject({
			host: 'acme.myshopline.com',
			method: 'GET',
			url: '/admin/openapi/v20261201/store/subscription',
			body: '{"include_trial":true}',
		});
		expect(received[0]?.headers).toMatchObject({
			accept: 'application/json',
			authorization: `Bearer ${KEY}`,
			'content-type': 'application/json; charset=utf-8',
		});
	});

	it('sends an empty object without include_trial', async () => {
		reply({ data: [] });
		await shoplineEndpointsNested.store.getActiveStorePlans(ctx(), {});
		expect(received[0]?.body).toBe('{}');
	});

	it('waits out a 429 and sends the same request again', async () => {
		reply({}, 429, { 'retry-after': '0' });
		reply({ data: [] });
		await expect(call()).resolves.toEqual({ data: [] });
		expect(received.map((r) => r.body)).toEqual([
			'{"include_trial":true}',
			'{"include_trial":true}',
		]);
	});

	it('gives the status of a refused call, without the token', async () => {
		reply({ errors: `no access for ${KEY}` }, 403);
		const error = await call().catch((e) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status: 403 });
		expect(JSON.stringify([error, error.message])).not.toContain(KEY);
	});
});

describe('a request that could not be sent', () => {
	const plain = (key: string) =>
		shoplineEndpointsNested.store.getAllStoreStaffMembers(ctx(key), {
			limit: '1',
		});

	it.each([
		['a GET', plain],
		['a GET with a body', call],
	])('says so for %s, and never shows the token', async (_, send) => {
		for (const key of ['mock\ntoken', 'mock\u2019token']) {
			const error = await send(key).catch((e) => e);
			expect(error.message).toMatch(/^Shopline request was not sent: ./);
			expect(error.message).not.toContain(key);
		}
		expect(received).toHaveLength(0);
	});

	it('still names the network when the connection drops', async () => {
		answers.push((response) => response.destroy());
		await expect(plain(KEY)).rejects.toThrow('could not reach the API');
	});
});

describe('a request that gets no answer', () => {
	it('fails with a network error when the connection drops', async () => {
		answers.push((response) => response.destroy());
		await expect(call()).rejects.toThrow('could not reach the API');
		expect(received).toHaveLength(1);
	});

	it('ends at its timeout as fetch does', async () => {
		answers.push(() => undefined);
		await expect(
			sendGetWithBody(`${mockOrigin}/slow`, {
				headers: {},
				body: '{}',
				timeoutMs: 50,
			}),
		).rejects.toMatchObject({ name: 'TimeoutError' });
		server.closeAllConnections();
	});
});
