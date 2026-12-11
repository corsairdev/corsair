import type { DbtcloudContext } from './index';
import { createDbtcloudOperation } from './index';

// Live reads. Needs a dbt Cloud service account token or personal access
// token (Account settings > API tokens), the numeric account id (in the URL
// after /deploy/) and, for an account outside the US multi-tenant region, its
// access URL (Account settings > Access URLs). A Developer plan account works.
const token = process.env.DBTCLOUD_API_KEY;
const accountId = Number(process.env.DBTCLOUD_ACCOUNT_ID);
const accessUrl = process.env.DBTCLOUD_ACCESS_URL;

const live = Boolean(token && Number.isSafeInteger(accountId) && accountId > 0);
if (!live) {
	process.stderr.write(
		'Skipping dbt Cloud live test. Set DBTCLOUD_API_KEY and DBTCLOUD_ACCOUNT_ID (and DBTCLOUD_ACCESS_URL outside cloud.getdbt.com).\n',
	);
}

const ctx = () =>
	({
		key: accessUrl ? JSON.stringify({ key: token, accessUrl }) : token,
		options: {},
		$getAccountId: async () => 'test-account',
	}) as unknown as DbtcloudContext;

(live ? describe : describe.skip)('dbt Cloud live', () => {
	it('reads the account, its projects and its latest runs', async () => {
		const account = await createDbtcloudOperation('accounts.get')(ctx(), {
			account_id: accountId,
		});
		expect(account.data?.id).toBe(accountId);
		const projects = await createDbtcloudOperation('projects.list')(ctx(), {
			account_id: accountId,
			limit: 5,
		});
		expect(Array.isArray(projects.data)).toBe(true);
		const runs = await createDbtcloudOperation('runs.list')(ctx(), {
			account_id: accountId,
			limit: 5,
			order_by: '-id',
		});
		expect(Array.isArray(runs.data)).toBe(true);
	});
});
