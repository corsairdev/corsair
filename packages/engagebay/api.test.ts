import { createCorsair } from 'corsair/core';
import { engagebay } from './index';

const key = process.env.ENGAGEBAY_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping live EngageBay check. Set ENGAGEBAY_API_KEY to enable it.\n',
	);
(key ? it : it.skip)('checks a key on one read', async () => {
	const app = createCorsair({ plugins: [engagebay({ key })] });
	expect(await app.engagebay.api.users.getProfile({})).toBeDefined();
});
