import { createCorsair } from 'corsair/core';
import { crustdata } from './index';

const key = process.env.CRUSTDATA_API_KEY?.trim();
if (!key)
	process.stderr.write(
		'Skipping Crustdata live tests. Set CRUSTDATA_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('Crustdata live API', () => {
	it('reads the account balance', async () => {
		const client = createCorsair({ plugins: [crustdata({ key })] });
		const result = await client.crustdata.api.account.getCredits({});
		expect(result).toHaveProperty('account');
	});
});
