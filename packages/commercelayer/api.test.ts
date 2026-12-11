// Live Commerce Layer reads. Needs COMMERCELAYER_CLIENT_ID and COMMERCELAYER_CLIENT_SECRET (an
// integration's API credentials, Settings > API credentials > Integration; a test-mode
// integration is enough); skips with a warning without them.
import {
	clearCommercelayerTokens,
	commercelayerAccessToken,
	organizationSlugOf,
} from './client';
import { createCommercelayerOperation } from './endpoints';
import type { CommercelayerContext } from './index';

const clientId = process.env.COMMERCELAYER_CLIENT_ID;
const clientSecret = process.env.COMMERCELAYER_CLIENT_SECRET;
const live = Boolean(clientId && clientSecret);

if (!live) {
	process.stderr.write(
		'Skipping live Commerce Layer integration test. Set COMMERCELAYER_CLIENT_ID and COMMERCELAYER_CLIENT_SECRET.\n',
	);
}

afterAll(() => clearCommercelayerTokens());

(live ? it : it.skip)(
	'signs in, then reads the organization, a page of SKUs and the newest orders',
	async () => {
		const credentials = {
			clientId: clientId as string,
			clientSecret: clientSecret as string,
		};
		const key = await commercelayerAccessToken(credentials);
		expect(organizationSlugOf(key)).toMatch(/^[a-z0-9_-]+$/);
		const context = {
			key,
			options: {
				key: credentials.clientSecret,
				clientId: credentials.clientId,
			},
			db: {},
			$getAccountId: async () => '',
			// `unknown` because a test context fills only the fields the endpoints read.
		} as unknown as CommercelayerContext;
		const organization = await createCommercelayerOperation('organization.get')(
			context,
			{},
		);
		expect(organization).toEqual(
			expect.objectContaining({
				data: expect.objectContaining({ type: 'organization' }),
			}),
		);
		const skus = await createCommercelayerOperation('skus.list')(context, {
			pageSize: 5,
		});
		expect(skus).toEqual(expect.objectContaining({ data: expect.any(Array) }));
		const orders = await createCommercelayerOperation('orders.list')(context, {
			sort: '-created_at',
			pageSize: 5,
		});
		expect(orders).toEqual(
			expect.objectContaining({ data: expect.any(Array) }),
		);
	},
	30_000,
);
