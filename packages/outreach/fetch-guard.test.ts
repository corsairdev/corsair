// The package jest setup (jest.setup.ts) rejects every fetch a test did not queue (BATCH-Y Y43).
import { OUTREACH_API_BASE } from './client';

it('rejects a fetch the test did not queue instead of reaching Outreach', async () => {
	await expect(fetch(`${OUTREACH_API_BASE}/`)).rejects.toThrow(
		'Unexpected fetch: the test queued no response for it',
	);
});
