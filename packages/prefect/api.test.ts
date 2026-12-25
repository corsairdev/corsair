import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { prefect } from './index';

const key = process.env.PREFECT_API_KEY;
const workspace = process.env.PREFECT_WORKSPACE;
const enabled = key && workspace;
if (!enabled)
	process.stderr.write(
		'Skipping live Prefect read. Set PREFECT_API_KEY, PREFECT_WORKSPACE to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a stored account with the read-only connection check',
	async () => {
		if (!(key && workspace)) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'prefect');
			const { prefect: connection } = createCorsair({
				plugins: [prefect()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await connection.keys.issue_new_dek();
			await connection.keys.set_api_key(key);
			await connection.keys.set_workspace(workspace);
			expect(await connection.api.flows.list({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
