import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { publer } from './index';

const key = process.env.PUBLER_API_KEY;
const workspaceId = process.env.PUBLER_WORKSPACE_ID;
const enabled = key && workspaceId;
if (!enabled)
	process.stderr.write(
		'Skipping live Publer read. Set PUBLER_API_KEY, PUBLER_WORKSPACE_ID to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a stored account with the read-only connection check',
	async () => {
		if (!(key && workspaceId)) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'publer');
			const { publer: connection } = createCorsair({
				plugins: [publer()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await connection.keys.issue_new_dek();
			await connection.keys.set_api_key(key);
			await connection.keys.set_workspace_id(workspaceId);
			expect(await connection.api.users.me({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
