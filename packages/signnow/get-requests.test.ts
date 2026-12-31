import type { IncomingHttpHeaders, ServerResponse } from 'node:http';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { signnowEndpointsNested } from './endpoints/catalog';
import { signnowOperations } from './endpoints/manifest';
import type { SignNowContext } from './index';

// Only the address is changed: calls to SignNow's host go to a server on this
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

const KEY = 'mock-signnow-key';

function ctx(key = KEY): SignNowContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key,
		options: {},
		keys: {},
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as SignNowContext;
}

it('marks no GET or HEAD with a body', () => {
	expect(
		signnowOperations
			.filter((o) => /^(GET|HEAD)$/.test(o.method) && o.request !== 'none')
			.map((o) => o.id),
	).toEqual([]);
});

it('lists document group templates with the page in the query', async () => {
	reply({ document_group_templates: [] });
	await expect(
		signnowEndpointsNested.users.documentgroupTemplates.get(ctx(), {
			limit: '10',
			offset: '20',
		}),
	).resolves.toEqual({ document_group_templates: [] });
	expect(received).toHaveLength(1);
	expect(received[0]).toMatchObject({
		host: 'api.signnow.com',
		method: 'GET',
		url: '/user/documentgroup/templates?limit=10&offset=20',
		body: '',
	});
	expect(received[0]?.headers.authorization).toBe(`Bearer ${KEY}`);
});

it('lists webhook callbacks with the filters and the order in the query', async () => {
	reply({ data: [] });
	const filters = '[{"code":{"type":"between","value":[199,299]}}]';
	await expect(
		signnowEndpointsNested.webhookSubscriptions.callbacks.listListOfCallbacks(
			ctx(),
			{ sortEndTime: 'desc', filters },
		),
	).resolves.toEqual({ data: [] });
	expect(received).toHaveLength(1);
	expect(received[0]).toMatchObject({
		host: 'api.signnow.com',
		method: 'GET',
		body: '',
	});
	const url = new URL(received[0]?.url ?? '', 'https://api.signnow.com');
	expect(url.pathname).toBe('/v2/event-subscriptions/callbacks');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		'sort[end_time]': 'desc',
		filters,
	});
});
