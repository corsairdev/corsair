import { createCorsair } from 'corsair/core';
import { glide } from './index';

const key = process.env.GLIDE_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping live Glide check. Set GLIDE_API_KEY to enable it.\n',
	);
(key ? it : it.skip)('checks a key on one read', async () => {
	const app = createCorsair({ plugins: [glide({ key })] });
	expect(await app.glide.api.tables.list({})).toBeDefined();
});
