import { createHmac } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { espocrmEndpointsNested } from './endpoints/catalog';
import type { EspoCrmContext } from './index';
import { espocrm } from './index';

const site = 'https://crm.acme.test/espo';
const key = 'unit-espo-key';
const id = '55643ca033f7ab4c5';
const options = { baseUrl: site };
const ctx = {
	key: JSON.stringify({ token: key, baseUrl: site }),
	options,
} as EspoCrmContext;

function endpoint(name: string) {
	let node: unknown = espocrmEndpointsNested;
	for (const part of name.split('.'))
		node = (node as Record<string, unknown>)[part];
	if (typeof node !== 'function') throw new Error('No endpoint ' + name);
	return node as (context: EspoCrmContext, args: unknown) => Promise<unknown>;
}

function response(body: unknown, status = 200) {
	return new Response(body === null ? null : JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json' },
	});
}

it('sends the published account filter and follows the next offset', async () => {
	const api = createCorsair({ plugins: [espocrm({ key, baseUrl: site })] })
		.espocrm.api;
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response({
				list: [
					{ id: 'someId1', name: 'Test 1' },
					{ id: 'someId2', name: 'Test 2' },
				],
				total: 2100,
			}),
		)
		.mockResolvedValueOnce(
			response({ list: [{ id: 'someId3', name: 'Test 3' }], total: 2100 }),
		);
	const first = await api.accounts.list({
		maxSize: 2,
		attributeSelect: ['name'],
		orderBy: 'name',
		order: 'asc',
		noTotal: 'false',
	});
	expect(first).toHaveProperty('total', 2100);
	const second = await api.accounts.list({ maxSize: 2, offset: 2 });
	expect(second).toHaveProperty('list.0.name', 'Test 3');
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(String(url).split('?')[0]).toBe(
		'https://crm.acme.test/espo/api/v1/Account',
	);
	expect(
		JSON.parse(new URL(String(url)).searchParams.get('searchParams') ?? ''),
	).toEqual({
		maxSize: 2,
		select: ['name'],
		orderBy: 'name',
		order: 'ASC',
	});
	expect(new Headers(init?.headers).get('x-api-key')).toBe(key);
	expect(new Headers(init?.headers).get('x-no-total')).toBe('false');
	expect(
		JSON.parse(
			new URL(String(fetchMock.mock.calls[1]?.[0])).searchParams.get(
				'searchParams',
			) ?? '',
		),
	).toEqual({ maxSize: 2, offset: 2 });
});

it('passes a documented nested where expression in the SDK JSON encoding', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response({ list: [], total: 0 }));
	await endpoint('accounts.list')(ctx, {
		whereGroup: [{ type: 'equals', attribute: 'phoneNumber', value: '+1' }],
	});
	const url = new URL(String(fetchMock.mock.calls[0]?.[0]));
	expect(url.pathname).toBe('/espo/api/v1/Account');
	expect(JSON.parse(url.searchParams.get('searchParams') ?? '')).toEqual({
		where: [{ type: 'equals', attribute: 'phoneNumber', value: '+1' }],
	});
});

it('creates an account with its unwrapped JSON object and reads the vendor ID', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response({ id, name: 'Acme' }));
	const result = await endpoint('accounts.create')(ctx, { name: 'Acme' });
	expect(result).toHaveProperty('id', id);
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://crm.acme.test/espo/api/v1/Account');
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'Acme' });
});

it('links and unlinks the specified account contact IDs', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(null, 204))
		.mockResolvedValueOnce(response(null, 204));
	await expect(
		endpoint('accounts.contacts.link')(ctx, {
			id,
			relatedIds: ['someId1', 'someId2'],
		}),
	).resolves.toEqual({ success: true });
	await expect(
		endpoint('accounts.contacts.unlink')(ctx, { id, relatedId: 'someId1' }),
	).resolves.toEqual({ success: true });
	for (const [url] of fetchMock.mock.calls)
		expect(String(url)).toBe(
			'https://crm.acme.test/espo/api/v1/Account/' + id + '/contacts',
		);
	expect(fetchMock.mock.calls[0]?.[1]?.method).toBe('POST');
	expect(fetchMock.mock.calls[1]?.[1]?.method).toBe('DELETE');
	expect(JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body))).toEqual({
		ids: ['someId1', 'someId2'],
	});
	expect(JSON.parse(String(fetchMock.mock.calls[1]?.[1]?.body))).toEqual({
		id: 'someId1',
	});
});

