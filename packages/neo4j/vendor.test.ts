import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { clearNeo4jTokens } from './auth';
import type { Neo4jContext } from './index';
import { createNeo4jOperation } from './index';
import { neo4jQueryTimeoutMs, statusForNeo4jCode } from './query-api';

// Hand-written wire cases with literal URLs, bodies and answers from Neo4j's
// docs: the Aura API specs (https://neo4j.com/docs/aura/api/specification/),
// the Aura API authentication page, and the Query API pages
// (https://neo4j.com/docs/query-api/current/). Ids and bodies are the docs'
// own samples where they give one.

const CLIENT_ID = 'aura-client-4c1e';
const CLIENT_SECRET = 'aura-secret-9f27d1';
const AURA = JSON.stringify({
	api: 'aura',
	clientId: CLIENT_ID,
	clientSecret: CLIENT_SECRET,
});
/** A bare key is an Aura API access token (no token request). */
const TOKEN = 'aura-token-direct-61b0';
const DB_URL = 'https://3f1c9a2b.databases.neo4j.io';
const DB_PASSWORD = 'graph-pass-5e8a';
const QUERY = JSON.stringify({
	api: 'query',
	url: DB_URL,
	username: 'neo4j',
	password: DB_PASSWORD,
});
const ORG = 'c4ea09e5-44b2-418e-9aae-0c98c37d1f38';
const PROJECT = '9aa289f6-1ccf-57c8-bc90-a0c3cecc82ac';
const AFFINITY = 'MTAuOC41Ljc6MTc0NzQ=';

const ctx = (key: string) =>
	({
		key,
		options: {},
		$getAccountId: async () => 'test-account',
	}) as unknown as Neo4jContext;

function answer(
	status: number,
	body?: unknown,
	headers: Record<string, string> = {},
) {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers:
			body === undefined
				? headers
				: { 'content-type': 'application/json', ...headers },
	});
}

const headersOf = (call: unknown[] | undefined) =>
	new Headers((call?.[1] as RequestInit | undefined)?.headers);
const urlOf = (call: unknown[] | undefined) => String(call?.[0]);
const methodOf = (call: unknown[] | undefined) =>
	(call?.[1] as RequestInit | undefined)?.method ?? 'GET';
const bodyOf = (call: unknown[] | undefined) =>
	JSON.parse(String((call?.[1] as RequestInit | undefined)?.body));
const basic = (user: string, password: string) =>
	`Basic ${Buffer.from(`${user}:${password}`).toString('base64')}`;

afterEach(() => {
	jest.restoreAllMocks();
	clearNeo4jTokens();
});

// The token answer from the Aura API authentication page.
const tokenAnswer = (token: string) =>
	answer(200, { access_token: token, expires_in: 3600, token_type: 'bearer' });

// The v1 spec's instances list example.
const instances = {
	data: [
		{
			cloud_provider: 'gcp',
			created_at: '2023-01-20T13:44:42Z',
			id: '2f49c2b3',
			name: 'Production',
			tenant_id: 'YOUR_PROJECT_ID',
		},
	],
};

