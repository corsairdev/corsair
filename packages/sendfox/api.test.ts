import type { SendfoxContext } from './context';
import { accountMe } from './endpoints';

const key = process.env.SENDFOX_API_KEY;
const live = key ? it : it.skip;
if (!key) {
	console.warn('SENDFOX_API_KEY is not set; skipping live check');
}

live('calls account.me', async () => {
	const result = await accountMe({ key } as SendfoxContext, {});
	expect(Array.isArray(result.records)).toBe(true);
});
