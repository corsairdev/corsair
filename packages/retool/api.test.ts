import { createCorsair } from 'corsair/core';
import { retool } from './index';

const key = process.env.RETOOL_API_KEY;
const baseUrl = process.env.RETOOL_BASE_URL;
if (!(key && baseUrl))
	process.stderr.write(
		'Skipping live Retool check. Set RETOOL_API_KEY and RETOOL_BASE_URL to enable it.\n',
	);
(key && baseUrl ? it : it.skip)('checks a key on one read', async () => {
	const app = createCorsair({ plugins: [retool({ key, baseUrl })] });
	expect(await app.retool.api.users.list({ limit: 50 })).toBeDefined();
});
