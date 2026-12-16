import { request } from 'corsair/http';
import { makeNeonRequest, NeonAPIError } from './client';
import type { OpenApiSchema } from './endpoints/manifest';
import { definition, neonOperationSpec } from './endpoints/manifest';
import {
	encodeNeonPathValue,
	sameValue,
	unwrapLegacyInput,
} from './endpoints/operations';
import { sqlEndpoint } from './endpoints/sql';
import type { NeonContext } from './index';
import { neon, neonEndpointMeta, neonEndpointSchemas } from './index';
import { legacyNeonOperationNames } from './legacy-names-fixture';

jest.mock('corsair/http', () => {
	const original = jest.requireActual('corsair/http');
	return {
		...original,
		request: jest.fn(),
	};
});

const mockRequest = request as jest.Mock;

type Handler = (ctx: NeonContext, input: unknown) => Promise<unknown>;

function endpointPaths(tree: Record<string, unknown>, prefix = ''): string[] {
	return Object.entries(tree).flatMap(([key, value]) => {
		const path = prefix ? `${prefix}.${key}` : key;
		if (typeof value === 'function') return [path];
		if (value && typeof value === 'object') {
			return endpointPaths(value as Record<string, unknown>, path);
		}
		return [];
	});
}

const plugin = neon({ key: 'test-token' });
// The routing test walks every operation by its `group.name` string, which
// the typed endpoint tree can't be indexed by; the typed signatures,
// legacy wrappers included, are checked in integration.test.ts through
// createCorsair instead.
const endpoints = plugin.endpoints as unknown as Record<
	string,
	Record<string, Handler>
>;

function handler(id: string): Handler {
	const [group = '', name = ''] = id.split('.');
	const found = endpoints[group]?.[name];
	if (!found) throw new Error(`no endpoint ${id}`);
	return found;
}

function makeCtx(db: Record<string, unknown> = {}) {
	return {
		key: 'test-token',
		$getAccountId: () => 'test-account-id',
		options: {},
		logEvent: jest.fn(),
		db,
	} as unknown as NeonContext;
}

/** A value that passes the schema: the first enum value, or a sample of its type. */
function sample(schema: OpenApiSchema, depth = 0): unknown {
	let target = schema;
	while (target.$ref) target = definition(target.$ref);
	const choice = target.oneOf?.[0] ?? target.anyOf?.[0];
	if (choice && depth < 6) return sample(choice, depth + 1);
	if (target.allOf && depth < 6)
		return Object.assign(
			{},
			...target.allOf.map((part) => sample(part, depth + 1) ?? {}),
		);
	if (target.enum) return target.enum[0];
	if (target.const !== undefined) return target.const;
	switch (target.type) {
		case 'integer':
		case 'number':
			return target.minimum ?? 1;
		case 'boolean':
			return true;
		case 'array':
			return depth < 6 ? [sample(target.items ?? {}, depth + 1)] : [];
		case 'object': {
			const keys = target.required?.length
				? target.required
				: Object.keys(target.properties ?? {}).slice(
						0,
						target.minProperties ?? 0,
					);
			return Object.fromEntries(
				keys.map((key) => [
					key,
					sample(target.properties?.[key] ?? {}, depth + 1),
				]),
			);
		}
		default:
			if (target.properties)
				return sample({ ...target, type: 'object' }, depth);
			// letters and digits fit every id pattern in Neon's spec
			return 'value1';
	}
}

/** The smallest input that passes validation: required fields with a sample value. */
function minimalInput(id: string): Record<string, unknown> {
	const spec = neonOperationSpec(id);
	return Object.fromEntries(
		(spec.input.required ?? []).map((field) => [
			field,
			sample(spec.input.properties?.[field] ?? {}),
		]),
	);
}

beforeEach(() => {
	mockRequest.mockReset();
	mockRequest.mockResolvedValue({});
});

