import {
	createCorsair,
	createCorsair as createCredentialTestClient,
} from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { zettle } from './index';

const clientId = '89f9d200-fb8a-11ea-adc1-0242ac120002';

describe('Zettle assertion authentication', () => {
	afterEach(() => jest.restoreAllMocks());

	it('exchanges the JWT assertion just once for concurrent requests and reuses the bearer', async () => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async (url) => {
				if (String(url) === 'https://oauth.zettle.com/token') {
					return Response.json({
						access_token: 'mock-access-token',
						expires_in: 7_200,
					});
				}
				return Response.json({ organizationUuid: clientId });
			});
		const c = createCorsair({
			plugins: [zettle({ key: 'mock-assertion', clientId })],
		});
		await Promise.all([
			c.zettle.api.account.get({}),
			c.zettle.api.account.get({}),
		]);
		const [url, init] = fetchMock.mock.calls[0] ?? [];
		expect(String(url)).toBe('https://oauth.zettle.com/token');
		expect(init?.body).toBeInstanceOf(URLSearchParams);
		const parameters = init?.body as URLSearchParams;
		expect(parameters.get('grant_type')).toBe(
			'urn:ietf:params:oauth:grant-type:jwt-bearer',
		);
		expect(parameters.get('client_id')).toBe(clientId);
		expect(parameters.get('assertion')).toBe('mock-assertion');
		expect(fetchMock).toHaveBeenCalledTimes(3);
		for (const [, opts] of fetchMock.mock.calls.slice(1)) {
			expect(new Headers(opts?.headers).get('Authorization')).toBe(
				'Bearer mock-access-token',
			);
		}
	});

	it('returns a sanitized assertion failure without forwarding it', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json(
				{
					error: 'invalid_grant',
					error_description: 'invalid mock-assertion',
				},
				{ status: 400 },
			),
		);
		const c = createCorsair({
			plugins: [zettle({ key: 'mock-assertion', clientId })],
		});
		const error = await c.zettle.api.account
			.get({})
			.catch((failure: unknown) => failure);
		expect(error).toMatchObject({
			status: 400,
			message: 'Zettle token exchange 400: invalid_grant',
		});
		expect(JSON.stringify(error)).not.toContain('mock-assertion');
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});
});

it('falls back to option credentials with a database and prefers stored credentials when present', async () => {
	const db = createTestDatabase();
	const optionKey = 'mock-option-credential';
	const storedKey = 'mock-stored-credential';
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({}));
	try {
		await createIntegrationAndAccount(db.db, 'zettle');
		const c = createCredentialTestClient({
			plugins: [zettle({ accessToken: optionKey })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const { keys } = c.zettle;
		await keys.issue_new_dek();
		expect(await keys.get_access_token()).toBeNull();
		await c.zettle.api.account.get({});
		await keys.set_access_token(storedKey);

		await c.zettle.api.account.get({});
		expect(fetchMock).toHaveBeenCalledTimes(2);
		for (const [i, key] of [optionKey, storedKey].entries()) {
			const init = fetchMock.mock.calls[i]?.[1];
			expect(new Headers(init?.headers).get('Authorization')).toEqual(
				`Bearer ${key}`,
			);
		}
	} finally {
		fetchMock.mockRestore();
		db.cleanup();
	}
});

it('uses the option client ID with a stored secret until the client ID is stored', async () => {
	const db = createTestDatabase();
	const credentials: string[] = [];
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (url, init) => {
			if (String(url).endsWith('/token')) {
				const form = init?.body as URLSearchParams;
				credentials.push(`${form.get('client_id')}:${form.get('assertion')}`);
				return Response.json({
					access_token: 'mock-exchanged-token',
					expires_in: 300,
				});
			}
			return Response.json({});
		});
	try {
		await createIntegrationAndAccount(db.db, 'zettle');
		const c = createCredentialTestClient({
			plugins: [
				zettle({ clientId: 'mock-option-app', key: 'mock-option-secret' }),
			],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const { keys } = c.zettle;
		await keys.issue_new_dek();
		await c.zettle.api.account.get({});
		await keys.set_api_key('mock-stored-secret');
		await c.zettle.api.account.get({});
		await keys.set_client_id('mock-stored-app');
		await c.zettle.api.account.get({});
		expect(credentials).toEqual([
			'mock-option-app:mock-option-secret',
			'mock-option-app:mock-stored-secret',
			'mock-stored-app:mock-stored-secret',
		]);
	} finally {
		fetchMock.mockRestore();
		db.cleanup();
	}
});
