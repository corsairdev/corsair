// Live SmartRecruiters reads. Needs SMARTRECRUITERS_API_KEY (an API key from the
// Credential Manager of a SmartRecruiters customer account); skips with a warning
// without it.
import { createSmartRecruitersOperation } from './endpoints';
import type { SmartRecruitersContext } from './index';

const key = process.env.SMARTRECRUITERS_API_KEY;

if (!key) {
	process.stderr.write(
		'Skipping live SmartRecruiters integration test. Set SMARTRECRUITERS_API_KEY.\n',
	);
}

function context(): SmartRecruitersContext {
	return {
		key: key as string,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as SmartRecruitersContext;
}

(key ? it : it.skip)(
	"reads the key's user and one page of jobs",
	async () => {
		const me = await createSmartRecruitersOperation('users.getMe')(
			context(),
			{},
		);
		expect(me.id).toEqual(expect.any(String));
		const page = await createSmartRecruitersOperation('jobs.list')(context(), {
			limit: 1,
		});
		expect(Array.isArray(page.content)).toBe(true);
	},
	30_000,
);
