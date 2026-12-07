import { createFrontOperation } from './endpoints';
import type { FrontContext } from './index';

const key = process.env.FRONT_API_TOKEN;
if (!key) console.warn('Skipping Front live test. Set FRONT_API_TOKEN.');

(key ? it : it.skip)('reads Front token details', async () => {
	const result = await createFrontOperation('token.get')(
		{ key, options: {} } as FrontContext,
		{},
	);
	expect(result).toBeDefined();
});