describe('Aura API login (client credentials)', () => {
	it('mints a token with Basic client auth once and reuses it', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(tokenAnswer('aura-token-1'))
			.mockResolvedValueOnce(answer(200, instances))
			.mockResolvedValueOnce(answer(200, instances));
		const list = createNeo4jOperation('instances.list');
		const first = await list(ctx(AURA), {});
		await list(ctx(AURA), {});
		expect(first.data?.[0]?.id).toBe('2f49c2b3');
		expect(fetch).toHaveBeenCalledTimes(3);
		const token = fetch.mock.calls[0];
		expect(urlOf(token)).toBe('https://api.neo4j.io/oauth/token');
		expect(methodOf(token)).toBe('POST');
		expect(headersOf(token).get('authorization')).toBe(
			basic(CLIENT_ID, CLIENT_SECRET),
		);
		expect(headersOf(token).get('content-type')).toBe(
			'application/x-www-form-urlencoded',
		);
		expect(String((token?.[1] as RequestInit).body)).toBe(
			'grant_type=client_credentials',
		);
		for (const call of fetch.mock.calls.slice(1)) {
			expect(urlOf(call)).toBe('https://api.neo4j.io/v1/instances');
			expect(headersOf(call).get('authorization')).toBe('Bearer aura-token-1');
		}
	});

	it('mints a new token when Aura refuses the cached one (an expired token gets 403)', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(tokenAnswer('aura-token-1'))
			.mockResolvedValueOnce(answer(200, instances))
			.mockResolvedValueOnce(answer(403))
			.mockResolvedValueOnce(tokenAnswer('aura-token-2'))
			.mockResolvedValueOnce(answer(200, instances));
		const list = createNeo4jOperation('instances.list');
		await list(ctx(AURA), {});
		await list(ctx(AURA), {});
		expect(fetch).toHaveBeenCalledTimes(5);
		expect(urlOf(fetch.mock.calls[3])).toBe('https://api.neo4j.io/oauth/token');
		expect(headersOf(fetch.mock.calls[4]).get('authorization')).toBe(
			'Bearer aura-token-2',
		);
	});

	it('does not retry a 403 on a token minted for the same call', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(tokenAnswer('aura-token-1'))
			.mockResolvedValueOnce(answer(403));
		const error = await createNeo4jOperation('instances.list')(
			ctx(AURA),
			{},
		).catch((e: unknown) => e);
		expect((error as ApiError).status).toBe(403);
		expect(fetch).toHaveBeenCalledTimes(2);
	});

	it('reports refused client credentials as a missing connection, without the secret', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(answer(401, { error: 'invalid_client' }));
		const error = await createNeo4jOperation('instances.list')(
			ctx(AURA),
			{},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(AuthMissingError);
		expect((error as Error).message).toBe(
			'Neo4j refused the Aura API client ID and secret (HTTP 401: invalid_client).',
		);
		expect((error as Error).message).not.toContain(CLIENT_SECRET);
	});

	it("keeps the token endpoint's own reason, without the client ID or secret (Y75)", async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(401, {
				error: 'invalid_client',
				error_description: `client ${CLIENT_ID} is disabled`,
			}),
		);
		const error = await createNeo4jOperation('instances.list')(
			ctx(AURA),
			{},
		).catch((e: unknown) => e);
		expect((error as Error).message).toBe(
			'Neo4j refused the Aura API client ID and secret (HTTP 401: invalid_client: client [REDACTED] is disabled).',
		);
	});

	it("uses Neo4j's documented reason when the answer names none", async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response('', { status: 403 }));
		const error = await createNeo4jOperation('instances.list')(
			ctx(AURA),
			{},
		).catch((e: unknown) => e);
		expect((error as Error).message).toBe(
			'Neo4j refused the Aura API client ID and secret (HTTP 403: the request body is invalid).',
		);
	});

	it('never sends a Query API login to api.neo4j.io', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(
			createNeo4jOperation('instances.list')(ctx(QUERY), {}),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(fetch).not.toHaveBeenCalled();
	});
});

