import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { slazzer } from './index';
export async function smoke(key: string, source: string) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'slazzer');
		const { slazzer: account } = createCorsair({
			plugins: [slazzer({ permissions: { mode: 'open' } })],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		return await account.api.images.removeBackground({
			source_image_url: source,
			preview: true,
			crop: true,
		});
	} finally {
		cleanup();
	}
}
