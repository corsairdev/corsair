import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { blooio, exchangeBlooioCode } from './index';

const grant = {
	clientId: 'example-client',
	clientSecret: 'example-secret',
	redirectUri: 'https://example.test/callback',
	code: 'example-code',
	state: 'session-specific',
	expectedState: 'session-specific',
};
const tokens = {
	access_token: 'example-access',
	refresh_token: 'example-refresh',
	token_type: 'Bearer',
	expires_in: 3600,
	scope: 'channels:read',
};
const tokenUrl = 'https://api.blooio.com/oauth/token';

it('advertises OAuth alongside the default single-organization API key', () => {
	const plugin = blooio();
	expect(plugin.options?.authType).toBe('api_key');
	expect(plugin.authConfig).toEqual({
		api_key: {},
		oauth_2: { account: ['organization_id'] },
	});
	expect(plugin.oauthConfig).toMatchObject({
		authUrl: 'https://api.blooio.com/oauth/authorize',
		tokenUrl,
		requiresRegisteredRedirect: true,
		tokenAuthMethod: 'body',
	});
	expect(plugin.oauthConfig?.scopes).toEqual(
		expect.arrayContaining([
			'messages:write',
			'webhooks:write',
			'tickets:read',
			'calls:write',
			'numbers:manage',
		]),
	);
	expect(
		plugin.oauthConfig?.scopes.some((s) =>
			/^(apikeys|billing|members):/.test(s),
		),
	).toBe(false);
});
it('rejects a mismatched state and empty callback values before exchange', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	for (const changed of [
		{ state: 'wrong' },
		{ code: '' },
		{ expectedState: '', state: '' },
		{ clientSecret: '' },
	]) {
		await expect(exchangeBlooioCode({ ...grant, ...changed })).rejects.toThrow(
			'Invalid Blooio OAuth callback',
		);
	}
	expect(wire).not.toHaveBeenCalled();
});
it.each([undefined, 'v'.repeat(43)])(
	'exchanges the confidential grant using a JSON body and no redirects (case %#)',
	async (codeVerifier) => {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ ...tokens, extra: 'ignored' }));
		expect(await exchangeBlooioCode({ ...grant, codeVerifier })).toEqual(
			tokens,
		);
		const [url, init] = wire.mock.calls[0]!;
		expect(String(url)).toBe(tokenUrl);
		expect(init).toMatchObject({ method: 'POST', redirect: 'error' });
		expect(new Headers(init?.headers).get('content-type')).toBe(
			'application/json',
		);
		expect(JSON.parse(String(init?.body))).toStrictEqual({
			grant_type: 'authorization_code',
			client_id: grant.clientId,
			client_secret: grant.clientSecret,
			code: grant.code,
			redirect_uri: grant.redirectUri,
			...(codeVerifier ? { code_verifier: codeVerifier } : {}),
		});
	},
);
it.each([400, 500, 200])(
	'keeps token response diagnostics private on HTTP %s',
	async (status) => {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ error: grant.clientSecret, access_token: grant.clientSecret },
					{ status },
				),
			);
		await expect(exchangeBlooioCode(grant)).rejects.toThrow(
			/^Blooio OAuth exchange failed$/,
		);
		expect(wire).toHaveBeenCalledTimes(1);
	},
);

it('never substitutes the default API key when OAuth credentials are absent', async () => {
	const app = createCorsair({
		plugins: [blooio({ authType: 'oauth_2', key: 'default-api-key' })],
	});
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(app.blooio.api.channels.list({})).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	expect(wire).not.toHaveBeenCalled();
});

