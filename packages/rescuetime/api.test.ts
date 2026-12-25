import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { rescuetime } from './index';

const key = process.env.RESCUETIME_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping live RescueTime read. Set RESCUETIME_API_KEY to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a stored account with the read-only connection check',
	async () => {
		if (!key) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'rescuetime');
			const { rescuetime: connection } = createCorsair({
				plugins: [rescuetime()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await connection.keys.issue_new_dek();
			await connection.keys.set_api_key(key);
			expect(await connection.api.users.me({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
