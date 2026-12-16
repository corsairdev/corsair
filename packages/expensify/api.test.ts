import { createCorsair } from 'corsair/core';
import { expensify } from './index';

const partnerUserID = process.env.EXPENSIFY_PARTNER_USER_ID;
const partnerUserSecret = process.env.EXPENSIFY_PARTNER_USER_SECRET;

if (!partnerUserID || !partnerUserSecret)
	process.stderr.write(
		'Skipping Expensify live tests. Set EXPENSIFY_PARTNER_USER_ID and EXPENSIFY_PARTNER_USER_SECRET to enable them.\n',
	);

(partnerUserID && partnerUserSecret ? describe : describe.skip)(
	'Expensify live API',
	() => {
		it('returns documented data', async () => {
			const corsair = createCorsair({
				plugins: [expensify({ partnerUserID, partnerUserSecret })],
			});
			const result = await corsair.expensify.api.policies.list({});
			expect(result).toHaveProperty('policyList');
		});
	},
);
