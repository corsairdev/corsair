import { createCorsair } from 'corsair/core';
import { leapcrm } from './index';

const key = process.env.LEAPCRM_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping live Leap CRM check. Set LEAPCRM_API_KEY to enable it.\n',
	);
(key ? it : it.skip)('checks a key on one read', async () => {
	const app = createCorsair({ plugins: [leapcrm({ key })] });
	expect(
		await app.leapcrm.api.trades.list({ limit: 20, page: 1 }),
	).toBeDefined();
});
