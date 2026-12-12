import { createCorsair } from 'corsair/core';
import { linkedpulse } from './index';

const key =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.LINKEDPULSE_API_KEY
		: undefined;
const profile = process.env.LINKEDPULSE_TEST_PROFILE_URL;
if (!key || !profile)
	process.stderr.write(
		'Skipping LinkedPulse live tests. Set CORSAIR_PLUGIN_LIVE=1, LINKEDPULSE_API_KEY and LINKEDPULSE_TEST_PROFILE_URL to enable.\n',
	);

(key && profile ? describe : describe.skip)('LinkedPulse live API', () => {
	it('checks observable activity for the supplied test profile', async () => {
		const app = createCorsair({ plugins: [linkedpulse({ key })] });
		await expect(
			app.linkedpulse.api.activity.check({ linkedin_url: profile! }),
		).resolves.toMatchObject({ result: expect.any(Object) });
	}, 130_000);
});
