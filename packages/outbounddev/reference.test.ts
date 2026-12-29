import { performance } from 'node:perf_hooks';
import { getStructuredSchema } from 'corsair';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { outbounddev } from './index';
import { cleanVendorOutput, errorRedactor } from './privacy';
import fixtures from './wire-fixtures.json';

const key = 'unit-outbound-key';
const api = (credential = key) =>
	createCorsair({ plugins: [outbounddev({ key: credential })] }).outbounddev
		.api;
const mockFetch = () => jest.mocked(fetch);

it.each(fixtures)('uses the published route for $name', async (row) => {
	const [groupName, name] = row.name.split('.');
	// The wire fixture chooses its endpoint by name. Check the group and
	// function before passing the heterogeneous JSON to the input validator.
	const group: unknown = Reflect.get(api(), groupName ?? '');
	if (!group || typeof group !== 'object')
		throw new Error(`Unknown outbound.dev fixture group: ${groupName}`);
	const call: unknown = Reflect.get(group, name ?? '');
	if (typeof call !== 'function')
		throw new Error(`Unknown outbound.dev fixture operation: ${row.name}`);
	mockFetch().mockResolvedValueOnce(
		row.status === 204
			? new Response(null, { status: 204 })
			: Response.json(row.response, { status: row.status }),
	);
	const result = await call(row.args);
	if (row.status === 204) expect(result).toEqual({ ok: true, status: 204 });
	else expect(result).toEqual(cleanVendorOutput(row.response));
	const [url, request] = mockFetch().mock.lastCall!;
	const sent = new URL(String(url));
	expect(sent.origin).toBe('https://api.outbound.dev');
	expect(sent.pathname).toBe(row.path);
	expect(Object.fromEntries(sent.searchParams)).toEqual(row.query);
	expect(request?.method).toBe(row.method);
	expect(request?.redirect).toBe('manual');
	const headers = new Headers(request?.headers);
	expect(headers.get('Authorization')).toBe(`Bearer ${key}`);
	expect(headers.get('Idempotency-Key')).toBe(
		'idempotencyKey' in row.args ? row.args.idempotencyKey : null,
	);
	if ('body' in row.args)
		expect(JSON.parse(String(request?.body))).toEqual(row.args.body);
	else expect(request?.body).toBeUndefined();
});

it('preserves returned email signatures and template variables while removing credentials', async () => {
	const signature = 'Regards, the example team';
	const token = '{{first_name}}';
	mockFetch()
		.mockResolvedValueOnce(
			Response.json({
				accounts: [{ id: 'example', signature, token: 'mock-credential' }],
				signature: 'mock-signed-value',
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				id: 'example',
				signature,
				nested: { signature: 'mock-signed-value' },
				appPassword: 'mock-app-password',
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				variables: [
					{ name: 'First name', token, access_token: 'mock-credential' },
				],
				token: 'mock-credential',
			}),
		);
	const client = api();
	await expect(client.accounts.list({ channel: 'email' })).resolves.toEqual({
		accounts: [{ id: 'example', signature }],
	});
	await expect(
		client.accounts.get({ channel: 'email', accountId: 'example' }),
	).resolves.toEqual({
		id: 'example',
		signature,
		nested: {},
	});
	await expect(
		client.campaigns.getVariables({ campaignId: 'a'.repeat(24) }),
	).resolves.toEqual({
		variables: [{ name: 'First name', token }],
	});
});

it('scrubs a mailbox app password embedded in a provider error', async () => {
	mockFetch().mockResolvedValueOnce(
		Response.json(
			{ error: { message: 'Invalid prefixq9suffix' } },
			{ status: 400 },
		),
	);
	await expect(
		api().accounts.startEmailWarmup({
			accountId: 'example',
			body: { appPassword: 'q9' },
		}),
	).rejects.toThrow('Invalid prefix[REDACTED]suffix');
});

it('enforces paid search metadata and the exclusive search body', async () => {
	expect(outbounddev().endpointMeta?.['people.search']?.riskLevel).toBe(
		'destructive',
	);
	expect(outbounddev().endpointMeta?.['campaigns.launch']?.riskLevel).toBe(
		'destructive',
	);
	expect(outbounddev().endpointMeta?.['messages.send']?.riskLevel).toBe(
		'destructive',
	);
	await expect(
		api().people.search({
			body: { query: 'Software companies', savedSearchName: 'Existing search' },
		}),
	).rejects.toThrow('Choose one outbound.dev search mode');
	expect(fetch).not.toHaveBeenCalled();
});

it('preserves a documented provider reason and code for empty request data', async () => {
	const message = 'The supplied key scope does not cover this call';
	mockFetch().mockResolvedValueOnce(
		Response.json(
			{
				error: { code: 'out_of_scope', message, param: 'scope' },
			},
			{ status: 403 },
		),
	);
	await expect(
		api().people.enrich({
			body: {
				linkedinUrl: 'https://www.linkedin.com/in/example-person',
			},
		}),
	).rejects.toThrow(`(out_of_scope) ${message}`);
	expect(errorRedactor([''], { password: '', name: '' })(message)).toBe(
		message,
	);
});

