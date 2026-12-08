import { createGrainOperation } from './endpoints';
import type { GrainContext } from './index';

const key = process.env.GRAIN_API_KEY;
if (!key) console.warn('Skipping Grain live test. Set GRAIN_API_KEY.');

(key ? it : it.skip)('reads the Grain token scope', async () => {
	const result = await createGrainOperation('token.getInfo')(
		{
			key,
			options: {},
			$getAccountId: async () => 'live-test',
		} as GrainContext,
		{},
	);
	expect(result.scope).toBeDefined();
});
