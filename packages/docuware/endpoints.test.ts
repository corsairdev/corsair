import type { KeyBuilderContext } from 'corsair/core';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { scrubErrorText } from './client';
import type { DocuWarePluginOptions, docuwareAuthConfig } from './index';
import { docuware, docuwareEndpointSchemas } from './index';

type Fixture = {
	id: string;
	args: Record<string, unknown>;
	method: string;
	path: string;
	status: number;
	body?: unknown; // Provider request bodies have different shapes for each fixture.
	raw?: string;
	response?: unknown; // Fixture payloads model the provider wire response.
	expected?: unknown; // Optional sanitized form if the response contains credential-shaped fields.
};
const cases = require('./wire-cases.json') as readonly Fixture[];

const key = 'mock-credential';
const origin = 'https://contoso.docuware.cloud';
const { db, cleanup } = createTestDatabase();
const { docuware: client } = createCorsair({
	database: db,
	kek: Buffer.alloc(32, 7).toString('base64'),
	plugins: [docuware({ origin })],
});
beforeAll(async () => {
	await createIntegrationAndAccount(db, 'docuware');
	await client.keys.issue_new_dek();
});
beforeEach(async () => {
	await client.keys.set_access_token(key);
});
afterAll(cleanup);

// Entries are generated from independent wire fixtures and looked up by their
// documented operation IDs. Each public operation validates its own arguments.
type FixtureOperation = (args: Record<string, unknown>) => Promise<unknown>;
function invoke(id: string, args: Record<string, unknown>) {
	const operations = client.api as unknown as Record<
		string,
		Record<string, FixtureOperation>
	>;
	const [group, action] = id.split('.');
	const operation = group && action ? operations[group]?.[action] : undefined;
	if (!operation) throw new Error('Missing fixture operation');
	return operation(args);
}

describe('DocuWare HTTP API', () => {
	it('covers every registered operation with a wire fixture', () => {
		expect(cases.map((item) => item.id).sort()).toEqual(
			Object.keys(docuwareEndpointSchemas).sort(),
		);
	});

	it.each([
		{ HasFullTextSupport: 'false' },
		{ Fields: [{ Length: '100' }] },
		{ ExtendedUserRights: { AllowViewAuditData: 1 } },
	])(
		'rejects malformed cabinet metadata on detail and list reads %j',
		async (bad) => {
			jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(Response.json(bad))
				.mockResolvedValueOnce(Response.json({ FileCabinet: [bad] }));
			await expect(
				client.api.cabinets.get({
					cabinetId: '0242b887-0261-473d-aa59-96eb5cd5f709',
				}),
			).rejects.toThrow('documented schema');
			await expect(
				client.api.cabinets.list({
					organizationId: '81f626d5-c5f7-4f45-8a98-346236297530',
				}),
			).rejects.toThrow('documented schema');
		},
	);

	it('preserves cabinet metadata including falsy values and provider extensions', async () => {
		const cabinet = {
			HasFullTextSupport: false,
			Fields: [{ DBFieldName: 'NAME', Length: 100, Precision: 0 }],
			ExtendedUserRights: { AllowViewAuditData: true },
			Rights: ['Search'],
			Color: null,
			Extension: 'retained',
		};
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(cabinet));
		await expect(
			client.api.cabinets.get({
				cabinetId: '0242b887-0261-473d-aa59-96eb5cd5f709',
			}),
		).resolves.toEqual(cabinet);
	});

	it.each(cases)(
		'$id sends the documented request and retains the response',
		async (fixture) => {
			const { id, args, method, path, body, response, status, expected } =
				fixture;
			const reply = fixture.raw
				? new Response(Buffer.from(fixture.raw, 'base64'), {
						status,
						headers: { 'Content-Type': 'application/pdf' },
					})
				: response === undefined
					? new Response(null, { status })
					: Response.json(response, { status });
			const fetcher = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(reply);
			await expect(invoke(id, args)).resolves.toEqual(
				expected ?? response ?? { ok: true, status },
			);
			expect(fetcher).toHaveBeenCalledTimes(1);
			const [url, options] = fetcher.mock.calls[0] ?? [];
			expect(String(url)).toBe(origin + path);
			expect(options).toMatchObject({
				method,
				redirect: 'error',
				credentials: 'omit',
			});
			expect(new Headers(options?.headers).get('Authorization')).toBe(
				'Bearer ' + key,
			);
			expect(
				options?.body === undefined
					? undefined
					: JSON.parse(String(options.body)),
			).toEqual(body);
		},
	);

	it.each([
		['default', '', key],
		['default', 'saved-credential', 'saved-credential'],
		['named', 'named-credential', 'named-credential'],
	])(
		'uses the correct key for %s with stored value %s',
		async (tenantId, storedKey, expected) => {
			const plugin = docuware({ key });
			type Context = KeyBuilderContext<
				DocuWarePluginOptions,
				typeof docuwareAuthConfig
			>;
			const build = plugin.keyBuilder as
				| ((ctx: Context, source: 'endpoint') => Promise<string>)
				| undefined;
			// Model the minimal stored key interface and tenant supplied by the runtime.
			const ctx = {
				tenantId,
				hasExplicitAccount: false,
				keys: { get_access_token: async () => storedKey },
			} as unknown as Context;
			await expect(build?.(ctx, 'endpoint')).resolves.toBe(expected);
		},
	);

	it('does not fall back to the default key for a named tenant', async () => {
		const plugin = docuware({ key });
		type Context = KeyBuilderContext<
			DocuWarePluginOptions,
			typeof docuwareAuthConfig
		>;
		const build = plugin.keyBuilder as
			| ((ctx: Context, source: 'endpoint') => Promise<string>)
			| undefined;
		// The key manager exists but the selected account has no stored key.
		const ctx = {
			tenantId: 'named',
			keys: { get_access_token: async () => '' },
		} as unknown as Context;
		await expect(build?.(ctx, 'endpoint')).rejects.toThrow();
	});

	it('bounds oversized error text and masks numeric and punctuation credentials', () => {
		expect(scrubErrorText('A'.repeat(80_000), [])).toBe('[REDACTED]');
		expect(
			scrubErrorText('Rejected 120304 and !!!', [
				{ value: '120304', secret: true },
				{ value: '!!!', secret: true },
			]),
		).toBe('Rejected [REDACTED] and [REDACTED]');
	});

	it('retains the provider status while masking the credential and ignoring blank echoes', async () => {
		const first = cases[0];
		if (!first) throw new Error('Missing fixture');
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ message: 'Key !!! rejected' }, { status: 401 }),
			);
		await client.keys.set_access_token('!!!');
		await expect(invoke(first.id, first.args)).rejects.toThrow(
			'Key [REDACTED] rejected',
		);
		expect(fetcher).toHaveBeenCalledTimes(1);
	});

	it('rejects an empty response for a documented read', async () => {
		const first = cases[0];
		if (!first) throw new Error('Missing fixture');
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 204 }));
		await expect(invoke(first.id, first.args)).rejects.toThrow(
			'empty response body',
		);
	});
});

