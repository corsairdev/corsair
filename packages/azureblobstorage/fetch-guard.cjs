const { basename } = require('node:path');
const https = require('node:https');
const nativeGet = https.get;
const nativeFetch = globalThis.fetch;
let unexpectedFetch;

beforeEach(() => {
	unexpectedFetch = undefined;
	if (
		basename(expect.getState().testPath) === 'api.test.ts' &&
		process.env.AZUREBLOBSTORAGE_LIVE
	) {
		return;
	}
	// Even restoring a spy must restore the guard, never the real transport.
	https.get = () => {
		unexpectedFetch = new Error(
			'Unexpected HTTPS download. Queue a mock response for this request.',
		);
		throw unexpectedFetch;
	};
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
	https.get = nativeGet;
	if (unexpectedFetch) throw unexpectedFetch;
});
