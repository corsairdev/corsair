import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { novu } from './index';

const key = process.env.NOVU_API_KEY;
const baseUrl = process.env.NOVU_BASE_URL;
const enabled = key && baseUrl;
if (!enabled)
	process.stderr.write(
		'Skipping live Novu read. Set NOVU_API_KEY, NOVU_BASE_URL to enable it.\n',
	);
(enabled ? it : it.skip)(
	'checks a stored account with the read-only connection check',
	async () => {
		if (!(key && baseUrl)) throw new Error('Missing credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'novu');
			const { novu: connection } = createCorsair({
				plugins: [novu()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await connection.keys.issue_new_dek();
			await connection.keys.set_api_key(key);
			await connection.keys.set_base_url(baseUrl);
			expect(await connection.api.subscribers.list({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	65000,
);
