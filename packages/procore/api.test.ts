// Live Procore reads. Needs PROCORE_ACCESS_TOKEN (a user's OAuth access token
// or a service account's, 90 minutes valid), PROCORE_COMPANY_ID, and
// PROCORE_ENVIRONMENT=sandbox for a Developer Sandbox app (default production);
// skips with a warning without the token.
import { createProcoreOperation } from './endpoints';
import type { ProcoreContext } from './index';

const key = process.env.PROCORE_ACCESS_TOKEN;
const company = process.env.PROCORE_COMPANY_ID;
const environment =
	process.env.PROCORE_ENVIRONMENT === 'sandbox' ? 'sandbox' : 'production';

if (!key || !company) {
	process.stderr.write(
		'Skipping live Procore integration test. Set PROCORE_ACCESS_TOKEN and PROCORE_COMPANY_ID (and PROCORE_ENVIRONMENT=sandbox for a Developer Sandbox app).\n',
	);
}

function context(): ProcoreContext {
	return {
		key: key as string,
		options: { environment },
		keys: { get_company_id: async () => company ?? null },
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as ProcoreContext;
}

(key && company ? it : it.skip)(
	'reads the user, their companies and one page of the company projects',
	async () => {
		const me = await createProcoreOperation('me.get')(context(), {});
		expect(me.id).toBeDefined();
		const companies = await createProcoreOperation('companies.list')(
			context(),
			{ per_page: 10 },
		);
		expect(Array.isArray(companies.data)).toBe(true);
		const projects = await createProcoreOperation('projects.list')(context(), {
			company_id: Number(company),
			per_page: 5,
		});
		expect(Array.isArray(projects.data)).toBe(true);
	},
	30_000,
);
