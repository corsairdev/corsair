import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { tickettailor } from './index';

const key = process.env.TICKETTAILOR_API_KEY?.trim();
if (!key)
	process.stderr.write(
		'Skipping Ticket Tailor live tests. Set TICKETTAILOR_API_KEY to run them.\n',
	);

(key ? describe : describe.skip)('Ticket Tailor live reads', () => {
	it('checks the stored key and reads a page for each available role', async () => {
		if (!key) throw new Error('Missing Ticket Tailor test key');
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'tickettailor');
			const { tickettailor: account } = createCorsair({
				plugins: [tickettailor()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_api_key(key);
			const { api } = account;
			const { roles } = await api.account.getApiKey({});
			expect(Array.isArray(roles)).toBe(true);
			const can = (...allowed: string[]) =>
				roles.includes('admin') || allowed.some((role) => roles.includes(role));
			if (can('event_manager', 'event_readonly')) {
				expect(Array.isArray((await api.events.list({ limit: 1 })).data)).toBe(
					true,
				);
				expect(
					Array.isArray((await api.eventSeries.list({ limit: 1 })).data),
				).toBe(true);
			}
			if (can('order_manager', 'order_readonly')) {
				expect(Array.isArray((await api.orders.list({ limit: 1 })).data)).toBe(
					true,
				);
				expect(
					Array.isArray((await api.ordersV2.list({ limit: 1 })).data),
				).toBe(true);
			}
			if (can('membership_manager')) {
				expect(
					Array.isArray((await api.membershipTypes.list({ limit: 1 })).data),
				).toBe(true);
			}
		} finally {
			cleanup();
		}
	}, 120000);
});
