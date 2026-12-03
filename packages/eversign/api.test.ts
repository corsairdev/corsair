import type { EversignContext } from './context';
import { businessesList } from './endpoints';

const key = process.env.EVERSIGN_API_KEY;
const live = key ? it : it.skip;
if (!key) {
	console.warn('EVERSIGN_API_KEY is not set; skipping live check');
}

live('calls businesses.list', async () => {
	const result = await businessesList({ key } as EversignContext, {});
	expect(Array.isArray(result.records)).toBe(true);
});
