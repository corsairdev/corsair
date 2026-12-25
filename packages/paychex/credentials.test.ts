import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { paychex } from './index';

const TOKEN_URL = 'https://api.paychex.com/auth/oauth/v2/token';
const good = {
	metadata: { contentItemCount: 1 },
	content: [
		{
			companyId: '99Z5V9BTI8J2FCGESC05',
			displayId: '09620579',
			legalName: 'Monsters, Inc',
			hasPermission: true,
			legalId: { legalIdType: 'FEIN', legalIdValue: '995886885' },
			communications: [
				{
					type: 'STREET_ADDRESS',
					usageType: 'BUSINESS',
					streetLineOne: 'Mike St',
					streetLineTwo: 'Sulley Ln',
					city: 'ANAHEIM',
					countrySubdivisionCode: 'CA',
					postalCode: '92802',
					postalCodeExtension: '7890',
					countryCode: 'US',
				},
			],
			links: [
				{
					rel: 'self',
					href: 'https://api.paychex.com/companies/99Z5V9BTI8J2FCGESC05',
				},
				{
					rel: 'workers',
					href: 'https://api.paychex.com/companies/99Z5V9BTI8J2FCGESC05/workers',
				},
			],
		},
	],
	links: [{ rel: 'self', href: 'https://api.paychex.com/companies' }],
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
	createCorsair({ plugins: [paychex({ clientId, key })] }).paychex.api;

it('signs in once for calls that arrive together and keeps the token', async () => {
	const spy = mock().mockImplementation(async (url) =>
		String(url) === TOKEN_URL ? token('first') : Response.json(good),
	);
	const api = client('client-1', 'secret');
	await Promise.all([
		api.companies.list({ offset: 0, limit: 100 }),
		api.companies.list({ offset: 0, limit: 100 }),
	]);
	await api.companies.list({ offset: 0, limit: 100 });
	expect(signIns(spy)).toHaveLength(1);
	const [call] = signIns(spy);
	expect(call![1]?.method).toBe('POST');
	expect(call![1]?.redirect).toBe('error');
	expect(form(call!)).toMatchObject({
		grant_type: 'client_credentials',
		client_id: 'client-1',
		client_secret: 'secret',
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
			: Response.json(
					{
						content: [],
						errors: [
							{
								code: 'API-103',
								description: 'Bearer token is expired or invalid.',
								resolution:
									'Use the authorization service to generate a new token.',
							},
						],
					},
					{ status: 401 },
				);
	});
	const api = client('client-2', 'secret');
	await api.companies.list({ offset: 0, limit: 100 });
	expect(seen).toEqual(['Bearer t1', 'Bearer t2']);
	mock().mockImplementation(async (url) =>
		String(url) === TOKEN_URL
			? token('t' + ++made)
			: Response.json(
					{
						content: [],
						errors: [
							{
								code: 'API-103',
								description: 'Bearer token is expired or invalid.',
								resolution:
									'Use the authorization service to generate a new token.',
							},
						],
					},
					{ status: 401 },
				),
	);
	await expect(
		client('client-3', 'secret').companies.list({ offset: 0, limit: 100 }),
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
		.companies.list({ offset: 0, limit: 100 })
		.catch((e) => e);
	expect(refused).toMatchObject({ status: 401 });
	expect(refused.message).toContain('Check the client ID and client secret');
	expect(refused.message).not.toMatch(/private|client-bad/);
});
it('names what is missing or malformed before a request, without repeating it', async () => {
	const spy = mock();
	await expect(
		client('client').companies.list({ offset: 0, limit: 100 }),
	).rejects.toThrow('api_key');
	await expect(
		client(undefined, 'secret').companies.list({ offset: 0, limit: 100 }),
	).rejects.toThrow('client_id');
	const error = await client('client', 'bad\nsecret')
		.companies.list({ offset: 0, limit: 100 })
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
			await createIntegrationAndAccount(db.db, 'paychex', 'default');
			const app = createCorsair({
				plugins: [paychex({ key: 'option', clientId: 'for-' + saved })],
				database: db.db,
				kek: randomBytes(32).toString('base64'),
			});
			await app.keys.paychex.issue_new_dek();
			const { keys, api } = app.paychex;
			await keys.issue_new_dek();
			await api.companies.list({ offset: 0, limit: 100 });
			expect(form(signIns(spy)[0]!)).toMatchObject({
				client_id: 'for-' + saved,
				client_secret: 'option',
			});
			spy.mockClear();
			if (saved === 'api_key') await keys.set_api_key('stored');
			else await keys.set_client_id('stored');
			await expect(
				api.companies.list({ offset: 0, limit: 100 }),
			).rejects.toThrow(saved === 'api_key' ? 'client_id' : 'api_key');
			expect(spy).not.toHaveBeenCalled();
			await keys.set_api_key('stored');
			await keys.set_client_id('stored-' + saved);
			await api.companies.list({ offset: 0, limit: 100 });
			expect(form(signIns(spy)[0]!)).toMatchObject({
				client_id: 'stored-' + saved,
				client_secret: 'stored',
			});
		} finally {
			db.cleanup();
		}
	},
);
