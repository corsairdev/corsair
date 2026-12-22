import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { codecov } from './index';

const key = process.env.CODECOV_API_KEY?.trim();

const enabled = process.env.CODECOV_LIVE === '1' && key;
if (!enabled)
	process.stderr.write(
		'Skipping Codecov live read. Set CODECOV_LIVE=1 and the connection fields in the README.\n',
	);
(enabled ? it : it.skip)(
	'checks a temporary stored account',
	async () => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'codecov');
			const account = createCorsair({
				plugins: [codecov()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			}).codecov;
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key!);
			expect(
				await account.api.owners.list({
					page: 1,
					page_size: 1,
					service: 'github',
				}),
			).toBeDefined();
		} finally {
			cleanup();
		}
	},
	90000,
);
