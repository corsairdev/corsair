import { createHash } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { sellsy } from './index';

const options = {
	clientId: 'mock-client-id',
	clientSecret: 'mock-client-secret',
};
const tokenUrl = 'https://login.sellsy.com/oauth2/access-tokens';
const base = 'https://api.sellsy.com/v2';
const token = (access_token = 'mock-access-token') =>
	Response.json({ access_token, expires_in: 86_400 });
const api = () => createCorsair({ plugins: [sellsy(options)] }).sellsy.api;

it('exchanges personal credentials and keeps both bracketed lists and the returned offset', async () => {
	const client = api();
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(token())
		.mockResolvedValueOnce(
			Response.json({
				data: [{ id: 42, name: 'Example Company' }],
				pagination: { limit: 1, count: 2, offset: 0, total: 2 },
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				data: [{ id: 43, name: 'Next Company' }],
				pagination: { limit: 1, count: 1, offset: 1, total: 2 },
			}),
		);
	for (const [offset, id] of [
		[0, 42],
		[1, 43],
	] as const) {
		await expect(
			client.companies.list({
				limit: 1,
				offset,
				embed: ['smart_tags', 'acl'],
				field: ['id', 'name', '_embed'],
			}),
		).resolves.toMatchObject({ data: [{ id }] });
	}
	const [url, auth] = mock.mock.calls[0] ?? [];
	expect(url).toBe(tokenUrl);
	expect(auth?.method).toBe('POST');
	expect(JSON.parse(String(auth?.body))).toEqual({
		grant_type: 'client_credentials',
		client_id: options.clientId,
		client_secret: options.clientSecret,
	});
	expect(
		mock.mock.calls.slice(1).map(([target, req]) => {
			const url = new URL(String(target));
			return [
				url.origin + url.pathname,
				url.searchParams.get('offset'),
				url.searchParams.getAll('embed[]'),
				url.searchParams.getAll('field[]'),
				new Headers(req?.headers).get('authorization'),
			];
		}),
	).toEqual([
		[
			base + '/companies',
			'0',
			['smart_tags', 'acl'],
			['id', 'name', '_embed'],
			'Bearer mock-access-token',
		],
		[
			base + '/companies',
			'1',
			['smart_tags', 'acl'],
			['id', 'name', '_embed'],
			'Bearer mock-access-token',
		],
	]);
});

it('sends the company body and deletes a contact with an empty success', async () => {
	const client = api();
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(token())
		.mockResolvedValueOnce(
			Response.json(
				{ id: 42, name: 'Example Company', type: 'prospect' },
				{ status: 201 },
			),
		)
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const company = { name: 'Example Company', type: 'prospect' as const };
	await expect(client.companies.create(company)).resolves.toMatchObject({
		id: 42,
	});
	const [createUrl, create] = mock.mock.calls[1] ?? [];
	expect(createUrl).toBe(base + '/companies');
	expect(create?.method).toBe('POST');
	expect(JSON.parse(String(create?.body))).toEqual(company);
	await expect(client.contacts.delete({ id: 23 })).resolves.toEqual({
		success: true,
	});
	expect(mock.mock.calls[2]?.[0]).toBe(base + '/contacts/23');
	expect(mock.mock.calls[2]?.[1]?.method).toBe('DELETE');
});

it('rejects an SDK acknowledgment returned in place of the scopes list', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(token())
		.mockResolvedValueOnce(Response.json({ success: true }));
	await expect(api().scopes.list({})).rejects.toThrow(/documented schema/);
});

it('rejects malformed replies from read-only POST searches', async () => {
	const client = api();
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(token())
		.mockResolvedValueOnce(new Response('<html>Proxy reply</html>'))
		.mockResolvedValueOnce(Response.json([]))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const input = { filters: {} };
	await expect(client.companies.searchCompanies(input)).rejects.toThrow(
		/not JSON/,
	);
	await expect(client.companies.searchCompanies(input)).rejects.toThrow(
		/documented schema/,
	);
	await expect(client.companies.searchCompanies(input)).resolves.toEqual({
		success: true,
	});
	expect(fetch.mock.calls.slice(1).map(([, init]) => init?.method)).toEqual([
		'POST',
		'POST',
		'POST',
	]);
});

it.each(['', ' '])(
	'keeps the provider reason when the company name is %j',
	async (name) => {
		const client = api();
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(
				Response.json(
					{ error: 'api.validation_error', message: 'Validation error' },
					{ status: 422 },
				),
			);
		await expect(
			client.companies.create({ type: 'prospect', name }),
		).rejects.toMatchObject({
			status: 422,
			message: 'Sellsy 422: Validation error',
		});
	},
);

it('uses options for the default tenant and prefers stored client credentials', async () => {
	const testDb = createTestDatabase();
	try {
		await createIntegrationAndAccount(testDb.db, 'sellsy', 'default');
		const corsair = createCorsair({
			plugins: [sellsy(options)],
			database: testDb.db,
			kek: Buffer.alloc(32, 44).toString('base64'),
			multiTenancy: true,
		});
		await corsair.keys.sellsy.issue_new_dek();
		const account = corsair.withTenant('default').sellsy;
		await account.keys.issue_new_dek();
		const mock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(token('first-token'))
			.mockResolvedValueOnce(Response.json({}))
			.mockResolvedValueOnce(token('second-token'))
			.mockResolvedValueOnce(Response.json({}));
		await account.api.quotas.get({});
		await account.keys.set_client_id('mock-stored-client');
		await account.keys.set_client_secret('mock-stored-secret');
		await account.api.quotas.get({});
		expect(
			mock.mock.calls
				.filter(([url]) => url === tokenUrl)
				.map(([, init]) => JSON.parse(String(init?.body)).client_secret),
		).toEqual([options.clientSecret, 'mock-stored-secret']);
		expect(
			new Headers(mock.mock.calls[3]?.[1]?.headers).get('authorization'),
		).toBe('Bearer second-token');
		await expect(
			corsair.withTenant('other').sellsy.api.quotas.get({}),
		).rejects.toMatchObject({ name: 'AuthMissingError' });
		expect(mock).toHaveBeenCalledTimes(4);
	} finally {
		testDb.cleanup();
	}
});

