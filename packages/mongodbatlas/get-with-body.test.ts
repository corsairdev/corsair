import type { IncomingHttpHeaders, ServerResponse } from 'node:http';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { ApiError } from 'corsair/http';
import { clearMongoDBAtlasAuthCache } from './client';
import { mongodbatlasEndpointsNested } from './endpoints/catalog';
import { mongodbatlasOperations } from './endpoints/manifest';
import { sendGetWithBody } from './get-with-body';
import type { MongoDBAtlasContext } from './index';

// Only the address is changed: calls to Atlas's host go to a server on this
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
			'content-type': 'application/vnd.atlas.2024-08-05+json',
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

const KEY = 'mock-atlas-token';

function ctx(key = KEY): MongoDBAtlasContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key,
		options: {},
		keys: {},
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as MongoDBAtlasContext;
}

const ID = '5f43e7f0a1b2c3d4e5f60718';
const PATH = `/api/atlas/v2/orgs/${ID}/invoices/${ID}/lineItems:search`;

const call = (key = KEY) =>
	mongodbatlasEndpointsNested.invoices.searchInvoiceLineItems(ctx(key), {
		orgId: ID,
		invoiceId: ID,
		pageNum: 2,
		filters: { groupIds: [ID] },
		sortOrder: 'ASCENDING',
	});

it('marks no other GET or HEAD with a body', () => {
	expect(
		mongodbatlasOperations
			.filter((o) => /^(GET|HEAD)$/.test(o.method) && o.request !== 'none')
			.map((o) => o.id),
	).toEqual(['invoices.searchInvoiceLineItems']);
});

describe('invoices.searchInvoiceLineItems', () => {
	it('sends the filters in the body of a GET and the page in the query', async () => {
		reply({ results: [], totalCount: 0 });
		await expect(call()).resolves.toEqual({ results: [], totalCount: 0 });
		expect(received).toHaveLength(1);
		expect(received[0]).toMatchObject({
			host: 'cloud.mongodb.com',
			method: 'GET',
			url: `${PATH}?pageNum=2&itemsPerPage=100`,
		});
		expect(JSON.parse(received[0]?.body ?? '')).toEqual({
			filters: { groupIds: [ID] },
			sortOrder: 'ASCENDING',
		});
		expect(received[0]?.headers).toMatchObject({
			accept: 'application/vnd.atlas.2024-08-05+json',
			authorization: `Bearer ${KEY}`,
			'content-type': 'application/vnd.atlas.2024-08-05+json',
		});
	});

	it('sends an empty object when there are no filters', async () => {
		reply({ results: [] });
		await mongodbatlasEndpointsNested.invoices.searchInvoiceLineItems(ctx(), {
			orgId: ID,
			invoiceId: ID,
		});
		expect(received[0]?.body).toBe('{}');
	});

	it('signs the call when the key is an API key', async () => {
		clearMongoDBAtlasAuthCache();
		reply({}, 401, {
			'www-authenticate': 'Digest realm="r", nonce="n", qop="auth"',
		});
		reply({ results: [] });
		await call('public:private');
		expect(received.map((r) => [r.method, r.url, r.body === ''])).toEqual([
			['GET', `${PATH}?pageNum=2&itemsPerPage=100`, true],
			['GET', `${PATH}?pageNum=2&itemsPerPage=100`, false],
		]);
		expect(received[1]?.headers.authorization).toContain(
			`uri="${PATH}?pageNum=2&itemsPerPage=100"`,
		);
	});

	it('waits out a 429 and sends the same request again', async () => {
		reply({}, 429, { 'retry-after': '0' });
		reply({ results: [] });
		await expect(call()).resolves.toEqual({ results: [] });
		expect(received).toHaveLength(2);
		expect(received[1]?.body).toBe(received[0]?.body);
	});

	it('gives the reason of a refused call, without the key', async () => {
		reply({ detail: `No invoice for ${KEY}`, errorCode: 'NOT_FOUND' }, 404);
		const error = await call().catch((e) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status: 404 });
		expect(error.message).toContain('No invoice for');
		expect(JSON.stringify([error, error.message])).not.toContain(KEY);
	});
});

describe('a request that gets no answer', () => {
	it('fails with a network error when the connection drops', async () => {
		answers.push((response) => response.destroy());
		await expect(call()).rejects.toThrow('fetch failed');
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
