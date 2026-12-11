// Y43: a fetch no test queued throws, so a test whose validation slips fails
// closed instead of reaching a real dbt Cloud host. The live suite keeps fetch.
beforeEach(() => {
	if (expect.getState().testPath?.endsWith('api.test.ts')) return;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
		throw new Error(`A test sent a fetch it did not queue: ${String(input)}`);
	});
});
