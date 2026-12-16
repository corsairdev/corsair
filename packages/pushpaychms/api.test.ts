import { createCorsair } from 'corsair/core';
import type { PushpayChmsEnvironment } from './index';
import { pushpaychms } from './index';

const key = process.env.PUSHPAYCHMS_ACCESS_TOKEN;
const live = process.env.PUSHPAYCHMS_LIVE === '1' && key;
const environment: PushpayChmsEnvironment =
	process.env.PUSHPAYCHMS_ENVIRONMENT === 'sandbox' ? 'sandbox' : 'production';
if (!live)
	process.stderr.write(
		'Skipping Pushpay ChMS live tests. Set PUSHPAYCHMS_LIVE=1 and PUSHPAYCHMS_ACCESS_TOKEN to enable them.\n',
	);

(live ? describe : describe.skip)('Pushpay ChMS live API', () => {
	it('reads the configured church', async () => {
		const corsair = createCorsair({
			plugins: [pushpaychms({ key, environment })],
		});
		expect(await corsair.pushpaychms.api.church.get({})).toEqual(
			expect.any(Object),
		);
	});
});