it('signs precisely the documented HMAC action and omits the plain key header', async () => {
	const secret = 'unit-espo-signing';
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(true));
	await expect(
		endpoint('accounts.delete')(
			{ ...ctx, key: JSON.stringify({ token: key, baseUrl: site, secret }) },
			{ id },
		),
	).resolves.toBe(true);
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://crm.acme.test/espo/api/v1/Account/' + id);
	expect(init?.method).toBe('DELETE');
	const headers = new Headers(init?.headers);
	expect(headers.get('x-api-key')).toBeNull();
	const expected = createHmac('sha256', secret)
		.update('DELETE /Account/' + id)
		.digest('hex');
	expect(headers.get('x-hmac-authorization')).toBe(
		Buffer.from(key + ':' + expected).toString('base64'),
	);
});

it.each(['', ' '])(
	'keeps an error readable with an empty name and identifier (%j)',
	async (value) => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				response({ message: 'Invalid search params JSON.' }, 400),
			);
		await expect(
			endpoint('accounts.list')(ctx, {
				textFilter: value,
				whereGroup: [{ type: 'equals', attribute: 'assignedUserId', value }],
			}),
		).rejects.toThrow('EspoCrm 400: Invalid search params JSON.');
	},
);

it('refuses an unknown nested field and empty link body before sending', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	await expect(
		endpoint('accounts.create')(ctx, {
			name: 'Acme',
			emailAddressData: [
				{ emailAddress: 'sales@example.org', primary: true, typo: true },
			],
		}),
	).rejects.toThrow(/emailAddressData/);
	await expect(endpoint('accounts.contacts.link')(ctx, { id })).rejects.toThrow(
		/exactly one/,
	);
	expect(fetchMock).not.toHaveBeenCalled();
});

it('omits returned API credentials in users, including nested values', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		response({
			id,
			name: 'Sales rep',
			apiKey: 'unit-vendor-minted',
			secretKey: 'unit-vendor-secret',
			connection: { accessToken: 'unit-connection' },
		}),
	);
	await expect(endpoint('users.get')(ctx, { id })).resolves.toEqual({
		id,
		name: 'Sales rep',
		connection: {},
	});
});

it('refuses a redirect without forwarding the API key to another origin', async () => {
	const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 307,
			headers: { Location: 'https://other.example.test/' },
		}),
	);
	await expect(endpoint('accounts.list')(ctx, {})).rejects.toMatchObject({
		status: 307,
	});
	expect(mock).toHaveBeenCalledTimes(1);
	expect(mock.mock.calls[0]?.[1]?.redirect).toBe('manual');
});

it('uses the inline key for an empty default account and prefers its stored key', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'espocrm', 'default');
		const corsair = createCorsair({
			plugins: [
				espocrm({
					key: 'mock-inline',
					baseUrl: 'https://override.example.com',
				}),
			],
			database: db.db,
			kek: Buffer.alloc(32, 51).toString('base64'),
		});
		await corsair.keys.espocrm.issue_new_dek();
		const account = corsair.espocrm;
		await account.keys.issue_new_dek();
		expect(await account.keys.get_base_url()).toBeNull();
		expect(await account.keys.get_api_key()).toBeNull();
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json({ list: [], total: 0 }));
		await account.api.accounts.list({});
		await account.keys.set_api_key('mock-stored');
		await account.api.accounts.list({});
		await account.keys.set_base_url('https://saved.example.com');
		await account.api.accounts.list({});
		expect(
			mock.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('x-api-key'),
			),
		).toEqual(['mock-inline', 'mock-stored', 'mock-stored']);
		expect(
			mock.mock.calls
				.map(([url]) => new URL(String(url)))
				.map((url) => url.origin),
		).toEqual([
			'https://override.example.com',
			'https://override.example.com',
			'https://saved.example.com',
		]);
	} finally {
		db.cleanup();
	}
});
