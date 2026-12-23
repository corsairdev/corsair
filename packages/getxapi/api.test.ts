import { createCorsair } from 'corsair/core';
import { getxapi } from './index';

const key = process.env.GETXAPI_API_KEY;
const live = process.env.GETXAPI_LIVE === '1' && key;
if (!live)
	process.stderr.write(
		'Skipping GetXAPI live tests. Set GETXAPI_LIVE=1 and GETXAPI_API_KEY to enable them.\n',
	);

(live ? describe : describe.skip)('GetXAPI live API', () => {
	it('can read the account credit balance', async () => {
		const corsair = createCorsair({ plugins: [getxapi({ key })] });
		const account = await corsair.getxapi.api.account.get({});
		expect(typeof account.credits_remaining).toBe('number');
	});
});
