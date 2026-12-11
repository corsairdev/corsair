// Live Clio reads. Needs CLIO_ACCESS_TOKEN (an OAuth access token from a Clio developer
// application) and CLIO_REGION (us, eu, ca or au; default us); skips with a warning without it.
import { createClioOperation } from './endpoints';
import type { ClioContext } from './index';

const key = process.env.CLIO_ACCESS_TOKEN;
const region = process.env.CLIO_REGION ?? 'us';

if (!key) {
	process.stderr.write(
		'Skipping live Clio integration test. Set CLIO_ACCESS_TOKEN (and CLIO_REGION=eu, ca or au outside the US).\n',
	);
}

function context(): ClioContext {
	return {
		key: key as string,
		options: { region },
		keys: {},
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as ClioContext;
}

(key ? it : it.skip)(
	'reads the current user and one page of matters and contacts',
	async () => {
		const me = await createClioOperation('users.whoAmI')(context(), {
			fields: 'id,name',
		});
		expect(me.data?.id).toBeDefined();
		const matters = await createClioOperation('matters.list')(context(), {
			fields: 'id,display_number',
			limit: 5,
		});
		expect(Array.isArray(matters.data)).toBe(true);
		const contacts = await createClioOperation('contacts.list')(context(), {
			fields: 'id,name',
			limit: 5,
		});
		expect(Array.isArray(contacts.data)).toBe(true);
	},
	30_000,
);
