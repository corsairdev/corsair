import { createCorsair } from 'corsair/core';
import { guesty } from './index';

// GUESTY_API_KEY is the client secret of the application.
const key = process.env.GUESTY_API_KEY;
const clientId = process.env.GUESTY_CLIENT_ID;
if (!(key && clientId))
	process.stderr.write(
		'Skipping live Guesty check. Set GUESTY_API_KEY and GUESTY_CLIENT_ID to enable it.\n',
	);
(key && clientId ? it : it.skip)('checks a key on one read', async () => {
	const app = createCorsair({ plugins: [guesty({ key, clientId })] });
	expect(await app.guesty.api.account.get({})).toBeDefined();
});