test('uses the option origin for a stored default-tenant token and the named tenant origin when present', async () => {
	const { docuwareEndpoints } = await import('./endpoints');
	const endpoint = docuwareEndpoints.organizations.list;
	const responses = [{ Organization: [] }, { Organization: [] }];
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(responses[0]))
		.mockResolvedValueOnce(Response.json(responses[1]));
	const options = { origin };
	for (const state of [
		{ tenantId: 'default', stored: null },
		{ tenantId: 'customer', stored: 'https://northwind.docuware.cloud' },
	]) {
		await endpoint(
			{
				key: 'mock-stored-oauth-token',
				tenantId: state.tenantId,
				keys: { get_api_origin: async () => state.stored },
				options,
			} as Parameters<typeof endpoint>[0],
			{},
		);
	}
	expect(fetcher.mock.calls.map(([url]) => String(url))).toEqual([
		'https://contoso.docuware.cloud/DocuWare/Platform/Organizations',
		'https://northwind.docuware.cloud/DocuWare/Platform/Organizations',
	]);
	expect(
		new Headers(fetcher.mock.calls[0]?.[1]?.headers).get('Authorization'),
	).toBe('Bearer mock-stored-oauth-token');
});

test('uses the DocuWare application registration endpoints and registered PKCE redirect', () => {
	const plugin = docuware({
		origin,
		authorizeUrl:
			'https://login-us.docuware.cloud/81f626d5-c5f7-4f45-8a98-346236297530/connect/authorize',
		tokenUrl:
			'https://login-us.docuware.cloud/81f626d5-c5f7-4f45-8a98-346236297530/connect/token',
	});
	expect(plugin.oauthConfig).toMatchObject({
		pkce: true,
		requiresRegisteredRedirect: true,
		scopes: ['docuware.platform', 'dwprofile', 'openid', 'offline_access'],
		tokenAuthMethod: 'body',
	});
	expect(() =>
		docuware({
			origin,
			authorizeUrl: 'https://login.invalid/auth',
			tokenUrl: 'https://login.invalid/token',
		}),
	).toThrow('DocuWare Cloud HTTPS URL');
});

test('keeps numeric response fields equal to the access credential', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ Organization: [{ Id: 123456 }] }));
	await client.keys.set_access_token('123456');
	await expect(client.api.organizations.list({})).resolves.toEqual({
		Organization: [{ Id: 123456 }],
	});
	expect(
		scrubErrorText('A valid field is required', [
			{ value: '', secret: true },
			{ value: '', secret: false },
		]),
	).toBe('A valid field is required');
});

test('preserves the documented search POST body and query fields without following an arbitrary link', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ Items: [{ Id: 27 }] }));
	await expect(
		client.api.documents.search({
			cabinetId: '0242b887-0261-473d-aa59-96eb5cd5f709',
			dialogId: 'f2e67e1c-f00d-4687-bc61-4dcd207d7544',
			limit: 2,
			start: 0,
			fields: 'DOCUMENT_TYPE',
			sortOrder: 'DOCUMENT_TYPE Asc',
			Condition: [{ DBName: 'DOCUMENT_TYPE', Value: ['Invoice'] }],
			Operation: 'And',
		}),
	).resolves.toEqual({ Items: [{ Id: 27 }] });
	expect(fetcher.mock.calls[0]?.[0]).toBe(
		'https://contoso.docuware.cloud/DocuWare/Platform/FileCabinets/0242b887-0261-473d-aa59-96eb5cd5f709/Query/DialogExpression?Count=2&Start=0&Fields=DOCUMENT_TYPE&DialogId=f2e67e1c-f00d-4687-bc61-4dcd207d7544&SortOrder=DOCUMENT_TYPE+Asc',
	);
	expect(fetcher.mock.calls[0]?.[1]).toMatchObject({
		method: 'POST',
		body: '{"Condition":[{"DBName":"DOCUMENT_TYPE","Value":["Invoice"]}],"Operation":"And"}',
		redirect: 'error',
	});
});
