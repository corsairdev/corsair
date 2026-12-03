import type { NocrmContext } from './context';
import { teamsList } from './endpoints';

const key = process.env.NOCRM_API_KEY;
const account = process.env.NOCRM_ACCOUNT;
const live = key && account ? it : it.skip;
if (!key || !account) {
	console.warn('NOCRM_API_KEY is not set; skipping live check');
}

live('calls teams.list', async () => {
	const result = await teamsList({ key } as NocrmContext, {
		account: account ?? '',
	});
	expect(Array.isArray(result.records)).toBe(true);
});
