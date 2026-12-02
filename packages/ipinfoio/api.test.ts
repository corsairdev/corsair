// Live test: set IPINFOIO_API_KEY and run `pnpm --dir packages/ipinfoio test:live`.
// It only requests the free Lite `/me` endpoint and never prints credentials.
import { makeIpinfoIoRequest } from './client';
import type { LiteLookupResponse } from './endpoints/types';
import { LiteLookupResponseSchema } from './endpoints/types';

const liveKey = process.env.IPINFOIO_API_KEY ?? '';
if (!liveKey)
	console.warn('Skipping IPinfo live test: IPINFOIO_API_KEY is unset.');
const describeLive = liveKey ? describe : describe.skip;

describeLive('IPinfo live API (env-gated)', () => {
	it('reads the caller IP from the Lite tier', async () => {
		const response = await makeIpinfoIoRequest<LiteLookupResponse>(
			'/lite/me',
			liveKey,
		);
		const parsed = LiteLookupResponseSchema.parse(response);

		expect(typeof parsed.ip).toBe('string');
	});
});
