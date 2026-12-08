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

const live = key ? it : it.skip;
/**
 * Each read gets its own test and time: the client allows 60 seconds per HTTP
 * attempt and retries a 429 up to three times, honouring Retry-After.
 */
const READ_TIMEOUT_MS = 150_000;

live(
	"reads the token's organization",
	async () => {
		const me = await createPylonOperation('me.get')(context(), {});
		expect(me.data?.id).toEqual(expect.any(String));
	},
	READ_TIMEOUT_MS,
);

live(
	'reads the issue statuses',
	async () => {
		const statuses = await createPylonOperation('issueStatuses.list')(
			context(),
			{},
		);
		expect(Array.isArray(statuses.data)).toBe(true);
	},
	READ_TIMEOUT_MS,
);

live(
	"reads the last month's issues",
	async () => {
		const end = new Date();
		const start = new Date(end.getTime() - 30 * 24 * 60 * 60 * 1000);
		const issues = await createPylonOperation('issues.list')(context(), {
			start_time: start.toISOString().replace(/\.\d{3}Z$/, 'Z'),
			end_time: end.toISOString().replace(/\.\d{3}Z$/, 'Z'),
			limit: 1,
		});
		expect(Array.isArray(issues.data)).toBe(true);
	},
	READ_TIMEOUT_MS,
);
