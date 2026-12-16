// Live Rebrandly API reads. Needs REBRANDLY_API_KEY (an API key from
// app.rebrandly.com/account/api on any Rebrandly account, the free plan
// included); skips with a warning without it. Reads only.
import { createRebrandlyOperation } from './endpoints';
import type { RebrandlyContext } from './index';

const key = process.env.REBRANDLY_API_KEY;

if (!key) {
	process.stderr.write(
		'Skipping live Rebrandly integration test. Set REBRANDLY_API_KEY.\n',
	);
}

// The package's jest setup makes every fetch reject unless a test queues one
// (Y43); this suite calls Rebrandly for real, so it restores fetch first.
beforeEach(() => {
	jest.restoreAllMocks();
});

function context(): RebrandlyContext {
	return {
		key: key as string,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as RebrandlyContext;
}

(key ? it : it.skip)(
	'reads the account, one page of links and the link count',
	async () => {
		const account = await createRebrandlyOperation('account.get')(
			context(),
			{},
		);
		expect(account.id).toEqual(expect.any(String));
		const links = await createRebrandlyOperation('links.list')(context(), {
			limit: 1,
		});
		expect(Array.isArray(links)).toBe(true);
		const count = await createRebrandlyOperation('links.count')(context(), {});
		expect(count.count).toEqual(expect.any(Number));
	},
	30_000,
);
