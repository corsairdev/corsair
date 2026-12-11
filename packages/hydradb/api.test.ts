import { Context, Databases, Query, Webhooks } from './endpoints';
import { HydraDbEndpointOutputSchemas as Outputs } from './endpoints/types';
import type { HydraDbContext } from './index';

/**
 * Live smoke tests against the real HydraDB API, run with
 * `pnpm --filter @corsair-dev/hydradb test:live` and a real key
 * (HYDRADB_API_KEY). Skipped without it, so the offline suite never
 * touches the network. At most six read-only calls; every response is
 * re-parsed through the operation's output schema, so a shape drift
 * fails here too. No write, delete or ingest call runs live.
 */
const HYDRADB_API_KEY = process.env.HYDRADB_API_KEY;

const describeIfKey = HYDRADB_API_KEY ? describe : describe.skip;

if (!HYDRADB_API_KEY) {
	console.warn('HYDRADB_API_KEY not set; skipping live smoke tests');
}

// The endpoints only read `key` from the context; the account-ID hook is
// stubbed so the event logger has nothing to fail on.
// unknown: the live fixture leaves out the rest of the runtime context.
function liveCtx() {
	return {
		key: process.env.HYDRADB_API_KEY!,
		$getAccountId: async () => 'hydradb-live-test',
	} as unknown as HydraDbContext; // unknown: test-side cast; the stub only fakes the fields the endpoints read.
}

describeIfKey('HydraDB live smoke tests', () => {
	const ctx = liveCtx();
	// Set by the databases.list test and reused by the database-scoped
	// ones, so the whole suite stays within six live calls.
	let databaseName: string | undefined;

	it('databases.list returns database names', async () => {
		const result = Outputs.databasesList.parse(await Databases.list(ctx, {}));

		expect(Array.isArray(result.databases)).toBe(true);
		databaseName = result.databases[0];
		if (!databaseName) {
			console.warn(
				'No HydraDB databases on this account; skipping the database-scoped live calls',
			);
		}
	}, 60000);

	it('databases.stats returns chunk counts for the first database', async () => {
		if (!databaseName) return;
		const result = Outputs.databasesStats.parse(
			await Databases.stats(ctx, { database: databaseName }),
		);

		expect(typeof result.database).toBe('string');
	}, 60000);

	it('databases.status returns provisioning status for the first database', async () => {
		if (!databaseName) return;
		const result = Outputs.databasesStatus.parse(
			await Databases.status(ctx, { database: databaseName }),
		);

		expect(typeof result.database).toBe('string');
	}, 60000);

	it('context.list returns a page of sources', async () => {
		if (!databaseName) return;
		const result = Outputs.contextList.parse(
			await Context.list(ctx, {
				database: databaseName,
				page_size: 1,
			}),
		);

		expect(Array.isArray(result.sources)).toBe(true);
	}, 60000);

	it('webhooks.listDeliveries returns deliveries', async () => {
		const result = Outputs.webhooksListDeliveries.parse(
			await Webhooks.listDeliveries(ctx, { limit: 1 }),
		);

		expect(Array.isArray(result.deliveries)).toBe(true);
	}, 60000);

	it('query.search returns ranked chunks for a trivial query', async () => {
		if (!databaseName) return;
		const result = Outputs.querySearch.parse(
			await Query.search(ctx, {
				query: 'test',
				database: databaseName,
				max_results: 1,
			}),
		);

		expect(
			typeof result.result === 'string' || Array.isArray(result.result.chunks),
		).toBe(true);
	}, 60000);
});