async function setup() {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'blooio', 'north');
		const app = createCorsair({
			plugins: [
				blooio({
					authType: 'oauth_2',
					key: 'default-api-key',
					permissions: { mode: 'open' },
				}),
			],
			database: db,
			kek: Buffer.alloc(32, 4).toString('base64'),
			multiTenancy: true,
			multiAccount: true,
		});
		await app.keys.blooio.issue_new_dek();
		await app.keys.blooio.set_client_id(grant.clientId);
		await app.keys.blooio.set_client_secret(grant.clientSecret);
		const account = app.withTenant('north', {
			accounts: { blooio: 'blooio-account' },
		}).blooio;
		await account.keys.issue_new_dek();
		await account.keys.set_access_token('old-access');
		await account.keys.set_refresh_token('old-refresh');
		return { account, cleanup };
	} catch (error) {
		cleanup();
		throw error;
	}
}

it('uses bearer auth without a header for one install and selects only the saved organization for several', async () => {
	const { account, cleanup } = await setup();
	try {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ data: [] }))
			.mockResolvedValueOnce(Response.json({ data: [] }));
		await account.api.channels.list({});
		await account.keys.set_organization_id('org_example');
		await account.api.channels.list({});
		expect(
			wire.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('X-Organization-Id'),
			),
		).toEqual([null, 'org_example']);
		for (const [url, init] of wire.mock.calls) {
			expect(String(url)).toBe('https://api.blooio.com/v4/channels');
			expect(new Headers(init?.headers).get('authorization')).toBe(
				'Bearer old-access',
			);
		}
		await account.keys.set_organization_id('org\r\nOther: injected');
		await expect(account.api.channels.list({})).rejects.toThrow(
			'Invalid Blooio organization ID',
		);
		expect(wire).toHaveBeenCalledTimes(2);
	} finally {
		cleanup();
	}
});

it.each(['expired', 'unauthorized'])(
	'renews a %s token, saves rotation and keeps the selected organization',
	async (mode) => {
		const { account, cleanup } = await setup();
		try {
			await account.keys.set_organization_id('org_selected');
			const wire = jest.spyOn(globalThis, 'fetch');
			if (mode === 'expired') await account.keys.set_expires_at('1');
			else wire.mockResolvedValueOnce(Response.json({}, { status: 401 }));
			wire
				.mockResolvedValueOnce(Response.json(tokens))
				.mockResolvedValueOnce(Response.json({ data: [] }));
			expect(await account.api.channels.list({})).toEqual({ data: [] });
			expect(wire).toHaveBeenCalledTimes(mode === 'expired' ? 2 : 3);
			const [renew, last] = wire.mock.calls.slice(-2);
			expect(String(renew?.[0])).toBe(tokenUrl);
			const headers = new Headers(renew?.[1]?.headers);
			expect(headers.get('Content-Type')).toBe('application/json');
			expect(headers.has('X-Organization-Id')).toBe(false);
			expect(JSON.parse(String(renew?.[1]?.body))).toEqual({
				client_id: grant.clientId,
				client_secret: grant.clientSecret,
				refresh_token: 'old-refresh',
				grant_type: 'refresh_token',
			});
			expect(new Headers(last?.[1]?.headers).get('authorization')).toBe(
				'Bearer ' + tokens.access_token,
			);
			expect(new Headers(last?.[1]?.headers).get('X-Organization-Id')).toBe(
				'org_selected',
			);
			expect(await account.keys.get_access_token()).toBe(tokens.access_token);
			expect(await account.keys.get_refresh_token()).toBe(tokens.refresh_token);
			expect(await account.keys.get_scope()).toBe(tokens.scope);
			expect(Number(await account.keys.get_expires_at())).toBeGreaterThan(
				Math.floor(Date.now() / 1000) + 3000,
			);
		} finally {
			cleanup();
		}
	},
);
it('does not refresh on a missing scope or replay a rejected message send', async () => {
	const { account, cleanup } = await setup();
	try {
		const wire = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({}, { status: 403 }))
			.mockResolvedValueOnce(Response.json({}, { status: 401 }));
		await expect(account.api.channels.list({})).rejects.toMatchObject({
			status: 403,
		});
		await expect(
			account.api.messages.send({
				body: { to: '+12025550123', text: 'Hello' },
			}),
		).rejects.toMatchObject({ status: 401 });
		expect(wire).toHaveBeenCalledTimes(2);
	} finally {
		cleanup();
	}
});
