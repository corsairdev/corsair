import type { TheOddsApiContext } from './context';
import { sportsList } from './endpoints';

const key = process.env.THE_ODDS_API_KEY;
const live = key ? it : it.skip;
if (!key)
	console.warn('THE_ODDS_API_KEY is not set; skipping live sports list');

live('lists sports with the configured key', async () => {
	const result = await sportsList({ key } as TheOddsApiContext, {});
	expect(Array.isArray(result.events)).toBe(true);
});
