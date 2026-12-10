import { createCorsair } from 'corsair/core';
import { fiberai } from './index';

const liveKey =
	process.env.CORSAIR_PLUGIN_LIVE === '1'
		? process.env.FIBER_API_KEY
		: undefined;
if (!liveKey)
	process.stderr.write('Skipping Fiber AI live test: FIBER_API_KEY is unset\n');
(liveKey ? it : it.skip)('reads the live credit balance', async () => {
	const live = createCorsair({ plugins: [fiberai({ key: liveKey })] }).fiberai;
	await expect(live.api.account.getOrgCredits({})).resolves.toHaveProperty(
		'output',
	);
});
