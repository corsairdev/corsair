import { createCorsair } from 'corsair/core';
import { sharetribe } from './index';

// SHARETRIBE_API_KEY is the client secret of the application.
const key = process.env.SHARETRIBE_API_KEY;
const clientId = process.env.SHARETRIBE_CLIENT_ID;
if (!(key && clientId))
	process.stderr.write(
		'Skipping live Sharetribe check. Set SHARETRIBE_API_KEY and SHARETRIBE_CLIENT_ID to enable it.\n',
	);
(key && clientId ? it : it.skip)('checks a key on one read', async () => {
	const app = createCorsair({ plugins: [sharetribe({ key, clientId })] });
	expect(await app.sharetribe.api.marketplace.get({})).toBeDefined();
});
