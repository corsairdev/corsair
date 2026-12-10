import { Memory } from './endpoints';
import type { MnemoverseContext } from './index';

// Live checks against the hosted API. They only read: stats does not use the
// daily quota, and the listing asks for one memory.
const key = process.env.MNEMOVERSE_API_KEY;
const live = key ? it : it.skip;
if (!key)
	process.stderr.write(
		'Skipping Mnemoverse live tests: MNEMOVERSE_API_KEY is unset\n',
	);

describe('Mnemoverse live API', () => {
	const context = { key } as MnemoverseContext;

	live('reads memory stats with a real key', async () => {
		const stats = await Memory.stats(context, {});
		expect(stats.total_atoms).toBeGreaterThanOrEqual(0);
		expect(Array.isArray(stats.domains)).toBe(true);
	});

	live('lists the newest memory', async () => {
		const page = await Memory.recent(context, { limit: 1 });
		expect(page.items.length).toBeLessThanOrEqual(1);
		expect(
			page.next_cursor === null || typeof page.next_cursor === 'string',
		).toBe(true);
	});
});
