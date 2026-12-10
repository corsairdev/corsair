// Literal requests and responses for the Microsoft Sentinel REST API. Routes and bodies
// follow the API reference (learn.microsoft.com/rest/api/securityinsights) and the example
// files of github.com/Azure/azure-rest-api-specs (the response bodies below are copied from
// them); throttling from Azure Resource Manager's "Understand how ARM throttles requests"
// and the error shape from its common types. No Azure subscription was used (build-only
// batch).
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { isSecretKey } from './client';
import { createMicrosoftSentinelOperation } from './endpoints';
import { microsoftsentinelEndpointsNested } from './endpoints/catalog';
import { errorFileDownload } from './endpoints/hand';
import type { MicrosoftSentinelOperationId } from './endpoints/operation-types';
import type { MicrosoftSentinelContext } from './index';
import { microsoftsentinel } from './index';

const ARM = 'https://management.azure.com';
const SUBSCRIPTION = 'd0cfe6b2-9ac0-4464-9919-dccaee2e48c0';
const WORKSPACE_PATH = `/subscriptions/${SUBSCRIPTION}/resourceGroups/myRg/providers/Microsoft.OperationalInsights/workspaces/myWorkspace/providers/Microsoft.SecurityInsights`;
// Not real credentials: shaped like the values Microsoft Entra shows.
const DIRECTORY = '72f988bf-86f1-41af-91ab-2d7cd011db47';
const CLIENT_ID = '51f81489-12ee-4a9e-aaae-a2591f45987d';
const CLIENT_SECRET = 'Qk38Q~Xb1vS0mPz7uKc9hW2rT5yN4eLdF6gJ8aB';
const TOKEN =
	'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiJodHRwczovL21hbmFnZW1lbnQuYXp1cmUuY29tIn0.c2ln';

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
		if (body instanceof Uint8Array || typeof body === 'string') {
			return new Response(body, { status, headers });
		}
		return new Response(JSON.stringify(body), {
			status,
			headers: {
				'content-type': 'application/json; charset=utf-8',
				...headers,
			},
		});
	});
}

beforeEach(() => {
	sent = [];
	errorFileDownload.deps = {};
});

type Stored = Partial<
	Record<
		| 'api_key'
		| 'client_id'
		| 'directory_id'
		| 'subscription_id'
		| 'resource_group'
		| 'workspace_name',
		string
	>
>;

const WORKSPACE: Stored = {
	subscription_id: SUBSCRIPTION,
	resource_group: 'myRg',
	workspace_name: 'myWorkspace',
};

function keysOf(values: Stored) {
	const get = (name: keyof Stored) => async () => values[name] ?? null;
	return {
		get_api_key: get('api_key'),
		get_client_id: get('client_id'),
		get_directory_id: get('directory_id'),
		get_subscription_id: get('subscription_id'),
		get_resource_group: get('resource_group'),
		get_workspace_name: get('workspace_name'),
	};
}

function context(
	values: Stored = WORKSPACE,
	tenantId = 'harbor',
	options: Record<string, unknown> = {},
): MicrosoftSentinelContext {
	return {
		key: TOKEN,
		tenantId,
		options,
		keys: keysOf(values),
		db: {},
		$getAccountId: async () => '',
	} as unknown as MicrosoftSentinelContext;
}

/** Calls an operation through the plugin's own endpoint tree (hand-written steps included). */
async function run<Id extends MicrosoftSentinelOperationId>(
	id: Id,
	input: unknown,
	ctx: MicrosoftSentinelContext = context(),
) {
	const [group, action] = id.split('.') as [string, string];
	// `unknown` because the tree is indexed by a runtime id; each endpoint checks its own input.
	const endpoint = (
		microsoftsentinelEndpointsNested as unknown as Record<
			string,
			Record<string, (ctx: unknown, input: unknown) => Promise<unknown>>
		>
	)[group]?.[action];
	if (!endpoint) throw new Error(`no endpoint ${id}`);
	return endpoint(ctx, input);
}

function jsonBody(index = 0): unknown {
	const body = sent[index]?.body;
	return typeof body === 'string' ? JSON.parse(body) : body;
}

function urlOf(index = 0) {
	const url = new URL(sent[index]?.url ?? '');
	return {
		origin: url.origin,
		path: url.pathname,
		query: Object.fromEntries(url.searchParams.entries()),
	};
}

// `unknown` because the key builder is read off the plugin object without its generics.
type KeyBuilder = (ctx: unknown, source: string) => Promise<string>;

