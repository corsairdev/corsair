import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { bandwidth } from './index';

const TOKEN_URL = 'https://api.bandwidth.com/api/v1/oauth2/token';
const good = {
	accountId: 14,
	associatedCatapultAccount: 'u-ertyhgfd12dcvdhnboklk',
	globalAccountNumber: 'BW-7123456',
	companyName: 'CWI Hosting',
	accountType: 'Business',
	customerSegment: 'Trial',
	status: 'Active',
	tiers: [0],
	address: {
		houseNumber: '123',
		houseSuffix: 'E',
		preDirectional: 'SE',
		streetName: 'Main',
		streetSuffix: 'St',
		postDirectional: 'NW',
		addressLine2: 'Apt 12B',
		city: 'Raleigh',
		stateCode: 'NC',
		zip: '27607',
		plusFour: '1234',
		county: 'Wake',
		country: 'United States',
		addressType: 'Billing',
	},
	linkedAddresses: [
		{
			addressId: 'daa9dd0f-de97-4103-8530-b31bf4be8fc0',
			addressType: 'Service',
			link: 'https://api.bandwidth.com/api/v2/accounts/14/addresses/daa9dd0f-de97-4103-8530-b31bf4be8fc0',
		},
	],
	contact: {
		firstName: 'Sanjay',
		lastName: 'Rao',
		phoneNumber: '+19195441234',
		email: 'srao@bandwidth.com',
	},
	altSpid: 'X455',
	spid: '9999',
	portCarrierType: 'WIRELINE',
	testAccount: false,
	supportLevel: 'Signature',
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
		plugins: [bandwidth({ clientId, key, accountId: '9900000' })],
	}).bandwidth.api;

it('signs in once for calls that arrive together and keeps the token', async () => {
	const spy = mock().mockImplementation(async (url) =>
		String(url) === TOKEN_URL ? token('first') : Response.json(good),
	);
	const api = client('client-1', 'secret');
	await Promise.all([api.account.get({}), api.account.get({})]);
	await api.account.get({});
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
						type: 'authentication-error',
						description: 'The bearer token is invalid.',
					},
					{ status: 401 },
				);
	});
	const api = client('client-2', 'secret');
	await api.account.get({});
	expect(seen).toEqual(['Bearer t1', 'Bearer t2']);
	mock().mockImplementation(async (url) =>
		String(url) === TOKEN_URL
			? token('t' + ++made)
			: Response.json(
					{
						type: 'authentication-error',
						description: 'The bearer token is invalid.',
					},
					{ status: 401 },
				),
	);
	await expect(
		client('client-3', 'secret').account.get({}),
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
		.account.get({})
		.catch((e) => e);
	expect(refused).toMatchObject({ status: 401 });
	expect(refused.message).toContain('Check the client ID and client secret');
	expect(refused.message).not.toMatch(/private|client-bad/);
});
it.each([429, 503])(
	'says to try later when the sign-in answers %d',
	async (status) => {
		mock().mockImplementation(async () => new Response('private', { status }));
		const busy = await client('client-busy' + status, 'secret')
			.account.get({})
			.catch((e) => e);
		expect(busy).toMatchObject({ status });
		expect(busy.body.message).toContain('Try again later');
		expect(busy.message).not.toMatch(/Check the|private/);
	},
);
it('names what is missing or malformed before a request, without repeating it', async () => {
	const spy = mock();
	await expect(client('client').account.get({})).rejects.toThrow('api_key');
	await expect(client(undefined, 'secret').account.get({})).rejects.toThrow(
		'client_id',
	);
	const error = await client('client', 'bad\nsecret')
		.account.get({})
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
			await createIntegrationAndAccount(db.db, 'bandwidth', 'default');
			const app = createCorsair({
				plugins: [
					bandwidth({
						key: 'option',
						clientId: 'for-' + saved,
						accountId: '9900000',
					}),
				],
				database: db.db,
				kek: randomBytes(32).toString('base64'),
			});
			await app.keys.bandwidth.issue_new_dek();
			const { keys, api } = app.bandwidth;
			await keys.issue_new_dek();
			await api.account.get({});
			expect(form(signIns(spy)[0]!)).toMatchObject({
				client_id: 'for-' + saved,
				client_secret: 'option',
			});
			spy.mockClear();
			if (saved === 'api_key') await keys.set_api_key('stored');
			else await keys.set_client_id('stored');
			await expect(api.account.get({})).rejects.toThrow(
				saved === 'api_key' ? 'account_id' : 'api_key',
			);
			expect(spy).not.toHaveBeenCalled();
			await keys.set_api_key('stored');
			await keys.set_client_id('stored-' + saved);
			await expect(api.account.get({})).rejects.toThrow('account_id');
			await keys.set_account_id('9900000');
			await api.account.get({});
			expect(form(signIns(spy)[0]!)).toMatchObject({
				client_id: 'stored-' + saved,
				client_secret: 'stored',
			});
		} finally {
			db.cleanup();
		}
	},
);
it.each(['', 'my account', '99/../1', '9900000?x=1'])(
	'refuses %j as an account number before a request',
	async (accountId) => {
		const spy = mock();
		const app = createCorsair({
			plugins: [bandwidth({ clientId: 'client', key: 'secret', accountId })],
		});
		await expect(app.bandwidth.api.account.get({})).rejects.toThrow(
			'account_id',
		);
		expect(spy).not.toHaveBeenCalled();
	},
);