describe('Aura API errors (the specs: errors[] of message, reason, field)', () => {
	it('keeps the reason: instances.create without billing details (the v1 example)', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(400, {
				errors: [
					{
						message:
							'You must provide billing details in the Aura Console before creating an instance',
						reason: 'missing-billing-details',
					},
				],
			}),
		);
		const input = {
			version: '5',
			region: 'europe-west1',
			memory: '8GB',
			name: 'Production',
			type: 'professional-db' as const,
			tenant_id: PROJECT,
			cloud_provider: 'gcp' as const,
		};
		const error = await createNeo4jOperation('instances.create')(
			ctx(TOKEN),
			input,
		).catch((e: unknown) => e);
		expect(urlOf(fetch.mock.calls[0])).toBe(
			'https://api.neo4j.io/v1/instances',
		);
		expect(bodyOf(fetch.mock.calls[0])).toEqual(input);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).toBe(
			'Neo4j 400: You must provide billing details in the Aura Console before creating an instance (missing-billing-details)',
		);
	});

	it('names the field: user activities with a page_limit out of range (the v2beta2 example)', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(400, {
				errors: [
					{
						field: 'page_limit',
						message: 'page_limit must be between 1 and 1000',
						reason: 'invalid_page_limit',
					},
				],
			}),
		);
		const error = await createNeo4jOperation('projects.listUserActivities')(
			ctx(TOKEN),
			{ organization_id: ORG, project_id: PROJECT, page_limit: 5000 },
		).catch((e: unknown) => e);
		expect(urlOf(fetch.mock.calls[0])).toBe(
			`https://api.neo4j.io/v2beta2/organizations/${ORG}/projects/${PROJECT}/user-activities?page_limit=5000`,
		);
		expect((error as ApiError).message).toBe(
			'Neo4j 400: page_limit: page_limit must be between 1 and 1000 (invalid_page_limit)',
		);
	});

	it('keeps the region and type the call sent in the reason (Y49, Y81)', async () => {
		// The specs document the error shape (message, reason, field), not this text.
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(400, {
				errors: [
					{
						message:
							'Instance type professional-db is not offered in europe-west9 for this project',
						reason: 'invalid-instance-configuration',
						field: 'type',
					},
				],
			}),
		);
		const error = await createNeo4jOperation('instances.create')(ctx(TOKEN), {
			version: '5',
			region: 'europe-west9',
			memory: '8GB',
			name: 'Production',
			type: 'professional-db',
			tenant_id: PROJECT,
			cloud_provider: 'gcp',
		}).catch((e: unknown) => e);
		// The region is a setting from Neo4j's own list, so it stays (Y81).
		expect((error as ApiError).message).toBe(
			'Neo4j 400: type: Instance type professional-db is not offered in europe-west9 for this project (invalid-instance-configuration)',
		);
	});

	it("reads the middleware's {error} shape", async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(answer(500, { error: 'Internal Server Error' }));
		const error = await createNeo4jOperation('instances.list')(
			ctx(TOKEN),
			{},
		).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(
			'Neo4j 500: Internal Server Error',
		);
	});

	it('reads a billing error item {error, message} (the BillingErrorItem schema)', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(400, {
				errors: [
					{ error: 'invalid_time_range', message: 'end must be after start' },
				],
			}),
		);
		const error = await createNeo4jOperation('organizations.billing.getUsage')(
			ctx(TOKEN),
			{
				organization_id: ORG,
				start: '2026-11-02T00:00:00Z',
				end: '2026-11-01T00:00:00Z',
			},
		).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(
			'Neo4j 400: end must be after start (invalid_time_range)',
		);
	});

	it('sends a billing call once, even on a 429 (10 a day per organization)', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				answer(429, { error: 'Too Many Requests' }, { 'retry-after': '1' }),
			);
		const error = await createNeo4jOperation('organizations.billing.getUsage')(
			ctx(TOKEN),
			{
				organization_id: ORG,
				start: '2026-11-01T00:00:00Z',
				end: '2026-11-02T00:00:00Z',
			},
		).catch((e: unknown) => e);
		expect((error as ApiError).status).toBe(429);
		expect(fetch).toHaveBeenCalledTimes(1);
	});
});

