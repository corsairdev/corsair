const { basename } = require('node:path');
const nativeFetch = globalThis.fetch;
let unexpectedFetch;

beforeEach(() => {
	unexpectedFetch = undefined;
	if (
		basename(expect.getState().testPath) === 'api.test.ts' &&
		process.env.VINCERE_API_KEY &&
		process.env.VINCERE_TENANT &&
		process.env.VINCERE_CLIENT_ID &&
		process.env.VINCERE_REFRESH_TOKEN &&
		process.env.VINCERE_CANDIDATE_ID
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
