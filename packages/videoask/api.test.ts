import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { videoask } from './index';

const key = process.env.VIDEOASK_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping live VideoAsk check. Set VIDEOASK_ACCESS_TOKEN to enable it.\n',
	);
(key ? it : it.skip)('checks a stored token on a free read', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'videoask', 'default');
		const client = createCorsair({
			plugins: [videoask({ authType: 'oauth_2' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		const account = client.videoask;
		await account.keys.issue_new_dek();
		await account.keys.set_access_token(key!);
		await account.keys.set_expires_at(String(Date.now() + 3600000));
		expect(
			await account.api.forms.list({
				limit: 20,
				offset: 0,
				organization_id: '5209e520-0abd-488e-85c9-5383456e1aee',
			}),
		).toBeDefined();
	} finally {
		db.cleanup();
	}
});
