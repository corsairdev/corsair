import type { ShortpixelContext } from './context';
import { accountStatus } from './endpoints';

const key = process.env.SHORTPIXEL_API_KEY;
const live = key ? it : it.skip;
if (!key)
	console.warn('SHORTPIXEL_API_KEY is not set; skipping live API status');

live('reads API status with the configured key', async () => {
	const result = await accountStatus({ key } as ShortpixelContext, {});
	expect(Array.isArray(result.records)).toBe(true);
});
