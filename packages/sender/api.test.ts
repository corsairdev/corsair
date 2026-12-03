import type { SenderContext } from './context';
import { fieldsList } from './endpoints';

const key = process.env.SENDER_API_KEY;
const live = key ? it : it.skip;
if (!key) {
	console.warn('SENDER_API_KEY is not set; skipping live check');
}

live('calls fields.list', async () => {
	const result = await fieldsList({ key } as SenderContext, {});
	expect(Array.isArray(result.records)).toBe(true);
});
