import { createCorsair } from 'corsair/core';
import { myob } from './index';

const key = process.env.MYOB_ACCESS_TOKEN;
const clientId = process.env.MYOB_CLIENT_ID;
const companyId = process.env.MYOB_COMPANY_ID;

if (!key || !clientId || !companyId) {
	process.stderr.write(
		'Skipping MYOB live tests. Set MYOB_ACCESS_TOKEN, MYOB_CLIENT_ID and MYOB_COMPANY_ID to enable them.\n',
	);
}

(key && clientId && companyId ? describe : describe.skip)(
	'MYOB live API',
	() => {
		it('reads the authorized test company', async () => {
			const corsair = createCorsair({ plugins: [myob({ key, clientId })] });
			const result = await corsair.myob.api.companyFiles.get({
				companyId: String(companyId),
			});
			expect(result).toHaveProperty('CompanyName');
		});
	},
);
