// Every test starts with a fetch that throws: a call a test did not mock fails
// here instead of reaching RingCentral. Tests mock fetch on top of it. The live
// suite (api.test.ts, which skips without RINGCENTRAL_JWT) keeps the real fetch.
import { resetRingCentralPenalties } from './client';

const live = /(^|[\\/])api\.test\.ts$/.test(expect.getState().testPath ?? '');

beforeEach(() => {
	// A 429 in one test holds its rate-limit group; the next test starts clear.
	resetRingCentralPenalties();
	if (live) return;
	jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unmocked fetch in a RingCentral test'));
});

afterEach(() => {
	jest.restoreAllMocks();
});
