import type { CrispContext } from './index';
import { createCrispOperation } from './index';

const identifier = process.env.CRISP_TOKEN_IDENTIFIER;
const secret = process.env.CRISP_TOKEN_KEY;
const website = process.env.CRISP_WEBSITE_ID;
const tier = process.env.CRISP_TOKEN_TIER === 'plugin' ? 'plugin' : 'website';
const live = Boolean(identifier && secret && website);
if (!live)
	process.stderr.write(
		'Skipping the live Crisp suite. Set CRISP_TOKEN_IDENTIFIER, CRISP_TOKEN_KEY, and CRISP_WEBSITE_ID.\n',
	);

(live ? describe : describe.skip)('Crisp live API', () => {
	it('reads website details', async () => {
		if (!website) throw new Error('Crisp website ID is unavailable');
		const result = await createCrispOperation('website.get')(
			{
				key: `${identifier}:${secret}`,
				options: { tier },
				$getAccountId: async () => 'live-account',
			} as CrispContext,
			{ website_id: website },
		);
		expect(result?.data?.website_id).toBe(website);
	});
});
