const { basename } = require('node:path');
const nativeFetch = globalThis.fetch;
let unexpectedFetch;

beforeEach(() => {
	unexpectedFetch = undefined;
	if (
		basename(expect.getState().testPath) === 'api.test.ts' &&
		process.env.FOXYIO_CLIENT_ID &&
		process.env.FOXYIO_CLIENT_SECRET &&
		process.env.FOXYIO_REFRESH_TOKEN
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
	jest.restoreAllMocks();
	globalThis.fetch = nativeFetch;
	if (unexpectedFetch) throw unexpectedFetch;
});
