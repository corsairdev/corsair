// Live Polar reads. Needs POLAR_ACCESS_TOKEN (an organization access token from Settings >
// Access Tokens) and POLAR_ENVIRONMENT (`sandbox`, the default, or `production`); skips with a
// warning without the token.
import { createPolarOperation } from './endpoints';
import type { PolarContext } from './index';

const key = process.env.POLAR_ACCESS_TOKEN;
const environment = process.env.POLAR_ENVIRONMENT || 'sandbox';
const live = Boolean(key);

if (!live) {
	process.stderr.write(
		'Skipping live Polar integration test. Set POLAR_ACCESS_TOKEN (and POLAR_ENVIRONMENT for production).\n',
	);
}

function context(): PolarContext {
	return {
		key: key as string,
		options: { environment },
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as PolarContext;
}

(live ? it : it.skip)(
	"reads the token's organization, its products and a page of customers",
	async () => {
		const organizations = await createPolarOperation('organizations.list')(
			context(),
			{ limit: 1 },
		);
		expect(organizations).toEqual(
			expect.objectContaining({ items: expect.any(Array) }),
		);
		const products = await createPolarOperation('products.list')(context(), {
			limit: 5,
		});
		expect(products).toEqual(
			expect.objectContaining({
				pagination: expect.objectContaining({ max_page: expect.any(Number) }),
			}),
		);
		const customers = await createPolarOperation('customers.list')(context(), {
			limit: 5,
		});
		expect(customers).toEqual(
			expect.objectContaining({ items: expect.any(Array) }),
		);
	},
	30_000,
);