describe('Neon plugin shape', () => {
	it('exposes every Neon API operation plus the sql group, with meta and schemas', () => {
		const paths = endpointPaths(
			plugin.endpoints as Record<string, unknown>,
		).sort();
		expect(paths).toHaveLength(192);
		expect(paths.filter((path) => path.startsWith('sql.'))).toEqual([
			'sql.describeTable',
			'sql.explain',
			'sql.listSlowQueries',
			'sql.listTables',
			'sql.query',
			'sql.run',
			'sql.transaction',
		]);
		expect(Object.keys(neonEndpointMeta).sort()).toEqual(paths);
		expect(Object.keys(neonEndpointSchemas).sort()).toEqual(paths);
		expect(plugin.webhooks).toEqual({});
		expect(plugin.authConfig).toEqual({ api_key: {} });
		expect(plugin.options.authType).toBe('api_key');
	});

	it('keeps every operation name callers had before', () => {
		const paths = new Set(
			endpointPaths(plugin.endpoints as Record<string, unknown>),
		);
		const missing = legacyNeonOperationNames.filter((name) => !paths.has(name));
		expect(missing).toEqual([]);
	});

	it('describes inputs with real fields instead of an opaque body', () => {
		const schema = neonEndpointSchemas['databases.createProjectBranchDatabase']
			.input as unknown as { shape: Record<string, unknown> };
		expect(Object.keys(schema.shape).sort()).toEqual([
			'branch_id',
			'database',
			'project_id',
		]);
		const meta = neonEndpointMeta['databases.createProjectBranchDatabase'];
		expect(meta.description.length).toBeGreaterThan(20);
	});
});

describe('Neon request client', () => {
	it('sends bearer auth to Neon only, JSON bodies only when there is one', async () => {
		await makeNeonRequest('/projects', 'test-token', {
			method: 'POST',
			body: { project: { name: 'demo' } },
		});
		expect(mockRequest).toHaveBeenCalledWith(
			expect.objectContaining({
				BASE: 'https://console.neon.tech/api/v2',
				TOKEN: 'test-token',
			}),
			expect.objectContaining({
				method: 'POST',
				url: '/projects',
				body: { project: { name: 'demo' } },
				mediaType: 'application/json',
			}),
		);
		// auth flows only through TOKEN
		expect(
			mockRequest.mock.calls[0]?.[0].HEADERS?.Authorization,
		).toBeUndefined();

		await makeNeonRequest('/projects', 'test-token', {
			method: 'GET',
			body: { ignored: true },
			query: { limit: 10 },
		});
		expect(mockRequest.mock.calls[1]?.[1]).toMatchObject({
			method: 'GET',
			query: { limit: 10 },
		});
		expect(mockRequest.mock.calls[1]?.[1].body).toBeUndefined();
	});

	it("keeps Neon's error code and core's redacted message, not the raw body", async () => {
		const { ApiError } = jest.requireActual('corsair/http');
		mockRequest.mockRejectedValueOnce(
			new ApiError(
				{ method: 'GET', url: '/projects/x' },
				{
					url: 'https://console.neon.tech/api/v2/projects/x',
					ok: false,
					status: 404,
					statusText: 'Not Found',
					body: { code: 'NOT_FOUND', message: 'raw body text' },
				},
				'Not Found',
			),
		);
		const error = await makeNeonRequest('/projects/x', 'test-token').catch(
			(caught: unknown) => caught,
		);
		expect(error).toMatchObject({
			name: 'NeonAPIError',
			status: 404,
			code: 'NOT_FOUND',
		});
		expect((error as Error).message).not.toContain('raw body text');
		expect((error as Error).message).toContain('(HTTP 404, NOT_FOUND)');
	});
});

