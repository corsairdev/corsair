const { basename } = require('node:path');
const nativeFetch = globalThis.fetch;
let unexpectedFetch;
beforeEach(() => {
	unexpectedFetch = undefined;
	if (
		basename(expect.getState().testPath) === 'api.test.ts' &&
		process.env.AGILOFT_LIVE === '1' &&
		process.env.AGILOFT_HOST &&
		process.env.AGILOFT_KNOWLEDGEBASE &&
		process.env.AGILOFT_CLIENT_ID &&
		process.env.AGILOFT_CLIENT_SECRET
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
