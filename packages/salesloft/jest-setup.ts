// Every fetch a test did not queue fails (BATCH-Y Y43): a test that answers one call and
// expects validation to stop the next one can never reach the real Salesloft API. The live
// test (api.test.ts) is the one file that calls the API on purpose.
beforeEach(() => {
	if (expect.getState().testPath?.endsWith('api.test.ts')) return;
	jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(
			new Error('Unexpected fetch: the test queued no response for it'),
		);
});

afterEach(() => {
	jest.restoreAllMocks();
});
