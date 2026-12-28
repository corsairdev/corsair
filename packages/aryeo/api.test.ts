import { createCorsair } from 'corsair/core';
import { aryeo } from './index';

const key = process.env.ARYEO_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping live Aryeo check. Set ARYEO_API_KEY to enable it.\n',
	);
(key ? it : it.skip)('checks a key on one read', async () => {
	const app = createCorsair({ plugins: [aryeo({ key })] });
	expect(
		await app.aryeo.api.orders.list({
			payment_status: 'UNPAID',
			per_page: 25,
			page: 1,
		}),
	).toBeDefined();
});