describe('Neon generated operations', () => {
	it('routes every operation to its method and path', async () => {
		const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
		const ids = Object.keys(neonEndpointMeta).filter(
			(id) => !id.startsWith('sql.'),
		);
		for (const id of ids) {
			mockRequest.mockClear();
			const spec = neonOperationSpec(id);
			const input = minimalInput(id);
			// The upload and the file download have their own cases below.
			if (spec.request === 'multipart' || spec.response === 'file') continue;
			await handler(id)(makeCtx(), input);
			const options = mockRequest.mock.calls[0]?.[1];
			expect(options?.method).toBe(spec.method);
			const expected = spec.path.replace(/\{[^}]+\}/g, (segment) => {
				const field = spec.fields.find(
					([, location, wire]) =>
						location === 'path' && `{${wire}}` === segment,
				)?.[0];
				return encodeURIComponent(String(input[field ?? '']));
			});
			expect(options?.url).toBe(expected);
		}
		warn.mockRestore();
	});

	it('places query, body and header fields where Neon reads them', async () => {
		await handler('branches.createProjectBranch')(makeCtx(), {
			project_id: 'proj-1',
			branch: { name: 'feature', parent_id: 'br-main' },
			endpoints: [{ type: 'read_write' }],
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			method: 'POST',
			url: '/projects/proj-1/branches',
			body: {
				branch: { name: 'feature', parent_id: 'br-main' },
				endpoints: [{ type: 'read_write' }],
			},
		});

		await handler('projects.listProjects')(makeCtx(), {
			limit: 5,
			org_id: 'org-1',
		});
		expect(mockRequest.mock.calls[1]?.[1]).toMatchObject({
			method: 'GET',
			url: '/projects',
			query: { limit: 5, org_id: 'org-1' },
		});
		expect(mockRequest.mock.calls[1]?.[1].body).toBeUndefined();

		const role = neonOperationSpec('roles.updateProjectBranchRole');
		expect(role.fields).toContainEqual([
			'idempotency_key',
			'header',
			'X-Neon-Idempotency-Key',
		]);
	});

	it('takes a body field named like a query parameter as body_<name>', async () => {
		const spec = neonOperationSpec('snapshots.restoreSnapshot');
		expect(spec.fields).toContainEqual(['body_name', 'body', 'name']);
		await handler('snapshots.restoreSnapshot')(makeCtx(), {
			project_id: 'proj-1',
			snapshot_id: 'snap-1',
			body_name: 'restored',
		});
		expect(mockRequest.mock.calls[0]?.[1].body).toEqual({ name: 'restored' });
	});

	it('still accepts the old body and query wrappers', async () => {
		await handler('databases.createProjectBranchDatabase')(makeCtx(), {
			project_id: 'proj-1',
			branch_id: 'br-1',
			body: { database: { name: 'app', owner_name: 'app_owner' } },
		});
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			url: '/projects/proj-1/branches/br-1/databases',
			body: { database: { name: 'app', owner_name: 'app_owner' } },
		});

		await handler('projects.listProjects')(makeCtx(), {
			query: { limit: 3 },
		});
		expect(mockRequest.mock.calls[1]?.[1].query).toEqual({ limit: 3 });

		const spec = neonOperationSpec('projects.listProjects');
		expect(unwrapLegacyInput(spec, { query: { nope: 1 } })).toEqual({
			query: { nope: 1 },
		});
	});

	it('refuses a field given two different ways', async () => {
		await expect(
			handler('projects.listProjects')(makeCtx(), {
				limit: 5,
				query: { limit: 3 },
			}),
		).rejects.toThrow('limit is set both at the top level and in query');
		await handler('projects.listProjects')(makeCtx(), {
			limit: 3,
			query: { limit: 3 },
		});
		expect(mockRequest.mock.calls[0]?.[1].query).toEqual({ limit: 3 });
	});

	it('compares a field given two ways by content, and uploads only by identity', async () => {
		await handler('databases.createProjectBranchDatabase')(makeCtx(), {
			project_id: 'proj-1',
			branch_id: 'br-1',
			database: { name: 'app', owner_name: 'app_owner' },
			body: { database: { owner_name: 'app_owner', name: 'app' } },
		});
		expect(mockRequest.mock.calls[0]?.[1].body).toEqual({
			database: { owner_name: 'app_owner', name: 'app' },
		});
		expect(sameValue(new Blob(['a']), new Blob(['b']))).toBe(false);
		const zip = new Blob(['zip']);
		expect(sameValue(zip, zip)).toBe(true);
		await expect(
			handler('functions.createProjectBranchFunctionDeployment')(makeCtx(), {
				project_id: 'proj-1',
				branch_id: 'br-1',
				slug: 'hello',
				zip: new Blob(['one']),
				body: { zip: new Blob(['two']) },
			}),
		).rejects.toThrow('zip is set both at the top level and in body');
	});

	it('retries only a real 429, never an error that mentions 429', () => {
		const rateLimit = plugin.errorHandlers?.RATE_LIMIT_ERROR;
		expect(
			rateLimit?.match(new NeonAPIError('Too Many Requests', 429), {} as never),
		).toBe(true);
		expect(
			rateLimit?.match(
				new Error('Neon SQL error: relation "t429" does not exist'),
				{} as never,
			),
		).toBe(false);
	});

	it('refuses unknown fields, missing path values, and a caller-set base URL', async () => {
		await expect(handler('projects.getProject')(makeCtx(), {})).rejects.toThrow(
			'Invalid Neon request for projects.getProject',
		);
		await expect(
			handler('projects.getProject')(makeCtx(), {
				project_id: 'p',
				projectid: 'typo',
			}),
		).rejects.toThrow('1 unknown field');
		await expect(
			handler('projects.listProjects')(makeCtx(), {
				baseUrl: 'https://attacker.example',
			}),
		).rejects.toThrow('unknown field');
		expect(() => encodeNeonPathValue('project_id', '..')).toThrow(
			'Invalid Neon path value',
		);
		expect(encodeNeonPathValue('object_key', 'a/b c')).toBe('a%2Fb%20c');
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('uploads a function bundle as a multipart file', async () => {
		await handler('functions.createProjectBranchFunctionDeployment')(
			makeCtx(),
			{
				project_id: 'proj-1',
				branch_id: 'br-1',
				slug: 'hello',
				zip: {
					base64: Buffer.from('zip-bytes').toString('base64'),
					filename: 'fn.zip',
				},
			},
		);
		const options = mockRequest.mock.calls[0]?.[1];
		expect(options.url).toBe(
			'/projects/proj-1/branches/br-1/functions/hello/deployments',
		);
		expect(options.formData.zip).toBeInstanceOf(Blob);
		expect(options.body).toBeUndefined();
	});

	it('caches projects and branches, and never the one-time API key token', async () => {
		const db = {
			projects: { upsertByEntityId: jest.fn() },
			apiKeys: { upsertByEntityId: jest.fn() },
			branches: { deleteByEntityId: jest.fn() },
		};
		mockRequest
			.mockResolvedValueOnce({ projects: [{ id: 'p-1', name: 'Demo' }] })
			.mockResolvedValueOnce({ id: 7, key: 'plaintext-once', name: 'ci' })
			.mockResolvedValueOnce({});
		await handler('projects.listProjects')(makeCtx(db), {});
		const created = await handler('apiKeys.createApiKey')(makeCtx(db), {
			key_name: 'ci',
		});
		await handler('branches.deleteProjectBranch')(makeCtx(db), {
			project_id: 'p-1',
			branch_id: 'br-1',
		});
		expect(db.projects.upsertByEntityId).toHaveBeenCalledWith(
			'p-1',
			expect.objectContaining({ name: 'Demo' }),
		);
		expect(created).toMatchObject({ key: 'plaintext-once' });
		expect(db.apiKeys.upsertByEntityId).toHaveBeenCalledWith(
			'7',
			expect.not.objectContaining({ key: expect.anything() }),
		);
		expect(db.branches.deleteByEntityId).toHaveBeenCalledWith('br-1');
	});

	it('returns the result even when the cache or the event log fails', async () => {
		const db = {
			projects: {
				upsertByEntityId: jest.fn().mockRejectedValue(new Error('db down')),
			},
		};
		const ctx = makeCtx(db);
		(ctx as unknown as { logEvent: jest.Mock }).logEvent.mockRejectedValue(
			new Error('log down'),
		);
		const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
		mockRequest.mockResolvedValueOnce({ projects: [{ id: 'p-1' }] });
		await expect(handler('projects.listProjects')(ctx, {})).resolves.toEqual({
			projects: [{ id: 'p-1' }],
		});
		warn.mockRestore();
	});

	it('downloads a storage object as bytes, returned as a file output', async () => {
		const bytes = new Uint8Array([0, 255, 137, 80, 78, 71]);
		mockRequest.mockResolvedValueOnce({
			bytes,
			contentType: 'application/octet-stream',
		});
		const file = (await handler('storage.getProjectBranchBucketObject')(
			makeCtx(),
			{
				project_id: 'proj-1',
				branch_id: 'br-1',
				bucket_name: 'assets',
				object_key: 'img/logo.png',
			},
		)) as { contentBase64?: string; byteLength: number; filename?: string };
		expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({
			url: '/projects/proj-1/branches/br-1/buckets/assets/objects/img%2Flogo.png/download',
			responseType: 'binary',
		});
		expect(file.byteLength).toBe(6);
		expect(file.filename).toBe('logo.png');
		expect(Buffer.from(file.contentBase64 ?? '', 'base64')).toEqual(
			Buffer.from(bytes),
		);
	});

	it('takes a numeric API key id as a number or a string of digits', async () => {
		await handler('apiKeys.revokeApiKey')(makeCtx(), { key_id: '7' });
		await handler('apiKeys.revokeApiKey')(makeCtx(), { key_id: 8 });
		expect(mockRequest.mock.calls.map(([, options]) => options.url)).toEqual([
			'/api_keys/7',
			'/api_keys/8',
		]);
		await expect(
			handler('apiKeys.revokeApiKey')(makeCtx(), { key_id: 'seven' }),
		).rejects.toThrow('Invalid Neon request for apiKeys.revokeApiKey');
	});

	it('counts a presigned URL as a write, since it can grant an upload', () => {
		expect(
			neonEndpointMeta['storage.presignProjectBranchBucketObject'].riskLevel,
		).toBe('write');
		expect(neonEndpointMeta['sql.run'].riskLevel).toBe('destructive');
		expect(neonEndpointMeta['sql.transaction'].riskLevel).toBe('destructive');
		expect(neonEndpointMeta['sql.query'].riskLevel).toBe('read');
	});
});

