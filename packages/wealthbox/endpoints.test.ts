import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { wealthboxEndpointsNested } from './endpoints/catalog';
import { getWealthboxOutputSchema } from './endpoints/openapi-schema';
import type { WealthboxContext } from './index';
import { wealthbox } from './index';
import fixtures from './reference-fixtures.json';

const key = 'unit-wealthbox-token';
const ctx = {
	key: JSON.stringify({ token: key, oauth: false }),
	options: {},
} as WealthboxContext;

function endpoint(name: string) {
	let item: unknown = wealthboxEndpointsNested;
	for (const segment of name.split('.'))
		item = (item as Record<string, unknown>)[segment];
	if (typeof item !== 'function')
		throw new Error('Unknown Wealthbox operation ' + name);
	return item as (context: WealthboxContext, args: unknown) => Promise<unknown>;
}

function reply(
	body: unknown,
	status = 200,
	headers: Record<string, string> = {},
) {
	return new Response(body === null ? null : JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json', ...headers },
	});
}

describe('Wealthbox API v1 examples', () => {
	it.each(fixtures)(
		'$id sends the method, URL and body from the reference',
		async (fixture) => {
			const [status, body] = fixture.response[0] ?? [];
			const mock = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(reply(body, Number(status)));
			await endpoint(fixture.id)(ctx, fixture.args);
			expect(mock).toHaveBeenCalledTimes(1);
			const [url, init] = mock.mock.calls[0] ?? [];
			expect(String(url)).toBe(fixture.url);
			expect(init?.method).toBe(fixture.method);
			expect(new Headers(init?.headers).get('access_token')).toBe(key);
			expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(
				fixture.body,
			);
		},
	);
	it.each(fixtures)(
		'$id accepts each documented success body',
		({ id, response }) => {
			expect(response.length).toBeGreaterThan(0);
			for (const [, body] of response) {
				if (body !== null)
					expect(getWealthboxOutputSchema(id).safeParse(body).success).toBe(
						true,
					);
			}
		},
	);
});

it('follows a page of contacts with the documented pagination query', async () => {
	const api = createCorsair({ plugins: [wealthbox({ key })] }).wealthbox.api;
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			reply({ contacts: [{ id: 1, first_name: 'Kevin' }] }),
		)
		.mockResolvedValueOnce(
			reply({ contacts: [{ id: 2, first_name: 'Camille' }] }),
		);
	const first = await api.contacts.list({ page: 1, per_page: 50 });
	expect(first).toHaveProperty('contacts.0.id', 1);
	expect(await api.contacts.list({ page: 2, per_page: 50 })).toHaveProperty(
		'contacts.0.id',
		2,
	);
	const url = new URL(String(mock.mock.calls[1]?.[0]));
	expect(url.pathname).toBe('/v1/contacts');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		per_page: '50',
		page: '2',
	});
});

it('uses the options API key when the default account has no stored key', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'wealthbox', 'default');
		const corsair = createCorsair({
			plugins: [wealthbox({ key, baseUrl: 'https://override.example.com' })],
			database: db.db,
			kek: Buffer.alloc(32, 19).toString('base64'),
		});
		await corsair.keys.wealthbox.issue_new_dek();
		const keys = corsair.wealthbox.keys;
		await keys.issue_new_dek();
		expect(await keys.get_api_key()).toBeNull();
		const request = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(reply({ id: 1 }))
			.mockResolvedValueOnce(reply({ id: 1 }));
		await corsair.wealthbox.api.profile.get({});
		await keys.set_api_key('stored-wealthbox-token');
		await corsair.wealthbox.api.profile.get({});
		expect(
			request.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('access_token'),
			),
		).toEqual([key, 'stored-wealthbox-token']);
		expect(
			request.mock.calls
				.map(([url]) => new URL(String(url)))
				.map((url) => url.origin),
		).toEqual(['https://override.example.com', 'https://override.example.com']);
	} finally {
		db.cleanup();
	}
});

