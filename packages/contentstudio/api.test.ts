import { createCorsair } from 'corsair/core';
import { contentstudio } from './index';

const key = process.env.CONTENTSTUDIO_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping live ContentStudio check. Set CONTENTSTUDIO_API_KEY to enable it.\n',
	);
(key ? it : it.skip)('checks a key on one read', async () => {
	const app = createCorsair({ plugins: [contentstudio({ key })] });
	expect(await app.contentstudio.api.account.get({})).toBeDefined();
});
