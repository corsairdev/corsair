// Live Gusto reads. Needs GUSTO_ACCESS_TOKEN (a company access token from a
// Gusto app, 2 hours valid) and GUSTO_ENVIRONMENT=demo for a demo-environment
// app (default production); skips with a warning without the token.
import { createGustoOperation } from './endpoints';
import type { GustoContext } from './index';

const key = process.env.GUSTO_ACCESS_TOKEN;
const environment =
	process.env.GUSTO_ENVIRONMENT === 'demo' ? 'demo' : 'production';

if (!key) {
	process.stderr.write(
		'Skipping live Gusto integration test. Set GUSTO_ACCESS_TOKEN (and GUSTO_ENVIRONMENT=demo for a demo app).\n',
	);
}

function context(): GustoContext {
	return {
		key: key as string,
		options: { environment },
		db: {},
		$getAccountId: async () => '',
	} as unknown as GustoContext;
}

(key ? it : it.skip)(
	"reads the token's company, then one page of its employees and departments",
	async () => {
		const info = await createGustoOperation('tokenInfo.get')(context(), {});
		expect(info.resource?.type).toBe('Company');
		const companyId = info.resource?.uuid as string;
		const company = await createGustoOperation('companies.get')(context(), {
			company_id: companyId,
		});
		expect(company.uuid).toBe(companyId);
		expect(company).not.toHaveProperty('ein');
		const employees = await createGustoOperation('employees.list')(context(), {
			company_id: companyId,
			per: 5,
		});
		expect(Array.isArray(employees.data)).toBe(true);
		const departments = await createGustoOperation('departments.list')(
			context(),
			{ company_uuid: companyId },
		);
		expect(Array.isArray(departments)).toBe(true);
	},
	30_000,
);
