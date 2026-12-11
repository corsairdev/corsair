// Any fetch a test did not queue rejects, so a test whose validation slips
// fails here instead of reaching the vendor. A test queues answers with
// jest.spyOn(globalThis, 'fetch').mockImplementation(...) on top of this.
beforeEach(() => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(
			new Error('unmocked fetch: queue a response in the test'),
		);
});

afterEach(() => {
	jest.restoreAllMocks();
});
