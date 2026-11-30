import type { PaystackContext } from './context';
import { banksList } from './endpoints';

const liveKey = process.env.PAYSTACK_SECRET_KEY;
const live = liveKey ? it : it.skip;
if (!liveKey) {
	console.warn('PAYSTACK_SECRET_KEY is not set; skipping live bank list');
}

live('lists banks with the configured key', async () => {
	const result = await banksList({ key: liveKey } as PaystackContext, {});
	expect(result.status).toBe(true);
	expect(Array.isArray(result.data)).toBe(true);
});
