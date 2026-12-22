const field = process.env.WEAVIATE_BASE_URL;

import { smoke } from './smoke';

const key = process.env.WEAVIATE_API_KEY;
if (!key || !field)
	process.stderr.write(
		'Skipping Weaviate live test. Set WEAVIATE_API_KEY and WEAVIATE_BASE_URL to enable it.\n',
	);
(key && field ? it : it.skip)(
	'reads from Weaviate with a temporary stored account',
	async () => {
		if (!key || !field) throw new Error('Missing Weaviate key');
		await expect(smoke(key, field)).resolves.toBeUndefined();
	},
	40000,
);
