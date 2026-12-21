import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { airflow } from './index';

const key = process.env.AIRFLOW_API_KEY?.trim();
const baseUrl = process.env.AIRFLOW_BASE_URL?.trim();

const enabled = process.env.AIRFLOW_LIVE === '1' && key && baseUrl;
if (!enabled)
	process.stderr.write(
		'Skipping ApacheAirflow live read. Set AIRFLOW_LIVE=1 and the connection fields in the README.\n',
	);
(enabled ? it : it.skip)(
	'checks a temporary stored account',
	async () => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'airflow');
			const account = createCorsair({
				plugins: [airflow()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			}).airflow;
			await account.keys.issue_new_dek();
			if (process.env.AIRFLOW_USERNAME)
				await account.keys.set_username(process.env.AIRFLOW_USERNAME);
			await account.keys.set_api_key(key!);
			await account.keys.set_base_url(baseUrl!);
			expect(
				await account.api.dags.getDags({ limit: 1, offset: 0 }),
			).toBeDefined();
		} finally {
			cleanup();
		}
	},
	90000,
);
