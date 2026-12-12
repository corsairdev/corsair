import { createCorsair } from 'corsair/core';
import { twitterdata } from './index';

const key = process.env.TWITTERDATA_API_KEY;
const live = process.env.TWITTERDATA_LIVE === '1' && key;
if (!live)
	process.stderr.write(
		'Skipping TwitterData live tests. Set TWITTERDATA_LIVE=1 and TWITTERDATA_API_KEY to enable them.\n',
	);

(live ? describe : describe.skip)('TwitterData live API', () => {
	it('returns the current credit balance', async () => {
		const corsair = createCorsair({ plugins: [twitterdata({ key })] });
		expect(
			(await corsair.twitterdata.api.account.getCredits({})).data
				?.credit_balance,
		).toBeGreaterThanOrEqual(0);
	});
});
