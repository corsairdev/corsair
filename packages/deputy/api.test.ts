// Live Deputy reads. Needs DEPUTY_ACCESS_TOKEN (a permanent token from
// https://once.deputy.com/my/oauth_clients or the install's /exec/devapp/oauth_clients) and
// DEPUTY_INSTALL_HOST (the account host, such as acme.na.deputy.com); skips with a warning
// without them.
import { createDeputyOperation } from './endpoints';
import type { DeputyContext } from './index';

const key = process.env.DEPUTY_ACCESS_TOKEN;
const host = process.env.DEPUTY_INSTALL_HOST;
const live = Boolean(key && host);

if (!live) {
	process.stderr.write(
		'Skipping live Deputy integration test. Set DEPUTY_ACCESS_TOKEN and DEPUTY_INSTALL_HOST.\n',
	);
}

function context(): DeputyContext {
	return {
		key: key as string,
		options: { host },
		db: {},
		$getAccountId: async () => '',
	} as unknown as DeputyContext;
}

(live ? it : it.skip)(
	"reads the account's time, the active employees and one location",
	async () => {
		const now = await createDeputyOperation('time.get')(context(), {});
		expect(now).toEqual(
			expect.objectContaining({ timezone: expect.any(String) }),
		);
		const employees = await createDeputyOperation('resource.employee.search')(
			context(),
			{ search: { s1: { field: 'Active', data: true, type: 'eq' } }, max: 5 },
		);
		expect(Array.isArray(employees) && employees.length).toBeGreaterThan(0);
		const unit = await createDeputyOperation('resource.operationalUnit.get')(
			context(),
			{ id: 1 },
		);
		expect(unit).toEqual(expect.objectContaining({ Id: 1 }));
	},
	30_000,
);
