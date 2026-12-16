import { createCorsair } from 'corsair/core';
import { veevavault } from './index';

const key = process.env.VEEVAVAULT_API_KEY;
const domain = process.env.VEEVAVAULT_DOMAIN;

if (!key || !domain)
	process.stderr.write(
		'Skipping Veeva Vault live tests. Set VEEVAVAULT_API_KEY and VEEVAVAULT_DOMAIN to enable them.\n',
	);

(key && domain ? describe : describe.skip)('Veeva Vault live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [veevavault({ key, domain })] });
		const result = await corsair.veevavault.api.account.listVersions({});
		expect(result.responseStatus).toBeDefined();
	});
});
