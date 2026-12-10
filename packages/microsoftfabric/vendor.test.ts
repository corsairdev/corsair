// Literal requests and responses for the Fabric REST API. Routes and bodies follow the
// API reference (learn.microsoft.com/rest/api/fabric) and the example files of
// github.com/microsoft/fabric-rest-api-specs (the response bodies below are copied from
// them); throttling and long-running operation behaviour from the "Throttling" and
// "Long running operations" articles. No Fabric tenant was used (build-only batch).
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { isSecretKey } from './client';
import { createMicrosoftFabricOperation } from './endpoints';
import { microsoftfabricEndpointMeta } from './endpoints/catalog';
import type { MicrosoftFabricOperationId } from './endpoints/operation-types';
import type { MicrosoftFabricContext } from './index';
import { microsoftfabric } from './index';

const API = 'https://api.fabric.microsoft.com/v1';
// Not real credentials: shaped like the values Microsoft Entra shows.
const DIRECTORY = '72f988bf-86f1-41af-91ab-2d7cd011db47';
const CLIENT_ID = '51f81489-12ee-4a9e-aaae-a2591f45987d';
const CLIENT_SECRET = 'Qk38Q~Xb1vS0mPz7uKc9hW2rT5yN4eLdF6gJ8aB';
const TOKEN =
	'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiJodHRwczovL2FwaS5mYWJyaWMubWljcm9zb2Z0LmNvbSJ9.c2ln';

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
});

