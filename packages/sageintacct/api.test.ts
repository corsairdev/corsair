// Live Sage Intacct reads. Needs SAGEINTACCT_CLIENT_ID and SAGEINTACCT_CLIENT_SECRET of an
// app subscribed to the company's REST API, and SAGEINTACCT_USERNAME as `userId@companyId`
// (or `userId@companyId|entityId`) of a web services user; skips with a warning without
// them. Reads only.
import { createSageIntacctOperation } from './endpoints';
import type { SageIntacctContext } from './index';
import { sageintacct } from './index';

const clientId = process.env.SAGEINTACCT_CLIENT_ID;
const clientSecret = process.env.SAGEINTACCT_CLIENT_SECRET;
const username = process.env.SAGEINTACCT_USERNAME;
const configured = Boolean(clientId && clientSecret && username);

if (!configured) {
	process.stderr.write(
		'Skipping live Sage Intacct integration test. Set SAGEINTACCT_CLIENT_ID, SAGEINTACCT_CLIENT_SECRET and SAGEINTACCT_USERNAME.\n',
	);
}

const live = configured ? it : it.skip;

async function context(): Promise<SageIntacctContext> {
	const options = { clientId, clientSecret, username };
	// `unknown` because the key builder is read off the plugin object without its generics.
	const build = sageintacct(options).keyBuilder as unknown as (
		ctx: unknown,
		source: string,
	) => Promise<string>;
	const key = await build({ authType: 'api_key', keys: {} }, 'endpoint');
	return {
		key,
		tenantId: 'default',
		options,
		keys: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as SageIntacctContext;
}

describe('Sage Intacct live', () => {
	live(
		'lists classes and queries vendors',
		async () => {
			const ctx = await context();
			const classes = await createSageIntacctOperation(
				'companyConfig.listClasses',
			)(ctx, {});
			expect(
				Array.isArray((classes as { 'ia::result'?: unknown[] })['ia::result']),
			).toBe(true);
			const vendors = await createSageIntacctOperation('core.query')(ctx, {
				object: 'accounts-payable/vendor',
				fields: ['key', 'id', 'name'],
				size: 5,
			});
			expect(
				Array.isArray((vendors as { 'ia::result'?: unknown[] })['ia::result']),
			).toBe(true);
		},
		60_000,
	);
});
