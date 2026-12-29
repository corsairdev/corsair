import { createCorsair } from 'corsair/core';
import { kick } from './index';

const clientId = process.env.KICK_CLIENT_ID?.trim();
const clientSecret = process.env.KICK_CLIENT_SECRET?.trim();
const ready = Boolean(clientId && clientSecret);
if (!ready)
	process.stderr.write(
		'Skipping Kick live tests. Set KICK_CLIENT_ID and KICK_CLIENT_SECRET to enable them.\n',
	);

(ready ? describe : describe.skip)('Kick live API', () => {
	it('lists categories through the app token', async () => {
		const client = createCorsair({
			plugins: [kick({ authType: 'api_key', clientId, clientSecret })],
		});
		const response = await client.kick.api.categories.list({ limit: 1 });
		expect(Array.isArray(response.data)).toBe(true);
	});
});
