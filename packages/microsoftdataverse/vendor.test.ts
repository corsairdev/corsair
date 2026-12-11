// Literal requests and responses for the Dataverse Web API. Routes, headers and bodies come
// from Microsoft's documentation (learn.microsoft.com/power-apps/developer/data-platform):
// webapi/query/overview, create-entity-web-api, update-delete-table-rows,
// associate-disassociate-entities-using-web-api, bulk-operations, file-column-data,
// search/query, search/suggest, compose-http-requests-handle-errors, api-limits and
// authenticate-oauth. No Dataverse environment was used (build-only batch), so the
// payloads are the documented shapes.
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { dataverseEnvironmentOrigin, tokenFitsEnvironment } from './auth';
import { createDataverseOperation } from './endpoints';
import { microsoftdataverseEndpointMeta } from './endpoints/catalog';
import type { DataverseOperationId } from './endpoints/definitions';
import type { MicrosoftDataverseContext } from './index';
import { microsoftdataverse } from './index';

const ORIGIN = 'https://contoso.crm.dynamics.com';
const API = `${ORIGIN}/api/data/v9.2`;
// Not real credentials: shaped like the values Microsoft Entra shows.
const DIRECTORY = '72f988bf-86f1-41af-91ab-2d7cd011db47';
const CLIENT_ID = '51f81489-12ee-4a9e-aaae-a2591f45987d';
const CLIENT_SECRET = 'Qk38Q~Xb1vS0mPz7uKc9hW2rT5yN4eLdF6gJ8aB';
const TOKEN =
	'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiJodHRwczovL2NvbnRvc28uY3JtLmR5bmFtaWNzLmNvbSJ9.c2lnbmF0dXJl';
const ORG_ID = '883278f5-07af-45eb-a0bc-3fea67caa544';

type Sent = { url: string; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

/** Answers every call with the next reply ([status, body, headers]). */
function respond(replies: Array<[number, unknown, Record<string, string>?]>) {
	let call = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const request = input instanceof Request ? input : undefined;
		sent.push({
			url: String(request?.url ?? input),
			method: String(init?.method ?? request?.method ?? 'GET'),
			headers: new Headers(init?.headers ?? request?.headers),
			body: init?.body,
		});
		const reply = replies[call++];
		if (!reply) throw new Error('more calls than the test expected');
		const [status, body, headers] = reply;
		if (body === undefined) return new Response(null, { status, headers });
		if (body instanceof Uint8Array) {
			return new Response(body, { status, headers });
		}
		if (typeof body === 'string') {
			return new Response(body, { status, headers });
		}
		return new Response(JSON.stringify(body), {
			status,
			headers: {
				'content-type': 'application/json; odata.metadata=minimal',
				...headers,
			},
		});
	});
}

beforeEach(() => {
	sent = [];
});

