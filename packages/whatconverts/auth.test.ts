import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { whatconverts } from './index';

it('uses a complete credential pair from the same account', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'whatconverts');
		const row = await db
			.selectFrom('corsair_accounts')
			.selectAll()
			.executeTakeFirstOrThrow();
		await db
			.insertInto('corsair_accounts')
			.values({ ...row, id: 'north-account', tenant_id: 'north' })
			.execute();
		const app = createCorsair({
			plugins: [
				whatconverts({ key: 'default-token', secret: 'default-secret' }),
			],
			multiTenancy: true,
			database: db,
			kek: Buffer.alloc(32, 4).toString('base64'),
		});
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json({ leads: [] }));
		const primary = app.withTenant('default').whatconverts;
		await primary.keys.issue_new_dek();
		await primary.keys.set_api_key('stored-token');
		await expect(primary.api.leads.list({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		expect(wire).not.toHaveBeenCalled();
		await primary.keys.set_api_secret('stored-secret');
		await primary.api.leads.list({});
		const north = app.withTenant('north').whatconverts;
		await north.keys.issue_new_dek();
		await north.keys.set_api_key('north-token');
		await expect(north.api.leads.list({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		await expect(
			app
				.withTenant('default', { accounts: { whatconverts: 'missing' } })
				.whatconverts.api.leads.list({}),
		).rejects.toThrow();
		await north.keys.set_api_secret('north-secret');
		await north.api.leads.list({});
		expect(
			wire.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('authorization'),
			),
		).toEqual(
			['stored-token:stored-secret', 'north-token:north-secret'].map(
				(v) => 'Basic ' + Buffer.from(v).toString('base64'),
			),
		);
	} finally {
		cleanup();
	}
});
it('omits private links and keeps response data that is safe to use', async () => {
	const api = createCorsair({
		plugins: [whatconverts({ key: 'fixture', secret: 'sample' })],
	}).whatconverts.api;
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			lead_id: 9,
			recording: 'sensitive',
			landing_url: 'sensitive',
			play_voicemail: 'sensitive',
			token: 'sensitive',
			customer_journey: [{ page_views: [{ order: 1, page_url: 'sensitive' }] }],
		}),
	);
	expect(await api.leads.get({ lead_id: '9' })).toEqual({
		lead_id: 9,
		customer_journey: [{ page_views: [{ order: 1 }] }],
	});
	await expect(api.leads.list({ leads_per_page: 2501 })).rejects.toThrow();
	await expect(
		api.leads.list({ start_date: '2024-01-01', end_date: '2026-03-01' }),
	).rejects.toThrow();
	await expect(api.leads.update({ lead_id: 1 })).rejects.toThrow();
	await expect(api.leads.get({ lead_id: '../accounts' })).rejects.toThrow();
	expect(wire).toHaveBeenCalledTimes(1);
});
