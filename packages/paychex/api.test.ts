import { createCorsair } from 'corsair/core';
import { paychex } from './index';

const key = process.env.PAYCHEX_API_KEY;
const clientId = process.env.PAYCHEX_CLIENT_ID;
if (!(key && clientId))
	process.stderr.write(
		'Skipping live Paychex check. Set PAYCHEX_API_KEY and PAYCHEX_CLIENT_ID to enable it.\n',
	);
(key && clientId ? it : it.skip)('checks a key on one read', async () => {
	const app = createCorsair({ plugins: [paychex({ key, clientId })] });
	expect(
		await app.paychex.api.companies.list({ offset: 0, limit: 100 }),
	).toBeDefined();
});
