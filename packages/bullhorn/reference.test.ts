import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { exchangeBullhornSession } from './auth';
import { bullhornEndpointsNested } from './endpoints/catalog';
import type { BullhornContext } from './index';
import { bullhorn } from './index';

const rest = 'https://rest42.bullhornstaffing.com/rest-services/e999';
const ctx = {
	key: JSON.stringify({ token: 'unit-rest-token', baseUrl: rest }),
	options: {},
} as BullhornContext;
function op(name: string) {
	let node: unknown = bullhornEndpointsNested;
	for (const part of name.split('.'))
		node = (node as Record<string, unknown>)[part];
	if (typeof node !== 'function')
		throw new Error('Missing Bullhorn operation ' + name);
	return node as (context: BullhornContext, args: unknown) => Promise<unknown>;
}
function response(body: unknown, status = 200) {
	return new Response(body === null ? null : JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json' },
	});
}
it('logs in on the documented REST host and uses the returned session header for candidate reads', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response({ BhRestToken: 'unit-rest-token', restUrl: rest + '/' }),
		)
		.mockResolvedValueOnce(
			response({
				data: { id: 5059165, firstName: 'Alanzo', lastName: 'Smith' },
			}),
		)
		.mockResolvedValueOnce(response({ data: { id: 5059165 } }));
	const api = createCorsair({
		plugins: [bullhorn({ key: 'unit-oauth', dataCenter: 'east' })],
	}).bullhorn.api;
	const args = {
		id: 5059165,
		fields: ['id', 'firstName', 'lastName'] as (
			| 'id'
			| 'firstName'
			| 'lastName'
		)[],
	};
	await expect(api.candidates.get(args)).resolves.toHaveProperty(
		'data.id',
		5059165,
	);
	await api.candidates.get(args);
	const login = new URL(String(mock.mock.calls[0]?.[0]));
	expect(login.origin + login.pathname).toBe(
		'https://rest-east.bullhornstaffing.com/rest-services/login',
	);
	expect(login.searchParams.get('access_token')).toBe('unit-oauth');
	expect(login.searchParams.get('version')).toBe('2.0');
	expect(mock.mock.calls[0]?.[1]?.method).toBe('POST');
	const request = new URL(String(mock.mock.calls[1]?.[0]));
	expect(request.origin + request.pathname).toBe(
		rest + '/entity/Candidate/5059165',
	);
	expect(request.searchParams.get('fields')).toBe('id,firstName,lastName');
	expect(new Headers(mock.mock.calls[1]?.[1]?.headers).get('bhresttoken')).toBe(
		'unit-rest-token',
	);
	expect(mock).toHaveBeenCalledTimes(3);
});
it('rejects a REST login redirect outside the Bullhorn hosts', async () => {
	const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 307,
			headers: { location: 'https://external.test/rest-services/login' },
		}),
	);
	await expect(exchangeBullhornSession('unit-access', 'east')).rejects.toThrow(
		/Invalid Bullhorn login redirect/,
	);
	expect(mock).toHaveBeenCalledTimes(1);
});

it('paginates candidate search using the documented start and count', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response({
				total: 2,
				start: 0,
				count: 1,
				data: [{ id: 5, lastName: 'Smith' }],
			}),
		)
		.mockResolvedValueOnce(
			response({
				total: 2,
				start: 1,
				count: 1,
				data: [{ id: 8, lastName: 'Young' }],
			}),
		);
	const list = op('candidates.list');
	const first = await list(ctx, {
		query: 'lastName:Smith',
		fields: ['id', 'lastName'],
		count: 1,
		start: 0,
	});
	expect(first).toHaveProperty('data.0.id', 5);
	const second = await list(ctx, {
		query: 'lastName:Smith',
		fields: ['id', 'lastName'],
		count: 1,
		start: 1,
	});
	expect(second).toHaveProperty('data.0.id', 8);
	const url = new URL(String(mock.mock.calls[1]?.[0]));
	expect(url.pathname).toBe('/rest-services/e999/search/Candidate');
	expect(url.searchParams.get('start')).toBe('1');
});

it('sends the published PUT candidate body and DELETE note ID', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			response({ changedEntityId: 1489, changeType: 'INSERT' }),
		)
		.mockResolvedValueOnce(response(null, 204));
	expect(
		await op('candidates.create')(ctx, {
			firstName: 'Alanzo',
			lastName: 'Smith',
		}),
	).toEqual({ changedEntityId: 1489, changeType: 'INSERT' });
	expect(mock.mock.calls[0]?.[0]).toBe(rest + '/entity/Candidate');
	expect(mock.mock.calls[0]?.[1]?.method).toBe('PUT');
	expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body))).toEqual({
		firstName: 'Alanzo',
		lastName: 'Smith',
	});
	await expect(op('notes.delete')(ctx, { id: 2552 })).resolves.toEqual({
		ok: true,
	});
	expect(mock.mock.calls[1]?.[0]).toBe(rest + '/entity/Note/2552');
	expect(mock.mock.calls[1]?.[1]?.method).toBe('DELETE');
});

it.each(['', ' '])(
	'keeps the vendor reason when the caller sends blank name/email values (%j)',
	async (value) => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				response(
					{ errorMessage: 'A last name is required.', errorCode: 400 },
					400,
				),
			);
		await expect(
			op('candidates.create')(ctx, { lastName: value }),
		).rejects.toThrow('Bullhorn 400: A last name is required.');
	},
);

