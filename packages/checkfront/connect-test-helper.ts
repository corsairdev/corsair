import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { checkfront } from './index';

const open: { cleanup: () => void }[] = [];
afterAll(() => {
	for (const db of open) db.cleanup();
});

/** A client with a saved sign-in, since Checkfront has no key to pass as an option. */
export async function connect(options: Parameters<typeof checkfront>[0]) {
	const db = createTestDatabase();
	open.push(db);
	await createIntegrationAndAccount(db.db, 'checkfront', 'default');
	const app = createCorsair({
		plugins: [checkfront({ ...options, authType: 'oauth_2' })],
		database: db.db,
		kek: '0123456789abcdef0123456789abcdef',
	});
	await app.keys.checkfront.issue_new_dek();
	await app.keys.checkfront.set_client_id('client');
	await app.keys.checkfront.set_client_secret('private');
	const { keys } = app.checkfront;
	await keys.issue_new_dek();
	await keys.set_access_token('granted');
	await keys.set_refresh_token('first');
	await keys.set_expires_at(String(Date.now() + 3_600_000));
	return app;
}
