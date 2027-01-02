import { setupCorsair } from 'corsair';
import { createCorsair } from 'corsair/core';
import { processManagedOAuthDelivery } from 'corsair/hub';
import { createTestDatabase } from 'corsair/tests';
import { expensify } from './index';

const REFUSED = {
	responseMessage: 'Authentication error',
	responseCode: 407,
};

/** A project with one-click Expensify. `wire` gets every call but Hub's reports. */
async function project() {
	const { db, cleanup } = createTestDatabase();
	const wire = jest
		.fn<ReturnType<typeof fetch>, Parameters<typeof fetch>>()
		.mockRejectedValue(new Error('Unexpected call'));
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (url, init) =>
			/hub\.test\/(connections\/report|.*tenant-link)/.test(String(url))
				? Response.json({ ok: true })
				: wire(url, init),
		);
	// Built first: whoever set up the plugin owns these, and a sign-in must not
	// send them.
	const options = {
		authType: 'managed' as const,
		partnerUserID: 'owner-id',
		partnerUserSecret: 'owner-secret',
	};
	const app = createCorsair({
		database: db,
		multiTenancy: true,
		kek: '0123456789abcdef0123456789abcdef',
		plugins: [expensify(options)],
		hub: {
			apiUrl: 'https://hub.test',
			projectApiKey: 'ck_prod_test',
			signingSecret: 'mock-secret',
		},
	});
	await setupCorsair(app, { tenantId: 'default', silent: true });
	return { app, wire, cleanup };
}

/** The credentials each Expensify job carried, or the address of any other call. */
function calls(wire: jest.Mock<ReturnType<typeof fetch>>) {
	return wire.mock.calls.map(([url, init]) =>
		init?.body instanceof URLSearchParams
			? JSON.parse(init.body.get('requestJobDescription') ?? '{}').credentials
			: String(url),
	);
}

describe('managed sign-in', () => {
	it('renews a token Expensify refuses, saves the new refresh token and reads again', async () => {
		const { app, wire, cleanup } = await project();
		try {
			await processManagedOAuthDelivery(app, {
				plugin: 'expensify',
				tenantId: 'acme',
				accessToken: 'first',
				refreshToken: 'refresh-1',
				expiresIn: 7200,
			});
			wire
				.mockResolvedValueOnce(Response.json(REFUSED))
				.mockResolvedValueOnce(
					Response.json({
						access_token: 'second',
						refresh_token: 'refresh-2',
						expires_in: 7200,
					}),
				)
				.mockResolvedValueOnce(
					Response.json({ responseCode: 200, policyList: [] }),
				);
			const account = app.withTenant('acme').expensify;
			await expect(account.api.policies.list({})).resolves.toMatchObject({
				policyList: [],
			});
			expect(calls(wire)).toEqual([
				{ authToken: 'first' },
				'https://hub.test/oauth/refresh',
				{ authToken: 'second' },
			]);
			// Expensify ends the old refresh token with each renewal.
			expect(await account.keys.get_refresh_token()).toBe('refresh-2');
		} finally {
			cleanup();
		}
	});

	it('asks a person who has not signed in to connect, and sends nothing', async () => {
		const { app, wire, cleanup } = await project();
		try {
			await expect(
				app.withTenant('someone-new').expensify.api.policies.list({}),
			).rejects.toThrow(/auth-missing/);
			expect(calls(wire).filter((call) => typeof call !== 'string')).toEqual(
				[],
			);
		} finally {
			cleanup();
		}
	});
});
