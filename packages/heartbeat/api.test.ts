import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { heartbeat } from './index';

const key = process.env.HEARTBEAT_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping live Heartbeat read. Set HEARTBEAT_API_KEY to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a stored account with the read-only connection check',
	async () => {
		if (!key) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'heartbeat');
			const { heartbeat: connection } = createCorsair({
				plugins: [heartbeat()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await connection.keys.issue_new_dek();
			await connection.keys.set_api_key(key);
			expect(await connection.api.roles.list({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
