// Live GetResponse API v3 reads. Needs GETRESPONSE_API_KEY (an API key from
// Tools > Integrations and API > API on a standard GetResponse account; keys
// unused for 90 days expire); skips with a warning without it. Reads only.
import { createGetResponseOperation } from './endpoints';
import type { GetResponseContext } from './index';

const key = process.env.GETRESPONSE_API_KEY;

if (!key) {
	process.stderr.write(
		'Skipping live GetResponse integration test. Set GETRESPONSE_API_KEY.\n',
	);
}

function context(): GetResponseContext {
	return {
		key: key as string,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as GetResponseContext;
}

(key ? it : it.skip)(
	'reads the account and one page of lists and contacts',
	async () => {
		const account = await createGetResponseOperation('accounts.get')(
			context(),
			{},
		);
		expect(account.accountId).toEqual(expect.any(String));
		const lists = await createGetResponseOperation('campaigns.list')(
			context(),
			{ perPage: 1 },
		);
		expect(Array.isArray(lists)).toBe(true);
		const contacts = await createGetResponseOperation('contacts.list')(
			context(),
			{ perPage: 1 },
		);
		expect(Array.isArray(contacts)).toBe(true);
	},
	30_000,
);
