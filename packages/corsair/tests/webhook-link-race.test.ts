import { createCorsair } from '../core';
import * as encryption from '../core/auth/encryption';
import { createAccountKeyManager } from '../core/auth/key-manager';
import type { CorsairPlugin } from '../core/plugins';
import { getCorsairInternal } from '../core/utils/corsair-instance';
import { setupCorsair } from '../setup';
import { setWebhookTenantLink } from '../webhooks/tenant-links';
import { createTestDatabase } from './setup-db';

const KEK = 'test-kek-with-at-least-32-characters!!';
const plugin: CorsairPlugin = {
	id: 'sample',
	options: { authType: 'managed' },
	authConfig: { managed: { account: [] } },
};

// A renewal stores the link while a call refreshes the token. The link write
// must not put back the refresh token the provider already replaced.
it.each([undefined, 'managed'] as const)(
	'keeps a token rotated while the link is saved (auth type %s)',
	async (authType) => {
		const env = createTestDatabase();
		try {
			const corsair = createCorsair({
				plugins: [plugin],
				database: env.db,
				kek: KEK,
				multiTenancy: true,
			});
			const database = getCorsairInternal(corsair).database!;
			database.isPg = false;
			await setupCorsair(corsair, { tenantId: 't1' });
			const keys = createAccountKeyManager({
				authType: 'managed',
				integrationName: plugin.id,
				tenantId: 't1',
				kek: KEK,
				database,
				extraAccountFields: ['team_id'],
			});
			await keys.saveManagedTokens!({
				access_token: 'old',
				refresh_token: 'spent',
			});
			// The link write opens the account's key after reading its row. Rotate
			// there. A write that locked the row makes the rotation wait for it.
			let rotation: Promise<void> | undefined;
			const open = encryption.decryptDEK;
			const spy = jest
				.spyOn(encryption, 'decryptDEK')
				.mockImplementation(async (...args) => {
					if (!rotation) {
						rotation = keys.saveManagedTokens!({
							access_token: 'new',
							refresh_token: 'rotated',
						});
						await Promise.race([
							rotation,
							new Promise((resolve) => setTimeout(resolve, 200)),
						]);
					}
					return open(...args);
				});
			await setWebhookTenantLink({
				database,
				kek: KEK,
				pluginId: plugin.id,
				tenantId: 't1',
				authType,
				link: { linkType: 'team_id', externalId: 'T1' },
			}).finally(() => spy.mockRestore());
			expect(rotation).toBeDefined();
			await rotation;
			expect(await keys.get_refresh_token()).toBe('rotated');
			expect(await keys.get_team_id()).toBe('T1');
		} finally {
			env.cleanup();
		}
	},
);
