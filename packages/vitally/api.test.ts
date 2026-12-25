import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { vitally } from './index';

const key = process.env.VITALLY_API_KEY;
const workspaceDomain = process.env.VITALLY_WORKSPACE_DOMAIN;
const enabled = key && workspaceDomain;
if (!enabled)
	process.stderr.write(
		'Skipping live Vitally read. Set VITALLY_API_KEY, VITALLY_WORKSPACE_DOMAIN to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a stored account with the read-only connection check',
	async () => {
		if (!(key && workspaceDomain)) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'vitally');
			const { vitally: connection } = createCorsair({
				plugins: [vitally()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await connection.keys.issue_new_dek();
			await connection.keys.set_api_key(key);
			await connection.keys.set_workspace_domain(workspaceDomain);
			expect(await connection.api.admins.list({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
