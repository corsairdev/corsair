import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { zilliz } from './index';

const key = process.env.ZILLIZ_API_KEY;
const clusterEndpoint = process.env.ZILLIZ_CLUSTER_ENDPOINT;
const enabled = key && clusterEndpoint;
if (!enabled)
	process.stderr.write(
		'Skipping live Zilliz read. Set ZILLIZ_API_KEY, ZILLIZ_CLUSTER_ENDPOINT to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a stored account with the read-only connection check',
	async () => {
		if (!(key && clusterEndpoint)) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'zilliz');
			const { zilliz: connection } = createCorsair({
				plugins: [zilliz()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await connection.keys.issue_new_dek();
			await connection.keys.set_api_key(key);
			await connection.keys.set_cluster_endpoint(clusterEndpoint);
			expect(await connection.api.collections.list({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
