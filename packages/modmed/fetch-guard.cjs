const { basename } = require('node:path');
const nativeFetch = globalThis.fetch;
let unexpectedFetch;
beforeEach(() => {
	unexpectedFetch = undefined;
	if (
		basename(expect.getState().testPath) === 'api.test.ts' &&
		process.env.MODMED_LIVE === '1' &&
		process.env.MODMED_ENVIRONMENT &&
		process.env.MODMED_FIRM &&
		process.env.MODMED_API_KEY &&
		process.env.MODMED_CLIENT_ID &&
		process.env.MODMED_CLIENT_SECRET
	)
		return;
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
