// Every test starts with a fetch that throws: a call a test did not mock fails
// here instead of reaching Lark. Tests mock fetch on top of it. The live suite
// (api.test.ts, which skips without LARK_APP_ID and LARK_APP_SECRET) keeps the
// real fetch.
const live = /(^|[\\/])api\.test\.ts$/.test(expect.getState().testPath ?? '');

beforeEach(() => {
	if (live) return;
	jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unmocked fetch in a Lark test'));
});

afterEach(() => {
	jest.restoreAllMocks();
});
