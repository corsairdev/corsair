// Live Salesloft API v2 reads. Needs SALESLOFT_API_KEY (an API key from Salesloft settings, or an
// OAuth access token: both go as a Bearer token); skips with a warning without it.
import { createSalesloftOperation } from './endpoints';
import type { SalesloftContext } from './index';

const key = process.env.SALESLOFT_API_KEY;

if (!key) {
	process.stderr.write(
		'Skipping live Salesloft integration test. Set SALESLOFT_API_KEY.\n',
	);
}

function context(): SalesloftContext {
	return {
		key: key as string,
		options: {},
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as SalesloftContext;
}

(key ? it : it.skip)(
	'reads the signed-in user and one page of people and cadences',
	async () => {
		const me = await createSalesloftOperation('me.get')(context(), {});
		expect(typeof me.data?.id).toBe('number');
		const people = await createSalesloftOperation('people.list')(context(), {
			per_page: 1,
		});
		expect(Array.isArray(people.data)).toBe(true);
		const cadences = await createSalesloftOperation('cadences.list')(
			context(),
			{ per_page: 1 },
		);
		expect(Array.isArray(cadences.data)).toBe(true);
	},
	30_000,
);
