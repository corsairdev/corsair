import { createBreezyHROperation } from './endpoints';
import type { BreezyHRContext } from './index';

const key = process.env.BREEZYHR_API_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping Breezy HR live test. Set BREEZYHR_API_TOKEN.\n',
	);

(key ? it : it.skip)('lists companies for the Breezy token', async () => {
	const result = await createBreezyHROperation('companies.list')(
		{ key, options: {} } as BreezyHRContext,
		{},
	);
	expect(Array.isArray(result)).toBe(true);
});
