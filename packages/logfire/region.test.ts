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
		// The key goes to one of the two addresses and nowhere else.
		await app.logfire.keys.set_region('eu.example.org/');
		await expect(app.logfire.api.projects.list({})).rejects.toThrow('us or eu');
		expect(spy).toHaveBeenCalledTimes(1);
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
		'EXPLAIN ANALYZE SELECT 1',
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
		"SELECT 'a\\'; DELETE FROM records --'",
	];
	for (const sql of bad)
		await expect(run(sql)).rejects.toThrow('input at body.sql');
	expect(spy).toHaveBeenCalledTimes(good.length);
});
