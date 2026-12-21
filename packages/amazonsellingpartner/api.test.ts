// Live Amazon SP-API read. Needs an SP-API app's LWA credentials and a seller's refresh token
// (self-authorization in Seller Central > Develop Apps): AMAZON_SP_CLIENT_ID,
// AMAZON_SP_CLIENT_SECRET, AMAZON_SP_REFRESH_TOKEN, AMAZON_SP_REGION (`na`, `eu` or `fe`) and
// AMAZON_SP_ENVIRONMENT (`sandbox`, the default, or `production`). Skips with a warning without
// them.
import { createAmazonSellingPartnerOperation } from './endpoints';
import type { AmazonSellingPartnerContext } from './index';
import { amazonsellingpartner } from './index';

const clientId = process.env.AMAZON_SP_CLIENT_ID;
const clientSecret = process.env.AMAZON_SP_CLIENT_SECRET;
const refreshToken = process.env.AMAZON_SP_REFRESH_TOKEN;
const region = process.env.AMAZON_SP_REGION || 'na';
const environment = process.env.AMAZON_SP_ENVIRONMENT || 'sandbox';
const live = Boolean(clientId && clientSecret && refreshToken);

if (!live) {
	process.stderr.write(
		'Skipping live Amazon SP-API integration test. Set AMAZON_SP_CLIENT_ID, AMAZON_SP_CLIENT_SECRET and AMAZON_SP_REFRESH_TOKEN (and AMAZON_SP_REGION, AMAZON_SP_ENVIRONMENT).\n',
	);
}

type KeyBuilder = (
	// `unknown` because the test passes only the fields the key builder reads.
	ctx: Record<string, unknown>,
	source: 'endpoint',
) => Promise<string>;

(live ? it : it.skip).each(['oauth_2', 'api_key'] as const)(
	"reads the seller's marketplace participations via %s",
	async (authType) => {
		const plugin = amazonsellingpartner({ authType });
		let accessToken: string | null = null;
		const key = await (plugin.keyBuilder as unknown as KeyBuilder)(
			{
				authType,
				meteredOperationId: 'sellers.getMarketplaceParticipations',
				keys:
					authType === 'api_key'
						? {
								get_api_key: async () => refreshToken,
								get_client_id: async () => clientId,
								get_client_secret: async () => clientSecret,
								get_region: async () => region,
							}
						: {
								get_integration_credentials: async () => ({
									client_id: clientId,
									client_secret: clientSecret,
								}),
								get_access_token: async () => accessToken,
								get_expires_at: async () => null,
								get_refresh_token: async () => refreshToken,
								set_access_token: async (value: string) => {
									accessToken = value;
								},
								set_refresh_token: async () => undefined,
								set_expires_at: async () => undefined,
							},
			},
			'endpoint',
		);
		const answer = await createAmazonSellingPartnerOperation(
			'sellers.getMarketplaceParticipations',
		)(
			{
				key,
				options: { region, environment },
				keys: {},
				db: {},
				$getAccountId: async () => '',
				// `unknown` because a test context fills only the fields the endpoints read.
			} as unknown as AmazonSellingPartnerContext,
			{},
		);
		expect(answer).toEqual(
			expect.objectContaining({ payload: expect.any(Array) }),
		);
	},
	30_000,
);