it('uses the OAuth bearer header without sending ACCESS_TOKEN', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply({ id: 1 }));
	await endpoint('profile.get')(
		{ ...ctx, key: JSON.stringify({ token: key, oauth: true }) },
		{},
	);
	const headers = new Headers(mock.mock.calls[0]?.[1]?.headers);
	expect(headers.get('authorization')).toBe('Bearer ' + key);
	expect(headers.get('access_token')).toBeNull();
});

it.each(['', ' '])(
	'keeps validation errors readable for blank free text and external IDs (%j)',
	async (value) => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				reply(
					{ success: false, errors: { last_name: ["can't be blank"] } },
					422,
				),
			);
		await expect(
			endpoint('contacts.create')(ctx, {
				first_name: value,
				last_name: value,
				external_unique_id: value,
			}),
		).rejects.toThrow(/last_name: can't be blank/);
	},
);

it('keeps a five-minute quota refusal without retrying', async () => {
	const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		reply({ success: false, errors: ['Rate limit exceeded'] }, 429, {
			'Retry-After': '300',
		}),
	);
	await expect(endpoint('profile.get')(ctx, {})).rejects.toMatchObject({
		status: 429,
		retryAfter: 300_000,
		message: 'Wealthbox 429: Rate limit exceeded',
	});
	expect(mock).toHaveBeenCalledTimes(1);
});

it('rejects an undeclared nested contact field before sending a write', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	await expect(
		endpoint('contacts.create')(ctx, {
			first_name: 'Kevin',
			last_name: 'Anderson',
			occupation: { name: 'Manager', unexpected: true },
		}),
	).rejects.toThrow(/occupation/);
	expect(mock).not.toHaveBeenCalled();
});

it('masks government and bank identifiers from contacts', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		reply({
			id: 1,
			first_name: 'Kevin',
			passport_number: 'unit-id',
			drivers_license: { number: 'unit-license' },
			custom_fields: [
				{ name: 'Social Security Number', value: 'unit-tax' },
				{ label: 'SSN', value: 'unit-ssn' },
			],
			accounts: [{ bank_account_number: 'unit-bank', name: 'Savings' }],
		}),
	);
	await expect(endpoint('contacts.get')(ctx, { id: 1 })).resolves.toEqual({
		id: 1,
		first_name: 'Kevin',
		custom_fields: [{ name: 'Social Security Number' }, { label: 'SSN' }],
		accounts: [{ name: 'Savings' }],
	});
});

it('retries an OAuth read with a refreshed bearer credential after a 401', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'wealthbox', 'harbor');
		const corsair = createCorsair({
			plugins: [wealthbox({ authType: 'oauth_2' })],
			database: db.db,
			kek: Buffer.alloc(32, 31).toString('base64'),
			multiTenancy: true,
		});
		const app = corsair.keys.wealthbox;
		const connected = corsair.withTenant('harbor').wealthbox;
		await app.issue_new_dek();
		await app.set_client_id('unit-client');
		await app.set_client_secret('unit-secret');
		await connected.keys.issue_new_dek();
		await connected.keys.set_access_token('unit-old');
		await connected.keys.set_refresh_token('unit-refresh');
		await connected.keys.set_expires_at(
			String(Math.floor(Date.now() / 1000) + 3600),
		);
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(reply({ message: 'Expired token' }, 401))
			.mockResolvedValueOnce(
				reply({ access_token: 'unit-new', expires_in: 3600 }),
			)
			.mockResolvedValueOnce(reply({ id: 1 }));
		await expect(connected.api.profile.get({})).resolves.toMatchObject({
			id: 1,
		});
		expect(mock).toHaveBeenCalledTimes(3);
		expect(
			new Headers(mock.mock.calls[2]?.[1]?.headers).get('authorization'),
		).toBe('Bearer unit-new');
	} finally {
		db.cleanup();
	}
});
