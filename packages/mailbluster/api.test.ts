import type { MailblusterContext } from './context';
import { fieldsList } from './endpoints';

const key = process.env.MAILBLUSTER_API_KEY;
const live = key ? it : it.skip;
if (!key) {
	console.warn('MAILBLUSTER_API_KEY is not set; skipping live check');
}

live('calls fields.list', async () => {
	const result = await fieldsList({ key } as MailblusterContext, {});
	expect(Array.isArray(result.records)).toBe(true);
});
