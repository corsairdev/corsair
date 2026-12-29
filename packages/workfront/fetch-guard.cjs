const { basename } = require('node:path');
const nativeFetch = globalThis.fetch;
let unexpectedFetch;

beforeEach(() => {
	unexpectedFetch = undefined;
	if (
		basename(expect.getState().testPath) === 'api.test.ts' &&
		process.env.WORKFRONT_ACCESS_TOKEN
	)
		return;
	globalThis.fetch = async (target) => {
		if (String(target) === 'https://hub.test/connections/report')
			return Response.json({});
		unexpectedFetch = new Error(
			'Unexpected fetch. Queue a mock response for this request.',
		);
		throw unexpectedFetch;
	};
});

afterEach(() => {
	// A mocked fetch takes requests that the real one refuses, such as a GET with a body.
	try {
		for (const [url, init] of globalThis.fetch.mock?.calls ?? [])
			new Request(url, init);
	} finally {
		jest.restoreAllMocks();
		globalThis.fetch = nativeFetch;
	}
	if (unexpectedFetch) throw unexpectedFetch;
});
