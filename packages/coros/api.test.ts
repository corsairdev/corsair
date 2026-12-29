import { createCorsair } from 'corsair/core';
import { coros } from './index';

const key = process.env.COROS_ACCESS_TOKEN;
const openId = process.env.COROS_OPEN_ID;
const environment =
	process.env.COROS_ENVIRONMENT === 'test' ? 'test' : 'production';
const live = process.env.COROS_LIVE === '1' && key && openId;
if (!live)
	process.stderr.write(
		'Skipping COROS live tests. Set COROS_LIVE=1, COROS_ACCESS_TOKEN and COROS_OPEN_ID to enable them.\n',
	);

(live ? describe : describe.skip)('COROS live API', () => {
	it('reads the COROS binding state', async () => {
		const corsair = createCorsair({
			plugins: [coros({ key, openId, environment })],
		});
		await expect(
			corsair.coros.api.account.getBinding({}),
		).resolves.toMatchObject({ result: '0000' });
	});
});
