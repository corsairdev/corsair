import { createCorsair } from 'corsair/core';
import { piapi } from './index';

const key = process.env.PIAPI_API_KEY;
const live = process.env.PIAPI_LIVE === '1' && key;
if (!live)
	process.stderr.write(
		'Skipping PiAPI live tests. Set PIAPI_LIVE=1 and PIAPI_API_KEY to enable them.\n',
	);
(live ? describe : describe.skip)('PiAPI live API', () => {
	it('reads account information', async () => {
		const corsair = createCorsair({ plugins: [piapi({ key })] });
		expect(await corsair.piapi.api.account.get({})).toBeDefined();
	});
});
