import { createCopperOperation } from './endpoints';
import type { CopperContext } from './index';

const apiKey = process.env.COPPER_API_KEY;
const email = process.env.COPPER_USER_EMAIL;
const key = apiKey && email ? [apiKey, email].join(':') : undefined;
if (!key)
	process.stderr.write(
		'Skipping Copper live test. Set COPPER_API_KEY and COPPER_USER_EMAIL.\n',
	);

(key ? it : it.skip)('reads the Copper account', async () => {
	expect(
		await createCopperOperation('account.get')(
			{ key, options: {} } as CopperContext,
			{},
		),
	).toBeDefined();
});