it('routes the signed JSON envelope to the stored company before running hooks', async () => {
	const testDb = createTestDatabase();
	try {
		await createIntegrationAndAccount(testDb.db, 'sellsy', 'north');
		const now = new Date();
		await testDb.db
			.insertInto('corsair_accounts')
			.values({
				id: 'sellsy-account-south',
				tenant_id: 'south',
				integration_id: 'sellsy-integration',
				config: {},
				created_at: now,
				updated_at: now,
			} as never)
			.execute();
		const after = jest.fn();
		const corsair = createCorsair({
			plugins: [sellsy({ webhookHooks: { events: { received: { after } } } })],
			database: testDb.db,
			kek: Buffer.alloc(32, 45).toString('base64'),
			multiTenancy: true,
		});
		await corsair.keys.sellsy.issue_new_dek();
		function delivery(corpid: string, key: string) {
			const body = JSON.stringify(
				{
					eventType: 'docslog',
					event: 'step',
					relatedid: '9090',
					relatedtype: 'estimate',
					corpid,
					object: { email: 'private@example.com' },
				},
				null,
				2,
			);
			return [
				body,
				createHash('sha1').update(key).update(body).digest('hex'),
			] as const;
		}
		for (const [tenant, company, key] of [
			['north', '101', 'mock-north'],
			['south', '102', 'mock-south'],
		]) {
			const keys = corsair.withTenant(tenant!).sellsy.keys;
			await keys.issue_new_dek();
			await keys.set_webhook_company_id(company!);
			await keys.set_webhook_signing_key(key!);
			const [body, signature] = delivery(company!, key!);
			await expect(
				processWebhook(corsair, { 'X-Webhook-Signature': signature }, body),
			).resolves.toMatchObject({
				plugin: 'sellsy',
				action: 'events.received',
				response: { success: true },
			});
		}
		expect(after).toHaveBeenCalledTimes(2);
		expect(
			after.mock.calls.map(([, response]) => response.data.corpid),
		).toEqual(['101', '102']);
		expect(
			JSON.stringify(after.mock.calls.map(([, response]) => response.data)),
		).not.toContain('private@example.com');
		const [wrongBody, wrongSignature] = delivery('101', 'mock-south');
		await expect(
			processWebhook(
				corsair,
				{ 'X-Webhook-Signature': wrongSignature },
				wrongBody,
			),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		await expect(
			processWebhook(
				corsair,
				{},
				wrongBody,
				{ tenantId: 'north' },
				{ plugin: 'sellsy', hubVerified: true },
			),
		).resolves.toMatchObject({ response: { success: true } });
	} finally {
		testDb.cleanup();
	}
});

it('exchanges a new token after the provider rejects a cached token on a read', async () => {
	const client = api();
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(token('mock-rejected'))
		.mockResolvedValueOnce(
			Response.json({ error: 'invalid_token' }, { status: 401 }),
		)
		.mockResolvedValueOnce(token('mock-renewed'))
		.mockResolvedValueOnce(Response.json({}));
	await client.quotas.get({});
	expect(fetch.mock.calls[0]?.[0]).toBe(tokenUrl);
	expect(fetch.mock.calls[2]?.[0]).toBe(tokenUrl);
	expect(
		new Headers(fetch.mock.calls[1]?.[1]?.headers).get('authorization'),
	).toBe('Bearer mock-rejected');
	expect(
		new Headers(fetch.mock.calls[3]?.[1]?.headers).get('authorization'),
	).toBe('Bearer mock-renewed');
});

it('redacts an echoed punctuation-only OAuth token', async () => {
	const secret = '!@#%+';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(token(secret))
		.mockResolvedValueOnce(
			Response.json(
				{
					message: `Invalid credential ${secret}`,
				},
				{ status: 403 },
			),
		);
	await expect(api().quotas.get({})).rejects.toMatchObject({
		status: 403,
		message: expect.stringContaining('Invalid credential [REDACTED]'),
		body: { message: 'Invalid credential [REDACTED]' },
	});
});

it('sends bracketed opportunity selectors and marks a non-JSON write response as unconfirmed', async () => {
	const client = api();
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(token())
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			new Response('<html>proxy</html>', {
				headers: { 'Content-Type': 'text/html' },
			}),
		);
	await client.opportunities.patchOpportunity({
		id: 1,
		only: ['name', 'status'],
		name: 'Example',
		status: 'open',
	});
	const url = new URL(String(fetch.mock.calls[1]?.[0]));
	expect(url.searchParams.getAll('only[]')).toEqual(['name', 'status']);
	expect(url.searchParams.getAll('only')).toEqual([]);
	await expect(client.accountingCodes.delete({ id: 1 })).resolves.toEqual({
		success: true,
		unconfirmedResponse: true,
	});
	expect(fetch).toHaveBeenCalledTimes(3);
});
