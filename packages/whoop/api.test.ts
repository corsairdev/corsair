// Live WHOOP reads. Needs WHOOP_ACCESS_TOKEN (an OAuth access token with the
// read scopes from your own WHOOP app); skips with a warning without it.
import { createWhoopOperation } from './endpoints';
import type { WhoopContext } from './index';

const key = process.env.WHOOP_ACCESS_TOKEN;

if (!key) {
	process.stderr.write(
		'Skipping live WHOOP integration test. Set WHOOP_ACCESS_TOKEN.\n',
	);
}

function context(): WhoopContext {
	return {
		key: key as string,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as WhoopContext;
}

(key ? it : it.skip)(
	"reads the member's profile and one page of cycles and sleeps",
	async () => {
		const profile = await createWhoopOperation('profile.get')(context(), {});
		expect(typeof profile.user_id).toBe('number');
		const cycles = await createWhoopOperation('cycles.list')(context(), {
			limit: 5,
		});
		expect(Array.isArray(cycles.records)).toBe(true);
		const sleeps = await createWhoopOperation('sleeps.list')(context(), {
			limit: 5,
		});
		expect(Array.isArray(sleeps.records)).toBe(true);
	},
	30_000,
);
