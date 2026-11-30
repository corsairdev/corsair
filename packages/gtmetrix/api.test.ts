import type { GtmetrixContext } from './context';
import { statusGet } from './endpoints';

const key = process.env.GTMETRIX_API_KEY;
const live = key ? it : it.skip;
if (!key)
	console.warn('GTMETRIX_API_KEY is not set; skipping live account status');

live('reads account status with the configured key', async () => {
	const result = await statusGet({ key } as GtmetrixContext, {});
	expect(Array.isArray(result.resources)).toBe(true);
});
