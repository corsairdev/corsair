// Y43: a fetch no test queued throws, so a test whose validation slips fails
// closed instead of reaching a real host. Tests queue answers on top of this
// default with their own mockImplementation. The live api.test.ts keeps fetch.
beforeEach(() => {
	if (expect.getState().testPath?.endsWith('api.test.ts')) return;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
		const url = input instanceof Request ? input.url : String(input);
		throw new Error(`unmocked fetch: ${url.split('?')[0]}`);
	});
});
