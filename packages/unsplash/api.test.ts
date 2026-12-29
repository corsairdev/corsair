import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { unsplash } from './index';

const live = process.env.CORSAIR_PLUGIN_LIVE === '1';
const key = live ? process.env.UNSPLASH_ACCESS_KEY : undefined;
const token = live ? process.env.UNSPLASH_ACCESS_TOKEN : undefined;
if (!key)
	process.stderr.write(
		'Skipping public Unsplash test. Set CORSAIR_PLUGIN_LIVE=1 and UNSPLASH_ACCESS_KEY.\n',
	);
if (!token)
	process.stderr.write(
		'Skipping managed Unsplash test. Set CORSAIR_PLUGIN_LIVE=1 and UNSPLASH_ACCESS_TOKEN.\n',
	);

(key ? it : it.skip)('searches public Unsplash photos', async () => {
	const { api } = createCorsair({ plugins: [unsplash({ key })] }).unsplash;
	const result = await api.photos.search({ query: 'office', per_page: 1 });
	expect('data' in result && result.data.results?.length === 1).toBe(true);
});

(token ? it : it.skip)(
	'reads the managed profile and its collections',
	async () => {
		if (!token) throw new Error('Missing Unsplash token');
		const database = createTestDatabase();
		try {
			await createIntegrationAndAccount(database.db, 'unsplash', 'reader');
			const client = createCorsair({
				plugins: [unsplash({ authType: 'managed' })],
				kek: randomBytes(32).toString('base64'),
				database: database.db,
				multiTenancy: true,
				hub: {
					apiUrl: 'https://hub.invalid',
					projectApiKey: 'ck_test',
					signingSecret: 'mock-signing-secret',
				},
			});
			const { keys, api } = client.withTenant('reader').unsplash;
			await keys.issue_new_dek();
			await keys.set_access_token(token);
			const refresh = process.env.UNSPLASH_REFRESH_TOKEN;
			if (refresh) await keys.set_refresh_token(refresh);
			const profile = await api.profile.get({});
			if (!('data' in profile && profile.data.id && profile.data.username))
				throw new Error('Expected an Unsplash account id and username');
			expect('email' in profile.data).toBe(false);
			const collections = await api.users.listCollections({
				username: profile.data.username,
				per_page: 1,
			});
			expect('data' in collections && Array.isArray(collections.data)).toBe(
				true,
			);
		} finally {
			await database.cleanup();
		}
	},
);