function context(): MicrosoftFabricContext {
	return {
		key: TOKEN,
		tenantId: 'default',
		options: {},
		keys: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as MicrosoftFabricContext;
}

async function run<Id extends MicrosoftFabricOperationId>(
	id: Id,
	input: unknown,
) {
	// `never` because each operation takes its own input type; the schema checks it.
	return createMicrosoftFabricOperation(id)(context(), input as never);
}

function jsonBody(index = 0): unknown {
	const body = sent[index]?.body;
	return typeof body === 'string' ? JSON.parse(body) : body;
}

// `unknown` because the key builder is read off the plugin object without its generics.
type KeyBuilder = (ctx: unknown, source: string) => Promise<string>;

function keyBuilderOf(plugin: ReturnType<typeof microsoftfabric>): KeyBuilder {
	return plugin.keyBuilder as unknown as KeyBuilder;
}

function stored(
	values: Partial<Record<'api_key' | 'client_id' | 'directory_id', string>>,
	tenantId: string,
) {
	const get = (name: keyof typeof values) => async () => values[name] ?? null;
	return {
		authType: 'api_key',
		tenantId,
		keys: {
			get_api_key: get('api_key'),
			get_client_id: get('client_id'),
			get_directory_id: get('directory_id'),
		},
	};
}

describe('service principal sign-in', () => {
	it('asks Microsoft Entra for a Fabric token with the client credentials grant, then reuses it', async () => {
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
		const build = keyBuilderOf(microsoftfabric());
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
			scope: 'https://api.fabric.microsoft.com/.default',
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
		const error = await keyBuilderOf(microsoftfabric())(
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
			microsoftfabric({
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
		const build = keyBuilderOf(microsoftfabric());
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

	it('signs users in with the delegated Fabric scopes', () => {
		const scopes = microsoftfabric().oauthConfig?.scopes ?? [];
		expect(scopes).toContain('offline_access');
		expect(scopes).toContain(
			'https://api.fabric.microsoft.com/Item.ReadWrite.All',
		);
		expect(scopes).toContain(
			'https://api.fabric.microsoft.com/Workspace.ReadWrite.All',
		);
		expect(scopes).toContain(
			'https://api.fabric.microsoft.com/Tenant.ReadWrite.All',
		);
	});
});

describe('workspaces and items', () => {
	it('creates a workspace with the documented body (201)', async () => {
		respond([
			[
				201,
				{
					id: 'cfafbeb1-8037-4d0c-896e-a46fb22287ff',
					displayName: 'New workspace',
					description: '',
					type: 'Workspace',
					capacityRegion: 'West US',
				},
				{
					location:
						'https://api.fabric.microsoft.com/v1/workspaces/cfafbeb1-8037-4d0c-896e-a46fb22287ff',
				},
			],
		]);
		const workspace = await run('workspaces.create', {
			displayName: 'New workspace',
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(`${API}/workspaces`);
		expect(sent[0]?.headers.get('authorization')).toBe(`Bearer ${TOKEN}`);
		expect(sent[0]?.headers.get('content-type')).toBe('application/json');
		expect(jsonBody()).toEqual({ displayName: 'New workspace' });
		expect(workspace).toMatchObject({
			id: 'cfafbeb1-8037-4d0c-896e-a46fb22287ff',
			capacityRegion: 'West US',
		});
	});

	it('lists workspaces with a roles filter and follows the continuation token', async () => {
		respond([
			[
				200,
				{
					value: [
						{
							id: 'fa9ad228-3e6b-44d4-b5f4-e275f337afa9',
							displayName: 'Admins workspace',
							description: 'A workspace for admins',
							type: 'Personal',
						},
					],
					continuationToken: 'LDEsMTAwMDAwLDA%3D',
					continuationUri: `${API}/workspaces?continuationToken=LDEsMTAwMDAwLDA%3D`,
				},
			],
			[
				200,
				{
					value: [
						{
							id: 'cfafbeb1-8037-4d0c-896e-a46fb27ff227',
							displayName: 'Members workspace',
							description: 'A workspace for members',
							type: 'Workspace',
						},
					],
				},
			],
		]);
		const first = await run('workspaces.list', { roles: 'Admin,Member' });
		expect(sent[0]?.url).toBe(`${API}/workspaces?roles=Admin%2CMember`);
		expect(first).toMatchObject({ continuationToken: 'LDEsMTAwMDAwLDA%3D' });
		await run('workspaces.list', {
			roles: 'Admin,Member',
			continuationToken: 'LDEsMTAwMDAwLDA%3D',
		});
		expect(sent[1]?.url).toBe(
			`${API}/workspaces?roles=Admin%2CMember&continuationToken=LDEsMTAwMDAwLDA%253D`,
		);
	});

	it('deletes an item (200 with no body) and hard-deletes it with the query flag', async () => {
		respond([
			[200, undefined],
			[200, undefined],
		]);
		await expect(
			run('items.delete', {
				workspaceId: 'cfafbeb1-8037-4d0c-896e-a46fb27ff229',
				itemId: '5b218778-e7a5-4d73-8187-f10824047715',
			}),
		).resolves.toEqual({ success: true });
		expect(sent[0]?.method).toBe('DELETE');
		expect(sent[0]?.url).toBe(
			`${API}/workspaces/cfafbeb1-8037-4d0c-896e-a46fb27ff229/items/5b218778-e7a5-4d73-8187-f10824047715`,
		);
		await run('items.delete', {
			workspaceId: 'cfafbeb1-8037-4d0c-896e-a46fb27ff229',
			itemId: '5b218778-e7a5-4d73-8187-f10824047715',
			hardDelete: true,
		});
		expect(sent[1]?.url).toBe(
			`${API}/workspaces/cfafbeb1-8037-4d0c-896e-a46fb27ff229/items/5b218778-e7a5-4d73-8187-f10824047715?hardDelete=true`,
		);
		expect(microsoftfabricEndpointMeta['items.delete'].riskLevel).toBe(
			'destructive',
		);
	});

	it('creates a lakehouse with its type-specific body', async () => {
		respond([
			[
				201,
				{
					displayName: 'Lakehouse_created_with_schema',
					description: 'A schema enabled lakehouse.',
					type: 'Lakehouse',
					workspaceId: 'cfafbeb1-8037-4d0c-896e-a46fb27ff229',
					id: '5b218778-e7a5-4d73-8187-f10824047715',
				},
			],
		]);
		await run('lakehouses.create', {
			workspaceId: 'cfafbeb1-8037-4d0c-896e-a46fb27ff229',
			displayName: 'Lakehouse_created_with_schema',
			description: 'A schema enabled lakehouse.',
			creationPayload: { enableSchemas: true },
		});
		expect(sent[0]?.url).toBe(
			`${API}/workspaces/cfafbeb1-8037-4d0c-896e-a46fb27ff229/lakehouses`,
		);
		expect(jsonBody()).toEqual({
			displayName: 'Lakehouse_created_with_schema',
			description: 'A schema enabled lakehouse.',
			creationPayload: { enableSchemas: true },
		});
	});
});

describe('long-running operations (202)', () => {
	it('returns the operation id of a 202, then reads its state and result', async () => {
		respond([
			[
				202,
				undefined,
				{
					location:
						'https://api.fabric.microsoft.com/v1/operations/431e8d7b-4a95-4c02-8ccd-6faef5ba1bd7',
					'x-ms-operation-id': '431e8d7b-4a95-4c02-8ccd-6faef5ba1bd7',
					'retry-after': '30',
				},
			],
			[
				200,
				{
					status: 'Succeeded',
					createdTimeUtc: '2023-09-13T14:56:18.477Z',
					lastUpdatedTimeUtc: '2023-09-13T15:01:10.532Z',
					percentComplete: 100,
				},
				{
					location:
						'https://api.fabric.microsoft.com/v1/operations/431e8d7b-4a95-4c02-8ccd-6faef5ba1bd7/result',
					'x-ms-operation-id': '431e8d7b-4a95-4c02-8ccd-6faef5ba1bd7',
				},
			],
			[
				200,
				{
					definition: {
						parts: [
							{
								path: 'notebook-content.py',
								payload: 'IyBGYWJyaWMgbm90ZWJvb2sgc291cmNl',
								payloadType: 'InlineBase64',
							},
						],
					},
				},
			],
		]);
		await expect(
			run('items.getDefinition', {
				workspaceId: '6e335e92-a2a2-4b5a-970a-bd6a89fbb765',
				itemId: 'cfafbeb1-8037-4d0c-896e-a46fb27ff229',
			}),
		).resolves.toEqual({
			status: 'Running',
			operationId: '431e8d7b-4a95-4c02-8ccd-6faef5ba1bd7',
		});
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			`${API}/workspaces/6e335e92-a2a2-4b5a-970a-bd6a89fbb765/items/cfafbeb1-8037-4d0c-896e-a46fb27ff229/getDefinition`,
		);

		await expect(
			run('operations.getState', {
				operationId: '431e8d7b-4a95-4c02-8ccd-6faef5ba1bd7',
			}),
		).resolves.toMatchObject({ status: 'Succeeded', percentComplete: 100 });
		expect(sent[1]?.url).toBe(
			`${API}/operations/431e8d7b-4a95-4c02-8ccd-6faef5ba1bd7`,
		);

		await expect(
			run('operations.getResult', {
				operationId: '431e8d7b-4a95-4c02-8ccd-6faef5ba1bd7',
			}),
		).resolves.toMatchObject({
			definition: { parts: [{ path: 'notebook-content.py' }] },
		});
		expect(sent[2]?.url).toBe(
			`${API}/operations/431e8d7b-4a95-4c02-8ccd-6faef5ba1bd7/result`,
		);
	});

	it('returns the job instance a run started, from the Location of its 202 (Y58)', async () => {
		respond([
			[
				202,
				undefined,
				{
					location:
						'https://api.fabric.microsoft.com/v1/workspaces/4b218778-e7a5-4d73-8187-f10824047715/items/431e8d7b-4a95-4c02-8ccd-6faef5ba1bd7/jobs/instances/f2d65699-dd22-4889-980c-15226deb0e1b',
					'retry-after': '60',
				},
			],
		]);
		await expect(
			run('jobs.run', {
				workspaceId: '4b218778-e7a5-4d73-8187-f10824047715',
				itemId: '431e8d7b-4a95-4c02-8ccd-6faef5ba1bd7',
				jobType: 'DefaultJob',
				executionData: {
					tableName: 'Table1',
					optimizeSettings: { vOrder: true },
				},
			}),
		).resolves.toEqual({
			status: 'Running',
			location:
				'https://api.fabric.microsoft.com/v1/workspaces/4b218778-e7a5-4d73-8187-f10824047715/items/431e8d7b-4a95-4c02-8ccd-6faef5ba1bd7/jobs/instances/f2d65699-dd22-4889-980c-15226deb0e1b',
			jobInstanceId: 'f2d65699-dd22-4889-980c-15226deb0e1b',
		});
		expect(sent[0]?.url).toBe(
			`${API}/workspaces/4b218778-e7a5-4d73-8187-f10824047715/items/431e8d7b-4a95-4c02-8ccd-6faef5ba1bd7/jobs/DefaultJob/instances`,
		);
		expect(jsonBody()).toEqual({
			executionData: {
				tableName: 'Table1',
				optimizeSettings: { vOrder: true },
			},
		});
		expect(microsoftfabricEndpointMeta['jobs.run'].riskLevel).toBe(
			'destructive',
		);
	});
});

describe('files, text and preview routes', () => {
	it('downloads an Apache Airflow job file from a preview route (beta=true sent, the path kept as one value)', async () => {
		respond([
			[
				200,
				new TextEncoder().encode('from airflow import DAG\n'),
				{ 'content-type': 'application/octet-stream' },
			],
		]);
		const file = await run('apacheAirflowJobs.getFile', {
			workspaceId: 'cfafbeb1-8037-4d0c-896e-a46fb27ff229',
			apacheAirflowJobId: '5b218778-e7a5-4d73-8187-f10824047715',
			filePath: 'dags/example_dag.py',
		});
		expect(sent[0]?.url).toBe(
			`${API}/workspaces/cfafbeb1-8037-4d0c-896e-a46fb27ff229/apacheAirflowJobs/5b218778-e7a5-4d73-8187-f10824047715/files/dags%2Fexample_dag.py?beta=true`,
		);
		expect(file).toMatchObject({ contentType: 'application/octet-stream' });
	});

	it('uploads an Apache Airflow job file as octet-stream bytes', async () => {
		respond([[200, undefined]]);
		await run('apacheAirflowJobs.createOrUpdateFile', {
			workspaceId: 'cfafbeb1-8037-4d0c-896e-a46fb27ff229',
			apacheAirflowJobId: '5b218778-e7a5-4d73-8187-f10824047715',
			filePath: 'plugins/sample_plugin.py',
			file: { base64: 'VGhlIGNvbnRlbnRzIG9mIHRoZSBmaWxlIGdvZXMgaGVyZS4=' },
		});
		expect(sent[0]?.method).toBe('PUT');
		expect(sent[0]?.headers.get('content-type')).toBe(
			'application/octet-stream',
		);
		expect(
			Buffer.from(await (sent[0]?.body as Blob).arrayBuffer()).toString(),
		).toBe('The contents of the file goes here.');
	});

	it('uploads a data agent topic as markdown text', async () => {
		respond([[200, undefined]]);
		await run('dataAgents.uploadStagingDatasourceTopic', {
			workspaceId: 'cfafbeb1-8037-4d0c-896e-28571bfff4cf',
			dataAgentId: '5b218778-e7a5-4d73-8187-f10824047715',
			datasourceId: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
			fileName: 'company-policies.md',
			content: '# Company Policies',
		});
		expect(sent[0]?.method).toBe('PUT');
		expect(sent[0]?.url).toContain(
			'/staging/datasources/a1b2c3d4-e5f6-7890-abcd-ef1234567890/topics?fileName=company-policies.md',
		);
		expect(sent[0]?.headers.get('content-type')).toBe('text/markdown');
		expect(sent[0]?.body).toBe('# Company Policies');
	});

	it('asks a dataflow query for Arrow, the only format the route serves', async () => {
		respond([
			[
				200,
				new Uint8Array([255, 255, 255, 255, 120, 0, 0, 0]),
				{ 'content-type': 'application/vnd.apache.arrow.stream' },
			],
		]);
		const file = await run('dataflows.executeQuery', {
			workspaceId: 'a0a0a0a0-bbbb-cccc-dddd-e1e1e1e1e1e1',
			dataflowId: 'dddddddd-9999-0000-1111-eeeeeeeeeeee',
			queryName: 'SalesByRegion',
		});
		expect(sent[0]?.headers.get('accept')).toBe(
			'application/vnd.apache.arrow.stream; pq-arrow-version=1',
		);
		expect(jsonBody()).toEqual({ queryName: 'SalesByRegion' });
		expect(file).toMatchObject({
			contentType: 'application/vnd.apache.arrow.stream',
		});
	});
});

describe('errors', () => {
	it("keeps Fabric's errorCode, message, related resource and request id", async () => {
		respond([
			[
				404,
				{
					requestId: '9b2a7f13-5b48-4cbe-9a83-ae4c4b9d3f10',
					errorCode: 'ItemNotFound',
					message: 'The requested item was not found',
					relatedResource: {
						resourceId: '5b218778-e7a5-4d73-8187-f10824047715',
						resourceType: 'Item',
					},
					isRetriable: false,
				},
			],
		]);
		const error = (await run('items.get', {
			workspaceId: 'cfafbeb1-8037-4d0c-896e-a46fb27ff229',
			itemId: '5b218778-e7a5-4d73-8187-f10824047715',
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error).toBeInstanceOf(ApiError);
		expect(error.message).toBe(
			'Fabric 404: ItemNotFound The requested item was not found (resource: Item 5b218778-e7a5-4d73-8187-f10824047715; not retriable; request id 9b2a7f13-5b48-4cbe-9a83-ae4c4b9d3f10)',
		);
		expect(error.url).toBe(`${API}/workspaces/{workspaceId}/items/{itemId}`);
		expect(error.request.headers).toBeUndefined();
	});

	it('scrubs free text the call sent, keeps enum values, numbers and field names, and lists more details', async () => {
		respond([
			[
				400,
				{
					requestId: 'c1b1e8a2-7f13-4b48-9a83-5b4c4b9d3f10',
					errorCode: 'InvalidInput',
					message: 'The request has an invalid input',
					moreDetails: [
						{
							errorCode: 'InvalidParameter',
							message:
								"Workspace name 'Finance Analytics' is already in use; capacity region West US allows 1000 workspaces",
						},
						{
							errorCode: 'InvalidParameter',
							message:
								"connectivityType 'ShareableCloud' needs credentialDetails",
						},
					],
				},
			],
		]);
		const error = (await run('workspaces.create', {
			displayName: 'Finance Analytics',
			description: 'Quarterly reporting',
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(
			"Fabric 400: InvalidInput The request has an invalid input (InvalidParameter Workspace name '[REDACTED]' is already in use; capacity region West US allows 1000 workspaces; InvalidParameter connectivityType 'ShareableCloud' needs credentialDetails; request id c1b1e8a2-7f13-4b48-9a83-5b4c4b9d3f10)",
		);
		expect(error.request.body).toBe('[REDACTED]');
	});

	it('keeps every word of the reason except the name it sent, even words the call also sent (Y79)', async () => {
		// `in` is the description and a word of Fabric's sentence; `Analytics` is part of the
		// name and a word of the sentence too. Only the whole name may go.
		respond([
			[
				400,
				{
					requestId: '5d0f3c1e-8a4b-4f2e-9c61-0e7b2d4a9f13',
					errorCode: 'WorkspaceNameAlreadyExists',
					message:
						"Workspace name 'Sales Analytics' is already in use; Analytics workspaces need a unique name in the tenant",
				},
			],
		]);
		const error = (await run('workspaces.create', {
			displayName: 'Sales Analytics',
			description: 'in',
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(
			"Fabric 400: WorkspaceNameAlreadyExists Workspace name '[REDACTED]' is already in use; Analytics workspaces need a unique name in the tenant (request id 5d0f3c1e-8a4b-4f2e-9c61-0e7b2d4a9f13)",
		);
	});

	it('scrubs a credential at any length but keeps its labels and documented values', async () => {
		respond([
			[
				400,
				{
					requestId: '0b7e4f6a-3c2d-4e1f-8a9b-6c5d4e3f2a10',
					errorCode: 'InvalidConnectionCredentials',
					message:
						"credentialType 'Basic' with connectionEncryption 'NotEncrypted' was refused for user 'svc' (password 'x9!' rejected)",
				},
			],
		]);
		const error = (await run('connections.create', {
			connectivityType: 'ShareableCloud',
			displayName: 'ContosoCloudConnection',
			connectionDetails: {
				type: 'SQL',
				creationMethod: 'SQL',
				parameters: [
					{
						dataType: 'Text',
						name: 'server',
						value: 'contoso.database.windows.net',
					},
				],
			},
			privacyLevel: 'Organizational',
			credentialDetails: {
				singleSignOnType: 'None',
				connectionEncryption: 'NotEncrypted',
				skipTestConnection: false,
				credentials: {
					credentialType: 'Basic',
					username: 'svc',
					password: 'x9!',
				},
			},
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(
			"Fabric 400: InvalidConnectionCredentials credentialType 'Basic' with connectionEncryption 'NotEncrypted' was refused for user '[REDACTED]' (password '[REDACTED]' rejected) (request id 0b7e4f6a-3c2d-4e1f-8a9b-6c5d4e3f2a10)",
		);
	});

	it('matches secret keys on whole key words only (Y78)', () => {
		for (const key of [
			'password',
			'clientSecret',
			'access_token',
			'apiKey',
			'accountKey',
			'connectionString',
			'sasToken',
			'otp_code',
			'credentials',
		]) {
			expect([key, isSecretKey(key)]).toEqual([key, true]);
		}
		for (const key of [
			'max_tokens',
			'continuationToken',
			'partitionKey',
			'keyword',
			'credentialType',
			'tokenExpiry',
			'passwordReference_name',
			'country_code',
			'pageNumber',
		]) {
			expect([key, isSecretKey(key)]).toEqual([key, false]);
		}
	});

	it('retries a 429 after Retry-After, and returns a wait past a minute at once (Y64)', async () => {
		const throttled = {
			requestId: 'aa1e5f2c-1c2b-4d6f-9d3a-1b2c3d4e5f60',
			errorCode: 'RequestBlocked',
			message:
				'Request is blocked by the upstream service until: 12/10/2026 05:40:12 (UTC)',
			isRetriable: true,
		};
		respond([
			[429, throttled, { 'retry-after': '1' }],
			[200, { value: [] }],
		]);
		await expect(run('workspaces.list', {})).resolves.toMatchObject({
			value: [],
		});
		expect(sent).toHaveLength(2);

		sent = [];
		respond([[429, throttled, { 'retry-after': '90' }]]);
		const error = (await run('workspaces.create', {
			displayName: 'New workspace',
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(sent).toHaveLength(1);
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(90_000);
		expect(error.message).toContain(
			'RequestBlocked Request is blocked by the upstream service',
		);
	}, 20_000);
});

describe('input checks', () => {
	it('names an unknown field and the fields the operation takes (Y47)', async () => {
		await expect(
			run('workspaces.create', { name: 'New workspace' }),
		).rejects.toThrow(
			'input: 1 unknown field; this operation takes displayName, description, capacityId, domainId',
		);
		expect(sent).toHaveLength(0);
	});

	it("keeps zod's reason for a value outside a documented list, nested in a variant body", async () => {
		await expect(
			run('connections.create', {
				connectivityType: 'Cloud',
				displayName: 'ContosoCloudConnection',
				connectionDetails: {
					type: 'SQL',
					creationMethod: 'SQL',
					parameters: [],
				},
			}),
		).rejects.toThrow('connectivityType: Invalid option: expected one of');
		expect(sent).toHaveLength(0);
	});
});

describe('risk levels', () => {
	it('rates access, credential, run and overwrite operations destructive and plain reads read', () => {
		for (const id of [
			'workspaces.addRoleAssignment',
			'connections.create',
			'connections.update',
			'notebooks.runOnDemand',
			'jobs.createSchedule',
			'items.updateDefinition',
			'lakehouses.loadTable',
			'git.commit',
			'workspaces.setFirewallRules',
			'externalDataShares.create',
			'adminTenantSettings.update',
		] as const) {
			expect({ id, risk: microsoftfabricEndpointMeta[id].riskLevel }).toEqual({
				id,
				risk: 'destructive',
			});
		}
		for (const id of [
			'items.getDefinition',
			'catalog.search',
			'workspaces.list',
			'operations.getResult',
		] as const) {
			expect({ id, risk: microsoftfabricEndpointMeta[id].riskLevel }).toEqual({
				id,
				risk: 'read',
			});
		}
	});
});