it.each(['123', '+!#'])(
	'scrubs a digit or punctuation only API key in an error',
	async (credential) => {
		mockFetch().mockResolvedValueOnce(
			Response.json(
				{
					error: {
						code: 'invalid_api_key',
						message: `Key ${credential} was rejected`,
					},
				},
				{ status: 401 },
			),
		);
		await expect(api(credential).me.get({})).rejects.toThrow(
			'Key [REDACTED] was rejected',
		);
	},
);

it('preserves a number equal to the credential', async () => {
	mockFetch().mockResolvedValueOnce(Response.json({ org: { counter: 123 } }));
	await expect(api('123').me.get({})).resolves.toEqual({
		org: { counter: 123 },
	});
});

it('scans 80,000 characters without an email separator within budget', () => {
	const value = 'a'.repeat(80_000);
	const started = performance.now();
	expect(errorRedactor([], {})(value)).toBe(value);
	expect(performance.now() - started).toBeLessThan(1_000);
});

it('rejects an empty read and handles an acknowledged write with an unexpected body', async () => {
	mockFetch()
		.mockResolvedValueOnce(new Response(null, { status: 200 }))
		.mockResolvedValueOnce(
			Response.json({ id: false, password: 'mock-secret' }),
		);
	await expect(api().me.get({})).rejects.toThrow('empty response for a read');
	await expect(
		api().lists.create({ body: { name: 'Leads' } }),
	).resolves.toEqual({
		ok: true,
		status: 200,
		body: { id: false },
		warning: expect.stringContaining('result could not be verified'),
	});
});

it('honors Retry-After for reads while retaining the authorization header', async () => {
	mockFetch()
		.mockResolvedValueOnce(
			Response.json({}, { status: 429, headers: { 'Retry-After': '0' } }),
		)
		.mockResolvedValueOnce(Response.json({ org: {} }));
	await expect(api().me.get({})).resolves.toEqual({ org: {} });
	expect(fetch).toHaveBeenCalledTimes(2);
	expect(
		new Headers(mockFetch().mock.lastCall?.[1]?.headers).get('Authorization'),
	).toBe(`Bearer ${key}`);
});

it('never sends the configured key for a selected sole unnamed account', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'outbounddev', 'default');
		const provider = outbounddev({ key });
		const build = jest.spyOn(provider, 'keyBuilder');
		const app = createCorsair({
			plugins: [provider],
			database: db,
			multiTenancy: true,
			multiAccount: true,
			kek: Buffer.alloc(32, 6).toString('base64'),
		});
		const selected = app.withTenant('default', {
			accounts: { outbounddev: 'outbounddev-account' },
			connectLinks: false,
		}).outbounddev;
		await selected.keys.issue_new_dek();
		mockFetch().mockImplementation(async () => Response.json({ org: {} }));
		await expect(selected.api.me.get({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		expect(fetch).not.toHaveBeenCalled();

		const unscoped = app.withTenant('default', {
			connectLinks: false,
		}).outbounddev;
		const context = build.mock.calls[0]?.[0];
		if (!context) throw new Error('Expected a bound key builder call');
		if (Object.hasOwn(context, 'hasExplicitAccount')) {
			expect(context).toMatchObject({ hasExplicitAccount: true });
			await unscoped.api.me.get({});
			expect(
				new Headers(mockFetch().mock.lastCall?.[1]?.headers).get(
					'Authorization',
				),
			).toBe(`Bearer ${key}`);
		} else {
			// Older SDKs cannot distinguish these two database-backed calls.
			await expect(unscoped.api.me.get({})).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(fetch).not.toHaveBeenCalled();
		}
		await selected.keys.set_api_key('unit-stored-key');
		await unscoped.api.me.get({});
		expect(
			new Headers(mockFetch().mock.lastCall?.[1]?.headers).get('Authorization'),
		).toBe('Bearer unit-stored-key');
	} finally {
		cleanup();
	}
});

it('scrubs an echoed key across the cutoff and inside a JSON string', async () => {
	const credential = 'unit-outbound-truncation-key-012345';
	const message = `${'a'.repeat(4_065)} ${credential}`;
	mockFetch()
		.mockResolvedValueOnce(
			Response.json({ error: { message } }, { status: 400 }),
		)
		.mockResolvedValueOnce(
			Response.json(`Rejected ${credential}`, { status: 401 }),
		);
	const run = () => api(credential).me.get({});
	await expect(run()).rejects.toThrow('[REDACTED]');
	await expect(run()).rejects.toThrow('Rejected [REDACTED]');
});

