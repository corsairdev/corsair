import { createCorsair } from 'corsair/core';
import { twitch } from './index';

const key = process.env.TWITCH_ACCESS_TOKEN;
const clientId = process.env.TWITCH_CLIENT_ID;
const credentialsPresent = Boolean(key && clientId);
if (!credentialsPresent) {
	process.stderr.write(
		'Skipping Twitch live tests. Set TWITCH_ACCESS_TOKEN and TWITCH_CLIENT_ID to run them.\n',
	);
}

(credentialsPresent ? describe : describe.skip)('Twitch Helix live', () => {
	it('lists the first page of streams', async () => {
		const sdk = createCorsair({ plugins: [twitch({ key, clientId })] });
		const result = await sdk.twitch.api.streams.list({ first: 1 });
		expect(Array.isArray(result.data)).toBe(true);
	});
});
