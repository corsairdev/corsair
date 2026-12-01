import type { MxtoolboxContext } from './context';
import { usageGet } from './endpoints';

const key = process.env.MXTOOLBOX_API_KEY;
const live = key ? it : it.skip;
if (!key)
	console.warn('MXTOOLBOX_API_KEY is not set; skipping live usage check');

live('reads usage with the configured key', async () => {
	const result = await usageGet({ key } as MxtoolboxContext, {});
	expect(Array.isArray(result.lookups)).toBe(true);
});
