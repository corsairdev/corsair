/**
 * Live smoke tests. CI skips this file by name (`test:live` runs it alone),
 * and it skips itself per product without that product's key.
 * Every read goes through its operation's output schema, so a wrong field
 * type fails here rather than in a caller's code.
 *
 * Run with `HAVEIBEENRANSOM_API_KEY=... BREACHHOUSE_API_KEY=... pnpm --filter @corsair-dev/darkeye test:live`.
 * Read-only and quota-spending: two metered lookups, nothing else. Each key
 * is independent, so either suite can run without the other product's token.
 */
import { Breachhouse, HaveIBeenRansom } from './endpoints';
import type { DarkEyeContext } from './index';

const haveIBeenRansomKey = process.env.HAVEIBEENRANSOM_API_KEY;
const breachHouseKey = process.env.BREACHHOUSE_API_KEY;

const describeHaveIBeenRansom = haveIBeenRansomKey ? describe : describe.skip;
const describeBreachHouse = breachHouseKey ? describe : describe.skip;

if (!haveIBeenRansomKey) {
	// A skipped run must not read as a green one.
	console.warn(
		'HAVEIBEENRANSOM_API_KEY is not set: the live HaveIBeenRansom suite is skipped, not passing.',
	);
}
if (!breachHouseKey) {
	console.warn(
		'BREACHHOUSE_API_KEY is not set: the live Breach House suite is skipped, not passing.',
	);
}

function liveContext(key: string): DarkEyeContext {
	// unknown: a real context also carries the database, hooks and key manager;
	// the endpoints read only `key`, so the fixture is cast at this boundary.
	return { key } as unknown as DarkEyeContext;
}

jest.setTimeout(30_000);

describeHaveIBeenRansom('live HaveIBeenRansom API', () => {
	it('reads a domain page through the output schema', async () => {
		const result = await HaveIBeenRansom.domainLookup(
			liveContext(haveIBeenRansomKey as string) as never,
			{ domain: 'example.com' } as never,
		);

		expect(Array.isArray(result.results ?? [])).toBe(true);
		expect(typeof result.pagination?.current_page).toBe('number');
		expect(JSON.stringify(result)).not.toContain(haveIBeenRansomKey as string);
	});
});

describeBreachHouse('live Breach House API', () => {
	it('searches across sources through the output schema', async () => {
		const result = await Breachhouse.search(
			liveContext(breachHouseKey as string) as never,
			{ query: 'example.com', limit: 5 } as never,
		);

		for (const section of [
			result.ransomware,
			result.breaches,
			result.leads,
			result.stealers,
		]) {
			expect(typeof section?.total).toBe('number');
			expect(Array.isArray(section?.results ?? [])).toBe(true);
		}
		expect(JSON.stringify(result)).not.toContain(breachHouseKey as string);
	});
});
