import { createCorsair } from 'corsair/core';
import { clientify } from './index';

const key = process.env.CLIENTIFY_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping live Clientify check. Set CLIENTIFY_API_KEY to enable it.\n',
	);
(key ? it : it.skip)('checks a key on one read', async () => {
	const app = createCorsair({ plugins: [clientify({ key })] });
	expect(
		await app.clientify.api.users.list({ page: 1, page_size: 25 }),
	).toBeDefined();
});
