import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';

export type AuthType = 'api_key' | 'managed' | 'oauth_2';

export type Sent = {
	url: string;
	method: string;
	headers: Headers;
	body: string;
};

/** Tokens and keys as a connected account stores them. */
export const STORED = { key: 'stored-key', token: 'old-token' };
export const FRESH = 'fresh-token';

const HUB = 'https://hub.test';
export const hub = {
	apiUrl: HUB,
	projectApiKey: 'test-project',
	signingSecret: 'test-secret',
};
export const kek = '0123456789abcdef0123456789abcdef';

/** A test database with the plugin's account in it. */
export async function accountDatabase(plugin: string) {
	const testDb = createTestDatabase();
	await createIntegrationAndAccount(testDb.db, plugin, 'default');
	return testDb;
}

/** Saves what a sign-in (or a pasted key) leaves on the account. */
// `unknown` because each auth type's key manager has its own setters, read here by name.
export async function saveCredentials(
	integrationKeys: unknown,
	accountKeys: unknown,
	authType: AuthType,
) {
	type Setters = Record<string, (value?: string) => Promise<void>>;
	const integration = integrationKeys as Setters;
	const account = accountKeys as Setters;
	await integration.issue_new_dek!();
	// Core keeps the app's credentials from the first account call, so they go in first.
	if (authType === 'oauth_2') {
		await integration.set_client_id!('own-client');
		await integration.set_client_secret!('own-secret');
	}
	await account.issue_new_dek!();
	if (authType === 'api_key') {
		await account.set_api_key!(STORED.key);
		return;
	}
	await account.set_access_token!(STORED.token);
	await account.set_refresh_token!('old-refresh');
	await account.set_expires_at!(String(Math.floor(Date.now() / 1000) + 3000));
}

/** Answers the vendor with `reply` and mints `fresh-token` where tokens are renewed. */
export function mockVendor(
	tokenUrl: string,
	reply: (sent: Sent) => Response | Promise<Response>,
) {
	const sent: Sent[] = [];
	const renewals: Sent[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const url = String(input);
		const request = {
			url,
			method: init?.method ?? 'GET',
			headers: new Headers(init?.headers),
			body: typeof init?.body === 'string' ? init.body : String(init?.body),
		};
		if (url === `${HUB}/oauth/refresh` || url === tokenUrl) {
			renewals.push(request);
			return Response.json({
				access_token: FRESH,
				refresh_token: 'next-refresh',
				expires_in: 3600,
			});
		}
		// Core also reports the connection to Hub. Only vendor calls count.
		if (new URL(url).origin === HUB) return Response.json({}, { status: 404 });
		sent.push(request);
		return reply(request);
	});
	return { sent, renewals };
}

export const bearer = (sent: Sent | undefined) =>
	sent?.headers.get('authorization');
