import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { argocd } from './index';

const key = process.env.ARGOCD_API_KEY?.trim();
const baseUrl = process.env.ARGOCD_BASE_URL?.trim();

const enabled = process.env.ARGOCD_LIVE === '1' && key && baseUrl;
if (!enabled)
	process.stderr.write(
		'Skipping ArgoCD live read. Set ARGOCD_LIVE=1 and the connection fields in the README.\n',
	);
(enabled ? it : it.skip)(
	'checks a temporary stored account',
	async () => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'argocd');
			const account = createCorsair({
				plugins: [argocd()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			}).argocd;
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key!);
			await account.keys.set_base_url(baseUrl!);
			expect(await account.api.session.current({})).toBeDefined();
		} finally {
			cleanup();
		}
	},
	90000,
);
