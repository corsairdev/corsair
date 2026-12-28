import { createCorsair } from 'corsair/core';
import { kvcore } from './index';

const key = process.env.KVCORE_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping live BoldTrail (kvCORE) check. Set KVCORE_API_KEY to enable it.\n',
	);
(key ? it : it.skip)('checks a key on one read', async () => {
	const app = createCorsair({ plugins: [kvcore({ key })] });
	expect(
		await app.kvcore.api.contacts.list({
			email: 'test@test.com',
			status: [0, 4],
			hashtags: ['tag_one', 'tag_two'],
			limit: 25,
			page: 1,
		}),
	).toBeDefined();
});
