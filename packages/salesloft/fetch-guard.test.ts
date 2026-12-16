// The package jest setup (jest-setup.ts) rejects every fetch a test did not queue (BATCH-Y Y43).
import { SALESLOFT_API_BASE } from './client';

it('rejects a fetch the test did not queue instead of reaching Salesloft', async () => {
	await expect(fetch(`${SALESLOFT_API_BASE}/`)).rejects.toThrow(
		'Unexpected fetch: the test queued no response for it',
	);
});
