const { basename } = require('node:path');

beforeEach(() => {
	if (
		process.env.CORSAIR_enrichlayer_LIVE === '1' &&
		basename(expect.getState().testPath ?? '') === 'api.test.ts'
	)
		return;

	// Keep a rejecting baseline even when a test restores its own spies.
	globalThis.fetch = async () => {
		throw new Error('Unmocked vendor fetch');
	};
	jest.spyOn(globalThis, 'fetch');
});
