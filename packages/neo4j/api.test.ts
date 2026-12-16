import type { Neo4jContext } from './index';
import { createNeo4jOperation } from './index';

// Live reads. The Aura API part needs an Aura API client (Aura console >
// Account settings > API keys); the Query API part needs a database server
// (an AuraDB Free instance works) and its user. Each part skips on its own.
const clientId = process.env.NEO4J_AURA_CLIENT_ID;
const clientSecret = process.env.NEO4J_AURA_CLIENT_SECRET;
const queryUrl = process.env.NEO4J_QUERY_URL;
const queryUsername = process.env.NEO4J_QUERY_USERNAME;
const queryPassword = process.env.NEO4J_QUERY_PASSWORD;

const aura = Boolean(clientId && clientSecret);
const query = Boolean(queryUrl && queryUsername && queryPassword);
if (!aura) {
	process.stderr.write(
		'Skipping Neo4j Aura API live test. Set NEO4J_AURA_CLIENT_ID and NEO4J_AURA_CLIENT_SECRET.\n',
	);
}
if (!query) {
	process.stderr.write(
		'Skipping Neo4j Query API live test. Set NEO4J_QUERY_URL, NEO4J_QUERY_USERNAME and NEO4J_QUERY_PASSWORD.\n',
	);
}

const ctx = (key: string) =>
	({
		key,
		options: {},
		$getAccountId: async () => 'test-account',
	}) as unknown as Neo4jContext;

(aura ? describe : describe.skip)('Neo4j Aura API live', () => {
	const key = JSON.stringify({ api: 'aura', clientId, clientSecret });

	it('lists the projects and instances the client can see', async () => {
		const tenants = await createNeo4jOperation('tenants.list')(ctx(key), {});
		expect(Array.isArray(tenants.data)).toBe(true);
		const instances = await createNeo4jOperation('instances.list')(
			ctx(key),
			{},
		);
		expect(Array.isArray(instances.data)).toBe(true);
	});
});

(query ? describe : describe.skip)('Neo4j Query API live', () => {
	const key = JSON.stringify({
		api: 'query',
		url: queryUrl,
		username: queryUsername,
		password: queryPassword,
	});

	it('reads the server info and runs a read', async () => {
		const info = await createNeo4jOperation('query.discover')(ctx(key), {});
		expect(info).toHaveProperty('neo4j_version');
		const result = await createNeo4jOperation('query.read')(ctx(key), {
			database: 'neo4j',
			statement: 'RETURN 1 AS one',
		});
		expect(result.data?.fields).toEqual(['one']);
	});
});
