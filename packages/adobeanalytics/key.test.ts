import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { adobeanalytics } from './index';

const TOKEN_URL = 'https://ims-na1.adobelogin.com/ims/token/v3';
const good = {
	imsUserId: '1B..OMITTED..01@AdobeID',
	imsOrgs: [
		{
			imsOrgId: 'EA..OMITTED..29@AdobeOrg',
			companies: [
				{
					globalCompanyId: 'testco0',
					companyName: 'Test Company',
					apiRateLimitPolicy: 'aa_api_tier10_tp',
				},
				{
					globalCompanyId: 'anothe0',
					companyName: 'Another Test Company',
					apiRateLimitPolicy: 'aa_api_tier10_tp',
				},
			],
		},
	],
};
// The shape in the vendor's sign-in guide.
const token = (value: string) =>
	Response.json({
		access_token: value,
		token_type: 'Bearer',
		expires_in: 3599,
	});
const mock = () => jest.spyOn(globalThis, 'fetch');
const signIns = (spy: ReturnType<typeof mock>) =>
	spy.mock.calls.filter(([url]) => String(url) === TOKEN_URL);
const form = (call: Parameters<typeof fetch>) =>
	Object.fromEntries(new URLSearchParams(String(call[1]?.body)));
// Tokens are kept per credential, so each test uses its own.
const client = (clientId?: string, key?: string) =>
	createCorsair({
		plugins: [adobeanalytics({ clientId, key, authType: 'api_key' })],
	}).adobeanalytics.api;

it('signs in once for calls that arrive together and keeps the token', async () => {
	const spy = mock().mockImplementation(async (url) =>
		String(url) === TOKEN_URL ? token('first') : Response.json(good),
	);
	const api = client('client-1', 'secret');
	await Promise.all([
		api.account.listCompanies({}),
		api.account.listCompanies({}),
	]);
	await api.account.listCompanies({});
	expect(signIns(spy)).toHaveLength(1);
	const [call] = signIns(spy);
	expect(call![1]?.method).toBe('POST');
	expect(call![1]?.redirect).toBe('error');
	expect(form(call!)).toMatchObject({
		grant_type: 'client_credentials',
		client_id: 'client-1',
		client_secret: 'secret',
		scope:
			'openid,AdobeID,read_organizations,additional_info.projectedProductContext,additional_info.job_function',
	});
	expect(
		new Headers(spy.mock.calls.at(-1)![1]?.headers).get('Authorization'),
	).toBe('Bearer first');
});
it('replaces a refused token once and gives up on the second refusal', async () => {
	let made = 0;
	const seen: (string | null)[] = [];
	mock().mockImplementation(async (url, init) => {
		if (String(url) === TOKEN_URL) return token('t' + ++made);
		const sent = new Headers(init?.headers).get('Authorization');
		seen.push(sent);
		return sent === 'Bearer t2'
			? Response.json(good)
			: Response.json({ error_code: '401013' }, { status: 401 });
	});
	const api = client('client-2', 'secret');
	await api.account.listCompanies({});
	expect(seen).toEqual(['Bearer t1', 'Bearer t2']);
	mock().mockImplementation(async (url) =>
		String(url) === TOKEN_URL
			? token('t' + ++made)
			: Response.json({ error_code: '401013' }, { status: 401 }),
	);
	await expect(
		client('client-3', 'secret').account.listCompanies({}),
	).rejects.toMatchObject({ status: 401 });
});
it.each([
	['invalid_client', 401],
	['invalid_client', 400],
])('reports %s with status %d as a failed sign-in', async (error, status) => {
	mock().mockImplementation(async () =>
		Response.json({ error, error_description: 'private' }, { status }),
	);
	const refused = await client('client-bad' + status, 'secret')
		.account.listCompanies({})
		.catch((e) => e);
	expect(refused).toMatchObject({ status: 401 });
	expect(refused.message).toContain('Check the client ID and client secret');
	expect(refused.message).not.toMatch(/private|client-bad/);
});
it('names what is missing or malformed before a request, without repeating it', async () => {
	const spy = mock();
	await expect(client('client').account.listCompanies({})).rejects.toThrow(
		'api_key',
	);
	await expect(
		client(undefined, 'secret').account.listCompanies({}),
	).rejects.toThrow('client_id');
	const error = await client('client', 'bad\nsecret')
		.account.listCompanies({})
		.catch((e) => e);
	expect(String(error)).toContain('api_key');
	expect(String(error)).not.toContain('bad');
	expect(spy).not.toHaveBeenCalled();
});
it.each(['api_key', 'client_id'] as const)(
	'uses no option beside a saved %s',
	async (saved) => {
		const db = createTestDatabase();
		const spy = mock().mockImplementation(async (url) =>
			String(url) === TOKEN_URL ? token('mixed') : Response.json(good),
		);
		try {
			await createIntegrationAndAccount(db.db, 'adobeanalytics', 'default');
			const app = createCorsair({
				plugins: [
					adobeanalytics({
						key: 'option',
						clientId: 'for-' + saved,
						authType: 'api_key',
					}),
				],
				database: db.db,
				kek: randomBytes(32).toString('base64'),
			});
			await app.keys.adobeanalytics.issue_new_dek();
			const { keys, api } = app.adobeanalytics;
			await keys.issue_new_dek();
			await api.account.listCompanies({});
			expect(form(signIns(spy)[0]!)).toMatchObject({
				client_id: 'for-' + saved,
				client_secret: 'option',
			});
			spy.mockClear();
			if (saved === 'api_key') await keys.set_api_key('stored');
			else await keys.set_client_id('stored');
			await expect(api.account.listCompanies({})).rejects.toThrow(
				saved === 'api_key' ? 'client_id' : 'api_key',
			);
			expect(spy).not.toHaveBeenCalled();
			await keys.set_api_key('stored');
			await keys.set_client_id('stored-' + saved);
			await api.account.listCompanies({});
			expect(form(signIns(spy)[0]!)).toMatchObject({
				client_id: 'stored-' + saved,
				client_secret: 'stored',
			});
		} finally {
			db.cleanup();
		}
	},
);
