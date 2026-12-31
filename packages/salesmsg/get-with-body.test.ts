import type { IncomingHttpHeaders, ServerResponse } from 'node:http';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { ApiError } from 'corsair/http';
import { salesmsgEndpointsNested } from './endpoints/catalog';
import { salesmsgOperations } from './endpoints/manifest';
import { sendGetWithBody } from './get-with-body';
import type { SalesmsgContext } from './index';

// Only the address is changed: calls to Salesmsg's host go to a server on this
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

const KEY = 'mock-salesmsg-key';

function ctx(key = KEY): SalesmsgContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key,
		options: {},
		keys: {},
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as SalesmsgContext;
}

const call = () =>
	salesmsgEndpointsNested.conversations.getFindByContacts(ctx(), {
		contacts: [11, 12],
		team_id: 3,
	});

it('marks no other GET or HEAD with a body', () => {
	const marked = salesmsgOperations.filter(
		(o) => /^(GET|HEAD)$/.test(o.method) && o.request !== 'none',
	);
	expect(marked.map((o) => o.id)).toEqual(['conversations.getFindByContacts']);
	// The client sends that one to its route as it stands.
	expect(marked[0]?.path).toBe('/conversations/find-by-contacts');
	expect(JSON.stringify(marked[0]?.input)).not.toContain('x-corsair-in');
});

describe('conversations.getFindByContacts', () => {
	it('sends the contacts in the body of a GET', async () => {
		reply({ id: 5, is_group: true });
		await expect(call()).resolves.toEqual({ id: 5, is_group: true });
		expect(received).toHaveLength(1);
		expect(received[0]).toMatchObject({
			host: 'api.salesmessage.com',
			method: 'GET',
			url: '/pub/v2.3/conversations/find-by-contacts',
			body: '{"contacts":[11,12],"team_id":3}',
		});
		expect(received[0]?.headers).toMatchObject({
			accept: 'application/json',
			authorization: `Bearer ${KEY}`,
			'content-type': 'application/json',
		});
	});

	it('reads the documented 204 as no conversation', async () => {
		answers.push((response) => response.writeHead(204).end());
		await expect(call()).resolves.toEqual({ success: true });
	});

	it('refuses an answer that is not JSON', async () => {
		answers.push((response) =>
			response
				.writeHead(200, { 'content-type': 'text/html' })
				.end('<html>proxy</html>'),
		);
		await expect(call()).rejects.toThrow(/not JSON/);
	});

	it('waits out a 429 and sends the same request again', async () => {
		reply({}, 429, { 'retry-after': '0' });
		reply({ id: 5 });
		await expect(call()).resolves.toEqual({ id: 5 });
		expect(received.map((r) => r.body)).toEqual([
			'{"contacts":[11,12],"team_id":3}',
			'{"contacts":[11,12],"team_id":3}',
		]);
	});

	it('gives the reason of a refused call, without the key', async () => {
		reply({ message: `The team does not exist (${KEY})` }, 422);
		const error = await call().catch((e) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status: 422 });
		expect(error.message).toContain('The team does not exist');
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