it('exposes terminal Retry-After values in milliseconds', async () => {
	mockFetch().mockResolvedValueOnce(
		Response.json({}, { status: 429, headers: { 'Retry-After': '21' } }),
	);
	await expect(api().me.get({})).rejects.toMatchObject({ retryAfter: 21_000 });
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('unfiles a list and passes only company identifiers when adding a search row', async () => {
	const listId = 'a'.repeat(24);
	const company = {
		preferred_name: 'Example Co',
		domains: ['example.com'],
		names: ['Example Company'],
		linkedin_primary_slug: null,
	};
	const client = api();
	mockFetch()
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(Response.json({ data: [company] }))
		.mockResolvedValueOnce(Response.json({ companyIds: ['example-company'] }));
	await client.lists.update({ listId, body: { folderId: null } });
	const results = await client.companies.search({
		body: { query: 'Example Company' },
	});
	if (!('data' in results) || !results.data)
		throw new Error('Missing company search data.');
	await client.lists.addCompanies({
		listId,
		body: { companies: results.data },
	});
	expect(JSON.parse(String(mockFetch().mock.calls[0]?.[1]?.body))).toEqual({
		folderId: null,
	});
	expect(JSON.parse(String(mockFetch().mock.lastCall?.[1]?.body))).toEqual({
		companies: [
			{ preferred_name: company.preferred_name, domains: company.domains },
		],
	});
});

it('shows the company identifiers in the structured input schema', () => {
	const schema = getStructuredSchema(
		createCorsair({ plugins: [outbounddev({ key })] }),
		'outbounddev.lists.addCompanies',
	);
	expect(schema?.input).toMatchObject({
		kind: 'object',
		fields: {
			body: {
				kind: 'object',
				fields: {
					companies: {
						kind: 'array',
						items: {
							kind: 'object',
							fields: {
								preferred_name: { kind: 'string' },
								domains: { kind: 'array' },
								linkedin_primary_slug: { kind: 'string' },
							},
						},
					},
				},
			},
		},
	});
});

it('accepts the next wallet cursor returned as a string', async () => {
	mockFetch()
		.mockResolvedValueOnce(Response.json({ nextCursor: '41' }))
		.mockResolvedValueOnce(Response.json({}));
	const client = api();
	const first = await client.wallet.getTransactions({});
	expect(first).toMatchObject({ nextCursor: '41' });
	await client.wallet.getTransactions({ cursor: '41' });
	expect(String(mockFetch().mock.lastCall?.[0])).toBe(
		'https://api.outbound.dev/v1/wallet/transactions?cursor=41',
	);
});

it('keeps the constructor credential out of an explicitly selected secondary account', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'outbounddev', 'default');
		const now = new Date();
		await db
			.insertInto('corsair_accounts')
			.values({
				id: 'outbounddev-secondary',
				integration_id: 'outbounddev-integration',
				tenant_id: 'default',
				created_at: now,
				updated_at: now,
				config: {},
				dek: null,
			})
			.execute();
		const app = createCorsair({
			plugins: [outbounddev({ key })],
			database: db,
			multiTenancy: true,
			multiAccount: true,
			kek: Buffer.alloc(32, 6).toString('base64'),
		});
		await app.keys.outbounddev.issue_new_dek();
		const selected = app.withTenant('default', {
			accounts: { outbounddev: 'outbounddev-secondary' },
		}).outbounddev;
		await selected.keys.issue_new_dek();
		mockFetch().mockResolvedValueOnce(Response.json({ org: {} }));
		await expect(selected.api.me.get({})).rejects.toThrow();
		expect(fetch).not.toHaveBeenCalled();
		await selected.keys.set_api_key('unit-secondary-key');
		await expect(selected.api.me.get({})).resolves.toEqual({ org: {} });
		expect(
			new Headers(mockFetch().mock.lastCall?.[1]?.headers).get('Authorization'),
		).toBe('Bearer unit-secondary-key');
	} finally {
		cleanup();
	}
});

it('masks short customer names without removing the reason', () => {
	expect(
		errorRedactor([], { firstName: 'Al', lastName: 'Li' })(
			'Row for Al Li is missing an email.',
		),
	).toBe('Row for [REDACTED] [REDACTED] is missing an email.');
});

it('rejects selected accounts without storage and contexts without a selection flag', async () => {
	const provider = outbounddev({ authType: 'api_key', key });
	const build = jest.spyOn(provider, 'keyBuilder');
	const client = createCorsair({
		plugins: [provider],
		multiAccount: true,
		multiTenancy: true,
	});
	const selected = client.withTenant('default', {
		accounts: { outbounddev: 'secondary' },
		connectLinks: false,
	}).outbounddev;
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({}));
	await expect(selected.api.me.get({})).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	expect(fetcher).not.toHaveBeenCalled();
	const context = build.mock.calls[0]?.[0];
	if (!context) throw new Error('Missing selection context');
	const { hasExplicitAccount, ...legacy } = context;
	expect(hasExplicitAccount).toBe(true);
	await expect(provider.keyBuilder!(legacy, 'endpoint')).rejects.toBeInstanceOf(
		AuthMissingError,
	);
});
