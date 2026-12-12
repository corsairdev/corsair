import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { docuware } from './index';

const key = process.env.DOCUWARE_ACCESS_TOKEN;
const origin = process.env.DOCUWARE_ORIGIN;
const ready = key && origin;
if (!ready)
	process.stderr.write(
		'Skipping DocuWare live tests. Set DOCUWARE_ACCESS_TOKEN and DOCUWARE_ORIGIN to enable them.\n',
	);

(ready ? describe : describe.skip)('DocuWare Cloud API', () => {
	it('lists organizations for the connected user', async () => {
		if (!key || !origin) throw new Error('Missing DocuWare test credentials');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'docuware');
			const { docuware: account } = createCorsair({
				plugins: [docuware()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_origin(origin);
			await account.keys.set_access_token(key);
			await expect(account.api.organizations.list({})).resolves.toMatchObject({
				Organization: expect.any(Array),
			});
		} finally {
			cleanup();
		}
	});
});
