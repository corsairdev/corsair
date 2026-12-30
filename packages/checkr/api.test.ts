// Live Checkr reads. Needs CHECKR_API_KEY (a secret API key) and CHECKR_ENVIRONMENT (production or
// staging; default staging, where test keys live); skips with a warning without the key.
import { createCheckrOperation } from './endpoints';
import type { CheckrContext } from './index';

const key = process.env.CHECKR_API_KEY;
const environment = process.env.CHECKR_ENVIRONMENT ?? 'staging';

if (!key) {
	process.stderr.write(
		'Skipping live Checkr integration test. Set CHECKR_API_KEY (and CHECKR_ENVIRONMENT=production for live keys).\n',
	);
}

function context(): CheckrContext {
	return {
		key: key as string,
		options: { environment },
		keys: {},
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as CheckrContext;
}

(key ? it : it.skip)(
	'reads the account and one page of packages and candidates',
	async () => {
		const account = await createCheckrOperation('account.get')(context(), {});
		expect(account).toBeDefined();
		const packages = await createCheckrOperation('packages.list')(context(), {
			per_page: 5,
		});
		expect(Array.isArray(packages.data)).toBe(true);
		const candidates = await createCheckrOperation('candidates.list')(
			context(),
			{ per_page: 5 },
		);
		expect(Array.isArray(candidates.data)).toBe(true);
	},
	30_000,
);
