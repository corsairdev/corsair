import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { talentlms } from './index';

const key = process.env.TALENTLMS_API_KEY;
const portal = process.env.TALENTLMS_PORTAL;
if (!key || !portal)
	process.stderr.write(
		'Skipping TalentLMS live tests. Set TALENTLMS_PORTAL and TALENTLMS_API_KEY to enable them.\n',
	);

(key && portal ? describe : describe.skip)('TalentLMS live API', () => {
	it('verifies the configured TalentLMS account', async () => {
		if (!key || !portal) throw new Error('Missing TalentLMS test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'talentlms');
			const { talentlms: account } = createCorsair({
				plugins: [talentlms()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_portal(portal);
			await account.keys.set_api_key(key);
			const result = await account.api.portal.statistics({});
			expect(result).toBeDefined();
		} finally {
			cleanup();
		}
	}, 35_000);
});
