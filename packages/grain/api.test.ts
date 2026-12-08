import { createGrainOperation } from './endpoints';
import type { GrainContext } from './index';

const key = process.env.GRAIN_API_KEY;
if (!key)
	process.stderr.write('Skipping Grain live test. Set GRAIN_API_KEY.\n');

(key ? it : it.skip)('reads the Grain token scope', async () => {
	const result = await createGrainOperation('token.getInfo')(
		{
			key,
			options: {},
			$getAccountId: async () => 'live-test',
		} as GrainContext,
		{},
	);
	expect(result.scope).toEqual(expect.stringMatching(/\S/));
});
