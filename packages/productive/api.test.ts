import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { productive } from './index';

const key = process.env.PRODUCTIVE_API_KEY;
const organizationId = process.env.PRODUCTIVE_ORGANIZATION_ID;
const enabled = key && organizationId;
if (!enabled)
	process.stderr.write(
		'Skipping live Productive read. Set PRODUCTIVE_API_KEY, PRODUCTIVE_ORGANIZATION_ID to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a stored account with the read-only connection check',
	async () => {
		if (!(key && organizationId)) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'productive');
			const { productive: connection } = createCorsair({
				plugins: [productive()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await connection.keys.issue_new_dek();
			await connection.keys.set_api_key(key);
			await connection.keys.set_organization_id(organizationId);
			expect(
				await connection.api.organizationMemberships.list({}),
			).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