describe('Aura API requests', () => {
	it('sends {} to the v1 snapshot routes', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(202, {
				data: { snapshot_id: 'da13f8ae-21b3-4e8b-a1d1-d5bb4fd64bb5' },
			}),
		);
		const result = await createNeo4jOperation('instances.snapshots.create')(
			ctx(TOKEN),
			{ instanceId: '2f49c2b3' },
		);
		expect(result.data?.snapshot_id).toBe(
			'da13f8ae-21b3-4e8b-a1d1-d5bb4fd64bb5',
		);
		expect(urlOf(fetch.mock.calls[0])).toBe(
			'https://api.neo4j.io/v1/instances/2f49c2b3/snapshots',
		);
		expect(methodOf(fetch.mock.calls[0])).toBe('POST');
		expect(bodyOf(fetch.mock.calls[0])).toEqual({});
		expect(headersOf(fetch.mock.calls[0]).get('content-type')).toBe(
			'application/json',
		);
	});

	it('refuses an unknown key on a JSON body write before sending (Y36)', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		const error = await createNeo4jOperation('projects.instances.update')(
			ctx(TOKEN),
			{
				organization_id: ORG,
				project_id: PROJECT,
				instance_id: '2f49c2b3',
				memory: '16GB',
				cpu: 4,
			} as never,
		).catch((e: unknown) => e);
		expect((error as Error).message).toContain('1 unknown field');
		expect((error as Error).message).toContain('memory');
		expect(fetch).not.toHaveBeenCalled();
	});

	it("keeps zod's reason for an invalid input, never the value (Y47)", async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		const error = await createNeo4jOperation('instances.create')(ctx(TOKEN), {
			version: '5',
			region: 'europe-west1',
			memory: '8GB',
			name: 'Production',
			type: 'graph-db-xl',
			tenant_id: PROJECT,
			cloud_provider: 'gcp',
		} as never).catch((e: unknown) => e);
		const message = (error as Error).message;
		expect(message).toMatch(
			/^Invalid input for neo4j instances\.create: type: /,
		);
		expect(message).toContain('expected one of');
		expect(message).not.toContain('graph-db-xl');
		expect(fetch).not.toHaveBeenCalled();
	});
});

// The Query API docs' sample answer (query.adoc, transactions.adoc).
const people = {
	data: {
		fields: ['alice'],
		values: [
			[
				{
					elementId: '4:ff04df25-ff2b-4b55-98f8-6888297b025e:0',
					labels: ['Person'],
					properties: { age: 42, name: 'Alice' },
				},
			],
		],
	},
	bookmarks: ['FB:kcwQ/wTfJf8rS1WY+GiIKXsCXgmQ'],
	queryType: 'rw',
	resultAvailableAfter: 10,
	resultConsumedAfter: 25,
};