describe('Neon sql', () => {
	// Built from parts so it can't be mistaken for a real connection string.
	const PASSWORD = ['s3cret', 'pw'].join('-');
	const URI = new URL(
		'/app?sslmode=require',
		'postgresql://ep-cool-sun-a1b2c3-pooler.c-2.us-east-2.aws.neon.tech',
	);
	URI.username = 'app_owner';
	URI.password = PASSWORD;

	/** Neon API answers for the target lookup, then the given SQL answers. */
	function answer(...sql: unknown[]) {
		mockRequest.mockImplementation(async (config, options) => {
			if (config.BASE === 'https://console.neon.tech/api/v2') {
				if (options.url.endsWith('/branches'))
					return {
						branches: [{ id: 'br-other' }, { id: 'br-main', default: true }],
					};
				if (options.url.endsWith('/databases'))
					return { databases: [{ name: 'app', owner_name: 'app_owner' }] };
				if (options.url.endsWith('/connection_uri'))
					return { uri: URI.toString() };
				throw new Error(`unexpected ${options.url}`);
			}
			const next = sql.shift();
			if (next instanceof Error) throw next;
			return next;
		});
	}

	function sqlCalls() {
		return mockRequest.mock.calls.filter(
			([config]) => config.BASE !== 'https://console.neon.tech/api/v2',
		);
	}

	it("finds the default branch, its database and owner, and sends SQL to Neon's HTTP endpoint", async () => {
		answer({
			results: [
				{
					command: 'SELECT',
					rowCount: 1,
					rows: [{ n: 1 }],
					fields: [{ name: 'n', dataTypeID: 23, tableID: 0 }],
				},
			],
		});
		const ctx = makeCtx();
		const result = await handler('sql.query')(ctx, {
			project_id: 'proj-a',
			sql: 'select $1::int as n',
			params: [1],
		});
		expect(result).toEqual({
			command: 'SELECT',
			rowCount: 1,
			rows: [{ n: 1 }],
			fields: [{ name: 'n', dataTypeID: 23 }],
			branch_id: 'br-main',
			database_name: 'app',
			role_name: 'app_owner',
		});
		const uriCall = mockRequest.mock.calls.find(([, options]) =>
			options.url.endsWith('/connection_uri'),
		);
		expect(uriCall?.[1].query).toEqual({
			branch_id: 'br-main',
			database_name: 'app',
			role_name: 'app_owner',
			pooled: false,
		});
		const [config, options] = sqlCalls()[0] ?? [];
		expect(config.BASE).toBe('https://api.c-2.us-east-2.aws.neon.tech');
		expect(config.TOKEN).toBeUndefined();
		expect(config.HEADERS).toMatchObject({
			'Neon-Connection-String': URI.toString(),
			'Neon-Batch-Read-Only': 'true',
		});
		expect(options).toMatchObject({
			method: 'POST',
			url: '/sql',
			body: { queries: [{ query: 'select $1::int as n', params: [1] }] },
		});
		// the password never reaches the event log or the result
		const logged = JSON.stringify(
			(ctx as unknown as { logEvent: jest.Mock }).logEvent.mock.calls,
		);
		expect(logged).not.toContain(PASSWORD);
		expect(JSON.stringify(result)).not.toContain(PASSWORD);
	});

	it('runs a writable statement without the read-only header and caps rows', async () => {
		answer({
			command: 'INSERT',
			rowCount: 3,
			rows: [{ id: 1 }, { id: 2 }, { id: 3 }],
			fields: [{ name: 'id' }],
		});
		const result = await handler('sql.run')(makeCtx(), {
			project_id: 'proj-b',
			branch_id: 'br-x',
			database_name: 'app',
			role_name: 'writer',
			sql: 'insert into t default values returning id',
			max_rows: 2,
		});
		expect(result).toMatchObject({
			rowCount: 3,
			rows: [{ id: 1 }, { id: 2 }],
			truncated: true,
			role_name: 'writer',
		});
		const [config, options] = sqlCalls()[0] ?? [];
		expect(config.HEADERS['Neon-Batch-Read-Only']).toBeUndefined();
		expect(options.body).toEqual({
			query: 'insert into t default values returning id',
			params: [],
		});
		// branch, database and role were given: only the connection string is looked up
		expect(
			mockRequest.mock.calls.filter(
				([config]) => config.BASE === 'https://console.neon.tech/api/v2',
			),
		).toHaveLength(1);
	});

	it('runs a transaction with its isolation level', async () => {
		answer({
			results: [{ command: 'CREATE' }, { command: 'INSERT', rowCount: 1 }],
		});
		const result = (await handler('sql.transaction')(makeCtx(), {
			project_id: 'proj-c',
			statements: [
				'create table t (id int)',
				{ sql: 'insert into t values ($1)', params: [1] },
			],
			isolation_level: 'Serializable',
		})) as { results: unknown[] };
		expect(result.results).toHaveLength(2);
		const [config, options] = sqlCalls()[0] ?? [];
		expect(config.HEADERS['Neon-Batch-Isolation-Level']).toBe('Serializable');
		expect(options.body.queries).toEqual([
			{ query: 'create table t (id int)', params: [] },
			{ query: 'insert into t values ($1)', params: [1] },
		]);
	});

	it('looks the connection up again once when the password was reset', async () => {
		const { ApiError } = jest.requireActual('corsair/http');
		const stale = new ApiError(
			{ method: 'POST', url: '/sql' },
			{
				url: 'https://api.c-2.us-east-2.aws.neon.tech/sql',
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: { code: '28P01', message: 'password authentication failed' },
			},
			'Bad Request',
		);
		answer(stale, { results: [{ command: 'SELECT', rows: [] }] });
		await handler('sql.query')(makeCtx(), {
			project_id: 'proj-d',
			sql: 'select 1',
		});
		expect(sqlCalls()).toHaveLength(2);
		expect(
			mockRequest.mock.calls.filter(([, options]) =>
				options.url.endsWith('/connection_uri'),
			),
		).toHaveLength(2);
	});

	it("returns Postgres's error message", async () => {
		const { ApiError } = jest.requireActual('corsair/http');
		answer(
			new ApiError(
				{ method: 'POST', url: '/sql' },
				{
					url: 'https://api.c-2.us-east-2.aws.neon.tech/sql',
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: { code: '42P01', message: 'relation "nope" does not exist' },
				},
				'Bad Request: relation "nope" does not exist',
			),
		);
		await expect(
			handler('sql.query')(makeCtx(), {
				project_id: 'proj-e',
				sql: 'select * from nope',
			}),
		).rejects.toThrow('relation "nope" does not exist');
	});

	it('describes a table from three catalog queries', async () => {
		answer({
			results: [
				{
					rows: [
						{ name: 'id', type: 'integer', nullable: false, default: null },
					],
				},
				{
					rows: [
						{
							name: 't_pkey',
							type: 'primary key',
							definition: 'PRIMARY KEY (id)',
						},
					],
				},
				{
					rows: [
						{
							name: 't_pkey',
							definition:
								'CREATE UNIQUE INDEX t_pkey ON public.t USING btree (id)',
						},
					],
				},
			],
		});
		const result = await handler('sql.describeTable')(makeCtx(), {
			project_id: 'proj-f',
			table: 't',
		});
		expect(result).toMatchObject({
			schema: 'public',
			table: 't',
			columns: [
				{ name: 'id', type: 'integer', nullable: false, default: null },
			],
			constraints: [{ type: 'primary key' }],
			indexes: [{ name: 't_pkey' }],
		});
		const [, options] = sqlCalls()[0] ?? [];
		expect(
			options.body.queries.every(
				(q: { params: unknown[] }) => q.params[1] === 't',
			),
		).toBe(true);
	});

	it('asks for database_name when a branch has several databases', async () => {
		mockRequest.mockImplementation(async (_config, options) => {
			if (options.url.endsWith('/databases'))
				return {
					databases: [
						{ name: 'a', owner_name: 'x' },
						{ name: 'b', owner_name: 'y' },
					],
				};
			return {};
		});
		await expect(
			handler('sql.query')(makeCtx(), {
				project_id: 'proj-g',
				branch_id: 'br-1',
				sql: 'select 1',
			}),
		).rejects.toThrow('several databases (a, b): pass database_name');
	});

	it('follows the branch list across pages to find the default branch', async () => {
		mockRequest.mockImplementation(async (config, options) => {
			if (config.BASE !== 'https://console.neon.tech/api/v2')
				return { results: [{ command: 'SELECT', rows: [] }] };
			if (options.url.endsWith('/branches'))
				return options.query?.cursor === 'page-2'
					? { branches: [{ id: 'br-main', default: true }], pagination: {} }
					: {
							branches: [{ id: 'br-newer' }],
							pagination: { next: 'page-2' },
						};
			if (options.url.endsWith('/databases'))
				return { databases: [{ name: 'app', owner_name: 'app_owner' }] };
			return { uri: URI.toString() };
		});
		const result = await handler('sql.query')(makeCtx(), {
			project_id: 'proj-paged',
			sql: 'select 1',
		});
		expect(result).toMatchObject({ branch_id: 'br-main' });
		const branchCalls = mockRequest.mock.calls.filter(([, options]) =>
			options.url.endsWith('/branches'),
		);
		expect(branchCalls.map(([, options]) => options.query)).toEqual([
			{ limit: 100 },
			{ limit: 100, cursor: 'page-2' },
		]);
	});

	it('keeps targets apart in the connection cache even when names contain |', async () => {
		answer(
			{ results: [{ command: 'SELECT', rows: [] }] },
			{ results: [{ command: 'SELECT', rows: [] }] },
		);
		const base = {
			project_id: 'proj-pipe',
			branch_id: 'br-1',
			sql: 'select 1',
		};
		await handler('sql.query')(makeCtx(), {
			...base,
			database_name: 'a|b',
			role_name: 'c',
		});
		await handler('sql.query')(makeCtx(), {
			...base,
			database_name: 'a',
			role_name: 'b|c',
		});
		expect(
			mockRequest.mock.calls.filter(([, options]) =>
				options.url.endsWith('/connection_uri'),
			),
		).toHaveLength(2);
	});

	it("keeps Neon's Retry-After and SQLSTATE on SQL errors", async () => {
		const { ApiError } = jest.requireActual('corsair/http');
		const limited = new ApiError(
			{ method: 'POST', url: '/sql' },
			{
				url: 'https://api.c-2.us-east-2.aws.neon.tech/sql',
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body: { code: 'rate_limited', message: 'slow down' },
			},
			'Too Many Requests',
		);
		Object.assign(limited, { retryAfter: 4000 });
		answer(limited);
		await expect(
			handler('sql.query')(makeCtx(), {
				project_id: 'proj-429',
				sql: 'select 1',
			}),
		).rejects.toMatchObject({
			name: 'NeonAPIError',
			status: 429,
			code: 'rate_limited',
			retryAfter: 4000,
		});
	});

	it('refuses an answer that is not what the SQL endpoint documents', async () => {
		answer({ results: 'nope' });
		await expect(
			handler('sql.query')(makeCtx(), {
				project_id: 'proj-bad',
				sql: 'select 1',
			}),
		).rejects.toThrow("Unexpected answer from Neon's SQL endpoint");
	});

	it('says a write may already be applied when its answer is unreadable', async () => {
		answer({ rows: 'nope' }, { results: [{ command: 'INSERT' }] });
		await expect(
			handler('sql.run')(makeCtx(), {
				project_id: 'proj-bad-write',
				sql: 'insert into t default values',
			}),
		).rejects.toThrow(
			/may already have been applied.*It ran on branch br-main, database app, as app_owner\./,
		);
		await expect(
			handler('sql.transaction')(makeCtx(), {
				project_id: 'proj-bad-write',
				statements: ['insert into t default values', 'select 1'],
			}),
		).rejects.toThrow('1 results for 2 statements. Neon accepted the request');
	});

	it('lists tables in one schema, or every non-system schema', async () => {
		answer(
			{
				results: [
					{
						rows: [
							{
								schema: 'public',
								name: 'users',
								type: 'table',
								estimated_rows: '42',
								total_bytes: '8192',
							},
							{
								schema: 'public',
								name: 'active_users',
								type: 'view',
								estimated_rows: null,
								total_bytes: null,
							},
						],
					},
				],
			},
			{ results: [{ rows: [] }] },
		);
		const result = await handler('sql.listTables')(makeCtx(), {
			project_id: 'proj-tables',
			schema: 'public',
		});
		expect(result).toMatchObject({
			tables: [
				{
					schema: 'public',
					name: 'users',
					type: 'table',
					estimated_rows: 42,
					total_bytes: 8192,
				},
				{
					name: 'active_users',
					type: 'view',
					estimated_rows: null,
					total_bytes: null,
				},
			],
		});
		await handler('sql.listTables')(makeCtx(), { project_id: 'proj-tables' });
		const [first, second] = sqlCalls();
		expect(first?.[0].HEADERS['Neon-Batch-Read-Only']).toBe('true');
		expect(first?.[1].body.queries[0].params).toEqual(['public']);
		expect(second?.[1].body.queries[0].params).toEqual([null]);
	});

	it('explains a statement, running it read-only only when analyze is set', async () => {
		const plan = [{ Plan: { 'Node Type': 'Seq Scan' } }];
		answer(
			{ results: [{ rows: [{ 'QUERY PLAN': plan }] }] },
			{ results: [{ rows: [{ 'QUERY PLAN': plan }] }] },
		);
		const plain = await handler('sql.explain')(makeCtx(), {
			project_id: 'proj-explain',
			sql: 'select * from t where id = $1',
			params: [1],
		});
		await handler('sql.explain')(makeCtx(), {
			project_id: 'proj-explain',
			sql: 'select * from t',
			analyze: true,
		});
		expect(plain).toMatchObject({ plan });
		const [first, second] = sqlCalls();
		expect(first?.[1].body.queries[0]).toEqual({
			query: 'EXPLAIN (FORMAT JSON) select * from t where id = $1',
			params: [1],
		});
		expect(second?.[1].body.queries[0].query).toBe(
			'EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON) select * from t',
		);
		expect(second?.[0].HEADERS['Neon-Batch-Read-Only']).toBe('true');
	});

	it('lists slow queries, or says how to install pg_stat_statements', async () => {
		answer(
			{ results: [{ rows: [{ '?column?': 1 }] }] },
			{
				results: [
					{
						rows: [
							{ query: 'select pg_sleep($1)', calls: '3', mean_ms: '1000.5' },
						],
					},
				],
			},
			{ results: [{ rows: [] }] },
		);
		const result = await handler('sql.listSlowQueries')(makeCtx(), {
			project_id: 'proj-slow',
			limit: 5,
			min_mean_ms: 100,
		});
		expect(result).toMatchObject({
			queries: [{ query: 'select pg_sleep($1)', calls: '3' }],
		});
		expect(sqlCalls()[1]?.[1].body.queries[0].params).toEqual([100, 5]);
		await expect(
			handler('sql.listSlowQueries')(makeCtx(), { project_id: 'proj-slow' }),
		).rejects.toThrow('CREATE EXTENSION pg_stat_statements');
	});

	it('keeps SQLSTATE but redacts personal data from Postgres messages', async () => {
		const { ApiError } = jest.requireActual('corsair/http');
		const body = {
			code: '22P02',
			message: 'invalid input syntax for type integer: "person@example.test"',
		};
		answer(
			new ApiError(
				{ method: 'POST', url: '/sql' },
				{
					url: 'https://api.c-2.us-east-2.aws.neon.tech/sql',
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body,
				},
				// what core builds: the reason, with the address redacted
				'Bad Request: invalid input syntax for type integer: "[redacted]"',
			),
		);
		const error = await handler('sql.query')(makeCtx(), {
			project_id: 'proj-pii',
			sql: "select 'person@example.test'::integer",
		}).catch((caught: unknown) => caught);
		expect(error).toMatchObject({ name: 'NeonAPIError', code: '22P02' });
		expect((error as Error).message).toContain('invalid input syntax');
		expect((error as Error).message).not.toContain('person@example.test');
	});

	it('refreshes the connection on a password failure that has no SQLSTATE', async () => {
		const { ApiError } = jest.requireActual('corsair/http');
		const stale = new ApiError(
			{ method: 'POST', url: '/sql' },
			{
				url: 'https://api.c-2.us-east-2.aws.neon.tech/sql',
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: {
					message: 'password authentication failed for user "app_owner"',
				},
			},
			'Bad Request: password authentication failed for user "app_owner"',
		);
		answer(stale, { results: [{ command: 'SELECT', rows: [] }] });
		await handler('sql.query')(makeCtx(), {
			project_id: 'proj-stale-nocode',
			sql: 'select 1',
		});
		expect(sqlCalls()).toHaveLength(2);
	});

	it('does not retry other SQL errors', async () => {
		const { ApiError } = jest.requireActual('corsair/http');
		answer(
			new ApiError(
				{ method: 'POST', url: '/sql' },
				{
					url: 'https://api.c-2.us-east-2.aws.neon.tech/sql',
					ok: false,
					status: 400,
					statusText: 'Bad Request',
					body: { code: '42601', message: 'syntax error at or near "selec"' },
				},
				'Bad Request: syntax error at or near "selec"',
			),
		);
		await expect(
			handler('sql.query')(makeCtx(), {
				project_id: 'proj-syntax',
				sql: 'selec 1',
			}),
		).rejects.toThrow('syntax error');
		expect(sqlCalls()).toHaveLength(1);
	});

	it('maps a connection host to its SQL-over-HTTP host', () => {
		expect(sqlEndpoint(URI.toString())).toBe(
			'https://api.c-2.us-east-2.aws.neon.tech',
		);
		expect(sqlEndpoint('postgresql://ep-x.us-east-1.aws.neon.tech/db')).toBe(
			'https://api.us-east-1.aws.neon.tech',
		);
	});
});
