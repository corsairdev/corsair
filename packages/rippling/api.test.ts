// Live Rippling reads. Needs RIPPLING_API_TOKEN (an API token from Rippling's Developer app, with the
// companies.read, workers.read and departments.read scopes); skips with a warning without it.
import { createRipplingOperation } from './endpoints';
import type { RipplingContext } from './index';

const key = process.env.RIPPLING_API_TOKEN;

if (!key) {
	process.stderr.write(
		'Skipping live Rippling integration test. Set RIPPLING_API_TOKEN.\n',
	);
}

function context(): RipplingContext {
	return {
		key: key as string,
		options: { authType: 'api_key' },
		db: {},
		$getAccountId: async () => '',
	} as unknown as RipplingContext;
}

(key ? it : it.skip)(
	"reads one page of the token's companies, workers and departments",
	async () => {
		const companies = await createRipplingOperation('companies.list')(
			context(),
			{ limit: 5 },
		);
		expect(Array.isArray(companies.results)).toBe(true);
		const workers = await createRipplingOperation('workers.list')(context(), {
			limit: 5,
		});
		expect(Array.isArray(workers.results)).toBe(true);
		for (const worker of workers.results ?? []) {
			expect(worker).not.toHaveProperty('ssn');
		}
		const departments = await createRipplingOperation('departments.list')(
			context(),
			{ limit: 5 },
		);
		expect(Array.isArray(departments.results)).toBe(true);
	},
	30_000,
);
