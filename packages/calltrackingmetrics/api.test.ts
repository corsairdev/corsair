import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { calltrackingmetrics } from './index';

const key = process.env.CALLTRACKINGMETRICS_API_KEY;
const secretKey = process.env.CALLTRACKINGMETRICS_SECRET_KEY;
const accountId = process.env.CALLTRACKINGMETRICS_ACCOUNT_ID;
const enabled = key && secretKey && accountId;
if (!enabled)
	process.stderr.write(
		'Skipping live CallTrackingMetrics read. Set CALLTRACKINGMETRICS_API_KEY, CALLTRACKINGMETRICS_SECRET_KEY, CALLTRACKINGMETRICS_ACCOUNT_ID to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a stored account with the read-only connection check',
	async () => {
		if (!(key && secretKey && accountId))
			throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'calltrackingmetrics');
			const { calltrackingmetrics: connection } = createCorsair({
				plugins: [calltrackingmetrics()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await connection.keys.issue_new_dek();
			await connection.keys.set_api_key(key);
			await connection.keys.set_secret_key(secretKey);
			await connection.keys.set_account_id(accountId);
			expect(await connection.api.accounts.getStatus({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
