const { basename } = require('node:path');

beforeEach(() => {
	if (
		process.env.CORSAIR_aviato_LIVE === '1' &&
		basename(expect.getState().testPath ?? '') === 'api.test.ts'
	)
		return;

	// Keep a rejecting baseline even when a test restores its own spies.
	globalThis.fetch = async () => {
		throw new Error('Unmocked vendor fetch');
	};
	jest.spyOn(globalThis, 'fetch');
});

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	downloadPublicFile: jest.fn(),
}));

beforeEach(() => {
	const http = require('corsair/http');
	const live =
		process.env.CORSAIR_PLUGIN_LIVE === '1' &&
		basename(expect.getState().testPath ?? '') === 'api.test.ts';
	http.downloadPublicFile.mockReset();
	if (live) {
		http.downloadPublicFile.mockImplementation(
			jest.requireActual('corsair/http').downloadPublicFile,
		);
	} else {
		http.downloadPublicFile.mockRejectedValue(
			new Error('Unmocked asset download'),
		);
	}
});
