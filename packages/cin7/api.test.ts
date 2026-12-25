import { createCorsair } from 'corsair/core';
import { cin7 } from './index';

const key = process.env.CIN7_API_KEY;
const accountId = process.env.CIN7_ACCOUNT_ID;
if (!(key && accountId))
	process.stderr.write(
		'Skipping live Cin7 Core check. Set CIN7_API_KEY and CIN7_ACCOUNT_ID to enable it.\n',
	);
(key && accountId ? it : it.skip)('checks a key on one read', async () => {
	const app = createCorsair({ plugins: [cin7({ key, accountId })] });
	expect(await app.cin7.api.account.get({})).toBeDefined();
});
