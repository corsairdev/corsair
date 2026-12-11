// Live Samsara reads. Needs SAMSARA_API_TOKEN (Settings > API Tokens) and
// SAMSARA_REGION (us, eu or ca; default us); skips with a warning without it.
import { createSamsaraOperation } from './endpoints';
import type { SamsaraContext } from './index';

const key = process.env.SAMSARA_API_TOKEN;
const region = process.env.SAMSARA_REGION ?? 'us';

if (!key) {
	process.stderr.write(
		'Skipping live Samsara integration test. Set SAMSARA_API_TOKEN (and SAMSARA_REGION=eu or ca outside the US).\n',
	);
}

function context(): SamsaraContext {
	return {
		key: key as string,
		options: { region },
		keys: {},
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as SamsaraContext;
}

(key ? it : it.skip)(
	'reads the org, one page of vehicles and of addresses',
	async () => {
		const me = await createSamsaraOperation('organizationInfo.get')(
			context(),
			{},
		);
		expect(me.data?.id).toBeDefined();
		const vehicles = await createSamsaraOperation('vehicles.list')(context(), {
			limit: 5,
		});
		expect(Array.isArray(vehicles.data)).toBe(true);
		const addresses = await createSamsaraOperation('addresses.list')(
			context(),
			{ limit: 5 },
		);
		expect(Array.isArray(addresses.data)).toBe(true);
	},
	30_000,
);
