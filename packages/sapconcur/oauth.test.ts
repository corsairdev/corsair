import { createCorsair, createIntegrationKeyManager } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { sapconcur } from './index';

const kek = '0123456789abcdef0123456789abcdef';
const eu2 = 'https://eu2.api.concursolutions.com';
const hub = {
	apiUrl: 'https://hub.test',
	projectApiKey: 'ck_prod_test',
	signingSecret: 'test-secret',
};

afterEach(() => jest.restoreAllMocks());

describe('sign-in addresses', () => {
	it.each([
		[undefined, 'us2'],
		['https://us2.api.concursolutions.com', 'us2'],
		['https://eu2.api.concursolutions.com/', 'eu2'],
		['https://www-apj1.api.concursolutions.com', 'apj1'],
	])(
		'signs in and trades the code in one data center: %s',
		(geolocation, id) => {
			expect(sapconcur({ geolocation }).oauthConfig).toMatchObject({
				authUrl: `https://www-${id}.api.concursolutions.com/oauth2/v0/authorize`,
				tokenUrl: `https://${id}.api.concursolutions.com/oauth2/v0/token`,
			});
		},
	);

	it.each([
		'https://eu2.api.concursolutions.com.evil.test',
		// No OAuth path works there.
		'https://glz.api.concursolutions.com',
	])('refuses %s', (geolocation) => {
		expect(() => sapconcur({ geolocation })).toThrow('geolocation');
	});
});

/** An account as Cloud keeps it: Hub has the app's secret, the SDK does not. */
async function cloudAccount(expiresAt: number, tenantId = 'default') {
	const env = createTestDatabase();
	await createIntegrationAndAccount(env.db, 'sapconcur', tenantId);
	await createIntegrationKeyManager({
		authType: 'oauth_2',
		integrationName: 'sapconcur',
		kek,
		database: { db: env.db, isPg: false } as Parameters<
			typeof createIntegrationKeyManager
		>[0]['database'],
	}).issue_new_dek();
	const { keys } = createCorsair({
		plugins: [sapconcur()],
		database: env.db,
		kek,
		multiTenancy: true,
	}).withTenant(tenantId).sapconcur;
	await keys.issue_new_dek();
	await keys.set_access_token('old-access');
	await keys.set_refresh_token('old-refresh');
	await keys.set_expires_at(String(expiresAt));
	await keys.set_geolocation(eu2);
	const ctx = {
		keys,
		hub,
		tenantId,
		authType: 'oauth_2',
		options: {},
		// The key builder sets this; core calls it when SAP answers 401.
		_refreshAuth: undefined as (() => Promise<string>) | undefined,
	};
	const token = async () =>
		JSON.parse(
			// Safe: the fields the key builder reads are set above.
			await sapconcur().keyBuilder!(ctx as never, 'endpoint'),
		);
	const renew = async () => JSON.parse(await ctx._refreshAuth!());
	return { env, keys, token, renew };
}

const now = () => Math.floor(Date.now() / 1000);

function hubRenews() {
	return jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
		Response.json({
			access_token: 'new-access',
			refresh_token: 'new-refresh',
			expires_in: 3600,
		}),
	);
}

const renewed = { accessToken: 'new-access', origin: eu2 };

describe('renewal when Hub holds the app secret', () => {
	it('renews an expired token through Hub', async () => {
		const { env, keys, token } = await cloudAccount(1);
		try {
			const fetch = hubRenews();
			expect(await token()).toEqual(renewed);
			expect(fetch).toHaveBeenCalledTimes(1);
			const [url, init] = fetch.mock.calls[0]!;
			expect(String(url)).toBe('https://hub.test/oauth/refresh');
			expect(JSON.parse(String(init?.body))).toMatchObject({
				plugin: 'sapconcur',
				refresh_token: 'old-refresh',
			});
			expect(await keys.get_access_token()).toBe('new-access');
			expect(await keys.get_refresh_token()).toBe('new-refresh');
		} finally {
			env.cleanup();
		}
	});

	it('renews for a tenant named like the lock', async () => {
		const { env, token } = await cloudAccount(1, 'oauth');
		try {
			hubRenews();
			expect(await token()).toEqual(renewed);
		} finally {
			env.cleanup();
		}
	});

	it('renews a token once when SAP refuses it before it expires', async () => {
		const { env, token, renew } = await cloudAccount(now() + 3600);
		try {
			const fetch = hubRenews();
			expect(await token()).toEqual({ accessToken: 'old-access', origin: eu2 });
			expect(fetch).not.toHaveBeenCalled();
			expect(await renew()).toEqual(renewed);
			expect(fetch).toHaveBeenCalledTimes(1);
		} finally {
			env.cleanup();
		}
	});

	it('renews an expired token once when SAP also refuses it', async () => {
		const { env, keys, token, renew } = await cloudAccount(now() + 3600);
		try {
			const fetch = hubRenews();
			await token();
			await keys.set_expires_at('1');
			expect(await renew()).toEqual(renewed);
			expect(fetch).toHaveBeenCalledTimes(1);
		} finally {
			env.cleanup();
		}
	});
});

it.each([
	[undefined, 'https://us2.api.concursolutions.com'],
	[eu2, eu2],
])(
	'calls where a named tenant signed in when none is stored: %s',
	async (geolocation, origin) => {
		const env = createTestDatabase();
		try {
			await createIntegrationAndAccount(env.db, 'sapconcur', 'acme');
			const plugin = sapconcur({ geolocation });
			const { keys } = createCorsair({
				plugins: [plugin],
				database: env.db,
				kek,
				multiTenancy: true,
			}).withTenant('acme').sapconcur;
			await keys.issue_new_dek();
			await keys.set_access_token('access');
			const ctx = {
				keys,
				tenantId: 'acme',
				authType: 'oauth_2',
				options: { geolocation },
			};
			expect(
				JSON.parse(await plugin.keyBuilder!(ctx as never, 'endpoint')),
			).toEqual({ accessToken: 'access', origin });
		} finally {
			env.cleanup();
		}
	},
);
