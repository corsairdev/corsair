export const HAVEIBEENRANSOM_KEY = 'hibr-test-key';
export const BREACHHOUSE_KEY = 'bh-test-key';

/** A fake context carrying only what the endpoints read: the resolved key. */
export function contextFor(key: string) {
	return { key } as never;
}

// never parameters: every concrete endpoint is assignable to this because
// parameters are contravariant.
// unknown: parameters are contravariant, so `never` lets every concrete endpoint
// be passed here, while each endpoint's own output type is what actually returns.
type AnyEndpoint = (ctx: never, input: never) => Promise<unknown>;

// unknown: negative cases pass values no schema accepts.
export async function invoke(
	endpoint: AnyEndpoint,
	key: string,
	// unknown: forwarded to the endpoint, which parses it with its schema.
	input: unknown,
) {
	return endpoint(contextFor(key) as never, input as never);
}

// Any call a test did not queue a response for throws, so no test can reach the
// real API.
function unmocked(): never {
	throw new Error('unmocked fetch in a unit test');
}

export function installFetchMock() {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(unmocked);
	afterEach(() => {
		fetchMock.mockReset();
		fetchMock.mockImplementation(unmocked);
	});
	return fetchMock;
}

export type RecordedRequest = {
	origin: string;
	path: string;
	query: Record<string, string>;
	queryPairs: [string, string][];
	method: string | undefined;
	/** Header names are lowercased by the Headers class. */
	headers: Record<string, string>;
	/** The raw request body as sent, before any parsing. */
	rawBody: string | undefined;
	// unknown: the body, parsed as JSON when it is JSON.
	body: unknown;
};

export function lastRequest(fetchMock: jest.SpyInstance): RecordedRequest {
	const [url, init] = fetchMock.mock.calls.at(-1) as [string, RequestInit];
	const parsed = new URL(url);
	const pairs = [...parsed.searchParams.entries()];
	const headers = new Headers(init.headers);
	const rawBody =
		init.body === undefined || init.body === null
			? undefined
			: String(init.body);
	// unknown: the raw request body, before any JSON parsing; each caller narrows it.
	let body: unknown;
	if (rawBody !== undefined) {
		try {
			body = JSON.parse(rawBody) as unknown;
		} catch {
			// These endpoints send no body, so a non-JSON body is the raw text.
			body = rawBody;
		}
	}
	return {
		origin: parsed.origin,
		path: parsed.pathname,
		query: Object.fromEntries(pairs),
		queryPairs: pairs,
		method: init.method,
		headers: Object.fromEntries(headers.entries()),
		rawBody,
		body,
	};
}

// unknown: response bodies are arbitrary JSON.
export function respond(
	fetchMock: jest.SpyInstance,
	body: unknown,
	status = 200,
	headers: Record<string, string> = {},
) {
	fetchMock.mockResolvedValueOnce(
		new Response(JSON.stringify(body), {
			status,
			headers: { 'Content-Type': 'application/json', ...headers },
		}),
	);
}

/** The one header both products accept, carrying exactly the resolved key. */
export function expectSentBearer(fetchMock: jest.SpyInstance, key: string) {
	const sent = lastRequest(fetchMock);
	expect(sent.headers['authorization']).toBe(`Bearer ${key}`);
	return sent;
}
