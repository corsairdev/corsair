import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { scrubErrorText, scrubOutput } from './client';
import { favro, favroEndpointSchemas } from './index';

const key = 'mock-api-key';
const email = 'accounts@example.com';
const organizationId = 'mock-organization-id';
const origin = 'https://favro.com';
const authorization =
	'Basic ' + Buffer.from(`${email}:${key}`).toString('base64');
const plugin = favro({ key, email, organizationId });
const api = createCorsair({ plugins: [plugin] }).favro.api;
type Fixture = {
	id: string;
	args: Record<string, unknown>;
	method: string;
	path: string;
	body: object | null;
	response: object | null;
	status: number;
	organization: boolean;
	paginated: boolean;
};
const cases = require('./wire-cases.json') as Fixture[];
type FixtureMethod = (args: Record<string, unknown>) => Promise<unknown>;

function invoke(fixture: Fixture) {
	const [group, action] = fixture.id.split('.');
	const dispatch = api as unknown as Record<
		string,
		Record<string, FixtureMethod>
	>;
	const operation = group && action ? dispatch[group]?.[action] : undefined;
	if (!operation) throw new Error('Missing fixture operation');
	return operation(fixture.args);
}

describe('Favro API', () => {
	it('covers all registered REST operations', () => {
		expect(cases.map(({ id }) => id).sort()).toEqual(
			Object.keys(favroEndpointSchemas).sort(),
		);
	});
	it.each(cases)(
		'$id sends and decodes the documented wire shape',
		async (fixture) => {
			const headers = { 'X-Favro-Backend-Identifier': 'mock-backend' };
			const fetcher = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(
					fixture.response === null
						? new Response(null, { status: fixture.status })
						: Response.json(fixture.response, { headers }),
				);
			const expected = fixture.paginated
				? { ...fixture.response, backendIdentifier: 'mock-backend' }
				: (fixture.response ?? {
						ok: true,
						status: fixture.status,
						responseVerified: true,
					});
			await expect(invoke(fixture)).resolves.toEqual(expected);
			expect(fetcher).toHaveBeenCalledTimes(1);
			const [url, options] = fetcher.mock.lastCall ?? [];
			expect(url).toBe(origin + fixture.path);
			expect(options).toMatchObject({
				method: fixture.method,
				redirect: 'error',
				credentials: 'omit',
			});
			const sent = new Headers(options?.headers);
			expect(sent.get('Authorization')).toBe(authorization);
			expect(sent.get('organizationId')).toBe(
				fixture.organization ? organizationId : null,
			);
			expect(
				options?.body === undefined ? null : JSON.parse(String(options.body)),
			).toEqual(fixture.body);
		},
	);
	it.each([
		['malformed JSON', '{'],
		['unexpected shape', '[]'],
		['missing body', null],
	] as const)(
		'marks a card write with %s as unverified without replaying it',
		async (_, body) => {
			const fetcher = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(new Response(body, { status: 200 }));
			const result = await api.cards.create({ name: 'Review' });
			expect(result).toMatchObject({
				ok: true,
				status: 200,
				responseVerified: false,
			});
			expect(
				favroEndpointSchemas['cards.create'].output.safeParse(result).success,
			).toBe(true);
			expect(fetcher).toHaveBeenCalledTimes(1);
		},
	);

	it('does not accept a provider-supplied confirmation in place of a 204', async () => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ ok: true, status: 204, responseVerified: true }),
			);
		const result = await api.collections.delete({ collectionId: 'demo' });
		expect(result.responseVerified).toBe(false);
		expect(result.status).toBe(200);
		expect(fetcher).toHaveBeenCalledTimes(1);
	});
	it('sends the backend header for a continuation without requiring first-page filters', async () => {
		const reply = {
			entities: [],
			page: 1,
			pages: 2,
			limit: 2,
			requestId: 'request-2',
		};
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json(reply, {
				headers: { 'X-Favro-Backend-Identifier': 'worker-1' },
			}),
		);
		await expect(
			api.columns.list({
				requestId: 'request-2',
				page: 1,
				backendIdentifier: 'worker-1',
			}),
		).resolves.toEqual({ ...reply, backendIdentifier: 'worker-1' });
		const [url, options] = fetcher.mock.lastCall ?? [];
		expect(url).toBe(origin + '/api/v1/columns?requestId=request-2&page=1');
		expect(
			new Headers(options?.headers).get('X-Favro-Backend-Identifier'),
		).toBe('worker-1');
		await expect(
			api.columns.list({ requestId: 'request-2', page: 1 }),
		).rejects.toThrow();
		await expect(api.columns.list({})).rejects.toThrow();
		expect(fetcher).toHaveBeenCalledTimes(1);
	});
	it('isolates the sole explicitly selected account from the configured default', async () => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'favro');
			const provider = favro({
				key,
				email,
				organizationId,
				webhookSecret: 'mock-secret',
			});
			const build = jest.spyOn(provider, 'keyBuilder');
			const client = createCorsair({
				plugins: [provider],
				database: db,
				multiTenancy: true,
				multiAccount: true,
				kek: Buffer.alloc(32, 7).toString('base64'),
			});
			const selected = client.withTenant('default', {
				accounts: { favro: 'favro-account' },
				connectLinks: false,
			}).favro;
			await selected.keys.issue_new_dek();
			const fetcher = jest
				.spyOn(globalThis, 'fetch')
				.mockImplementation(async () =>
					Response.json({
						entities: [],
						page: 0,
						pages: 1,
						limit: 2,
						requestId: 'test',
					}),
				);
			await expect(selected.api.organizations.list({})).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			expect(fetcher).not.toHaveBeenCalled();
			const unscoped = client.withTenant('default', {
				connectLinks: false,
			}).favro;
			const context = build.mock.calls[0]?.[0];
			if (!context) throw new Error('Expected an account context');
			await expect(provider.keyBuilder!(context, 'webhook')).resolves.toBe('');
			if (Object.hasOwn(context, 'hasExplicitAccount')) {
				await unscoped.api.organizations.list({});
				expect(
					new Headers(fetcher.mock.lastCall?.[1]?.headers).get('Authorization'),
				).toBe(authorization);
				fetcher.mockClear();
			} else {
				await expect(
					unscoped.api.organizations.list({}),
				).rejects.toBeInstanceOf(AuthMissingError);
			}
			await selected.keys.set_api_key('saved-key');
			await expect(selected.api.organizations.list({})).rejects.toBeInstanceOf(
				AuthMissingError,
			);
			await selected.keys.set_api_email('saved@example.com');
			await expect(selected.api.cards.list({})).rejects.toThrow(
				'organization ID',
			);
			expect(fetcher).not.toHaveBeenCalled();
			await selected.keys.set_organization_id('saved-org');
			await selected.api.cards.list({});
			const sent = new Headers(fetcher.mock.lastCall?.[1]?.headers);
			expect(sent.get('Authorization')).toBe(
				'Basic ' +
					Buffer.from('saved@example.com:saved-key').toString('base64'),
			);
			expect(sent.get('organizationId')).toBe('saved-org');
		} finally {
			cleanup();
		}
	});
	it('uses stored account values and isolates named tenants', async () => {
		const build = plugin.keyBuilder;
		const list = plugin.endpoints?.cards.list;
		if (!build || !list) throw new Error('Missing plugin registration');
		type BuildContext = Parameters<typeof build>[0];
		type Context = Parameters<typeof list>[0];
		const account = {
			tenantId: 'default',
			hasExplicitAccount: false,
			keys: { get_api_key: async () => '', get_api_email: async () => '' },
		};
		await expect(
			build(account as unknown as BuildContext, 'endpoint'),
		).resolves.toBe(key);
		account.keys.get_api_key = async () => 'stored';
		account.keys.get_api_email = async () => 'saved@example.com';
		await expect(
			build(account as unknown as BuildContext, 'endpoint'),
		).resolves.toBe('stored');
		account.keys.get_api_key = async () => '';
		await expect(
			build(account as unknown as BuildContext, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
		account.keys.get_api_email = async () => '';
		await expect(
			build(
				{ ...account, tenantId: 'named' } as unknown as BuildContext,
				'endpoint',
			),
		).rejects.toThrow();
		const ctx = {
			hasExplicitAccount: false,
			tenantId: 'default',
			key,
			options: { key, email, organizationId },
			keys: {
				get_api_email: async () => 'saved@example.com',
				get_organization_id: async () => 'saved-org',
			},
		};
		const data = {
			requestId: 'mock-1',
			entities: [],
			page: 0,
			pages: 1,
			limit: 2,
		};
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json(data));
		await list(ctx as unknown as Context, {});
		let sent = new Headers(fetcher.mock.lastCall?.[1]?.headers);
		expect(sent.get('Authorization')).toBe(
			'Basic ' + Buffer.from(`saved@example.com:${key}`).toString('base64'),
		);
		expect(sent.get('organizationId')).toBe('saved-org');
		ctx.keys.get_api_email = async () => '';
		ctx.keys.get_organization_id = async () => '';
		await list(ctx as unknown as Context, {});
		sent = new Headers(fetcher.mock.lastCall?.[1]?.headers);
		expect(sent.get('Authorization')).toBe(authorization);
		expect(sent.get('organizationId')).toBe(organizationId);
		await expect(
			list({ ...ctx, tenantId: 'named' } as unknown as Context, {}),
		).rejects.toThrow();
		expect(fetcher).toHaveBeenCalledTimes(2);
	});
	it('rejects empty read responses and preserves numeric output values when masking credentials', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 200 }));
		await expect(api.organizations.list({})).rejects.toThrow(
			'returned an empty response body',
		);
		expect(scrubOutput({ id: 123456, echo: '123456' }, ['123456'])).toEqual({
			id: 123456,
			echo: '[REDACTED]',
		});
	});
	it('redacts contact data and sent credentials', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json(
				{
					error: `Rejected ${key} ${authorization} ${email} +1 (212) 555-0183`,
				},
				{ status: 401 },
			),
		);
		await expect(api.organizations.list({})).rejects.toThrow(
			/^Favro GET \/api\/v1\/organizations failed \(401\): Rejected (?:\[REDACTED\]|Basic| )+$/,
		);
		expect(scrubErrorText('A'.repeat(80_000), [])).toBe('[REDACTED]');
		expect(scrubErrorText('Ordinary provider detail', [])).toBe(
			'Ordinary provider detail',
		);
	});
});

test('masks customer-supplied map keys in schema errors', async () => {
	const result = await api.cards
		.update({
			cardId: 'mock-card',
			customFields: [
				{
					customFieldId: 'custom-field',
					timeline: { private_customer_field: undefined },
				},
			],
		} as never)
		.catch((error: unknown) => error);
	expect(String(result)).toContain('Invalid Favro input');
	expect(String(result)).not.toContain('private_customer_field');
});

it('rejects selected accounts without storage and contexts without a selection flag', async () => {
	const provider = favro({
		authType: 'api_key',
		key,
		email,
		organizationId,
		webhookSecret: 'test-secret',
	});
	const build = jest.spyOn(provider, 'keyBuilder');
	const client = createCorsair({
		plugins: [provider],
		multiAccount: true,
		multiTenancy: true,
	});
	const selected = client.withTenant('default', {
		accounts: { favro: 'secondary' },
		connectLinks: false,
	}).favro;
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({}));
	await expect(selected.api.organizations.list({})).rejects.toBeInstanceOf(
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
	await expect(provider.keyBuilder!(legacy, 'webhook')).resolves.toBe('');
});
