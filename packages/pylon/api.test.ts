// Live Pylon reads. Needs PYLON_API_TOKEN (an API token from Settings > Integrations & dev >
// API of a Pylon organization; PYLON_REGION=eu for an EU token made before Pylon added
// region prefixes); skips with a warning without it.
import { createPylonOperation } from './endpoints';
import type { PylonContext } from './index';

const key = process.env.PYLON_API_TOKEN;

if (!key) {
	process.stderr.write(
		'Skipping live Pylon integration test. Set PYLON_API_TOKEN.\n',
	);
}

function context(): PylonContext {
	return {
		key: key as string,
		options: process.env.PYLON_REGION
			? { region: process.env.PYLON_REGION }
			: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as PylonContext;
}

(key ? it : it.skip)(
	"reads the token's organization, the issue statuses and the last month's issues",
	async () => {
		const me = await createPylonOperation('me.get')(context(), {});
		expect(me.data?.id).toEqual(expect.any(String));
		const statuses = await createPylonOperation('issueStatuses.list')(
			context(),
			{},
		);
		expect(Array.isArray(statuses.data)).toBe(true);
		const end = new Date();
		const start = new Date(end.getTime() - 30 * 24 * 60 * 60 * 1000);
		const issues = await createPylonOperation('issues.list')(context(), {
			start_time: start.toISOString().replace(/\.\d{3}Z$/, 'Z'),
			end_time: end.toISOString().replace(/\.\d{3}Z$/, 'Z'),
			limit: 1,
		});
		expect(Array.isArray(issues.data)).toBe(true);
	},
	30_000,
);
