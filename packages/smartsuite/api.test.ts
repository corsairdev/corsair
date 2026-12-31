import { createCorsair } from 'corsair/core';
import { smartsuite } from './index';

const key = process.env.SMARTSUITE_API_KEY;
const workspaceId = process.env.SMARTSUITE_WORKSPACE_ID;
if (!(key && workspaceId))
	process.stderr.write(
		'Skipping live SmartSuite check. Set SMARTSUITE_API_KEY and SMARTSUITE_WORKSPACE_ID to enable it.\n',
	);
(key && workspaceId ? it : it.skip)('checks a key on one read', async () => {
	const app = createCorsair({ plugins: [smartsuite({ key, workspaceId })] });
	expect(
		await app.smartsuite.api.solutions.list({ fields: ['id', 'name'] }),
	).toBeDefined();
});
