// Live AWeber API reads. Needs AWEBER_ACCESS_TOKEN (an OAuth 2 access token for
// a test AWeber account, from an app registered at labs.aweber.com; tokens last
// about 2 hours); skips with a warning without it. Reads only.
import { createAWeberOperation } from './endpoints';
import type { AWeberContext } from './index';

const key = process.env.AWEBER_ACCESS_TOKEN;

if (!key) {
	process.stderr.write(
		'Skipping live AWeber integration test. Set AWEBER_ACCESS_TOKEN.\n',
	);
}

// The package setup rejects every fetch a test didn't queue; this suite talks
// to AWeber itself.
beforeEach(() => jest.restoreAllMocks());

function context(): AWeberContext {
	return {
		key: key as string,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as AWeberContext;
}

(key ? it : it.skip)(
	'reads the account, its lists and one page of subscribers',
	async () => {
		const accounts = await createAWeberOperation('accounts.list')(
			context(),
			{},
		);
		const accountId = accounts.entries?.[0]?.id;
		expect(accountId).toEqual(expect.any(Number));
		const lists = await createAWeberOperation('lists.list')(context(), {
			accountId: accountId as number,
			size: 1,
		});
		expect(Array.isArray(lists.entries)).toBe(true);
		const listId = lists.entries?.[0]?.id;
		if (typeof listId === 'number') {
			const count = await createAWeberOperation('subscribers.count')(
				context(),
				{
					accountId: accountId as number,
					listId,
				},
			);
			expect(count).toEqual(expect.any(Number));
		}
	},
	30_000,
);
