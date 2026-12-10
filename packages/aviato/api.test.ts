import { createCorsair } from 'corsair/core';
import { aviato } from './index';

const testKey =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.AVIATO_API_KEY
		: undefined;
if (!testKey)
	process.stderr.write(
		'Skipping Aviato live test: set CORSAIR_PLUGIN_LIVE=1 and AVIATO_API_KEY\n',
	);
(testKey ? it : it.skip)('reads the live team credit balance', async () => {
	const live = createCorsair({ plugins: [aviato({ key: testKey })] }).aviato;
	await expect(live.api.billing.getBalance({})).resolves.toHaveProperty(
		'balance',
	);
});
