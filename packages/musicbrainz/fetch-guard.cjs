const { basename } = require('node:path');
const nativeFetch = globalThis.fetch;
let unexpectedFetch;

beforeEach(() => {
	unexpectedFetch = undefined;
	if (
		basename(expect.getState().testPath) === 'api.test.ts' &&
		(process.env.MUSICBRAINZ_PUBLIC_TESTS === '1' ||
			process.env.MUSICBRAINZ_SEARCH_TESTS === '1' ||
			(process.env.MUSICBRAINZ_AUTH_TESTS === '1' &&
				process.env.MUSICBRAINZ_ACCESS_TOKEN))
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