function keyBuilderOf(
	plugin: ReturnType<typeof microsoftsentinel>,
): KeyBuilder {
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function stored(values: Stored, tenantId: string) {
	return { authType: 'api_key', tenantId, keys: keysOf(values) };
}

const INCIDENT = {
	id: `${WORKSPACE_PATH}/incidents/73e01a99-5cd7-4139-a149-9f2736ff2ab5`,
	name: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
	type: 'Microsoft.SecurityInsights/incidents',
	etag: '"0300bf09-0000-0000-0000-5c37296e0000"',
	properties: {
		lastModifiedTimeUtc: '2019-01-01T13:15:30Z',
		createdTimeUtc: '2019-01-01T13:15:30Z',
		description: 'This is a demo incident',
		title: 'My incident',
		severity: 'High',
		status: 'Active',
		incidentNumber: 3177,
		owner: { objectId: '2046feea-040d-4a46-9e2b-91c2941bfa70' },
	},
};

describe('service principal sign-in', () => {
	it('asks Microsoft Entra for an ARM token with the client credentials grant, then reuses it', async () => {
		respond([
			[
				200,
				{
					token_type: 'Bearer',
					expires_in: 3599,
					ext_expires_in: 3599,
					access_token: TOKEN,
				},
			],
		]);
		const build = keyBuilderOf(microsoftsentinel());
		const ctx = stored(
			{ api_key: CLIENT_SECRET, client_id: CLIENT_ID, directory_id: DIRECTORY },
			'harbor',
		);
		await expect(build(ctx, 'endpoint')).resolves.toBe(TOKEN);
		expect(sent[0]?.url).toBe(
			`https://login.microsoftonline.com/${DIRECTORY}/oauth2/v2.0/token`,
		);
		expect(
			Object.fromEntries(new URLSearchParams(String(sent[0]?.body))),
		).toEqual({
			grant_type: 'client_credentials',
			client_id: CLIENT_ID,
			client_secret: CLIENT_SECRET,
			scope: 'https://management.azure.com/.default',
		});
		await expect(build(ctx, 'endpoint')).resolves.toBe(TOKEN);
		expect(sent).toHaveLength(1);
	});

	it("keeps Entra's code and reason when the secret is refused (Y75)", async () => {
		respond([
			[
				401,
				{
					error: 'invalid_client',
					error_description: `AADSTS7000215: Invalid client secret provided. Ensure the secret being sent in the request is the client secret value, not the client secret ID, for a secret added to app '${CLIENT_ID}'. Trace ID: 0d36b4e2-1a7b-4c39-9e7a-55e86f1e2a00 Correlation ID: 9f4c5f41-7e23-4a4f-a2c3-0c6a8ec1d4b2 Timestamp: 2026-12-10 05:11:52Z`,
				},
			],
		]);
		const error = await keyBuilderOf(microsoftsentinel())(
			stored(
				{
					api_key: CLIENT_SECRET,
					client_id: CLIENT_ID,
					directory_id: DIRECTORY,
				},
				'harbor',
			),
			'endpoint',
		).catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(AuthMissingError);
		expect((error as Error).message).toContain(
			'AADSTS7000215: Invalid client secret provided.',
		);
		expect((error as Error).message).toContain('(invalid_client)');
		expect((error as Error).message).not.toContain(CLIENT_ID);
		expect((error as Error).message).not.toContain('Trace ID');
	});

	it("uses a named tenant's stored service principal, never the plugin options (X19)", async () => {
		respond([
			[200, { token_type: 'Bearer', expires_in: 3599, access_token: TOKEN }],
		]);
		await keyBuilderOf(
			microsoftsentinel({
				directoryId: 'fabrikam.onmicrosoft.com',
				clientId: 'f1d6a1e0-0000-4000-8000-000000000000',
				clientSecret: 'option-secret-not-for-tenants',
				key: 'default-tenant-token',
			}),
		)(
			stored(
				{
					api_key: CLIENT_SECRET,
					client_id: CLIENT_ID,
					directory_id: DIRECTORY,
				},
				'northwind',
			),
			'endpoint',
		);
		expect(sent[0]?.url).toBe(
			`https://login.microsoftonline.com/${DIRECTORY}/oauth2/v2.0/token`,
		);
		expect(new URLSearchParams(String(sent[0]?.body)).get('client_id')).toBe(
			CLIENT_ID,
		);
	});

	it('asks the account to connect when a value is missing, and refuses a multi-tenant authority', async () => {
		const build = keyBuilderOf(microsoftsentinel());
		await expect(
			build(
				stored({ client_id: CLIENT_ID, directory_id: DIRECTORY }, 'harbor'),
				'endpoint',
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			build(
				stored(
					{
						api_key: CLIENT_SECRET,
						client_id: CLIENT_ID,
						directory_id: 'organizations',
					},
					'harbor',
				),
				'endpoint',
			),
		).rejects.toThrow('directory_id must be the Microsoft Entra tenant id');
		expect(sent).toHaveLength(0);
	});

	it("signs users in with ARM's delegated scope", () => {
		expect(microsoftsentinel().oauthConfig?.scopes).toEqual([
			'offline_access',
			'https://management.azure.com/user_impersonation',
		]);
	});
});

describe('workspace scope', () => {
	it("lists incidents in the account's workspace with ARM's query options and api-version", async () => {
		respond([[200, { value: [INCIDENT] }]]);
		const result = await run('incidents.list', {
			filter: "properties/severity eq 'High'",
			orderBy: 'properties/createdTimeUtc desc',
			top: 1,
		});
		expect(sent[0]?.method).toBe('GET');
		expect(urlOf()).toEqual({
			origin: ARM,
			path: `${WORKSPACE_PATH}/incidents`,
			query: {
				'api-version': '2025-09-01',
				$filter: "properties/severity eq 'High'",
				$orderby: 'properties/createdTimeUtc desc',
				$top: '1',
			},
		});
		expect(sent[0]?.headers.get('authorization')).toBe(`Bearer ${TOKEN}`);
		expect(
			(result as { value: Array<{ properties: { title: string } }> }).value[0]
				?.properties.title,
		).toBe('My incident');
	});

	it("takes a call's own workspace over the stored one", async () => {
		respond([[200, { value: [] }]]);
		await run('watchlists.list', {
			resourceGroupName: 'soc-eu',
			workspaceName: 'sentinel-eu',
		});
		expect(urlOf().path).toBe(
			`/subscriptions/${SUBSCRIPTION}/resourceGroups/soc-eu/providers/Microsoft.OperationalInsights/workspaces/sentinel-eu/providers/Microsoft.SecurityInsights/watchlists`,
		);
	});

	it('uses the plugin options for the default tenant only (X19)', async () => {
		respond([
			[200, { value: [] }],
			[200, { value: [] }],
		]);
		const options = {
			subscriptionId: '5e4b7a21-3c2d-4e1f-8a9b-6c5d4e3f2a10',
			resourceGroup: 'options-rg',
			workspaceName: 'options-ws',
		};
		await run('alertRules.list', {}, context({}, 'default', options));
		expect(urlOf(0).path).toBe(
			'/subscriptions/5e4b7a21-3c2d-4e1f-8a9b-6c5d4e3f2a10/resourceGroups/options-rg/providers/Microsoft.OperationalInsights/workspaces/options-ws/providers/Microsoft.SecurityInsights/alertRules',
		);
		await run('alertRules.list', {}, context(WORKSPACE, 'northwind', options));
		expect(urlOf(1).path).toBe(`${WORKSPACE_PATH}/alertRules`);
	});

	it('names the missing account value before anything is sent', async () => {
		respond([]);
		await expect(
			run('incidents.list', {}, context({ subscription_id: SUBSCRIPTION })),
		).rejects.toThrow(
			'Invalid input for microsoftsentinel incidents.list: resourceGroupName: pass it, or store resource_group on the account',
		);
		expect(sent).toHaveLength(0);
	});

	it('sends a preview route its own api-version', async () => {
		respond([[200, { value: [] }]]);
		await run('hunts.list', {});
		expect(urlOf()).toEqual({
			origin: ARM,
			path: `${WORKSPACE_PATH}/hunts`,
			query: { 'api-version': '2025-10-01-preview' },
		});
	});
});

describe('pages', () => {
	const next = `${ARM}${WORKSPACE_PATH}/incidents?api-version=2025-09-01&%24top=1&%24skipToken=dGVzdHNraXB0b2tlbg%3D%3D`;

	it('reads the next page from the nextLink of the previous one', async () => {
		respond([
			[200, { value: [INCIDENT], nextLink: next }],
			[200, { value: [] }],
		]);
		const first = (await run('incidents.list', { top: 1 })) as {
			nextLink?: string;
		};
		expect(first.nextLink).toBe(next);
		await run('incidents.list', { nextLink: first.nextLink });
		expect(urlOf(1)).toEqual({
			origin: ARM,
			path: `${WORKSPACE_PATH}/incidents`,
			query: {
				'api-version': '2025-09-01',
				$top: '1',
				$skipToken: 'dGVzdHNraXB0b2tlbg==',
			},
		});
		expect(sent[1]?.headers.get('authorization')).toBe(`Bearer ${TOKEN}`);
	});

	it('reads the next page of a POST list with a GET of its nextLink, without the body', async () => {
		const queryNext = `${ARM}${WORKSPACE_PATH}/threatIntelligence/main/queryIndicators?api-version=2025-09-01&%24skipToken=cGFnZTI%3D`;
		respond([
			[200, { value: [], nextLink: queryNext }],
			[200, { value: [] }],
		]);
		await run('threatIndicators.query', {
			pageSize: 100,
			keywords: ['contoso-login'],
		});
		expect(sent[0]?.method).toBe('POST');
		expect(jsonBody(0)).toEqual({ pageSize: 100, keywords: ['contoso-login'] });
		await run('threatIndicators.query', {
			pageSize: 100,
			keywords: ['contoso-login'],
			nextLink: queryNext,
		});
		expect(sent[1]?.method).toBe('GET');
		expect(sent[1]?.body).toBeUndefined();
		expect(urlOf(1).query).toEqual({
			'api-version': '2025-09-01',
			$skipToken: 'cGFnZTI=',
		});
	});

	it('refuses a nextLink on another host or of another route before the token goes anywhere', async () => {
		respond([]);
		await expect(
			run('incidents.list', {
				nextLink: `https://management.azure.com.evil.example${WORKSPACE_PATH}/incidents?api-version=2025-09-01`,
			}),
		).rejects.toThrow('nextLink must be a https://management.azure.com link');
		await expect(
			run('incidents.list', {
				nextLink: `${ARM}${WORKSPACE_PATH}/watchlists?api-version=2025-09-01`,
			}),
		).rejects.toThrow('nextLink is a page of another route');
		await expect(
			run('incidents.list', {
				nextLink: `${ARM}/subscriptions/${SUBSCRIPTION}/resourceGroups/otherRg/providers/Microsoft.OperationalInsights/workspaces/myWorkspace/providers/Microsoft.SecurityInsights/incidents`,
			}),
		).rejects.toThrow('nextLink is a page of another route');
		expect(sent).toHaveLength(0);
	});
});

describe('writes', () => {
	it('replaces an incident with a PUT, leaving out the server-set fields a read carried', async () => {
		respond([[200, INCIDENT]]);
		await run('incidents.createOrUpdate', {
			incidentId: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
			etag: INCIDENT.etag,
			properties: {
				...INCIDENT.properties,
				status: 'Closed',
				classification: 'FalsePositive',
				classificationReason: 'InaccurateData',
				classificationComment: 'Expected travel',
			},
		});
		expect(sent[0]?.method).toBe('PUT');
		expect(urlOf().path).toBe(
			`${WORKSPACE_PATH}/incidents/73e01a99-5cd7-4139-a149-9f2736ff2ab5`,
		);
		expect(jsonBody()).toEqual({
			etag: '"0300bf09-0000-0000-0000-5c37296e0000"',
			properties: {
				description: 'This is a demo incident',
				title: 'My incident',
				severity: 'High',
				status: 'Closed',
				owner: { objectId: '2046feea-040d-4a46-9e2b-91c2941bfa70' },
				classification: 'FalsePositive',
				classificationReason: 'InaccurateData',
				classificationComment: 'Expected travel',
			},
		});
	});

	it('adds a comment to an incident', async () => {
		respond([
			[
				201,
				{
					id: `${WORKSPACE_PATH}/incidents/73e01a99-5cd7-4139-a149-9f2736ff2ab5/comments/4bb36b7b-26ff-4d1c-9cbe-0d8ab3da0014`,
					name: '4bb36b7b-26ff-4d1c-9cbe-0d8ab3da0014',
					type: 'Microsoft.SecurityInsights/incidents/comments',
					etag: '"0300bf09-0000-0000-0000-5c37296e0000"',
					properties: {
						message: 'Some message',
						createdTimeUtc: '2019-01-01T13:15:30Z',
						lastModifiedTimeUtc: '2019-01-01T13:15:30Z',
					},
				},
			],
		]);
		await run('incidentComments.createOrUpdate', {
			incidentId: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
			incidentCommentId: '4bb36b7b-26ff-4d1c-9cbe-0d8ab3da0014',
			properties: { message: 'Some message' },
		});
		expect(sent[0]?.method).toBe('PUT');
		expect(jsonBody()).toEqual({ properties: { message: 'Some message' } });
	});
});

describe('background calls (202)', () => {
	it('returns the status URL when a watchlist delete runs in the background (Y58)', async () => {
		const status =
			'https://management.azure.com/subscriptions/d0cfe6b2-9ac0-4464-9919-dccaee2e48c0/providers/Microsoft.SecurityInsights/locations/eastus/operationStatuses/3f0c5ba8-8b54-4ba1-9a42-0f0c8b0b4f07?api-version=2025-09-01';
		respond([
			[202, undefined, { location: status, 'azure-asyncoperation': status }],
		]);
		await expect(
			run('watchlists.delete', { watchlistAlias: 'highValueAssets' }),
		).resolves.toEqual({ status: 'Running', location: status });
		expect(sent[0]?.method).toBe('DELETE');
	});

	it('reports a delete that finished at once', async () => {
		respond([[200, undefined]]);
		await expect(
			run('watchlists.delete', { watchlistAlias: 'highValueAssets' }),
		).resolves.toEqual({ success: true });
	});

	it('returns how long ARM asks to wait before polling (Retry-After)', async () => {
		const status = `${ARM}/subscriptions/${SUBSCRIPTION}/providers/Microsoft.SecurityInsights/locations/eastus/operationStatuses/3f0c5ba8?api-version=2025-10-01-preview`;
		respond([[202, undefined, { location: status, 'retry-after': '15' }]]);
		await expect(
			run('fileImports.delete', {
				fileImportId: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
			}),
		).resolves.toEqual({
			status: 'Running',
			location: status,
			retryAfterSeconds: 15,
		});
	});

	it('treats a 200 from a route that can answer 202 as finished, keeping its body', async () => {
		const imported = {
			name: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
			type: 'Microsoft.SecurityInsights/FileImports',
			properties: { state: 'Ingested' },
		};
		respond([[200, imported, { location: `${ARM}/ignored` }]]);
		await expect(
			run('fileImports.delete', {
				fileImportId: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
			}),
		).resolves.toEqual({
			success: true,
			status: 200,
			note: 'Sentinel fileImports.delete answered with a body; the route is documented without one',
			body: imported,
		});
	});

	it('starts an analytics rule run and returns its status URL', async () => {
		const status = `${ARM}${WORKSPACE_PATH}/alertRules/73e01a99-5cd7-4139-a149-9f2736ff2ab5/triggeredAnalyticsRuleRuns/e3d4c2b1-0000-4000-8000-000000000000?api-version=2025-10-01-preview`;
		respond([[202, undefined, { location: status }]]);
		await expect(
			run('alertRules.triggerRun', {
				ruleId: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
				properties: { executionTimeUtc: '2026-12-10T05:00:00Z' },
			}),
		).resolves.toEqual({ status: 'Running', location: status });
		expect(jsonBody()).toEqual({
			properties: { executionTimeUtc: '2026-12-10T05:00:00Z' },
		});
	});
});

describe('file imports', () => {
	const SAS =
		'https://sentinelimportswus2.blob.core.windows.net/78c2e51a-3cd3-4ca0-a2d4-e7effb9a05fe/43967a5e-47a7-474e-afb8-2081e9b99ca1/fileName.json?sv=2020-08-04&st=2026-12-10T05%3A00%3A00Z&se=2026-12-10T06%3A00%3A00Z&sr=b&sp=c&sig=c2lnbmF0dXJlLW5vdC1yZWFs';
	const created = (uri: string) => ({
		name: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
		type: 'Microsoft.SecurityInsights/FileImports',
		id: `${WORKSPACE_PATH}/FileImports/73e01a99-5cd7-4139-a149-9f2736ff2ab5`,
		properties: {
			contentType: 'StixIndicator',
			createdTimeUTC: '2026-12-10T05:00:00.847136Z',
			filesValidUntilTimeUTC: '2026-12-11T05:00:00.8471361Z',
			importFile: {
				deleteStatus: 'NotDeleted',
				fileContentUri: uri,
				fileFormat: 'JSON',
				fileName: 'indicators.json',
				fileSize: 2,
			},
			ingestionMode: 'IngestAnyValidRecords',
			source: 'Partner feed',
			state: 'WaitingForUpload',
		},
	});
	const input = {
		fileImportId: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
		properties: {
			contentType: 'StixIndicator',
			importFile: { fileFormat: 'JSON' },
			ingestionMode: 'IngestAnyValidRecords',
			source: 'Partner feed',
		},
		file: { base64: 'W10=', filename: 'indicators.json' },
	};

	it('creates the import, uploads the file to its storage link and never returns the link (Y32)', async () => {
		respond([
			[201, created(SAS)],
			[201, undefined],
		]);
		const result = await run('fileImports.create', input);
		expect(sent[0]?.method).toBe('PUT');
		expect(urlOf(0).path).toBe(
			`${WORKSPACE_PATH}/fileImports/73e01a99-5cd7-4139-a149-9f2736ff2ab5`,
		);
		expect(jsonBody(0)).toEqual({
			properties: {
				contentType: 'StixIndicator',
				importFile: {
					fileFormat: 'JSON',
					fileName: 'indicators.json',
					fileSize: 2,
				},
				ingestionMode: 'IngestAnyValidRecords',
				source: 'Partner feed',
			},
		});
		expect(sent[1]?.method).toBe('PUT');
		expect(sent[1]?.url).toBe(SAS);
		expect(sent[1]?.headers.get('x-ms-blob-type')).toBe('BlockBlob');
		expect(sent[1]?.headers.get('authorization')).toBeNull();
		const uploaded = sent[1]?.body as Blob;
		expect(new Uint8Array(await uploaded.arrayBuffer())).toEqual(
			new Uint8Array([0x5b, 0x5d]),
		);
		expect(JSON.stringify(result)).not.toContain('fileContentUri');
		expect(JSON.stringify(result)).not.toContain('sig=');
	});

	it('refuses an upload link outside Azure Blob Storage', async () => {
		respond([[201, created('https://uploads.example.net/drop?sig=abc')]]);
		await expect(run('fileImports.create', input)).rejects.toThrow(
			"Sentinel's upload link points outside Azure Blob Storage (uploads.example.net)",
		);
		expect(sent).toHaveLength(1);
	});

	it("names the import and Azure Storage's code when the upload is refused, never the link", async () => {
		respond([
			[201, created(SAS)],
			[
				403,
				'<?xml version="1.0" encoding="utf-8"?><Error><Code>AuthenticationFailed</Code><Message>Server failed to authenticate the request. Signature did not match. sig=c2lnbmF0dXJlLW5vdC1yZWFs</Message></Error>',
				{ 'content-type': 'application/xml' },
			],
		]);
		const error = (await run('fileImports.create', input).catch(
			(caught: unknown) => caught,
		)) as Error;
		expect(error.message).toBe(
			'Sentinel created file import 73e01a99-5cd7-4139-a149-9f2736ff2ab5, but Azure Storage refused the upload (403 AuthenticationFailed); delete it with fileImports.delete and create it again',
		);
	});

	it("downloads an import's error file through its signed link (Y54)", async () => {
		const errors =
			'https://sentinelimportswus2.blob.core.windows.net/78c2e51a/errors.json?sv=2020-08-04&sr=b&sp=r&sig=ZXJyb3Jz';
		const imported = created(SAS);
		respond([
			[
				200,
				{
					...imported,
					properties: {
						...imported.properties,
						state: 'IngestedWithErrors',
						errorFile: {
							deleteStatus: 'NotDeleted',
							fileContentUri: errors,
							fileFormat: 'JSON',
							fileName: 'errors.json',
						},
					},
				},
			],
		]);
		const fetched: string[] = [];
		errorFileDownload.deps = {
			resolve: async () => ['20.60.0.1'],
			transport: async (url) => {
				fetched.push(url.toString());
				return {
					status: 200,
					headers: { 'content-type': 'application/json' },
					body: (async function* () {
						yield new TextEncoder().encode(
							'[{"recordIndex":1,"error":"invalid pattern"}]',
						);
					})(),
				};
			},
		};
		const file = (await run('fileImports.downloadErrorFile', {
			fileImportId: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
		})) as { contentType: string; byteLength: number };
		expect(fetched).toEqual([errors]);
		expect(file.contentType).toBe('application/json');
		expect(file.byteLength).toBe(45);
	});

	it('says why an error file download failed, without the link (Y55)', async () => {
		const errors =
			'https://sentinelimportswus2.blob.core.windows.net/78c2e51a/errors.json?sig=ZXJyb3Jz';
		const imported = created(SAS);
		respond([
			[
				200,
				{
					...imported,
					properties: {
						...imported.properties,
						errorFile: { fileContentUri: errors, fileName: 'errors.json' },
					},
				},
			],
		]);
		errorFileDownload.deps = {
			resolve: async () => ['20.60.0.1'],
			transport: async () => ({
				status: 403,
				headers: {},
				body: (async function* () {})(),
			}),
		};
		const error = (await run('fileImports.downloadErrorFile', {
			fileImportId: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
		}).catch((caught: unknown) => caught)) as Error;
		expect(error.message).toBe(
			'Could not download the error file of file import 73e01a99-5cd7-4139-a149-9f2736ff2ab5: Azure Storage refused the link (403); the link may have expired, so read the import again with fileImports.get and retry',
		);
	});

	it("gives each failure of the error file download its own reason, from core's real messages (Y55, Y86)", async () => {
		const errors =
			'https://sentinelimportswus2.blob.core.windows.net/78c2e51a/errors.json?sig=ZXJyb3Jz';
		const imported = created(SAS);
		const withErrors = {
			...imported,
			properties: {
				...imported.properties,
				errorFile: { fileContentUri: errors, fileName: 'errors.json' },
			},
		};
		const cases: Array<[typeof errorFileDownload.deps, string]> = [
			[
				{
					resolve: async () => ['20.60.0.1'],
					transport: async () => ({
						status: 404,
						headers: {},
						body: (async function* () {})(),
					}),
				},
				'the file is gone (404); Sentinel deletes import files after filesValidUntilTimeUTC',
			],
			[
				{
					resolve: async () => ['20.60.0.1'],
					transport: async () => ({
						status: 200,
						headers: { 'content-length': String(30 * 1024 * 1024) },
						body: (async function* () {})(),
						cancel: () => undefined,
					}),
				},
				'The file is larger than the 25 MB limit.',
			],
			[
				{
					resolve: async () => {
						throw new Error('getaddrinfo ENOTFOUND');
					},
				},
				'Azure Storage could not be reached',
			],
		];
		for (const [deps, reason] of cases) {
			sent = [];
			respond([[200, withErrors]]);
			errorFileDownload.deps = deps;
			const error = (await run('fileImports.downloadErrorFile', {
				fileImportId: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
			}).catch((caught: unknown) => caught)) as Error;
			expect(error.message).toBe(
				`Could not download the error file of file import 73e01a99-5cd7-4139-a149-9f2736ff2ab5: ${reason}`,
			);
			expect(error.message).not.toContain('sig=');
		}
	});

	it('says when an import has no error file', async () => {
		respond([[200, created(SAS)]]);
		await expect(
			run('fileImports.downloadErrorFile', {
				fileImportId: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
			}),
		).rejects.toThrow(
			'File import 73e01a99-5cd7-4139-a149-9f2736ff2ab5 has no error file',
		);
	});
});

describe('hand-written steps', () => {
	it('keeps the generic factory from skipping the upload or download', () => {
		expect(() =>
			createMicrosoftSentinelOperation('fileImports.create'),
		).toThrow(
			"microsoftsentinel fileImports.create runs a hand-written step: use the plugin's endpoint for it",
		);
		expect(() =>
			createMicrosoftSentinelOperation('fileImports.downloadErrorFile'),
		).toThrow('runs a hand-written step');
	});
});

describe('credentials in answers (Y27)', () => {
	it("redacts a connector's API key and auth header maps, keeping the rest of its settings", async () => {
		respond([
			[
				200,
				{
					id: `${WORKSPACE_PATH}/dataConnectors/RestApiPoller_afef3743-0c88-469c-84ff-ca2e87dc1e48`,
					name: 'RestApiPoller_fce27b90-d6f5-4d30-991a-af509a2b50a1',
					type: 'Microsoft.SecurityInsights/dataConnectors',
					etag: '"0300bf09-0000-0000-0000-5c37296e0000"',
					kind: 'RestApiPoller',
					properties: {
						connectorDefinitionName: 'RestApiPollerDefinition',
						auth: {
							type: 'APIKey',
							apiKey: '6bec40cf957de430a6f1f2baa056b99a4fac9ea0',
							apiKeyName: 'X-Cisco-Meraki-API-Key',
						},
						dcrConfig: {
							streamName: 'Meraki',
							dataCollectionEndpoint: 'data collection Endpoint',
							dataCollectionRuleImmutableId: 'data collection rule immutableId',
						},
						request: {
							apiEndpoint:
								'https://api.meraki.com/api/v1/organizations/573083052582915028/networks',
							httpMethod: 'GET',
							headers: { Accept: 'application/json', 'User-Agent': 'Scuba' },
							queryParameters: { perPage: 1000 },
						},
					},
				},
			],
		]);
		const connector = (await run('dataConnectors.get', {
			dataConnectorId: 'RestApiPoller_fce27b90-d6f5-4d30-991a-af509a2b50a1',
		})) as { properties: Record<string, unknown> };
		expect(connector.properties.auth).toEqual({
			type: 'APIKey',
			apiKey: '[REDACTED]',
			apiKeyName: 'X-Cisco-Meraki-API-Key',
		});
		expect(connector.properties.request).toEqual({
			apiEndpoint:
				'https://api.meraki.com/api/v1/organizations/573083052582915028/networks',
			httpMethod: 'GET',
			headers: { Accept: 'application/json', 'User-Agent': 'Scuba' },
			queryParameters: { perPage: 1000 },
		});
		expect(JSON.stringify(connector)).not.toContain(
			'6bec40cf957de430a6f1f2baa056b99a4fac9ea0',
		);
	});

	it("redacts an OAuth connector's client secret, code and token endpoint headers", async () => {
		respond([
			[
				200,
				{
					kind: 'RestApiPoller',
					properties: {
						connectorDefinitionName: 'Okta',
						auth: {
							type: 'OAuth2',
							clientId: 'okta-client',
							clientSecret: 'okta-secret-value',
							authorizationCode: 'code-value',
							grantType: 'client_credentials',
							tokenEndpoint: 'https://contoso.okta.com/oauth2/v1/token',
							tokenEndpointHeaders: { 'X-Api-Key': 'header-key-value' },
						},
						dcrConfig: {
							streamName: 'Okta',
							dataCollectionEndpoint: 'https://dce.example',
							dataCollectionRuleImmutableId: 'dcr-1',
						},
						request: { apiEndpoint: 'https://contoso.okta.com/api/v1/logs' },
					},
				},
			],
		]);
		const connector = (await run('dataConnectors.get', {
			dataConnectorId: 'Okta',
		})) as { properties: { auth: Record<string, unknown> } };
		expect(connector.properties.auth).toEqual({
			type: 'OAuth2',
			clientId: 'okta-client',
			clientSecret: '[REDACTED]',
			authorizationCode: '[REDACTED]',
			grantType: 'client_credentials',
			tokenEndpoint: 'https://contoso.okta.com/oauth2/v1/token',
			tokenEndpointHeaders: { 'X-Api-Key': '[REDACTED]' },
		});
	});

	it("redacts a source control's access token and webhook URL", async () => {
		respond([
			[
				200,
				{
					id: `${WORKSPACE_PATH}/sourcecontrols/789e0c1f-4a3d-43ad-809c-e713b677b04a`,
					name: '789e0c1f-4a3d-43ad-809c-e713b677b04a',
					type: 'Microsoft.SecurityInsights/SourceControls',
					properties: {
						displayName: 'My Source Control',
						repoType: 'Github',
						contentTypes: ['AnalyticsRule', 'Workbook'],
						repository: {
							url: 'https://github.com/user/repo',
							branch: 'master',
						},
						repositoryAccess: {
							kind: 'PAT',
							token: 'ghp_notarealtoken0000000000000000000000',
						},
						lastDeploymentInfo: { deploymentFetchStatus: 'Success' },
						webhook: {
							webhookId: 'a1b2c3',
							webhookUrl:
								'https://sentinel.example/hooks/abc?code=webhook-secret',
							webhookSecretUpdateTime: '2026-12-01T00:00:00Z',
						},
					},
				},
			],
		]);
		const control = (await run('sourceControls.get', {
			sourceControlId: '789e0c1f-4a3d-43ad-809c-e713b677b04a',
		})) as { properties: Record<string, unknown> };
		expect(control.properties.repositoryAccess).toEqual({
			kind: 'PAT',
			token: '[REDACTED]',
		});
		expect(control.properties.webhook).toEqual({
			webhookId: 'a1b2c3',
			webhookUrl: '[REDACTED]',
			webhookSecretUpdateTime: '2026-12-01T00:00:00Z',
		});
	});
});

describe('errors', () => {
	it("keeps ARM's code, message, target and details", async () => {
		respond([
			[
				404,
				{
					error: {
						code: 'NotFound',
						message:
							"The Resource 'Microsoft.OperationalInsights/workspaces/myWorkspace' under resource group 'myRg' was not found.",
						target: 'workspaceName',
						details: [
							{
								code: 'ResourceNotFound',
								target: 'myWorkspace',
								message: 'Check the workspace name and resource group.',
							},
						],
					},
				},
			],
		]);
		const error = (await run('incidents.get', {
			incidentId: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(404);
		expect(error.message).toBe(
			"Sentinel 404: NotFound The Resource 'Microsoft.OperationalInsights/workspaces/myWorkspace' under resource group 'myRg' was not found. (target workspaceName; ResourceNotFound (myWorkspace) Check the workspace name and resource group.)",
		);
		expect(error.url).toBe(
			`${ARM}/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.OperationalInsights/workspaces/{workspaceName}/providers/Microsoft.SecurityInsights/incidents/{incidentId}?[REDACTED]`,
		);
		expect(JSON.stringify(error.request)).not.toContain(TOKEN);
	});

	it('scrubs free text the call sent, keeps column names, enum values, numbers and the api-version (Y49)', async () => {
		respond([
			[
				400,
				{
					error: {
						code: 'BadRequest',
						message:
							"Watchlist 'Executive travel' with provider 'Corporate HR' is invalid: itemsSearchKey 'Hostname' is not a column of the text/csv content (api-version 2025-09-01, max 1000 rows; row 'Alex,lt-0042')",
					},
				},
			],
		]);
		const error = (await run('watchlists.createOrUpdate', {
			watchlistAlias: 'executiveTravel',
			properties: {
				displayName: 'Executive travel',
				provider: 'Corporate HR',
				source: 'Local file',
				itemsSearchKey: 'Hostname',
				contentType: 'text/csv',
				numberOfLinesToSkip: 0,
				rawContent: 'Name,Hostname\nAlex,lt-0042',
			},
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(
			"Sentinel 400: BadRequest Watchlist '[REDACTED]' with provider '[REDACTED]' is invalid: itemsSearchKey 'Hostname' is not a column of the text/csv content (api-version 2025-09-01, max 1000 rows; row '[REDACTED]')",
		);
		expect(error.request.body).toBe('[REDACTED]');
	});

	it('keeps every word of the reason except the title it sent, even words the call also sent (Y79)', async () => {
		// `in` is the classification comment and a word of ARM's sentence; `sign-in` is part of
		// the title and a word of the sentence too. Only the whole title may go.
		respond([
			[
				409,
				{
					error: {
						code: 'Conflict',
						message:
							"Incident 'Impossible travel sign-in' was changed by someone else: the etag in the request is stale; read the sign-in incident again",
					},
				},
			],
		]);
		const error = (await run('incidents.createOrUpdate', {
			incidentId: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
			etag: '"0300bf09-0000-0000-0000-5c37296e0000"',
			properties: {
				title: 'Impossible travel sign-in',
				severity: 'Medium',
				status: 'Active',
				classificationComment: 'in',
			},
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(
			"Sentinel 409: Conflict Incident '[REDACTED]' was changed by someone else: the etag in the request is stale; read the sign-in incident again",
		);
	});

	it('matches secret keys on whole key words only (Y78)', () => {
		for (const key of [
			'password',
			'clientSecret',
			'access_token',
			'apiKey',
			'authorizationCode',
			'connectionString',
			'sasToken',
			'credentials',
		]) {
			expect([key, isSecretKey(key)]).toEqual([key, true]);
		}
		for (const key of [
			'max_tokens',
			'continuationToken',
			'partitionKey',
			'keyword',
			'countryCode',
			'apiKeyName',
			'tokenEndpoint',
			'webhookSecretUpdateTime',
			'pageNumber',
		]) {
			expect([key, isSecretKey(key)]).toEqual([key, false]);
		}
	});

	it('retries a 429 after Retry-After, and returns a wait past a minute at once (Y64)', async () => {
		const throttled = {
			error: {
				code: 'TooManyRequests',
				message:
					'The request is being throttled as the limit has been reached for operation type - Read_ObservationWindow_00:05:00.',
			},
		};
		respond([
			[429, throttled, { 'retry-after': '1' }],
			[200, { value: [] }],
		]);
		await expect(run('watchlists.list', {})).resolves.toEqual({ value: [] });
		expect(sent).toHaveLength(2);

		sent = [];
		respond([[429, throttled, { 'retry-after': '120' }]]);
		const started = Date.now();
		const error = (await run('watchlists.list', {}).catch(
			(caught: unknown) => caught,
		)) as ApiError;
		expect(Date.now() - started).toBeLessThan(1000);
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(120_000);
		expect(error.message).toContain('TooManyRequests');
		expect(sent).toHaveLength(1);
	});

	it('reports a write that landed with an unexpected answer as done, never as an error (Y90)', async () => {
		respond([
			[200, '<html><body>OK</body></html>', { 'content-type': 'text/html' }],
		]);
		await expect(
			run('incidentComments.createOrUpdate', {
				incidentId: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
				incidentCommentId: '4bb36b7b-26ff-4d1c-9cbe-0d8ab3da0014',
				properties: { message: 'Checked.' },
			}),
		).resolves.toEqual({
			success: true,
			status: 200,
			note: 'Sentinel incidentComments.createOrUpdate answered with an HTML page, not JSON',
			body: '<html><body>OK</body></html>',
		});
		respond([
			[
				200,
				'<html><body>Sign in</body></html>',
				{ 'content-type': 'text/html' },
			],
		]);
		await expect(run('incidents.list', {})).rejects.toThrow('incidents.list');
	});

	it("keeps Microsoft's own addresses in a reason, even when the call sent them (Y97)", async () => {
		respond([
			[
				400,
				{
					error: {
						code: 'BadRequest',
						message:
							"Watchlist 'Partner list' source 'microsoft.com' is not allowed; see https://learn.microsoft.com/azure/sentinel or write to support@microsoft.com",
					},
				},
			],
		]);
		const error = (await run('watchlists.createOrUpdate', {
			watchlistAlias: 'partners',
			properties: {
				displayName: 'Partner list',
				provider: 'microsoft.com',
				source: 'microsoft.com',
				itemsSearchKey: 'Domain',
			},
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(
			"Sentinel 400: BadRequest Watchlist '[REDACTED]' source 'microsoft.com' is not allowed; see https://learn.microsoft.com/azure/sentinel or write to support@microsoft.com",
		);
	});

	it('finishes the scrub when the call sent empty strings, under secret-named and plain fields (Y91)', async () => {
		respond([
			[
				400,
				{
					error: {
						code: 'BadRequest',
						message: "Data connector 'Okta' needs a client secret",
					},
				},
			],
		]);
		const error = (await run('dataConnectors.createOrUpdate', {
			dataConnectorId: 'Okta',
			kind: 'RestApiPoller',
			properties: {
				connectorDefinitionName: 'Okta',
				auth: {
					type: 'OAuth2',
					clientId: '',
					clientSecret: '',
					grantType: 'client_credentials',
					tokenEndpoint: 'https://contoso.okta.com/oauth2/v1/token',
				},
				dcrConfig: {
					streamName: 'Okta',
					dataCollectionEndpoint: 'https://dce.example',
					dataCollectionRuleImmutableId: 'dcr-1',
				},
				request: { apiEndpoint: 'https://contoso.okta.com/api/v1/logs' },
			},
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(
			"Sentinel 400: BadRequest Data connector '[REDACTED]' needs a client secret",
		);
	});
});

describe('credentials outside auth, and labels (Y101)', () => {
	it("masks an Oracle connector's private key, which no key word names", async () => {
		const pem =
			'-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASC\n-----END PRIVATE KEY-----';
		respond([
			[
				200,
				{
					id: `${WORKSPACE_PATH}/dataConnectors/Oracle`,
					name: 'Oracle',
					type: 'Microsoft.SecurityInsights/dataConnectors',
					kind: 'RestApiPoller',
					properties: {
						connectorDefinitionName: 'OracleCloudInfrastructureLogsConnector',
						auth: {
							type: 'Oracle',
							userId: 'ocid1.user.oc1..aaaaaaaa',
							pemFile: pem,
							publicFingerprint:
								'20:3b:97:13:55:1c:5b:0d:d3:37:d8:50:4e:c5:3a:34',
							tenantId: 'ocid1.tenancy.oc1..aaaaaaaa',
						},
						dcrConfig: {
							streamName: 'Custom-OCI_Logs',
							dataCollectionEndpoint: 'https://dce.example',
							dataCollectionRuleImmutableId: 'dcr-1',
						},
						request: {
							apiEndpoint:
								'https://cell1.streaming.us-ashburn-1.oci.oraclecloud.com',
							httpMethod: 'GET',
						},
					},
				},
			],
		]);
		const connector = (await run('dataConnectors.get', {
			dataConnectorId: 'Oracle',
		})) as { properties: { auth: Record<string, unknown> } };
		expect(connector.properties.auth).toEqual({
			type: 'Oracle',
			userId: 'ocid1.user.oc1..aaaaaaaa',
			pemFile: '[REDACTED]',
			publicFingerprint: '20:3b:97:13:55:1c:5b:0d:d3:37:d8:50:4e:c5:3a:34',
			tenantId: 'ocid1.tenancy.oc1..aaaaaaaa',
		});
		expect(JSON.stringify(connector)).not.toContain('PRIVATE KEY');
	});

	it("masks Authorization in a connector's request headers, signed query values and signed URL parameters", async () => {
		respond([
			[
				200,
				{
					id: `${WORKSPACE_PATH}/dataConnectors/Feed`,
					name: 'Feed',
					type: 'Microsoft.SecurityInsights/dataConnectors',
					kind: 'RestApiPoller',
					properties: {
						connectorDefinitionName: 'FeedDefinition',
						auth: { type: 'None' },
						dcrConfig: {
							streamName: 'Feed',
							dataCollectionEndpoint: 'https://dce.example',
							dataCollectionRuleImmutableId: 'dcr-1',
						},
						request: {
							apiEndpoint:
								'https://feed.contoso.com/api/events?code=Xk29fQpL7mZ0aWv3&format=json&sig=c2lnbmF0dXJlLXZhbHVl',
							httpMethod: 'GET',
							headers: {
								Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.e30.c2ln',
								Accept: 'application/json',
							},
							queryParameters: {
								code: 'Xk29fQpL7mZ0aWv3',
								perPage: 100,
								sig: 'c2ln',
							},
						},
					},
				},
			],
		]);
		const connector = (await run('dataConnectors.get', {
			dataConnectorId: 'Feed',
		})) as { properties: { request: Record<string, unknown> } };
		expect(connector.properties.request).toEqual({
			apiEndpoint:
				'https://feed.contoso.com/api/events?code=[REDACTED]&format=json&sig=[REDACTED]',
			httpMethod: 'GET',
			headers: { Authorization: '[REDACTED]', Accept: 'application/json' },
			queryParameters: { code: '[REDACTED]', perPage: 100, sig: '[REDACTED]' },
		});
	});

	it('masks a preview TAXII connector password and an API polling connector header, and still reads them', async () => {
		respond([
			[
				200,
				{
					value: [
						{
							id: `${WORKSPACE_PATH}/dataConnectors/taxii`,
							name: 'taxii',
							type: 'Microsoft.SecurityInsights/dataConnectors',
							kind: 'ThreatIntelligenceTaxii',
							properties: {
								workspaceId:
									'/subscriptions/x/resourceGroups/myRg/providers/Microsoft.OperationalInsights/workspaces/myWorkspace',
								friendlyName: 'Partner feed',
								taxiiServer: 'https://limo.anomali.com/api/v1/taxii2/feeds',
								collectionId: '135',
								userName: 'guest',
								password: 'guest-password-91f2',
								pollingFrequency: 'OnceAMinute',
							},
						},
						{
							id: `${WORKSPACE_PATH}/dataConnectors/polling`,
							name: 'polling',
							type: 'Microsoft.SecurityInsights/dataConnectors',
							kind: 'APIPolling',
							properties: {
								connectorUiConfig: { title: 'Poller' },
								pollingConfig: {
									auth: { authType: 'APIKey' },
									request: {
										apiEndpoint: 'https://api.example.com/v1/logs',
										httpMethod: 'Get',
										headers: {
											'X-Api-Key': 'k3y-value-7781',
											Accept: 'application/json',
										},
									},
								},
							},
						},
					],
				},
			],
		]);
		const list = (await run('dataConnectors.list', {})) as {
			value: Array<{ properties: Record<string, unknown> }>;
		};
		expect(list.value[0]?.properties.password).toBe('[REDACTED]');
		expect(list.value[0]?.properties.userName).toBe('guest');
		expect(
			(
				list.value[1]?.properties.pollingConfig as {
					request: { headers: unknown };
				}
			).request.headers,
		).toEqual({ 'X-Api-Key': '[REDACTED]', Accept: 'application/json' });
		expect(JSON.stringify(list)).not.toMatch(/guest-password|k3y-value/);
	});

	it("keeps a process's elevation token type, which is a listed value, not a secret", async () => {
		respond([
			[
				200,
				{
					id: `${WORKSPACE_PATH}/entities/e1d3d618-e11f-478b-98e3-bb381539a8e1`,
					name: 'e1d3d618-e11f-478b-98e3-bb381539a8e1',
					type: 'Microsoft.SecurityInsights/entities',
					kind: 'Process',
					properties: {
						friendlyName: 'powershell.exe',
						processId: '4232',
						commandLine: 'powershell.exe -nop',
						elevationToken: 'Full',
					},
				},
			],
		]);
		const entity = (await run('entities.get', {
			entityId: 'e1d3d618-e11f-478b-98e3-bb381539a8e1',
		})) as { properties: Record<string, unknown> };
		expect(entity.properties.elevationToken).toBe('Full');
	});
});

describe('reasons keep what the agent needs to fix the call (Y49, Y106)', () => {
	it("keeps a rule's durations and column names in ARM's reason", async () => {
		respond([
			[
				400,
				{
					error: {
						code: 'BadRequest',
						message:
							"Rule 'Impossible travel by Contoso' is invalid: query frequency 'PT5H' must not exceed query period 'PT1H'; entity mapping column 'UserPrincipalName' is not in the query results",
					},
				},
			],
		]);
		const error = (await run('alertRules.createOrUpdate', {
			ruleId: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
			kind: 'Scheduled',
			properties: {
				displayName: 'Impossible travel by Contoso',
				enabled: true,
				query: 'SigninLogs | where ResultType == 0',
				queryFrequency: 'PT5H',
				queryPeriod: 'PT1H',
				severity: 'High',
				suppressionDuration: 'PT1H',
				suppressionEnabled: false,
				triggerOperator: 'GreaterThan',
				triggerThreshold: 0,
				entityMappings: [
					{
						entityType: 'Account',
						fieldMappings: [
							{ identifier: 'FullName', columnName: 'UserPrincipalName' },
						],
					},
				],
			},
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(
			"Sentinel 400: BadRequest Rule '[REDACTED]' is invalid: query frequency 'PT5H' must not exceed query period 'PT1H'; entity mapping column 'UserPrincipalName' is not in the query results",
		);
	});

	it('leaves the reason whole when a sent value has no letter or digit (Y106)', async () => {
		const message =
			"Incident title ' - ' is invalid - owner '   ' unknown, provider incident id ', ,' (Contoso SOC, tier 2 - 3)";
		respond([[400, { error: { code: 'BadRequest', message } }]]);
		const error = (await run('incidents.createOrUpdate', {
			incidentId: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
			properties: {
				title: ' - ',
				severity: 'High',
				status: 'New',
				owner: { assignedTo: '   ' },
				providerIncidentId: ', ,',
			},
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(`Sentinel 400: BadRequest ${message}`);
	});

	it("names the failing field of the rule kind that was sent, not 'Invalid input' (Y47, Y102)", async () => {
		respond([]);
		const missing = (await run('alertRules.createOrUpdate', {
			ruleId: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
			kind: 'Scheduled',
			properties: {
				enabled: true,
				suppressionDuration: 'PT1H',
				suppressionEnabled: false,
				query: 'SigninLogs',
			},
		}).catch((caught: unknown) => caught)) as Error;
		expect(missing.message).toBe(
			'Invalid input for microsoftsentinel alertRules.createOrUpdate: properties.displayName: Invalid input: expected string, received undefined',
		);
		// A Fusion rule takes no query: the kind that was sent decides, not any kind.
		const wrongKind = (await run('alertRules.createOrUpdate', {
			ruleId: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
			kind: 'Fusion',
			properties: {
				alertRuleTemplateName: 'f71aba3d-28fb-450b-b192-4e76a83015c8',
				enabled: true,
				query: 'SigninLogs',
			},
		}).catch((caught: unknown) => caught)) as Error;
		expect(wrongKind.message).toBe(
			'Invalid input for microsoftsentinel alertRules.createOrUpdate: properties: 1 unknown field for kind Fusion',
		);
		expect(sent).toHaveLength(0);
	});

	it("sends a Scheduled rule's display name and severity, which only a Fusion rule's server sets (Y102)", async () => {
		respond([
			[
				200,
				{ name: 'r', kind: 'Scheduled', properties: { displayName: 'Rule' } },
			],
		]);
		await run('alertRules.createOrUpdate', {
			ruleId: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
			kind: 'Scheduled',
			properties: {
				displayName: 'Impossible travel',
				enabled: true,
				query: 'SigninLogs',
				queryFrequency: 'PT1H',
				queryPeriod: 'PT1H',
				severity: 'High',
				suppressionDuration: 'PT1H',
				suppressionEnabled: false,
				triggerOperator: 'GreaterThan',
				triggerThreshold: 0,
			},
		});
		expect(jsonBody()).toEqual({
			kind: 'Scheduled',
			properties: {
				displayName: 'Impossible travel',
				enabled: true,
				query: 'SigninLogs',
				queryFrequency: 'PT1H',
				queryPeriod: 'PT1H',
				severity: 'High',
				suppressionDuration: 'PT1H',
				suppressionEnabled: false,
				triggerOperator: 'GreaterThan',
				triggerThreshold: 0,
			},
		});
	});

	it("checks the spec's formats before anything is sent (Y103)", async () => {
		respond([]);
		await expect(
			run('incidents.list', { subscriptionId: 'contoso-prod' }),
		).rejects.toThrow('subscriptionId: Expected a UUID');
		await expect(
			run('alertRules.triggerRun', {
				ruleId: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
				properties: { executionTimeUtc: 'yesterday' },
			}),
		).rejects.toThrow('properties.executionTimeUtc: Expected a date and time');
		expect(sent).toHaveLength(0);
	});
});

describe('long-running answers and empty answers (Y85a, Y105)', () => {
	it("returns a watchlist create's Azure-AsyncOperation URL with its provisioning state", async () => {
		const status = `${ARM}/subscriptions/${SUBSCRIPTION}/providers/Microsoft.SecurityInsights/locations/eastus/operationStatuses/9a1b?api-version=2025-09-01`;
		respond([
			[
				201,
				{
					id: `${WORKSPACE_PATH}/watchlists/highValueAssets`,
					name: 'highValueAssets',
					type: 'Microsoft.SecurityInsights/Watchlists',
					properties: {
						displayName: 'High Value Assets',
						provider: 'Microsoft',
						source: 'watchlist.csv',
						itemsSearchKey: 'Hostname',
						provisioningState: 'InProgress',
					},
				},
				{ 'azure-asyncoperation': status },
			],
		]);
		const watchlist = (await run('watchlists.createOrUpdate', {
			watchlistAlias: 'highValueAssets',
			properties: {
				displayName: 'High Value Assets',
				provider: 'Microsoft',
				source: 'watchlist.csv',
				itemsSearchKey: 'Hostname',
				contentType: 'text/csv',
				numberOfLinesToSkip: 0,
				rawContent: 'Hostname,IP\nhost1,10.0.0.1',
			},
		})) as Record<string, unknown>;
		expect(watchlist.asyncOperation).toBe(status);
		expect(
			(watchlist.properties as Record<string, unknown>).provisioningState,
		).toBe('InProgress');
	});

	it('returns the Azure-AsyncOperation URL of a 202 that names no Location', async () => {
		const status = `${ARM}/subscriptions/${SUBSCRIPTION}/providers/Microsoft.SecurityInsights/locations/eastus/operationStatuses/7c2d?api-version=2025-09-01`;
		respond([[202, undefined, { 'azure-asyncoperation': status }]]);
		await expect(
			run('watchlists.delete', { watchlistAlias: 'highValueAssets' }),
		).resolves.toEqual({ status: 'Running', location: status });
	});

	it('reports an empty 2xx as success, on a read and on a write', async () => {
		respond([[200, undefined]]);
		await expect(
			run('incidents.get', {
				incidentId: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
			}),
		).resolves.toEqual({ success: true, status: 200 });
		respond([[201, undefined]]);
		await expect(
			run('incidentComments.createOrUpdate', {
				incidentId: '73e01a99-5cd7-4139-a149-9f2736ff2ab5',
				incidentCommentId: '4bb36b7b-26ff-4d1c-9cbe-0d8ab3da0014',
				properties: { message: 'Checked.' },
			}),
		).resolves.toEqual({ success: true, status: 201 });
	});
});

describe('a token ARM refuses (Y63)', () => {
	it('drops the cached token after a 401, and gives core a refresh that mints a new one', async () => {
		const plugin = microsoftsentinel();
		const build = keyBuilderOf(plugin);
		const values = {
			...WORKSPACE,
			api_key: CLIENT_SECRET,
			client_id: CLIENT_ID,
			directory_id: DIRECTORY,
		};
		const ctx: Record<string, unknown> = stored(values, 'harbor');
		respond([
			[
				200,
				{
					access_token: 'first-token-aaaa',
					expires_in: 3599,
					token_type: 'Bearer',
				},
			],
			[
				401,
				{
					error: {
						code: 'InvalidAuthenticationToken',
						message: 'The access token is invalid.',
					},
				},
			],
			[
				200,
				{
					access_token: 'second-token-bbbb',
					expires_in: 3599,
					token_type: 'Bearer',
				},
			],
			[
				200,
				{
					access_token: 'third-token-cccc',
					expires_in: 3599,
					token_type: 'Bearer',
				},
			],
		]);
		const first = await build(ctx, 'endpoint');
		expect(first).toBe('first-token-aaaa');
		await expect(
			run('incidents.list', {}, {
				...context(),
				key: first,
			} as MicrosoftSentinelContext),
		).rejects.toThrow('Sentinel 401');
		// The refused token is gone: the next call signs in again.
		await expect(build(ctx, 'endpoint')).resolves.toBe('second-token-bbbb');
		// Core's one-time refresh after a 401 on a read mints a new token too.
		const refresh = ctx._refreshAuth as () => Promise<string>;
		await expect(refresh()).resolves.toBe('third-token-cccc');
		expect(
			sent.filter((call) => call.url.includes('login.microsoftonline.com')),
		).toHaveLength(3);
	});
});
