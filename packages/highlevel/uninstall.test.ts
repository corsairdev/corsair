import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { highlevel } from './index';
import { uninstallHighLevelApp } from './uninstall';

// `unknown` because a test token's claims are free-form JSON.
function jwt(claims: Record<string, unknown>): string {
	// `unknown` because each part is any JSON value.
	const part = (value: unknown) =>
		Buffer.from(JSON.stringify(value)).toString('base64url');
	return `${part({ alg: 'RS256', typ: 'JWT' })}.${part(claims)}.signature`;
}

const AGENCY = jwt({
	authClass: 'Company',
	authClassId: 'Comp4ny1d',
	oauthMeta: { client: 'app123', clientKey: 'app123-abc' },
});
const SUB_ACCOUNT = jwt({
	authClass: 'Location',
	authClassId: 'Loc4t10n1',
	oauthMeta: { clientKey: 'app123-abc' },
});
const UNINSTALL =
	'https://services.leadconnectorhq.com/marketplace/app/app123/installations';
const TOKEN_URL = 'https://services.leadconnectorhq.com/oauth/token';

type Call = {
	url: string;
	method: string;
	headers: Record<string, string>;
	body: string;
};
let calls: Call[] = [];

function answer(respond: (call: Call) => Response) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		const call = {
			url: String(input),
			method: init?.method ?? 'GET',
			headers,
			body: String(init?.body ?? ''),
		};
		calls.push(call);
		return respond(call);
	});
}

// `unknown` because each case answers its own JSON body.
const json = (status: number, body: unknown) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json' },
	});

beforeEach(() => {
	calls = [];
});
afterEach(() => {
	jest.restoreAllMocks();
});

describe('uninstallHighLevelApp', () => {
	it('uninstalls from the sub-account a Location token belongs to', async () => {
		answer(() => json(200, { success: true }));
		await expect(uninstallHighLevelApp(SUB_ACCOUNT)).resolves.toBe('revoked');
		expect(calls).toEqual([
			{
				url: UNINSTALL,
				method: 'DELETE',
				headers: expect.objectContaining({
					authorization: `Bearer ${SUB_ACCOUNT}`,
					version: 'v3',
					'content-type': 'application/json',
				}),
				body: JSON.stringify({
					locationId: 'Loc4t10n1',
					reason: 'Disconnected in Corsair by the user',
				}),
			},
		]);
	});

	it('uninstalls from the agency (and its sub-accounts) for a Company token', async () => {
		answer(() => json(200, { success: true }));
		await expect(uninstallHighLevelApp(AGENCY)).resolves.toBe('revoked');
		expect(calls.map((c) => [c.url, c.method, c.body])).toEqual([
			[
				UNINSTALL,
				'DELETE',
				JSON.stringify({
					companyId: 'Comp4ny1d',
					reason: 'Disconnected in Corsair by the user',
				}),
			],
		]);
	});

	it('skips a Private Integration Token or API key: no app install to end', async () => {
		answer(() => json(200, { success: true }));
		await expect(uninstallHighLevelApp('pit-1234-abcd')).resolves.toBe(
			'noToken',
		);
		await expect(uninstallHighLevelApp(undefined)).resolves.toBe('noToken');
		await expect(uninstallHighLevelApp('')).resolves.toBe('noToken');
		expect(calls).toEqual([]);
	});

	it('counts a refusal as failed', async () => {
		answer(() => json(401, { message: 'The token is not authorized' }));
		await expect(uninstallHighLevelApp(SUB_ACCOUNT)).resolves.toBe('failed');
	});

	it('counts a 2xx that says success: false as failed', async () => {
		answer(() => json(200, { success: false }));
		await expect(uninstallHighLevelApp(AGENCY)).resolves.toBe('failed');
	});

	it('fails without calling when the token names no app or no account', async () => {
		answer(() => json(200, { success: true }));
		await expect(
			uninstallHighLevelApp(jwt({ authClass: 'Location', authClassId: 'L1' })),
		).resolves.toBe('failed');
		await expect(
			uninstallHighLevelApp(
				jwt({
					authClass: 'User',
					authClassId: 'U1',
					oauthMeta: { client: 'a' },
				}),
			),
		).resolves.toBe('failed');
		expect(calls).toEqual([]);
	});

	it('passes the abort signal on', async () => {
		answer(() => json(200, { success: true }));
		const controller = new AbortController();
		await uninstallHighLevelApp(SUB_ACCOUNT, controller.signal);
		const init = (globalThis.fetch as jest.Mock).mock.calls[0][1];
		expect(init.signal).toBe(controller.signal);
	});
});

