const { basename } = require('node:path');
const nativeFetch = globalThis.fetch;
let unexpectedFetch;

beforeEach(() => {
	unexpectedFetch = undefined;
	if (
		basename(expect.getState().testPath) === 'api.test.ts' &&
		process.env.CERTN_LIVE === '1' &&
		process.env.CERTN_REGION &&
		process.env.CERTN_API_KEY
	) {
		return;
	}
	// Even restoring a spy must restore the guard, never the real transport.
	globalThis.fetch = async () => {
		unexpectedFetch = new Error(
			'Unexpected fetch. Queue a mock response for this request.',
		);
		throw unexpectedFetch;
	};
});

afterEach(() => {
	jest.restoreAllMocks();
	globalThis.fetch = nativeFetch;
	if (unexpectedFetch) throw unexpectedFetch;
});
