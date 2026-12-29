// Live Dailybot reads. Needs DAILYBOT_API_KEY (an API key from Settings > Integrations >
// API keys on a paid plan, or a self-registered agent key on any plan); skips with a
// warning without it. Only routes an agent key may call, and nothing that writes.
import { createDailybotOperation } from './endpoints';
import type { DailybotContext } from './index';

const key = process.env.DAILYBOT_API_KEY;

if (!key) {
	process.stderr.write(
		'Skipping live Dailybot integration test. Set DAILYBOT_API_KEY.\n',
	);
}

function context(): DailybotContext {
	return {
		key: key as string,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as DailybotContext;
}

(key ? it : it.skip)(
	"reads the key's user, its organization and the pending check-ins",
	async () => {
		const org = await createDailybotOperation('organization.get')(
			context(),
			{},
		);
		expect(org).toMatchObject({ uuid: expect.any(String) });
		const me = await createDailybotOperation('me.get')(context(), {});
		expect(me).toEqual(expect.any(Object));
		const pending = await createDailybotOperation('checkins.listPending')(
			context(),
			{},
		);
		expect(pending).toEqual(expect.any(Object));
	},
	30_000,
);