describe('manage.disconnect with revoke on HighLevel', () => {
	const KEK = '0123456789abcdef0123456789abcdef';

	async function setup(token: { access: string; expiresAt: number }) {
		const testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'highlevel', 'acme');
		const corsair = createCorsair({
			plugins: [highlevel({ authType: 'oauth_2' })],
			database: testDb.db,
			kek: KEK,
			multiTenancy: true,
		});
		// createCorsair takes a Kysely instance for Postgres; this one is SQLite,
		// which has no FOR UPDATE (disconnect's lock), so say so.
		(corsair as unknown as Record<symbol, { database: { isPg: boolean } }>)[
			Symbol.for('corsair:internal')
		]!.database.isPg = false;
		await corsair.keys.highlevel.issue_new_dek();
		await corsair.keys.highlevel.set_client_id('client-1');
		await corsair.keys.highlevel.set_client_secret('secret-1');
		const scoped = corsair.withTenant('acme');
		await scoped.highlevel.keys.issue_new_dek();
		await scoped.highlevel.keys.set_access_token(token.access);
		await scoped.highlevel.keys.set_refresh_token('refresh-1');
		await scoped.highlevel.keys.set_expires_at(String(token.expiresAt));
		const accounts = () =>
			testDb.db.selectFrom('corsair_accounts').select('id').execute();
		return { corsair, testDb, accounts };
	}

	it('uninstalls with the stored token, then removes the account', async () => {
		const { corsair, testDb, accounts } = await setup({
			access: SUB_ACCOUNT,
			expiresAt: Math.floor(Date.now() / 1000) + 3600,
		});
		answer(() => json(200, { success: true }));
		const result = await corsair.manage.disconnect({
			tenantId: 'acme',
			plugin: 'highlevel',
			revoke: true,
		});
		expect(result).toEqual({
			ok: true,
			disconnected: true,
			revoke: { revoked: 1, shared: 0, failed: 0, noToken: 0 },
		});
		expect(calls.map((c) => [c.method, c.url, c.body])).toEqual([
			[
				'DELETE',
				UNINSTALL,
				JSON.stringify({
					locationId: 'Loc4t10n1',
					reason: 'Disconnected in Corsair by the user',
				}),
			],
		]);
		expect(await accounts()).toEqual([]);
		testDb.cleanup();
	});

	it('refreshes an expired token first, as an endpoint call would', async () => {
		const { corsair, testDb } = await setup({
			access: jwt({ authClass: 'Location', authClassId: 'Old' }),
			expiresAt: Math.floor(Date.now() / 1000) - 60,
		});
		answer((call) =>
			call.url === TOKEN_URL
				? json(200, {
						access_token: SUB_ACCOUNT,
						refresh_token: 'refresh-2',
						expires_in: 86399,
					})
				: json(200, { success: true }),
		);
		const result = await corsair.manage.disconnect({
			tenantId: 'acme',
			plugin: 'highlevel',
			revoke: true,
		});
		expect(result.revoke?.revoked).toBe(1);
		expect(calls.map((c) => c.url)).toEqual([TOKEN_URL, UNINSTALL]);
		expect(calls[1]?.headers.authorization).toBe(`Bearer ${SUB_ACCOUNT}`);
		testDb.cleanup();
	});

	it('a refused uninstall is counted and the account is still removed', async () => {
		const { corsair, testDb, accounts } = await setup({
			access: AGENCY,
			expiresAt: Math.floor(Date.now() / 1000) + 3600,
		});
		answer(() => json(403, { message: 'scope not authorized' }));
		const result = await corsair.manage.disconnect({
			tenantId: 'acme',
			plugin: 'highlevel',
			revoke: true,
		});
		expect(result).toEqual({
			ok: true,
			disconnected: true,
			revoke: { revoked: 0, shared: 0, failed: 1, noToken: 0 },
		});
		expect(await accounts()).toEqual([]);
		testDb.cleanup();
	});

	it('without revoke, nothing is sent to HighLevel', async () => {
		const { corsair, testDb } = await setup({
			access: SUB_ACCOUNT,
			expiresAt: Math.floor(Date.now() / 1000) + 3600,
		});
		answer(() => json(200, { success: true }));
		const result = await corsair.manage.disconnect({
			tenantId: 'acme',
			plugin: 'highlevel',
		});
		expect(result).toEqual({ ok: true, disconnected: true });
		expect(calls).toEqual([]);
		testDb.cleanup();
	});
});
