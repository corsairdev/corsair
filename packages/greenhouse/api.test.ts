import { createHarvestTokenResolver } from './auth';
import { createGreenhouseOperation } from './endpoints';
import type { GreenhouseContext } from './index';

const clientId = process.env.GREENHOUSE_CLIENT_ID;
const clientSecret = process.env.GREENHOUSE_CLIENT_SECRET;
const userId = process.env.GREENHOUSE_USER_ID;
const boardToken = process.env.GREENHOUSE_BOARD_TOKEN;
const hasHarvest = Boolean(clientId && clientSecret);

if (!hasHarvest)
	process.stderr.write(
		'Skipping live Harvest integration test. Set GREENHOUSE_CLIENT_ID and GREENHOUSE_CLIENT_SECRET.\n',
	);
if (!boardToken)
	process.stderr.write(
		'Skipping live Job Board integration test. Set GREENHOUSE_BOARD_TOKEN.\n',
	);

function context(key: string): GreenhouseContext {
	return {
		key,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as GreenhouseContext;
}

(hasHarvest ? it : it.skip)(
	'reads one Harvest v3 jobs page',
	async () => {
		const key = await createHarvestTokenResolver()('test', {
			clientId: clientId as string,
			clientSecret: clientSecret as string,
			userId,
		});
		const page = await createGreenhouseOperation('jobs.list')(context(key), {
			per_page: 1,
		});
		expect(Array.isArray(page.items)).toBe(true);
	},
	30_000,
);

(boardToken ? it : it.skip)(
	'reads a public Job Board',
	async () => {
		const result = await createGreenhouseOperation('boards.get')(context(''), {
			board_token: boardToken as string,
		});
		expect(result).toEqual(
			expect.objectContaining({ name: expect.any(String) }),
		);
	},
	30_000,
);
