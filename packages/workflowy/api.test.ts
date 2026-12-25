import { createCorsair } from 'corsair/core';
import { workflowy } from './index';

const key = process.env.WORKFLOWY_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping live Workflowy check. Set WORKFLOWY_API_KEY to enable it.\n',
	);
(key ? it : it.skip)('checks a key on one read', async () => {
	const app = createCorsair({ plugins: [workflowy({ key })] });
	expect(await app.workflowy.api.targets.list({})).toBeDefined();
});
