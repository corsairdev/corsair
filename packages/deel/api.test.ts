// Live Deel reads. Needs DEEL_API_TOKEN (an organization or personal API token from
// Developer Center > Tokens) and DEEL_ENVIRONMENT=sandbox for a sandbox token (default
// production); skips with a warning without the token.
import { createDeelOperation } from './endpoints';
import type { DeelContext } from './index';

const key = process.env.DEEL_API_TOKEN;
const environment =
	process.env.DEEL_ENVIRONMENT === 'sandbox' ? 'sandbox' : 'production';

if (!key) {
	process.stderr.write(
		'Skipping live Deel integration test. Set DEEL_API_TOKEN (and DEEL_ENVIRONMENT=sandbox for a sandbox token).\n',
	);
}

function context(): DeelContext {
	return {
		key: key as string,
		options: { environment, authType: 'api_key' },
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as DeelContext;
}

(key ? it : it.skip)(
	"reads the token's organization, then one page of its contracts and people",
	async () => {
		const organizations = await createDeelOperation('organizations.get')(
			context(),
			{},
		);
		expect(Array.isArray(organizations.data)).toBe(true);
		const contracts = await createDeelOperation('contracts.list')(context(), {
			limit: '5',
		});
		expect(Array.isArray(contracts.data)).toBe(true);
		const people = await createDeelOperation('people.list')(context(), {
			limit: 5,
		});
		expect(Array.isArray(people.data)).toBe(true);
		expect(JSON.stringify(people)).not.toMatch(/"(tax_id|ssn|iban)"/);
	},
	30_000,
);
