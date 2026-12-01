import type { FormcarryContext } from './context';
import { authVerify } from './endpoints';

const key = process.env.FORMCARRY_API_KEY;
const live = key ? it : it.skip;
if (!key)
	console.warn('FORMCARRY_API_KEY is not set; skipping live account check');

live('reads the account with the configured key', async () => {
	const result = await authVerify({ key } as FormcarryContext, {});
	expect(Array.isArray(result.records)).toBe(true);
});