describe('Query API (the account database server, Basic auth)', () => {
	it('query.read sends Basic auth, read access mode and the statement with its parameters', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(answer(202, people));
		const statement =
			'MATCH (p:Person {name: $name})-[:KNOWS]->(friend) RETURN friend.name AS friend LIMIT 25';
		const result = await createNeo4jOperation('query.read')(ctx(QUERY), {
			database: 'neo4j',
			statement,
			parameters: { name: 'Alice' },
		});
		expect(result.data?.fields).toEqual(['alice']);
		const call = fetch.mock.calls[0];
		expect(urlOf(call)).toBe(`${DB_URL}/db/neo4j/query/v2`);
		expect(methodOf(call)).toBe('POST');
		expect(headersOf(call).get('authorization')).toBe(
			basic('neo4j', DB_PASSWORD),
		);
		expect(headersOf(call).get('content-type')).toBe('application/json');
		expect(bodyOf(call)).toEqual({
			statement,
			parameters: { name: 'Alice' },
			accessMode: 'Read',
		});
	});

	it.each([
		"LOAD CSV WITH HEADERS FROM 'https://data.example/people.csv' AS row RETURN row",
		"CALL apoc.load.json('https://data.example/people.json')",
		"CALL `apoc`.`load`.json('https://data.example/people.json')",
		"CALL apoc/* split */.load.json('https://data.example/people.json')",
		'RETURN apoc . convert.toJson({a: 1})',
		'CALL dbms.components',
		"CALL gds.graph.project('people', 'Person', 'KNOWS')",
		"RETURN genai.vector.encode('text', 'OpenAI', {token: $key})",
		"RETURN '//' AS x, apoc.util.sha1(['a'])",
		// Review 5: plugins outside APOC fetch URLs in read mode too.
		'CALL n10s.rdf.stream.fetch("http://169.254.169.254/latest/meta-data/", "Turtle")',
		"RETURN semantics.importRDF('http://169.254.169.254/', 'Turtle')",
		'CALL custom.export.toFile($path)',
	])('query.read refuses %s', async (statement) => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(
			createNeo4jOperation('query.read')(ctx(QUERY), {
				database: 'neo4j',
				statement,
			}),
		).rejects.toThrow('query.read runs plain reads only');
		expect(fetch).not.toHaveBeenCalled();
	});

	it.each([
		'CALL db.labels() YIELD label RETURN label',
		"RETURN date.truncate('month', date()) AS month",
		'RETURN vector.similarity.cosine($a, $b) AS score',
		'MATCH (p:Person) RETURN p.name AS name, count(*) AS n',
	])('query.read runs the built-in call %s', async (statement) => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(answer(202, people));
		await expect(
			createNeo4jOperation('query.read')(ctx(QUERY), {
				database: 'neo4j',
				statement,
			}),
		).resolves.toHaveProperty('data');
	});

	it('query.read runs a statement whose variables share those names', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(answer(202, people));
		await expect(
			createNeo4jOperation('query.read')(ctx(QUERY), {
				database: 'neo4j',
				statement: 'MATCH (ai:Agent) RETURN ai.name AS name, ai.load AS load',
			}),
		).resolves.toHaveProperty('data');
	});

	it('query.run: a failed statement comes back as a 202 with errors and raises its Neo4j code', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(202, {
				errors: [
					{
						code: 'Neo.ClientError.Statement.SyntaxError',
						message: "Invalid input 'RETURN'",
					},
				],
			}),
		);
		const error = await createNeo4jOperation('query.run')(ctx(QUERY), {
			database: 'neo4j',
			statement: 'MATCH (n) RETURN RETURN n',
			accessMode: 'Write',
		}).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(400);
		expect((error as ApiError).message).toBe(
			"Neo4j 400: Invalid input 'RETURN' (Neo.ClientError.Statement.SyntaxError)",
		);
	});

	it('a wrong password: the documented 401 body, without the password', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(401, {
				errors: [
					{
						code: 'Neo.ClientError.Security.Unauthorized',
						message: 'Invalid username or password.',
					},
				],
			}),
		);
		const error = await createNeo4jOperation('query.run')(ctx(QUERY), {
			database: 'neo4j',
			statement: 'RETURN 1',
		}).catch((e: unknown) => e);
		expect((error as ApiError).status).toBe(401);
		expect((error as ApiError).message).toBe(
			'Neo4j 401: Invalid username or password. (Neo.ClientError.Security.Unauthorized)',
		);
		expect(JSON.stringify(error)).not.toContain(DB_PASSWORD);
		expect((error as ApiError).request.headers).toBeUndefined();
	});

	it('transactions: begin returns the cluster affinity, run, commit and rollback send it back', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				answer(
					202,
					{
						...people,
						transaction: { id: 'lyU', expires: '2024-10-22T15:48:29Z' },
					},
					{ 'neo4j-cluster-affinity': AFFINITY },
				),
			)
			.mockResolvedValueOnce(
				answer(202, {
					...people,
					transaction: { id: 'lyU', expires: '2024-10-22T15:48:29Z' },
				}),
			)
			.mockResolvedValueOnce(
				answer(202, { bookmarks: ['FB:kcwQrwI41VhBRoiBLch+ikTikQKQ'] }),
			)
			.mockResolvedValueOnce(answer(202));
		const begun = await createNeo4jOperation('transactions.begin')(ctx(QUERY), {
			database: 'neo4j',
			statement: 'MERGE (n:Person {name: $name, age: $age}) RETURN n AS alice',
			parameters: { name: 'Alice', age: 42 },
		});
		expect(begun.transaction?.id).toBe('lyU');
		expect(begun.clusterAffinity).toBe(AFFINITY);
		expect(urlOf(fetch.mock.calls[0])).toBe(`${DB_URL}/db/neo4j/query/v2/tx`);

		const tx = {
			database: 'neo4j',
			transactionId: 'lyU',
			clusterAffinity: AFFINITY,
		};
		await createNeo4jOperation('transactions.run')(ctx(QUERY), {
			...tx,
			statement: 'MATCH (n) RETURN n',
		});
		const committed = await createNeo4jOperation('transactions.commit')(
			ctx(QUERY),
			tx,
		);
		expect(committed.bookmarks).toEqual(['FB:kcwQrwI41VhBRoiBLch+ikTikQKQ']);
		await expect(
			createNeo4jOperation('transactions.rollback')(ctx(QUERY), tx),
		).resolves.toEqual({ success: true });

		const [, run, commit, rollback] = fetch.mock.calls;
		expect(urlOf(run)).toBe(`${DB_URL}/db/neo4j/query/v2/tx/lyU`);
		expect(urlOf(commit)).toBe(`${DB_URL}/db/neo4j/query/v2/tx/lyU/commit`);
		expect(urlOf(rollback)).toBe(`${DB_URL}/db/neo4j/query/v2/tx/lyU`);
		expect(methodOf(rollback)).toBe('DELETE');
		for (const call of [run, commit, rollback]) {
			expect(headersOf(call).get('neo4j-cluster-affinity')).toBe(AFFINITY);
			expect(headersOf(call).get('authorization')).toBe(
				basic('neo4j', DB_PASSWORD),
			);
		}
		expect(bodyOf(run)).toEqual({ statement: 'MATCH (n) RETURN n' });
	});

	it('an expired transaction: the documented error, with its code', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(202, {
				errors: [
					{
						code: 'Neo.ClientError.Request.Invalid',
						message:
							'Transaction with Id: "lyU" was not found. It may have timed out and therefore rolled back or the routing header \'neo4j-cluster-affinity\' was not provided.',
					},
				],
			}),
		);
		const error = await createNeo4jOperation('transactions.run')(ctx(QUERY), {
			database: 'neo4j',
			transactionId: 'lyU',
			statement: 'RETURN 1',
		}).catch((e: unknown) => e);
		const message = (error as ApiError).message;
		expect((error as ApiError).status).toBe(400);
		expect(message).toContain('was not found. It may have timed out');
		expect(message).toContain('(Neo.ClientError.Request.Invalid)');
	});

	it('discovery at the server root takes no login (the discovery API example)', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			answer(200, {
				bolt_direct: 'bolt://localhost:7687',
				bolt_routing: 'neo4j://localhost:7687',
				neo4j_edition: 'enterprise',
				neo4j_version: '2026.03',
				query: 'http://localhost:7474/db/{databaseName}/query/v2',
			}),
		);
		const result = await createNeo4jOperation('query.discover')(ctx(QUERY), {});
		expect(result.neo4j_version).toBe('2026.03');
		expect(urlOf(fetch.mock.calls[0])).toBe(`${DB_URL}/`);
		expect(headersOf(fetch.mock.calls[0]).get('authorization')).toBeNull();
	});

	it('needs the database login, never the Aura API one', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(
			createNeo4jOperation('query.read')(ctx(AURA), {
				database: 'neo4j',
				statement: 'RETURN 1',
			}),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(fetch).not.toHaveBeenCalled();
	});

	it("waits two minutes, or the statement's maxExecutionTime plus 15 seconds, up to 15 minutes", () => {
		expect(neo4jQueryTimeoutMs({ statement: 'RETURN 1' })).toBe(120_000);
		expect(neo4jQueryTimeoutMs({ maxExecutionTime: 30 })).toBe(120_000);
		expect(neo4jQueryTimeoutMs({ maxExecutionTime: 300 })).toBe(315_000);
		expect(neo4jQueryTimeoutMs({ maxExecutionTime: 86_400 })).toBe(900_000);
	});

	it("maps a Neo4j error code's class to a status", () => {
		expect(statusForNeo4jCode('Neo.ClientError.Security.Unauthorized')).toBe(
			401,
		);
		expect(statusForNeo4jCode('Neo.ClientError.Security.Forbidden')).toBe(403);
		expect(statusForNeo4jCode('Neo.ClientError.Statement.SyntaxError')).toBe(
			400,
		);
		expect(
			statusForNeo4jCode('Neo.TransientError.Transaction.DeadlockDetected'),
		).toBe(503);
		expect(statusForNeo4jCode('Neo.DatabaseError.General.UnknownError')).toBe(
			500,
		);
	});
});