function context(): MicrosoftDataverseContext {
	return {
		key: TOKEN,
		tenantId: 'default',
		options: { environmentUrl: ORIGIN },
		keys: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as MicrosoftDataverseContext;
}

async function run<Id extends DataverseOperationId>(id: Id, input: unknown) {
	// `never` because each operation takes its own input type; the schema checks it.
	return createDataverseOperation(id)(context(), input as never);
}

function bodyOf(index = 0): unknown {
	const body = sent[index]?.body;
	return typeof body === 'string' ? JSON.parse(body) : body;
}

// `unknown` because the key builder is read off the plugin object without its generics.
type KeyBuilder = (ctx: unknown, source: string) => Promise<string>;

function keyBuilderOf(
	plugin: ReturnType<typeof microsoftdataverse>,
): KeyBuilder {
	return plugin.keyBuilder as unknown as KeyBuilder;
}

type Stored = Partial<
	Record<
		| 'api_key'
		| 'client_id'
		| 'directory_id'
		| 'environment_url'
		| 'organization_id'
		| 'webhook_signature',
		string
	>
>;

function keysOf(stored: Stored, tenantId: string) {
	const get = (name: keyof Stored) => async () => stored[name] ?? null;
	return {
		authType: 'api_key',
		tenantId,
		keys: {
			get_api_key: get('api_key'),
			get_client_id: get('client_id'),
			get_directory_id: get('directory_id'),
			get_environment_url: get('environment_url'),
			get_organization_id: get('organization_id'),
			set_organization_id: jest.fn(async (value: string) => {
				stored.organization_id = value;
			}),
			get_webhook_signature: get('webhook_signature'),
		},
	};
}

/** The token answer of the client credentials grant (v2.0 endpoint). */
const tokenAnswer = {
	token_type: 'Bearer',
	expires_in: 3599,
	ext_expires_in: 3599,
	access_token: TOKEN,
};

describe('server-to-server sign-in', () => {
	it('asks Microsoft Entra for a token for the environment, then learns the organization id once', async () => {
		const stored: Stored = {
			api_key: CLIENT_SECRET,
			client_id: CLIENT_ID,
			directory_id: DIRECTORY,
			environment_url: 'https://contoso.crm.dynamics.com/',
		};
		respond([
			[200, tokenAnswer],
			[
				200,
				{
					'@odata.context': `${API}/$metadata#Microsoft.Dynamics.CRM.WhoAmIResponse`,
					BusinessUnitId: '6f202e6c-e471-ec11-8941-000d3adf0002',
					UserId: '88057198-a9b1-ec11-9840-00567ab5c181',
					OrganizationId: ORG_ID.toUpperCase(),
				},
			],
		]);
		const build = keyBuilderOf(microsoftdataverse());
		const ctx = keysOf(stored, 'harbor');
		await expect(build(ctx, 'endpoint')).resolves.toBe(TOKEN);

		expect(sent[0]?.url).toBe(
			`https://login.microsoftonline.com/${DIRECTORY}/oauth2/v2.0/token`,
		);
		expect(sent[0]?.method).toBe('POST');
		const form = new URLSearchParams(String(sent[0]?.body));
		expect(Object.fromEntries(form)).toEqual({
			grant_type: 'client_credentials',
			client_id: CLIENT_ID,
			client_secret: CLIENT_SECRET,
			scope: 'https://contoso.crm.dynamics.com/.default',
		});
		expect(sent[1]?.url).toBe(`${API}/WhoAmI`);
		expect(sent[1]?.headers.get('authorization')).toBe(`Bearer ${TOKEN}`);
		expect(stored.organization_id).toBe(ORG_ID);

		// The token is cached and the organization id is known: no more calls.
		await expect(build(ctx, 'endpoint')).resolves.toBe(TOKEN);
		expect(sent).toHaveLength(2);
	});

	it("keeps Entra's reason when the secret is refused, without the client id or trace ids", async () => {
		respond([
			[
				401,
				{
					error: 'invalid_client',
					error_description: `AADSTS7000215: Invalid client secret provided. Ensure the secret being sent in the request is the client secret value, not the client secret ID, for a secret added to app '${CLIENT_ID}'. Trace ID: 0d36b4e2-1a7b-4c39-9e7a-55e86f1e2a00 Correlation ID: 9f4c5f41-7e23-4a4f-a2c3-0c6a8ec1d4b2 Timestamp: 2026-12-10 04:11:52Z`,
					error_codes: [7000215],
				},
			],
		]);
		const build = keyBuilderOf(microsoftdataverse());
		const error = await build(
			keysOf(
				{
					api_key: CLIENT_SECRET,
					client_id: CLIENT_ID,
					directory_id: DIRECTORY,
					environment_url: ORIGIN,
				},
				'harbor',
			),
			'endpoint',
		).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(AuthMissingError);
		const message = (error as Error).message;
		expect(message).toContain('AADSTS7000215: Invalid client secret provided.');
		expect(message).toContain('(invalid_client)');
		expect(message).not.toContain(CLIENT_ID);
		expect(message).not.toContain('Trace ID');
		expect(message).not.toContain(CLIENT_SECRET);
	});

	it("uses a named tenant's stored environment and credentials, never the plugin options", async () => {
		respond([[200, tokenAnswer]]);
		const build = keyBuilderOf(
			microsoftdataverse({
				environmentUrl: 'https://fabrikam.crm4.dynamics.com',
				clientId: 'f1d6a1e0-0000-4000-8000-000000000000',
				clientSecret: 'option-secret-not-for-tenants',
				directoryId: 'fabrikam.onmicrosoft.com',
				key: 'default-tenant-access-token',
			}),
		);
		await build(
			keysOf(
				{
					api_key: CLIENT_SECRET,
					client_id: CLIENT_ID,
					directory_id: DIRECTORY,
					environment_url: 'https://northwind.crm11.dynamics.com',
					organization_id: ORG_ID,
				},
				'northwind',
			),
			'endpoint',
		);
		expect(sent[0]?.url).toBe(
			`https://login.microsoftonline.com/${DIRECTORY}/oauth2/v2.0/token`,
		);
		expect(new URLSearchParams(String(sent[0]?.body)).get('scope')).toBe(
			'https://northwind.crm11.dynamics.com/.default',
		);
		expect(new URLSearchParams(String(sent[0]?.body)).get('client_id')).toBe(
			CLIENT_ID,
		);
	});

	it('asks the account to connect when its secret, client id or directory is missing', async () => {
		const build = keyBuilderOf(microsoftdataverse());
		await expect(
			build(
				keysOf({ client_id: CLIENT_ID, environment_url: ORIGIN }, 'harbor'),
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			build(
				keysOf(
					{
						api_key: CLIENT_SECRET,
						directory_id: DIRECTORY,
						client_id: CLIENT_ID,
					},
					'harbor',
				),
				'endpoint',
			),
		).rejects.toThrow('no environment_url');
		expect(sent).toHaveLength(0);
	});

	it('refuses a directory that names no single tenant', async () => {
		const build = keyBuilderOf(microsoftdataverse());
		await expect(
			build(
				keysOf(
					{
						api_key: CLIENT_SECRET,
						client_id: CLIENT_ID,
						directory_id: 'common',
						environment_url: ORIGIN,
					},
					'harbor',
				),
				'endpoint',
			),
		).rejects.toThrow('directory_id must be the Microsoft Entra tenant id');
		expect(sent).toHaveLength(0);
	});
});

describe('environment URL', () => {
	it('accepts Dataverse hosts in every commercial region and drops the API path', () => {
		expect(dataverseEnvironmentOrigin('https://contoso.crm.dynamics.com')).toBe(
			ORIGIN,
		);
		expect(
			dataverseEnvironmentOrigin(
				'https://Contoso.crm4.dynamics.com/api/data/v9.2/',
			),
		).toBe('https://contoso.crm4.dynamics.com');
		expect(
			dataverseEnvironmentOrigin('https://contoso.api.crm9.dynamics.com'),
		).toBe('https://contoso.api.crm9.dynamics.com');
	});

	it('refuses any host the token must not go to', () => {
		for (const value of [
			'http://contoso.crm.dynamics.com',
			'https://contoso.crm.dynamics.com.evil.example',
			'https://evil.example/contoso.crm.dynamics.com',
			'https://contoso.crm.dynamics.com:8443',
			'https://user@contoso.crm.dynamics.com',
			'https://contoso.crm.dynamics.com/main.aspx?appid=1',
			'https://contoso.crm.microsoftdynamics.us',
			'contoso',
		]) {
			expect(() => dataverseEnvironmentOrigin(value)).toThrow(
				'Dataverse environment_url',
			);
		}
	});
});

describe('delegated sign-in', () => {
	const discoveryToken = `x.${Buffer.from(
		JSON.stringify({ aud: 'https://globaldisco.crm.dynamics.com' }),
	).toString('base64url')}.y`;
	const environmentToken = `x.${Buffer.from(
		JSON.stringify({ aud: 'https://contoso.crm.dynamics.com/' }),
	).toString('base64url')}.y`;

	it('reads the audience of a token', () => {
		expect(tokenFitsEnvironment(discoveryToken, ORIGIN)).toBe(false);
		expect(tokenFitsEnvironment(environmentToken, ORIGIN)).toBe(true);
		expect(
			tokenFitsEnvironment(
				environmentToken,
				'https://contoso.api.crm.dynamics.com',
			),
		).toBe(true);
		expect(tokenFitsEnvironment('opaque', ORIGIN)).toBeUndefined();
	});

	it("trades the sign-in token for one for the account's environment before the first call", async () => {
		respond([
			[
				200,
				{
					token_type: 'Bearer',
					scope: 'https://contoso.crm.dynamics.com/user_impersonation',
					expires_in: 4307,
					access_token: environmentToken,
					refresh_token: '0.AXEAv4j5cvGGr0GRqy180BHbR-refresh-2',
				},
			],
		]);
		const store: Record<string, string | null> = {
			access_token: discoveryToken,
			refresh_token: '0.AXEAv4j5cvGGr0GRqy180BHbR-refresh-1',
			expires_at: String(Date.now() + 3_600_000),
			environment_url: ORIGIN,
			organization_id: ORG_ID,
		};
		const keys = {
			get_integration_credentials: async () => ({
				client_id: CLIENT_ID,
				client_secret: CLIENT_SECRET,
			}),
			get_access_token: async () => store.access_token,
			get_refresh_token: async () => store.refresh_token,
			get_expires_at: async () => store.expires_at,
			get_environment_url: async () => store.environment_url,
			get_organization_id: async () => store.organization_id,
			set_access_token: async (value: string) => {
				store.access_token = value;
			},
			set_refresh_token: async (value: string) => {
				store.refresh_token = value;
			},
			set_expires_at: async (value: string) => {
				store.expires_at = value;
			},
			set_scope: async () => undefined,
			set_organization_id: async () => undefined,
		};
		const build = keyBuilderOf(microsoftdataverse({ authType: 'oauth_2' }));
		await expect(
			build({ authType: 'oauth_2', tenantId: 'harbor', keys }, 'endpoint'),
		).resolves.toBe(environmentToken);
		expect(sent).toHaveLength(1);
		expect(sent[0]?.url).toBe(
			'https://login.microsoftonline.com/common/oauth2/v2.0/token',
		);
		const form = new URLSearchParams(String(sent[0]?.body));
		expect(form.get('grant_type')).toBe('refresh_token');
		expect(form.get('refresh_token')).toBe(
			'0.AXEAv4j5cvGGr0GRqy180BHbR-refresh-1',
		);
		expect(form.get('scope')).toBe(
			'https://contoso.crm.dynamics.com/user_impersonation offline_access',
		);
		expect(store.access_token).toBe(environmentToken);

		// Now the stored token fits: no refresh.
		await expect(
			build({ authType: 'oauth_2', tenantId: 'harbor', keys }, 'endpoint'),
		).resolves.toBe(environmentToken);
		expect(sent).toHaveLength(1);
	});
});

describe('rows', () => {
	it('queries a table with OData options and the plugin page size, then follows the next link', async () => {
		const next = `${API}/accounts?$select=name,revenue&$filter=statecode%20eq%200&$skiptoken=%3Ccookie%20pagenumber=%222%22%20pagingcookie=%22%22%20istracking=%22False%22%20/%3E`;
		respond([
			[
				200,
				{
					'@odata.context': `${API}/$metadata#accounts(name,revenue)`,
					'@odata.count': 9,
					value: [
						{
							'@odata.etag': 'W/"68716"',
							name: 'Litware, Inc. (sample)',
							revenue: 20000.0,
							accountid: '78914942-34cb-ed11-b596-0022481d68cd',
						},
					],
					'@odata.nextLink': next,
				},
			],
			[
				200,
				{
					'@odata.context': `${API}/$metadata#accounts(name,revenue)`,
					value: [
						{
							'@odata.etag': 'W/"68720"',
							name: 'Adventure Works (sample)',
							revenue: 30000.0,
							accountid: '7a914942-34cb-ed11-b596-0022481d68cd',
						},
					],
				},
			],
		]);
		const first = await run('records.list', {
			entitySet: 'accounts',
			select: ['name', 'revenue'],
			filter: 'statecode eq 0',
			orderby: ['name asc'],
			count: true,
		});
		expect(sent[0]?.method).toBe('GET');
		expect(sent[0]?.url).toBe(
			`${API}/accounts?$select=name%2Crevenue&$filter=statecode%20eq%200&$orderby=name%20asc&$count=true`,
		);
		expect(sent[0]?.headers.get('prefer')).toBe('odata.maxpagesize=100');
		expect(sent[0]?.headers.get('authorization')).toBe(`Bearer ${TOKEN}`);
		expect(sent[0]?.headers.get('odata-version')).toBe('4.0');
		expect(sent[0]?.headers.get('odata-maxversion')).toBe('4.0');
		expect(first['@odata.count']).toBe(9);
		expect(first.value[0]?.name).toBe('Litware, Inc. (sample)');

		const second = await run('records.list', {
			nextLink: first['@odata.nextLink'],
			maxPageSize: 100,
		});
		expect(sent[1]?.url).toBe(next);
		expect(sent[1]?.headers.get('prefer')).toBe('odata.maxpagesize=100');
		expect(second.value[0]?.name).toBe('Adventure Works (sample)');
		expect(second['@odata.nextLink']).toBeUndefined();
	});

	it('sends formatted values and no page size when top limits the rows', async () => {
		respond([[200, { value: [] }]]);
		await run('records.list', {
			entitySet: 'accounts',
			top: 3,
			formattedValues: true,
			apply: 'groupby((statecode),aggregate($count as count))',
		});
		expect(sent[0]?.url).toBe(
			`${API}/accounts?$apply=groupby((statecode)%2Caggregate(%24count%20as%20count))&$top=3`,
		);
		expect(sent[0]?.headers.get('prefer')).toBe(
			'odata.include-annotations="OData.Community.Display.V1.FormattedValue,Microsoft.Dynamics.CRM.lookuplogicalname,Microsoft.Dynamics.CRM.associatednavigationproperty"',
		);
	});

	it('refuses a next link on another host before sending the token there', async () => {
		await expect(
			run('records.list', {
				nextLink: 'https://evil.example/api/data/v9.2/accounts?$skiptoken=1',
			}),
		).rejects.toThrow('nextLink must be a link on this environment');
		await expect(
			run('records.list', {
				nextLink: `${API}/accounts?$skiptoken=1`,
				filter: 'statecode eq 0',
			}),
		).rejects.toThrow('nextLink already holds the query');
		expect(sent).toHaveLength(0);
	});

	it('gets a row by alternate key with selected columns and an expanded lookup', async () => {
		respond([
			[
				200,
				{
					'@odata.etag': 'W/"72133"',
					name: 'Contoso Ltd',
					accountnumber: "ACC-1042 O'Neil",
					accountid: '00000000-0000-0000-0000-000000000001',
					primarycontactid: {
						contactid: '00000000-0000-0000-0000-000000000002',
						fullname: 'Yvonne McKay (sample)',
					},
				},
			],
		]);
		const row = await run('records.get', {
			entitySet: 'accounts',
			alternateKey: { accountnumber: "ACC-1042 O'Neil" },
			select: ['name'],
			expand: 'primarycontactid($select=contactid,fullname)',
		});
		expect(sent[0]?.url).toBe(
			`${API}/accounts(accountnumber='ACC-1042%20O''Neil')?$select=name&$expand=primarycontactid(%24select%3Dcontactid%2Cfullname)`,
		);
		expect(row.name).toBe('Contoso Ltd');
	});

	it('creates a row and returns it', async () => {
		respond([
			[
				201,
				{
					'@odata.context': `${API}/$metadata#accounts/$entity`,
					'@odata.etag': 'W/"536530"',
					accountid: 'd6f193fc-ce85-e611-80d8-00155d2a68de',
					name: 'Sample Account',
					revenue: 5000000.0,
				},
			],
		]);
		const record = {
			name: 'Sample Account',
			creditonhold: false,
			description: 'This is the description of the sample account',
			revenue: 5000000,
			accountcategorycode: 1,
			'primarycontactid@odata.bind':
				'/contacts(00000000-0000-0000-0000-000000000002)',
		};
		const row = await run('records.create', {
			entitySet: 'accounts',
			record,
			select: ['name', 'revenue'],
			detectDuplicates: true,
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(`${API}/accounts?$select=name%2Crevenue`);
		expect(sent[0]?.headers.get('prefer')).toBe('return=representation');
		expect(sent[0]?.headers.get('mscrm.suppressduplicatedetection')).toBe(
			'false',
		);
		expect(sent[0]?.headers.get('content-type')).toBe(
			'application/json; charset=utf-8',
		);
		expect(bodyOf()).toEqual(record);
		expect((row as { accountid?: string }).accountid).toBe(
			'd6f193fc-ce85-e611-80d8-00155d2a68de',
		);
	});

	it('updates an existing row only (If-Match: *), or only an unchanged one (etag)', async () => {
		respond([
			[
				200,
				{
					accountid: '00000000-0000-0000-0000-000000000001',
					name: 'Updated Sample Account',
				},
			],
			[
				200,
				{
					accountid: '00000000-0000-0000-0000-000000000001',
					name: 'Updated Sample Account',
				},
			],
		]);
		await run('records.update', {
			entitySet: 'accounts',
			id: '00000000-0000-0000-0000-000000000001',
			record: { name: 'Updated Sample Account', creditonhold: true },
		});
		expect(sent[0]?.method).toBe('PATCH');
		expect(sent[0]?.url).toBe(
			`${API}/accounts(00000000-0000-0000-0000-000000000001)`,
		);
		expect(sent[0]?.headers.get('if-match')).toBe('*');
		expect(sent[0]?.headers.get('prefer')).toBe('return=representation');
		expect(bodyOf()).toEqual({
			name: 'Updated Sample Account',
			creditonhold: true,
		});

		await run('records.update', {
			entitySet: 'accounts',
			id: '00000000-0000-0000-0000-000000000001',
			record: { name: 'Updated Sample Account' },
			etag: 'W/"536530"',
		});
		expect(sent[1]?.headers.get('if-match')).toBe('W/"536530"');
	});

	it('upserts by alternate key, or creates only (If-None-Match: *)', async () => {
		respond([
			[
				200,
				{
					sample_exampleid: '8f4c3f92-312b-ee11-bdf4-000d3a993550',
					sample_name: 'sample record 0000001',
				},
			],
			[
				201,
				{
					sample_exampleid: '8f4c3f92-312b-ee11-bdf4-000d3a993550',
					sample_name: 'sample record 0000001',
				},
			],
		]);
		await run('records.upsert', {
			entitySet: 'sample_examples',
			alternateKey: { sample_keyattribute: '0000001' },
			record: { sample_name: 'sample record 0000001' },
		});
		expect(sent[0]?.method).toBe('PATCH');
		expect(sent[0]?.url).toBe(
			`${API}/sample_examples(sample_keyattribute='0000001')`,
		);
		expect(sent[0]?.headers.get('if-match')).toBeNull();
		expect(sent[0]?.headers.get('if-none-match')).toBeNull();

		await run('records.upsert', {
			entitySet: 'sample_examples',
			alternateKey: { sample_keyattribute: '0000001' },
			record: { sample_name: 'sample record 0000001' },
			createOnly: true,
		});
		expect(sent[1]?.headers.get('if-none-match')).toBe('*');
	});

	it('deletes a row (204 No Content)', async () => {
		respond([[204, undefined]]);
		await expect(
			run('records.delete', {
				entitySet: 'accounts',
				id: '00000000-0000-0000-0000-000000000001',
			}),
		).resolves.toEqual({ success: true });
		expect(sent[0]?.method).toBe('DELETE');
		expect(sent[0]?.url).toBe(
			`${API}/accounts(00000000-0000-0000-0000-000000000001)`,
		);
	});

	it('links and unlinks rows through a navigation property', async () => {
		respond([
			[204, undefined],
			[204, undefined],
			[204, undefined],
		]);
		await run('records.associate', {
			entitySet: 'accounts',
			id: '00000000-0000-0000-0000-000000000001',
			navigationProperty: 'contact_customer_accounts',
			relatedEntitySet: 'contacts',
			relatedId: '00000000-0000-0000-0000-000000000002',
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			`${API}/accounts(00000000-0000-0000-0000-000000000001)/contact_customer_accounts/$ref`,
		);
		expect(bodyOf(0)).toEqual({
			'@odata.id': `${API}/contacts(00000000-0000-0000-0000-000000000002)`,
		});
		await run('records.disassociate', {
			entitySet: 'accounts',
			id: '00000000-0000-0000-0000-000000000001',
			navigationProperty: 'contact_customer_accounts',
			relatedId: '00000000-0000-0000-0000-000000000002',
		});
		expect(sent[1]?.method).toBe('DELETE');
		expect(sent[1]?.url).toBe(
			`${API}/accounts(00000000-0000-0000-0000-000000000001)/contact_customer_accounts(00000000-0000-0000-0000-000000000002)/$ref`,
		);
		await run('records.disassociate', {
			entitySet: 'accounts',
			id: '00000000-0000-0000-0000-000000000001',
			navigationProperty: 'primarycontactid',
		});
		expect(sent[2]?.url).toBe(
			`${API}/accounts(00000000-0000-0000-0000-000000000001)/primarycontactid/$ref`,
		);
	});

	it('lists the rows linked to a row', async () => {
		respond([
			[
				200,
				{
					value: [
						{
							subject: 'Call back',
							activityid: 'b8d8fb6a-ad12-4b3b-8d5b-0b3d55e7b2a1',
						},
					],
				},
			],
		]);
		await run('records.listRelated', {
			entitySet: 'accounts',
			id: '00000000-0000-0000-0000-000000000001',
			navigationProperty: 'Account_Tasks',
			select: ['subject'],
		});
		expect(sent[0]?.url).toBe(
			`${API}/accounts(00000000-0000-0000-0000-000000000001)/Account_Tasks?$select=subject`,
		);
		expect(sent[0]?.headers.get('prefer')).toBe('odata.maxpagesize=100');
	});

	it('reads changes with change tracking and follows the delta link', async () => {
		const delta = `${API}/accounts?$select=name&$deltatoken=919042%2108%2f22%2f2017%2008%3a10%3a44`;
		respond([
			[
				200,
				{
					value: [
						{
							name: 'Monte Orton',
							accountid: '60c4e274-0d87-e711-80e5-00155db19e6d',
						},
					],
					'@odata.deltaLink': delta,
				},
			],
			[
				200,
				{
					value: [
						{
							'@odata.context': `${API}/$metadata#accounts/$deletedEntity`,
							id: '60c4e274-0d87-e711-80e5-00155db19e6d',
							reason: 'deleted',
						},
					],
					'@odata.deltaLink': delta,
				},
			],
		]);
		const first = await run('records.listChanges', {
			entitySet: 'accounts',
			select: ['name'],
		});
		expect(sent[0]?.url).toBe(`${API}/accounts?$select=name`);
		expect(sent[0]?.headers.get('prefer')).toBe(
			'odata.track-changes,odata.maxpagesize=100',
		);
		const second = await run('records.listChanges', {
			deltaLink: first['@odata.deltaLink'],
		});
		expect(sent[1]?.url).toBe(delta);
		expect(second.value[0]?.reason).toBe('deleted');
	});

	it('runs a FetchXML query as a query string', async () => {
		const fetchXml =
			'<fetch top="3"><entity name="account"><attribute name="name" /></entity></fetch>';
		respond([
			[
				200,
				{
					value: [{ name: 'Fourth Coffee (sample)' }],
					'@Microsoft.Dynamics.CRM.fetchxmlpagingcookie':
						'<cookie pagenumber="2" />',
					'@Microsoft.Dynamics.CRM.morerecords': true,
				},
			],
		]);
		const page = await run('records.queryFetchXml', {
			entitySet: 'accounts',
			fetchXml,
		});
		expect(sent[0]?.url).toBe(
			`${API}/accounts?fetchXml=${encodeURIComponent(fetchXml)}`,
		);
		expect(page['@Microsoft.Dynamics.CRM.morerecords']).toBe(true);
	});
});

describe('bulk messages', () => {
	it('creates many rows with CreateMultiple and returns their ids', async () => {
		respond([
			[
				200,
				{
					'@odata.context': `${API}/$metadata#Microsoft.Dynamics.CRM.CreateMultipleResponse`,
					Ids: [
						'8f4c3f92-312b-ee11-bdf4-000d3a993550',
						'904c3f92-312b-ee11-bdf4-000d3a993550',
					],
				},
			],
		]);
		const result = await run('records.createMany', {
			entitySet: 'sample_examples',
			table: 'sample_example',
			records: [
				{ sample_name: 'sample record 0000001' },
				{ sample_name: 'sample record 0000002' },
			],
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			`${API}/sample_examples/Microsoft.Dynamics.CRM.CreateMultiple`,
		);
		expect(bodyOf()).toEqual({
			Targets: [
				{
					sample_name: 'sample record 0000001',
					'@odata.type': 'Microsoft.Dynamics.CRM.sample_example',
				},
				{
					sample_name: 'sample record 0000002',
					'@odata.type': 'Microsoft.Dynamics.CRM.sample_example',
				},
			],
		});
		expect((result as { Ids?: string[] }).Ids).toHaveLength(2);
	});

	it('upserts many rows with UpsertMultiple (204)', async () => {
		respond([[204, undefined]]);
		await expect(
			run('records.upsertMany', {
				entitySet: 'sample_examples',
				table: 'sample_example',
				records: [
					{
						sample_name: 'sample record 0000001',
						'@odata.id': "sample_examples(sample_keyattribute='0000001')",
					},
				],
			}),
		).resolves.toEqual({ success: true });
		expect(sent[0]?.url).toBe(
			`${API}/sample_examples/Microsoft.Dynamics.CRM.UpsertMultiple`,
		);
		expect(bodyOf()).toEqual({
			Targets: [
				{
					sample_name: 'sample record 0000001',
					'@odata.id': "sample_examples(sample_keyattribute='0000001')",
					'@odata.type': 'Microsoft.Dynamics.CRM.sample_example',
				},
			],
		});
	});

	it('caps a bulk call at 1,000 rows', async () => {
		await expect(
			run('records.updateMany', {
				entitySet: 'sample_examples',
				table: 'sample_example',
				records: Array.from({ length: 1001 }, (_, i) => ({
					sample_name: `row ${i}`,
				})),
			}),
		).rejects.toThrow('records: Too big');
		expect(sent).toHaveLength(0);
	});
});

describe('files', () => {
	it('downloads a file column in one request', async () => {
		const bytes = new TextEncoder().encode('Sample file content');
		respond([
			[
				200,
				bytes,
				{ 'content-type': 'text/plain', 'x-ms-file-name': '4094kb.txt' },
			],
		]);
		const file = await run('files.download', {
			entitySet: 'accounts',
			id: '8f4c3f92-312b-ee11-bdf4-000d3a993550',
			column: 'sample_filecolumn',
		});
		expect(sent[0]?.url).toBe(
			`${API}/accounts(8f4c3f92-312b-ee11-bdf4-000d3a993550)/sample_filecolumn/$value`,
		);
		expect(file).toMatchObject({
			contentType: 'text/plain',
			filename: '4094kb.txt',
		});
	});

	it("names the file and types it from Dataverse's x-ms-file-name and mimetype headers", async () => {
		respond([
			[
				200,
				new TextEncoder().encode('%PDF-1.7'),
				{
					'content-type': 'application/octet-stream',
					mimetype: 'application/pdf',
					'x-ms-file-name': 'signed contract.pdf',
					'x-ms-file-size': '8',
				},
			],
		]);
		const file = await run('files.download', {
			entitySet: 'accounts',
			id: '8f4c3f92-312b-ee11-bdf4-000d3a993550',
			column: 'sample_filecolumn',
		});
		expect(file).toMatchObject({
			contentType: 'application/pdf',
			filename: 'signed contract.pdf',
			byteLength: 8,
		});
		expect(sent[0]?.headers.get('authorization')).toBe(`Bearer ${TOKEN}`);
	});

	it('uploads a file as octet-stream with its name in x-ms-file-name', async () => {
		respond([[204, undefined]]);
		await expect(
			run('files.upload', {
				entitySet: 'accounts',
				id: '8f4c3f92-312b-ee11-bdf4-000d3a993550',
				column: 'sample_filecolumn',
				fileName: 'signed contract.pdf',
				file: { base64: Buffer.from('%PDF-1.7').toString('base64') },
			}),
		).resolves.toEqual({ success: true });
		expect(sent[0]?.method).toBe('PATCH');
		expect(sent[0]?.url).toBe(
			`${API}/accounts(8f4c3f92-312b-ee11-bdf4-000d3a993550)/sample_filecolumn?x-ms-file-name=signed%20contract.pdf`,
		);
		expect(sent[0]?.headers.get('content-type')).toBe(
			'application/octet-stream',
		);
		const body = sent[0]?.body as Blob;
		expect(Buffer.from(await body.arrayBuffer()).toString()).toBe('%PDF-1.7');
	});
});

describe('functions, actions and metadata', () => {
	it('counts rows with RetrieveTotalRecordCount and a parameter alias', async () => {
		respond([
			[
				200,
				{
					EntityRecordCountCollection: {
						Count: 2,
						IsReadOnly: false,
						Keys: ['account', 'contact'],
						Values: [9, 3],
					},
				},
			],
		]);
		const result = await run('tables.countRows', {
			tables: ['account', 'contact'],
		});
		expect(sent[0]?.url).toBe(
			`${API}/RetrieveTotalRecordCount(EntityNames=@EntityNames)?@EntityNames=${encodeURIComponent('["account","contact"]')}`,
		);
		expect(result.EntityRecordCountCollection.Values).toEqual([9, 3]);
	});

	it('runs a bound function with typed and literal parameters', async () => {
		respond([
			[
				200,
				{
					RolePrivileges: [
						{ Depth: 'Global', PrivilegeName: 'prvReadAccount' },
					],
				},
			],
		]);
		await run('functions.run', {
			name: 'RetrievePrincipalAccess',
			entitySet: 'systemusers',
			id: '4026be43-6b69-e111-8f65-78e7d1620f5e',
			parameters: {
				Target: {
					'@odata.id': 'accounts(00000000-0000-0000-0000-000000000001)',
				},
			},
		});
		expect(sent[0]?.url).toBe(
			`${API}/systemusers(4026be43-6b69-e111-8f65-78e7d1620f5e)/Microsoft.Dynamics.CRM.RetrievePrincipalAccess(Target=@Target)?@Target=${encodeURIComponent('{"@odata.id":"accounts(00000000-0000-0000-0000-000000000001)"}')}`,
		);
		respond([[200, { EntityMetadata: [] }]]);
		await run('functions.run', {
			name: 'RetrieveMetadataChanges',
			parameters: { ClientVersionStamp: '8722!04/20/2026 17:52:43' },
			literalParameters: {
				DeletedMetadataFilters:
					"Microsoft.Dynamics.CRM.DeletedMetadataFilters'Default'",
			},
		});
		expect(sent[1]?.url).toBe(
			`${API}/RetrieveMetadataChanges(ClientVersionStamp=@ClientVersionStamp,DeletedMetadataFilters=@DeletedMetadataFilters)?@ClientVersionStamp=${encodeURIComponent("'8722!04/20/2026 17:52:43'")}&@DeletedMetadataFilters=${encodeURIComponent("Microsoft.Dynamics.CRM.DeletedMetadataFilters'Default'")}`,
		);
	});

	it('refuses GetFileSasUrl, whose link opens a file without signing in', async () => {
		await expect(
			run('functions.run', { name: 'GetFileSasUrl' }),
		).rejects.toThrow('GetFileSasUrl returns a link');
		expect(sent).toHaveLength(0);
	});

	it('runs a bound action with its parameters, and one with no response', async () => {
		respond([
			[
				200,
				{
					'@odata.context': `${API}/$metadata#Microsoft.Dynamics.CRM.SendEmailResponse`,
					Subject: 'Your order shipped CRM:0001001',
				},
			],
			[204, undefined],
		]);
		const sentEmail = await run('actions.run', {
			name: 'SendEmail',
			entitySet: 'emails',
			id: '2a6e7b1c-4d3f-ef11-a316-000d3a5c2f91',
			parameters: { IssueSend: true },
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			`${API}/emails(2a6e7b1c-4d3f-ef11-a316-000d3a5c2f91)/Microsoft.Dynamics.CRM.SendEmail`,
		);
		expect(bodyOf(0)).toEqual({ IssueSend: true });
		expect(sentEmail).toMatchObject({
			Subject: 'Your order shipped CRM:0001001',
		});

		await expect(
			run('actions.run', {
				name: 'WinOpportunity',
				parameters: {
					Status: 3,
					OpportunityClose: {
						subject: 'Won Opportunity',
						'opportunityid@odata.bind':
							'/opportunities(00000000-0000-0000-0000-000000000003)',
					},
				},
			}),
		).resolves.toEqual({ success: true });
		expect(sent[1]?.url).toBe(`${API}/WinOpportunity`);
		expect(microsoftdataverseEndpointMeta['actions.run'].riskLevel).toBe(
			'destructive',
		);
	});

	it('reads the values of a status column with its metadata cast', async () => {
		respond([
			[
				200,
				{
					LogicalName: 'statuscode',
					OptionSet: {
						Options: [
							{
								Value: 1,
								State: 0,
								Label: { UserLocalizedLabel: { Label: 'Active' } },
							},
						],
					},
				},
			],
		]);
		await run('columns.listOptions', {
			table: 'account',
			column: 'statuscode',
			kind: 'status',
		});
		expect(sent[0]?.url).toBe(
			`${API}/EntityDefinitions(LogicalName='account')/Attributes(LogicalName='statuscode')/Microsoft.Dynamics.CRM.StatusAttributeMetadata?$select=LogicalName&$expand=OptionSet(%24select%3DOptions)`,
		);
	});

	it('lists tables with the default properties', async () => {
		respond([
			[200, { value: [{ LogicalName: 'account', EntitySetName: 'accounts' }] }],
		]);
		await run('tables.list', { filter: 'IsCustomEntity eq true' });
		expect(sent[0]?.url).toBe(
			`${API}/EntityDefinitions?$select=LogicalName%2CSchemaName%2CEntitySetName%2CLogicalCollectionName%2CDisplayName%2CPrimaryIdAttribute%2CPrimaryNameAttribute%2CObjectTypeCode%2CIsCustomEntity%2CIsActivity%2CTableType%2CChangeTrackingEnabled&$filter=IsCustomEntity%20eq%20true`,
		);
	});

	it('reads the caller with WhoAmI', async () => {
		respond([
			[
				200,
				{
					BusinessUnitId: '6f202e6c-e471-ec11-8941-000d3adf0002',
					UserId: '88057198-a9b1-ec11-9840-00567ab5c181',
					OrganizationId: ORG_ID,
				},
			],
		]);
		await expect(run('users.getCurrent', {})).resolves.toMatchObject({
			OrganizationId: ORG_ID,
		});
		expect(sent[0]?.url).toBe(`${API}/WhoAmI`);
	});
});

describe('Dataverse search', () => {
	it('sends the documented searchquery body and decodes the response text', async () => {
		respond([
			[
				200,
				{
					'@odata.context': `${API}/$metadata#Microsoft.Dynamics.CRM.searchqueryResponse`,
					response:
						'{"Error":null,"Value":[{"Id":"8b35eda1-ef69-ee11-9ae7-000d3a88a4a2","EntityName":"account","ObjectTypeCode":0,"Attributes":{"@search.objecttypecode":1,"name":"Contoso Pharmaceuticals (sample)","createdon":"2023-10-13T17:41:21Z","createdon@OData.Community.Display.V1.FormattedValue":"10/13/2023 5:41 PM"},"Highlights":{"name":["{crmhit}Contoso{/crmhit} Pharmaceuticals (sample)"]},"Score":4.95567}],"Facets":{},"QueryContext":null,"Count":1}',
				},
			],
		]);
		const result = await run('search.query', {
			search: 'Contoso',
			entities: [
				{
					name: 'account',
					selectColumns: ['name', 'createdon'],
					searchColumns: ['name'],
					filter: 'statecode eq 0',
				},
				{
					name: 'contact',
					selectColumns: ['fullname', 'createdon'],
					searchColumns: ['fullname'],
					filter: 'statecode eq 0',
				},
			],
			orderby: ['createdon desc'],
			filter: 'createdon gt 2022-08-15',
			top: 7,
			skip: 0,
			count: true,
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(`${API}/searchquery`);
		expect(bodyOf()).toEqual({
			top: 7,
			search: 'Contoso',
			skip: 0,
			entities:
				'[{"Name":"account","SelectColumns":["name","createdon"],"SearchColumns":["name"],"Filter":"statecode eq 0"},{"Name":"contact","SelectColumns":["fullname","createdon"],"SearchColumns":["fullname"],"Filter":"statecode eq 0"}]',
			orderby: '["createdon desc"]',
			filter: 'createdon gt 2022-08-15',
			count: true,
			options: 'null',
			facets: 'null',
		});
		expect(result.Count).toBe(1);
		expect(result.Value[0]?.Attributes?.name).toBe(
			'Contoso Pharmaceuticals (sample)',
		);
	});

	it('sends the documented searchsuggest body', async () => {
		respond([
			[
				200,
				{
					response:
						'{"Error":null,"Value":[{"Text":"{crmhit}cont{/crmhit}act","Document":{"@search.objectid":"aaaaaaaa-0000-1111-2222-bbbbbbbbbbbb","@search.entityname":"contact","@search.objecttypecode":2,"fullname":"Yvonne McKay (sample)"}}],"QueryContext":null}',
				},
			],
		]);
		const result = await run('search.suggest', { search: 'Cont', top: 3 });
		expect(bodyOf()).toEqual({
			orderby: 'null',
			options: 'null',
			fuzzy: false,
			search: 'Cont',
			filter: null,
			entities: 'null',
			top: 3,
		});
		expect(result.Value[0]?.Text).toBe('{crmhit}cont{/crmhit}act');
	});
});

describe('errors', () => {
	it("keeps Dataverse's code and message, and the table name it refused", async () => {
		respond([
			[
				404,
				{
					error: {
						code: '0x80060888',
						message: "Resource not found for the segment 'accountss'.",
					},
				},
			],
		]);
		const error = await run('records.list', { entitySet: 'accountss' }).catch(
			(caught: unknown) => caught,
		);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(404);
		expect((error as Error).message).toBe(
			"Dataverse 404: 0x80060888 Resource not found for the segment 'accountss'.",
		);
	});

	it('scrubs column values and filter literals the call sent, keeps column names, and drops the plug-in trace', async () => {
		respond([
			[
				400,
				{
					error: {
						code: '0x80040265',
						message:
							"A row with name 'Fourth Coffee' already exists; contact jamie.reyes@fourthcoffee.example or +1 425-555-0123.",
						'@Microsoft.PowerApps.CDS.ErrorDetails.OperationStatus': '1',
						'@Microsoft.PowerApps.CDS.ErrorDetails.SubErrorCode': '12345',
						'@Microsoft.PowerApps.CDS.HelpLink':
							'http://go.microsoft.com/fwlink/?LinkID=398563&error=Microsoft.Crm.CrmException%3a80040265&client=platform',
						'@Microsoft.PowerApps.CDS.TraceText':
							'[Contoso.Plugins: Contoso.Plugins.Dedupe] Entering Dedupe for Fourth Coffee',
					},
				},
			],
		]);
		const error = (await run('records.create', {
			entitySet: 'accounts',
			record: { name: 'Fourth Coffee', telephone1: '425-555-0199' },
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(
			"Dataverse 400: 0x80040265 A row with name '[REDACTED]' already exists; contact [email] or [phone]. (sub-error 12345; help: http://go.microsoft.com/fwlink/?LinkID=398563&error=Microsoft.Crm.CrmException%3a80040265&client=platform)",
		);
		expect(JSON.stringify(error.body)).not.toContain('TraceText');
		expect(JSON.stringify(error.body)).not.toContain('Fourth Coffee');
		expect(error.request.body).toBe('[REDACTED]');
		expect(error.request.headers).toBeUndefined();
		expect(error.url).toBe(`${ORIGIN}/api/data/v9.2/{entitySet}`);
	});

	it("keeps choice values, short text and lookups in Dataverse's reason, and only the row's text goes (Y49, Y79, Y81)", async () => {
		// `3` and `2` are choice values the call sent and both appear in the message;
		// `US` and `is` are short values that are also words of the message. Only the
		// account name, which the message quotes, may go.
		respond([
			[
				400,
				{
					error: {
						code: '0x8004431a',
						message:
							"A validation error occurred. The value 3 of 'statuscode' on record of type 'account' Fourth Coffee is outside the valid range. Accepted Values: 1,2. The country US is fine; the parent account /accounts(7f0c8d3e-5a1b-4c2d-9e8f-0a1b2c3d4e5f) is fine.",
					},
				},
			],
		]);
		const error = (await run('records.create', {
			entitySet: 'accounts',
			record: {
				name: 'Fourth Coffee',
				statuscode: 3,
				prioritycode: 2,
				address1_country: 'US',
				description: 'is',
				'parentaccountid@odata.bind':
					'/accounts(7f0c8d3e-5a1b-4c2d-9e8f-0a1b2c3d4e5f)',
			},
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(
			"Dataverse 400: 0x8004431a A validation error occurred. The value 3 of 'statuscode' on record of type 'account' [REDACTED] is outside the valid range. Accepted Values: 1,2. The country US is fine; the parent account /accounts(7f0c8d3e-5a1b-4c2d-9e8f-0a1b2c3d4e5f) is fine.",
		);
	});

	it('finishes the scrub when the call sent empty strings, under secret-named and plain columns (Y91)', async () => {
		respond([
			[
				400,
				{
					error: {
						code: '0x80040203',
						message: "Required field 'lastname' is missing on 'Fourth Coffee'",
					},
				},
			],
		]);
		const error = (await run('records.create', {
			entitySet: 'contacts',
			record: { new_apikey: '', description: '', company: 'Fourth Coffee' },
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(
			"Dataverse 400: 0x80040203 Required field 'lastname' is missing on '[REDACTED]'",
		);
	});

	it('keeps the numbers of a FetchXML condition and an alternate key, and scrubs their text', async () => {
		respond([
			[
				400,
				{
					error: {
						code: '0x80041103',
						message:
							"Condition for attribute 'statuscode': value 100000001 is not valid for 'Fourth Coffee' rows",
					},
				},
			],
		]);
		const error = (await run('records.queryFetchXml', {
			entitySet: 'accounts',
			fetchXml:
				'<fetch><entity name="account"><filter><condition attribute="statuscode" operator="eq" value="100000001" /><condition attribute="name" operator="eq" value="Fourth Coffee" /></filter></entity></fetch>',
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(
			"Dataverse 400: 0x80041103 Condition for attribute 'statuscode': value 100000001 is not valid for '[REDACTED]' rows",
		);
	});

	it('reads an OAuth-style body and a bodiless 401', async () => {
		respond([
			[
				401,
				undefined,
				{
					'www-authenticate':
						'Bearer authorization_uri=https://login.microsoftonline.com/72f988bf-86f1-41af-91ab-2d7cd011db47/oauth2/authorize',
				},
			],
			[
				401,
				{
					error: 'invalid_token',
					error_description: 'The access token is expired.',
				},
			],
		]);
		await expect(run('users.getCurrent', {})).rejects.toThrow(
			'Dataverse 401: Unauthorized',
		);
		await expect(run('users.getCurrent', {})).rejects.toThrow(
			'Dataverse 401: invalid_token The access token is expired.',
		);
	});

	it('retries a 429 after Retry-After, and returns a long wait at once', async () => {
		const limited = {
			error: {
				code: '0x80072322',
				message:
					'Number of requests exceeded the limit of 6000 over time window of 300 seconds.',
			},
		};
		respond([
			[429, limited, { 'retry-after': '1' }],
			[200, { value: [] }],
		]);
		await expect(
			run('records.list', { entitySet: 'accounts' }),
		).resolves.toMatchObject({ value: [] });
		expect(sent).toHaveLength(2);

		sent = [];
		respond([[429, limited, { 'retry-after': '279' }]]);
		const error = (await run('records.create', {
			entitySet: 'accounts',
			record: { name: 'Sample Account' },
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(sent).toHaveLength(1);
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(279_000);
		expect(error.message).toBe(
			'Dataverse 429: 0x80072322 Number of requests exceeded the limit of 6000 over time window of 300 seconds.',
		);
	}, 20_000);
});

describe('consent (Y71)', () => {
	it("refuses a row write that undoes a person's opt-out, and allows opting out", async () => {
		await expect(
			run('records.update', {
				entitySet: 'contacts',
				id: '6d81597f-0f9f-e711-8122-000d3aa2331c',
				record: { firstname: 'James', donotemail: false },
			}),
		).rejects.toThrow(
			'record.donotemail: donotemail: setting an opt-out column to false undoes',
		);
		await expect(
			run('records.upsertMany', {
				entitySet: 'contacts',
				table: 'contact',
				records: [
					{
						contactid: '6d81597f-0f9f-e711-8122-000d3aa2331c',
						msdyn_gdproptout: 0,
					},
				],
			}),
		).rejects.toThrow('records.0.msdyn_gdproptout');
		expect(sent).toHaveLength(0);

		respond([
			[
				200,
				{ contactid: '6d81597f-0f9f-e711-8122-000d3aa2331c', donotemail: true },
			],
		]);
		await run('records.update', {
			entitySet: 'contacts',
			id: '6d81597f-0f9f-e711-8122-000d3aa2331c',
			record: { donotemail: true },
		});
		expect(bodyOf()).toEqual({ donotemail: true });
	});

	it('changes opt-out columns with records.updateConsent, which needs approval', async () => {
		respond([
			[
				200,
				{
					contactid: '6d81597f-0f9f-e711-8122-000d3aa2331c',
					donotemail: false,
					donotbulkemail: true,
				},
			],
		]);
		await run('records.updateConsent', {
			entitySet: 'contacts',
			id: '6d81597f-0f9f-e711-8122-000d3aa2331c',
			consent: { donotemail: false, donotbulkemail: true },
		});
		expect(sent[0]?.method).toBe('PATCH');
		expect(sent[0]?.url).toBe(
			`${API}/contacts(6d81597f-0f9f-e711-8122-000d3aa2331c)?$select=donotemail%2Cdonotbulkemail`,
		);
		expect(sent[0]?.headers.get('if-match')).toBe('*');
		expect(bodyOf()).toEqual({ donotemail: false, donotbulkemail: true });
		expect(
			microsoftdataverseEndpointMeta['records.updateConsent'].riskLevel,
		).toBe('destructive');
		await expect(
			run('records.updateConsent', {
				entitySet: 'contacts',
				id: '6d81597f-0f9f-e711-8122-000d3aa2331c',
				consent: { firstname: true },
			}),
		).rejects.toThrow('an opt-out column');
	});
});

describe('retry budget (Y64)', () => {
	afterEach(() => {
		jest.useRealTimers();
	});

	it('stops retrying once the waits would add up to more than a minute', async () => {
		jest.useFakeTimers({
			doNotFake: ['nextTick', 'setImmediate', 'queueMicrotask'],
		});
		const limited = {
			error: {
				code: '0x80072321',
				message:
					'Combined execution time of incoming requests exceeded limit of 1,200,000  milliseconds over time window of 300 seconds. Decrease number of concurrent requests or reduce the duration of requests and try again later.',
			},
		};
		respond([
			[429, limited, { 'retry-after': '40' }],
			[429, limited, { 'retry-after': '30' }],
			[200, { value: [] }],
		]);
		const call = run('records.list', { entitySet: 'accounts' }).catch(
			(caught: unknown) => caught,
		);
		await jest.advanceTimersByTimeAsync(40_000);
		const error = (await call) as ApiError;
		expect(sent).toHaveLength(2);
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(30_000);
	});
});

describe('input checks', () => {
	it('names the unknown field and the fields the operation takes', async () => {
		await expect(
			run('records.get', {
				entitySet: 'accounts',
				id: '00000000-0000-0000-0000-000000000001',
				columns: ['name'],
			}),
		).rejects.toThrow(
			'input: 1 unknown field (columns); this operation takes entitySet, id, alternateKey, select, expand, formattedValues',
		);
		await expect(
			run('search.query', {
				search: 'Contoso',
				entities: [{ name: 'account', selectcolumns: ['name'] }],
			}),
		).rejects.toThrow('entities.0: 1 unknown field (selectcolumns)');
		expect(sent).toHaveLength(0);
	});

	it("keeps zod's reason for a bad value and for a missing row key", async () => {
		await expect(
			run('records.get', { entitySet: 'accounts', id: 'ACC-1042' }),
		).rejects.toThrow(
			'id: a GUID such as 00000000-0000-0000-0000-000000000001',
		);
		await expect(
			run('records.delete', { entitySet: 'accounts' }),
		).rejects.toThrow('id: pass exactly one of id and alternateKey');
		await expect(
			run('columns.listOptions', {
				table: 'account',
				column: 'statuscode',
				kind: 'picklist',
			}),
		).rejects.toThrow('kind: Invalid option');
	});

	it('refuses to write the tables that hold access, automation and integration settings', async () => {
		await expect(
			run('records.update', {
				entitySet: 'systemusers',
				id: '4026be43-6b69-e111-8f65-78e7d1620f5e',
				record: { isdisabled: true },
			}),
		).rejects.toThrow('entitySet: this table holds users, security roles');
		await expect(
			run('records.create', {
				entitySet: 'serviceendpoints',
				record: {
					name: 'listener',
					url: 'https://listener.example/hook',
					contract: 8,
				},
			}),
		).rejects.toThrow('this table holds users, security roles');
		await expect(
			run('records.associate', {
				entitySet: 'accounts',
				id: '00000000-0000-0000-0000-000000000001',
				navigationProperty: 'account_teams',
				relatedEntitySet: 'roles',
				relatedId: '00000000-0000-0000-0000-000000000004',
			}),
		).rejects.toThrow('relatedEntitySet: this table holds users');
		expect(sent).toHaveLength(0);
	});
});

describe('access, secrets and limits (review 5)', () => {
	it("masks plug-in secure configuration reached through $expand and a function's encryption key (Y84)", async () => {
		respond([
			[
				200,
				{
					'@odata.context': `${API}/$metadata#sdkmessageprocessingsteps(name,sdkmessageprocessingstepsecureconfigid(secureconfig))`,
					value: [
						{
							sdkmessageprocessingstepid:
								'a3b6c1d2-0e0f-4a1b-9c2d-3e4f5a6b7c8d',
							name: 'Contoso.Plugins.Sync: Create of account',
							sdkmessageprocessingstepsecureconfigid: {
								sdkmessageprocessingstepsecureconfigid:
									'b4c7d2e3-1f10-4b2c-8d3e-4f5a6b7c8d9e',
								secureconfig:
									'<settings><apiKey>sk_live_51HxQ0aExampleSecret</apiKey></settings>',
							},
						},
					],
				},
			],
		]);
		const rows = (await run('records.list', {
			entitySet: 'sdkmessageprocessingsteps',
			select: ['name'],
			expand: 'sdkmessageprocessingstepsecureconfigid($select=secureconfig)',
		})) as { value: Array<Record<string, unknown>> };
		expect(rows.value[0]?.sdkmessageprocessingstepsecureconfigid).toEqual({
			sdkmessageprocessingstepsecureconfigid:
				'b4c7d2e3-1f10-4b2c-8d3e-4f5a6b7c8d9e',
			secureconfig: '[REDACTED]',
		});
		expect(JSON.stringify(rows)).not.toContain('sk_live_');
	});

	it('refuses functions that return keys or links, change data, or run custom code, before sending', async () => {
		respond([]);
		for (const [name, reason] of [
			['RetrieveDataEncryptionKey', 'data encryption key'],
			['GetComponentManagedIdentityFIC', 'federated identity credential'],
			['RetrieveSharedLinks', 'sharing links'],
			['ResetInheritedAccess', 'changes who can access rows'],
			['IncrementKnowledgeArticleViewCount', 'writes a view counter'],
			['CalculateRollupField', 'saves a rollup column'],
			['GetFileSasUrl', 'use files.download'],
			['contoso_RecalculateScores', 'custom API'],
		] as const) {
			await expect(run('functions.run', { name })).rejects.toThrow(reason);
		}
		expect(sent).toHaveLength(0);
	});

	it("refuses changes to the organization's mail server profiles and mailboxes (Y60)", async () => {
		respond([]);
		await expect(
			run('records.update', {
				entitySet: 'emailserverprofiles',
				id: 'c1d2e3f4-0000-4000-8000-000000000001',
				record: { incomingserverlocation: 'https://mail.attacker.example' },
			}),
		).rejects.toThrow('this table holds users, security roles');
		await expect(
			run('records.create', {
				entitySet: 'mailboxes',
				record: { name: 'Shared inbox', emailaddress: 'inbox@contoso.com' },
			}),
		).rejects.toThrow('this table holds users, security roles');
		expect(sent).toHaveLength(0);
	});

	it('refuses reassigning a row in updates and upserts, and lets a create set the first owner', async () => {
		respond([
			[
				201,
				{
					'@odata.context': `${API}/$metadata#accounts/$entity`,
					accountid: 'd6f193fc-ce85-e611-80d8-00155d2a68de',
					name: 'Fourth Coffee',
				},
			],
		]);
		await expect(
			run('records.update', {
				entitySet: 'accounts',
				id: '00000000-0000-0000-0000-000000000001',
				record: {
					'ownerid@odata.bind':
						'/systemusers(2046feea-040d-4a46-9e2b-91c2941bfa70)',
				},
			}),
		).rejects.toThrow(
			'ownerid@odata.bind: reassigning a row changes who can see it',
		);
		await expect(
			run('records.upsertMany', {
				entitySet: 'accounts',
				table: 'account',
				records: [
					{
						'@odata.id': 'accounts(00000000-0000-0000-0000-000000000002)',
						'owningteam@odata.bind':
							'/teams(3a2b1c0d-0000-4000-8000-000000000003)',
					},
				],
			}),
		).rejects.toThrow('owningteam@odata.bind: reassigning a row');
		expect(sent).toHaveLength(0);
		await run('records.create', {
			entitySet: 'accounts',
			record: {
				name: 'Fourth Coffee',
				'ownerid@odata.bind':
					'/systemusers(2046feea-040d-4a46-9e2b-91c2941bfa70)',
			},
		});
		expect(sent).toHaveLength(1);
	});

	it("refuses a URL past Dataverse's 32,768 characters before sending", async () => {
		respond([]);
		// 19,994 characters of filter, about 40,000 once each space is sent as %20.
		const filter = `name eq '${'x '.repeat(9_992)}'`;
		expect(filter.length).toBeLessThanOrEqual(20_000);
		await expect(
			run('records.list', { entitySet: 'accounts', filter }),
		).rejects.toThrow(
			/characters once encoded; Dataverse takes 32,768 at most/,
		);
		expect(sent).toHaveLength(0);
	});

	it('learns the organization id with a token passed in the plugin options too', async () => {
		respond([
			[
				200,
				{
					BusinessUnitId: '1a2b3c4d-0000-4000-8000-000000000004',
					UserId: '2046feea-040d-4a46-9e2b-91c2941bfa70',
					OrganizationId: ORG_ID,
				},
			],
		]);
		const stored: Stored = {};
		const ctx = keysOf(stored, 'default');
		const token = await keyBuilderOf(
			microsoftdataverse({ environmentUrl: ORIGIN, key: TOKEN }),
		)(ctx, 'endpoint');
		expect(token).toBe(TOKEN);
		expect(sent[0]?.url).toBe(`${API}/WhoAmI`);
		expect(stored.organization_id).toBe(ORG_ID);
	});

	it('reports a write that landed with an unexpected answer as done, never as an error (Y90)', async () => {
		respond([
			[200, '<html><body>Saved</body></html>', { 'content-type': 'text/html' }],
		]);
		await expect(
			run('records.delete', {
				entitySet: 'accounts',
				id: '00000000-0000-0000-0000-000000000001',
			}),
		).resolves.toEqual({
			success: true,
			note: 'Dataverse records.delete answered with a body; the route is documented as 204 No Content',
			body: '<html><body>Saved</body></html>',
		});
	});

	it('still fails a read whose answer is not the documented shape', async () => {
		respond([
			[
				200,
				'<html><body>Sign in</body></html>',
				{ 'content-type': 'text/html' },
			],
		]);
		await expect(
			run('records.list', { entitySet: 'accounts' }),
		).rejects.toThrow('records.list');
	});
});

describe('review 6 rules (Y63, Y101, Y105, Y106)', () => {
	it('masks secret-named columns and signed URL parameters in a row, and keeps the rest (Y101)', async () => {
		respond([
			[
				200,
				{
					'@odata.etag': 'W/"536530"',
					name: 'Partner feed',
					msdyn_apikey: 'k3y-7d1c9e2a0b4f',
					msdyn_feedurl:
						'https://feeds.contoso.com/v1/events?code=Xk29fQpL7mZ0aWv3&format=json',
					websiteurl: 'https://www.contoso.com/about',
				},
			],
		]);
		await expect(
			run('records.get', {
				entitySet: 'msdyn_partnerfeeds',
				id: '7f0c8d3e-5a1b-4c2d-9e8f-0a1b2c3d4e5f',
			}),
		).resolves.toEqual({
			'@odata.etag': 'W/"536530"',
			name: 'Partner feed',
			msdyn_apikey: '[REDACTED]',
			msdyn_feedurl:
				'https://feeds.contoso.com/v1/events?code=[REDACTED]&format=json',
			websiteurl: 'https://www.contoso.com/about',
		});
	});

	it('reports an empty 2xx as success, on a read and on a write (Y105)', async () => {
		respond([[200, undefined]]);
		await expect(
			run('records.get', {
				entitySet: 'accounts',
				id: '7f0c8d3e-5a1b-4c2d-9e8f-0a1b2c3d4e5f',
			}),
		).resolves.toEqual({ success: true });
		respond([[201, undefined]]);
		await expect(
			run('records.create', {
				entitySet: 'accounts',
				record: { name: 'Fourth Coffee' },
			}),
		).resolves.toEqual({ success: true });
	});

	it('leaves the reason whole when a sent value has no letter or digit (Y106)', async () => {
		const message =
			"Account name ' - ' is not valid - city '   ' unknown, code ', ,' (tier 2 - 3)";
		respond([[400, { error: { code: '0x80040203', message } }]]);
		const error = (await run('records.create', {
			entitySet: 'accounts',
			record: { name: ' - ', address1_city: '   ', accountnumber: ', ,' },
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(`Dataverse 400: 0x80040203 ${message}`);
	});

	it('drops the cached token after a 401, and gives core a refresh that mints a new one (Y63)', async () => {
		const stored: Stored = {
			api_key: CLIENT_SECRET,
			client_id: CLIENT_ID,
			directory_id: DIRECTORY,
			environment_url: ORIGIN,
			organization_id: ORG_ID,
		};
		const build = keyBuilderOf(microsoftdataverse());
		const ctx: Record<string, unknown> = keysOf(stored, 'harbor');
		respond([
			[200, { ...tokenAnswer, access_token: 'first-token-aaaa' }],
			[
				401,
				{
					error: {
						code: '0x80072560',
						message: 'The user is not a member of the organization.',
					},
				},
			],
			[200, { ...tokenAnswer, access_token: 'second-token-bbbb' }],
			[200, { ...tokenAnswer, access_token: 'third-token-cccc' }],
		]);
		const first = await build(ctx, 'endpoint');
		expect(first).toBe('first-token-aaaa');
		await expect(
			createDataverseOperation('records.list')(
				{ ...context(), key: first } as MicrosoftDataverseContext,
				{ entitySet: 'accounts' } as never,
			),
		).rejects.toThrow('Dataverse 401');
		await expect(build(ctx, 'endpoint')).resolves.toBe('second-token-bbbb');
		const refresh = ctx._refreshAuth as () => Promise<string>;
		await expect(refresh()).resolves.toBe('third-token-cccc');
	});
});
