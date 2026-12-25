import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { logfire } from './index';

const mock = () =>
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (url) =>
			Response.json(String(url).endsWith('/v2/query') ? { data: [] } : []),
		);
const query = {
	body: { sql: 'SELECT 1', min_timestamp: '2027-01-04T00:00:00Z' },
};

it.each([
	[undefined, 'us'],
	['us', 'us'],
	['eu', 'eu'],
] as const)('sends a key of region %s to %s only', async (region, wanted) => {
	const spy = mock();
	const app = createCorsair({
		plugins: [logfire({ authType: 'api_key', key: 'lf-key', region })],
	});
	await app.logfire.api.projects.list({});
	await app.logfire.api.query.run(query);
	expect(spy.mock.calls.map(([url]) => String(url))).toEqual([
		'https://api-' + wanted + '.pydantic.dev/api/v1/projects/',
		'https://logfire-' + wanted + '.pydantic.dev/v2/query',
	]);
	for (const [, init] of spy.mock.calls)
		expect(new Headers(init?.headers).get('Authorization')).toBe(
			'Bearer lf-key',
		);
});
it.each([
	['pylf_v1_eu_a', 'us', 'eu'],
	['pylf_v2_us_a', 'eu', 'us'],
] as const)('sends %s to its own region', async (key, region, wanted) => {
	const spy = mock();
	const app = createCorsair({
		plugins: [logfire({ authType: 'api_key', key, region })],
	});
	await app.logfire.api.projects.list({});
	expect(String(spy.mock.calls[0]![0])).toBe(
		'https://api-' + wanted + '.pydantic.dev/api/v1/projects/',
	);
});
it('refuses a key of a region it does not know', async () => {
	const spy = mock();
	const app = createCorsair({
		plugins: [logfire({ authType: 'api_key', key: 'pylf_v1_au_a' })],
	});
	await expect(app.logfire.api.projects.list({})).rejects.toThrow('us or eu');
	expect(spy).not.toHaveBeenCalled();
});
it('uses a read token for queries and for nothing else', async () => {
	const spy = mock();
	const app = createCorsair({
		plugins: [
			logfire({
				authType: 'api_key',
				key: 'pylf_v1_eu_key',
				readToken: 'pylf_v1_eu_read',
			}),
		],
	});
	await app.logfire.api.projects.list({});
	await app.logfire.api.query.run(query);
	expect(
		spy.mock.calls.map(([url, init]) => [
			String(url),
			new Headers(init?.headers).get('Authorization'),
		]),
	).toEqual([
		['https://api-eu.pydantic.dev/api/v1/projects/', 'Bearer pylf_v1_eu_key'],
		['https://logfire-eu.pydantic.dev/v2/query', 'Bearer pylf_v1_eu_read'],
	]);
});
it('puts a saved read token beside an OAuth sign-in', async () => {
	const plugin = logfire({ authType: 'oauth_2' });
	const ctx = {
		authType: 'oauth_2',
		tenantId: 'default',
		hub: {
			apiUrl: 'https://hub.test',
			projectApiKey: 'test',
			signingSecret: 'test',
		},
		keys: {
			get_access_token: async () => 'access',
			get_refresh_token: async () => null,
			get_expires_at: async () => String(Date.now() + 3_600_000),
			get_integration_credentials: async () => ({}),
			get_read_token: async () => 'reader',
		},
	};
	// The test supplies only what the key builder reads from the bound context.
	const key = await plugin.keyBuilder!(ctx as never, 'endpoint');
	const spy = mock();
	const send = { key } as never;
	await plugin.endpoints!.projects.list(send, {});
	await plugin.endpoints!.query.run(send, query);
	expect(
		spy.mock.calls.map(([, init]) =>
			new Headers(init?.headers).get('Authorization'),
		),
	).toEqual(['Bearer access', 'Bearer reader']);
});
it('keeps the read token when a query is sent again after a 401', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'logfire', 'default');
		const app = createCorsair({
			plugins: [logfire({ authType: 'oauth_2' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.logfire.issue_new_dek();
		await app.keys.logfire.set_client_id('client');
		await app.keys.logfire.set_client_secret('secret');
		const { keys, api } = app.logfire;
		await keys.issue_new_dek();
		await keys.set_access_token('project-a');
		await keys.set_refresh_token('original');
		await keys.set_expires_at(String(Date.now() + 3_600_000));
		await keys.set_read_token('project-b');
		let refusals = 0;
		const seen: string[] = [];
		jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
			if (String(url).endsWith('/oauth/token')) {
				seen.push('renewed');
				return Response.json({
					access_token: 'project-a-next',
					refresh_token: 'rotated',
					expires_in: 3600,
				});
			}
			seen.push(new Headers(init?.headers).get('Authorization') ?? '');
			if (refusals-- > 0) return Response.json({}, { status: 401 });
			return Response.json(
				String(url).endsWith('/v2/query') ? { data: [] } : [],
			);
		});
		refusals = 1;
		await api.query.run(query);
		expect(seen.splice(0)).toEqual([
			'Bearer project-b',
			'renewed',
			'Bearer project-b',
		]);
		// A read token that has ended is reported. The sign-in never takes its place.
		refusals = 2;
		await expect(api.query.run(query)).rejects.toThrow(
			'Queries need a read token',
		);
		expect(new Set(seen.splice(0))).toEqual(
			new Set(['Bearer project-b', 'renewed']),
		);
		// Everything else goes on with the renewed sign-in.
		refusals = 1;
		await api.projects.list({});
		expect(seen).toEqual([
			'Bearer project-a-next',
			'renewed',
			'Bearer project-a-next',
		]);
	} finally {
		db.cleanup();
	}
});
it('reads the region that is saved beside the key', async () => {
	const db = createTestDatabase();
	const spy = mock();
	try {
		await createIntegrationAndAccount(db.db, 'logfire', 'default');
		const app = createCorsair({
			plugins: [logfire({ authType: 'api_key' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.logfire.issue_new_dek();
		await app.logfire.keys.issue_new_dek();
		await app.logfire.keys.set_api_key('stored');
		await app.logfire.keys.set_region(' EU ');
		await app.logfire.api.projects.list({});
		expect(String(spy.mock.calls.at(-1)![0])).toBe(
			'https://api-eu.pydantic.dev/api/v1/projects/',
		);
		await app.logfire.keys.set_read_token('reader');
		await app.logfire.api.query.run(query);
		expect(String(spy.mock.calls.at(-1)![0])).toBe(
			'https://logfire-eu.pydantic.dev/v2/query',
		);
		expect(
			new Headers(spy.mock.calls.at(-1)![1]?.headers).get('Authorization'),
		).toBe('Bearer reader');
		// The key goes to one of the two addresses and nowhere else.
		await app.logfire.keys.set_region('eu.example.org/');
		await expect(app.logfire.api.projects.list({})).rejects.toThrow('us or eu');
		expect(spy).toHaveBeenCalledTimes(2);
	} finally {
		db.cleanup();
	}
});
it('accepts a query that reads', async () => {
	const spy = mock();
	const app = createCorsair({
		plugins: [logfire({ authType: 'api_key', key: 'lf-key' })],
	});
	const run = (sql: string) =>
		app.logfire.api.query.run({ body: { ...query.body, sql } });
	const good = [
		'select message from records;',
		'  WITH slow AS (SELECT * FROM records WHERE duration > 1) SELECT count(*) FROM slow',
		"SELECT message FROM records WHERE message = 'drop table x; delete from y'",
		'SELECT "update x set" FROM records -- insert into\n',
		"SELECT attributes->>'db.statement' FROM records WHERE otel_scope_name = 'it''s; fine'",
		'(SELECT 1) UNION (SELECT 2)',
		'EXPLAIN SELECT 1',
		'SELECT message FROM records WHERE is_exception AND (call IS NULL)',
		'SELECT message FROM records WHERE (merge IN (1, 2))',
		'EXPLAIN ANALYZE SELECT 1',
		'SELECT $1, cost$ FROM records',
		"SELECT 1 -- it's fine\nFROM records",
		'SELECT $$drop table x; delete from y$$ FROM records',
		"SELECT E'it\\'s; fine' FROM records",
		'SELECT max(updated) AS update_time, count(*) AS created FROM records',
		"SELECT coalesce(level, 0), replace(message, 'a', 'b') FROM records",
	];
	for (const sql of good) await run(sql);
	expect(spy).toHaveBeenCalledTimes(good.length);
	const bad = [
		'',
		'DELETE FROM records',
		'INSERT INTO records VALUES (1)',
		'SELECT 1; DROP TABLE records',
		"SELECT ''; DELETE FROM records --'",
		'WITH x AS (SELECT 1) INSERT INTO records SELECT * FROM x',
		'EXPLAIN ANALYZE DELETE FROM records',
		'/* select */ UPDATE records SET message = 1',
		'WITH x AS (DELETE FROM records RETURNING *) SELECT * FROM x',
		"COPY (SELECT 1) TO 'https://example.org'",
		'CREATE OR REPLACE VIEW v AS SELECT 1',
		'SET x = 1',
		"WITH x AS (SELECT 1) UPDATE records AS r SET message = 'x'",
		'SELECT * INTO audit_copy FROM records',
		'WITH x AS (SELECT 1) MERGE INTO records USING x ON true',
		'EXPLAIN (ANALYZE) TRUNCATE records',
		"SELECT $$'$$; DELETE FROM records; SELECT $$'$$",
		"SELECT E'\\'' ; DROP TABLE records --'",
		"SELECT 1 /* /* */ ' */ ; DELETE FROM records --'",
		"SELECT 1 -- it's\n; DROP TABLE records --'",
		"SELECT 1 /* it's */; DELETE FROM records --'",
		'SELECT 1 AS a$x$; DELETE FROM records; SELECT 1 AS b$x$',
		'SELECT $a$ $b$; DELETE FROM records',
		"SELECT 'open",
		'SELECT 1 /* open',
		'SELECT 1 ' + 'a'.repeat(100_000),
		// Each of these took seconds when every opening was looked up to the end.
		'SELECT ' +
			Array.from({ length: 14_000 }, (_, i) => '$t' + i + '$').join(' '),
		'SELECT 1 ' + 'update '.repeat(14_000) + 'set',
		"SELECT 'a\\'; DELETE FROM records --'",
	];
	const start = performance.now();
	for (const sql of bad)
		await expect(run(sql)).rejects.toThrow('input at body.sql');
	expect(performance.now() - start).toBeLessThan(2_000);
	expect(spy).toHaveBeenCalledTimes(good.length);
});
