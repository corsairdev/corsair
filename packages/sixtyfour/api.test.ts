import { createCorsair } from 'corsair/core';
import { sixtyfour } from './index';

const liveKey =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.SIXTYFOUR_API_KEY
		: undefined;
if (!liveKey)
	process.stderr.write(
		'Skipping Sixtyfour live test: SIXTYFOUR_API_KEY is unset\n',
	);
(liveKey ? it : it.skip)('reads the live team credit balance', async () => {
	const live = createCorsair({
		plugins: [sixtyfour({ key: liveKey })],
	}).sixtyfour;
	await expect(live.api.account.getBalance({})).resolves.toHaveProperty(
		'credits',
	);
});