it('uses the saved data-center value during a named tenant OAuth refresh', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'bullhorn', 'harbor');
		const corsair = createCorsair({
			plugins: [bullhorn({ dataCenter: 'east' })],
			database: db.db,
			multiTenancy: true,
			kek: '0123456789abcdef0123456789abcdef',
		});
		await corsair.keys.bullhorn.issue_new_dek();
		await corsair.keys.bullhorn.set_client_id('unit-app');
		await corsair.keys.bullhorn.set_client_secret('unit-client-secret');
		const tenant = corsair.withTenant('harbor').bullhorn;
		await tenant.keys.issue_new_dek();
		await tenant.keys.set_data_center('west');
		await tenant.keys.set_refresh_token('unit-refresh');
		await tenant.keys.set_expires_at(new Date(0).toISOString());
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				response({
					access_token: 'unit-next',
					refresh_token: 'unit-new-refresh',
					expires_in: 600,
				}),
			)
			.mockResolvedValueOnce(
				response({ BhRestToken: 'unit-west-session', restUrl: rest + '/' }),
			)
			.mockResolvedValueOnce(response({ data: { id: 5059165 } }));
		await tenant.api.candidates.get({ id: 5059165, fields: ['id'] });
		expect(String(mock.mock.calls[0]?.[0])).toBe(
			'https://auth-west.bullhornstaffing.com/oauth/token',
		);
		expect(
			Object.fromEntries(
				new URLSearchParams(String(mock.mock.calls[0]?.[1]?.body)),
			),
		).toMatchObject({
			grant_type: 'refresh_token',
			refresh_token: 'unit-refresh',
			client_id: 'unit-app',
		});
		expect(new URL(String(mock.mock.calls[1]?.[0])).hostname).toBe(
			'rest-west.bullhornstaffing.com',
		);
		expect(
			new Headers(mock.mock.calls[2]?.[1]?.headers).get('bhresttoken'),
		).toBe('unit-west-session');
	} finally {
		db.cleanup();
	}
});

it('refuses a data-call redirect without sending the session token again', async () => {
	const mock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 307,
			headers: { location: 'https://external.test/' },
		}),
	);
	await expect(
		op('candidates.get')(ctx, { id: 1, fields: ['id'] }),
	).rejects.toMatchObject({ status: 307 });
	expect(mock).toHaveBeenCalledTimes(1);
	expect(mock.mock.calls[0]?.[1]?.redirect).toBe('manual');
});

it('rejects a login redirect with no location', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 307 }));
	await expect(exchangeBullhornSession('unit-access')).rejects.toThrow(
		/Invalid Bullhorn login redirect/,
	);
	expect(mock).toHaveBeenCalledTimes(1);
});

it('invalidates a session rejected on a write without replaying that write', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response({ BhRestToken: 'unit-old', restUrl: rest }))
		.mockResolvedValueOnce(response({ errorMessage: 'Unauthorized' }, 401))
		.mockResolvedValueOnce(response({ BhRestToken: 'unit-new', restUrl: rest }))
		.mockResolvedValueOnce(
			response({ changedEntityId: 1, changeType: 'INSERT' }),
		);
	const api = createCorsair({ plugins: [bullhorn({ key: 'unit-access' })] })
		.bullhorn.api;
	await expect(
		api.candidates.create({ firstName: 'Taylor', lastName: 'Example' }),
	).rejects.toMatchObject({ status: 401 });
	expect(mock).toHaveBeenCalledTimes(2);
	await expect(
		api.candidates.create({ firstName: 'Taylor', lastName: 'Example' }),
	).resolves.toHaveProperty('changedEntityId', 1);
	expect(mock).toHaveBeenCalledTimes(4);
	expect(new Headers(mock.mock.calls[3]?.[1]?.headers).get('bhresttoken')).toBe(
		'unit-new',
	);
});

it('uses the inline token for an empty default account and prefers stored OAuth', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'bullhorn', 'default');
		const corsair = createCorsair({
			plugins: [bullhorn({ key: 'mock-inline', dataCenter: 'east' })],
			database: db.db,
			kek: Buffer.alloc(32, 51).toString('base64'),
		});
		const app = corsair.keys.bullhorn;
		await app.issue_new_dek();
		await app.set_client_id('mock-app');
		await app.set_client_secret('mock-secret');
		const account = corsair.bullhorn;
		await account.keys.issue_new_dek();
		expect(await account.keys.get_access_token()).toBeNull();
		expect(await account.keys.get_data_center()).toBeNull();
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				response({ BhRestToken: 'mock-inline-session', restUrl: rest + '/' }),
			)
			.mockResolvedValueOnce(response({ data: { id: 1 } }))
			.mockResolvedValueOnce(
				response({ BhRestToken: 'mock-stored-session', restUrl: rest + '/' }),
			)
			.mockResolvedValueOnce(response({ data: { id: 1 } }));
		const args = { id: 1, fields: ['id'] as const };
		await expect(
			account.api.candidates.get({ ...args, fields: [...args.fields] }),
		).resolves.toHaveProperty('data.id', 1);
		await account.keys.set_access_token('mock-stored');
		await account.keys.set_expires_at(
			String(Math.floor(Date.now() / 1000) + 3600),
		);
		await expect(
			account.api.candidates.get({ ...args, fields: [...args.fields] }),
		).resolves.toHaveProperty('data.id', 1);
		const logins = mock.mock.calls
			.map(([url]) => new URL(String(url)))
			.filter((url) => url.pathname.endsWith('/login'));
		expect(logins.map((url) => url.searchParams.get('access_token'))).toEqual([
			'mock-inline',
			'mock-stored',
		]);
		expect(logins.map((url) => url.origin)).toEqual([
			'https://rest-east.bullhornstaffing.com',
			'https://rest-east.bullhornstaffing.com',
		]);
	} finally {
		db.cleanup();
	}
});
