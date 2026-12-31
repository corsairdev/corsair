import type { IncomingHttpHeaders, ServerResponse } from 'node:http';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { ApiError } from 'corsair/http';
import { bamboohrEndpointsNested } from './endpoints/catalog';
import { bamboohrOperations } from './endpoints/manifest';
import { sendGetWithBody } from './get-with-body';
import type { BambooHRContext } from './index';

// Only the address is changed: calls to BambooHR's host go to a server on this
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

const KEY = 'mock-bamboohr-key';

function ctx(key = KEY): BambooHRContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key,
		options: { companyDomain: 'acme' },
		keys: {},
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as BambooHRContext;
}

const call = () =>
	bamboohrEndpointsNested.benefits.listEmployeePlans(ctx(), {
		filters: { employeeId: 7 },
	});

it('marks no other GET or HEAD with a body', () => {
	expect(
		bamboohrOperations
			.filter((o) => /^(GET|HEAD)$/.test(o.method) && o.request !== 'none')
			.map((o) => o.id),
	).toEqual(['benefits.listEmployeePlans']);
});

describe('benefits.listEmployeePlans', () => {
	it('sends its filters in the body of a GET', async () => {
		const answer = {
			employeeBenefits: [
				{ employeeId: 7, payFrequency: null, employeeBenefit: [] },
			],
		};
		reply(answer);
		await expect(call()).resolves.toEqual(answer);
		expect(received).toHaveLength(1);
		expect(received[0]).toMatchObject({
			host: 'acme.bamboohr.com',
			method: 'GET',
			url: '/api/v1/benefit/employee_benefit',
			body: '{"filters":{"employeeId":7}}',
		});
		expect(received[0]?.headers).toMatchObject({
			accept: 'application/json',
			authorization: `Basic ${Buffer.from(`${KEY}:x`).toString('base64')}`,
			'content-type': 'application/json',
		});
	});

	it('waits out a 429 and sends the same request again', async () => {
		reply({}, 429, { 'retry-after': '0' });
		reply({ employeeBenefits: [] });
		await expect(call()).resolves.toEqual({ employeeBenefits: [] });
		expect(received.map((r) => r.body)).toEqual([
			'{"filters":{"employeeId":7}}',
			'{"filters":{"employeeId":7}}',
		]);
	});

	it('gives the status of a refused call, without the key or the filters', async () => {
		reply({ error: { message: `bad ${KEY}` } }, 400);
		const error = await call().catch((e) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status: 400 });
		expect(JSON.stringify([error, error.message])).not.toContain(KEY);
		expect(JSON.stringify(error.request)).not.toContain('employeeId');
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
