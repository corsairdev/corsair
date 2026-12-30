import { createCorsair } from 'corsair/core';
import { leadsimple } from './index';

const key = process.env.LEADSIMPLE_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping live LeadSimple check. Set LEADSIMPLE_API_KEY to enable it.\n',
	);
(key ? it : it.skip)('checks a key on one read', async () => {
	const app = createCorsair({ plugins: [leadsimple({ key })] });
	expect(await app.leadsimple.api.account.get({})).toBeDefined();
});
