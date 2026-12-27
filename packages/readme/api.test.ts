import { createCorsair } from 'corsair/core';
import { readme } from './index';

const key = process.env.README_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping live ReadMe check. Set README_API_KEY to enable it.\n',
	);
(key ? it : it.skip)('checks a key on one read', async () => {
	const app = createCorsair({ plugins: [readme({ key })] });
	expect(await app.readme.api.project.get({})).toBeDefined();
});
