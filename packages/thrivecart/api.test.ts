import { createCorsair } from 'corsair/core';
import { thrivecart } from './index';

const key = process.env.THRIVECART_API_KEY;

if (!key)
	process.stderr.write(
		'Skipping ThriveCart live tests. Set THRIVECART_API_KEY to enable them.\n',
	);

(key ? describe : describe.skip)('ThriveCart live API', () => {
	it('returns documented data', async () => {
		const corsair = createCorsair({ plugins: [thrivecart({ key })] });
		const result = await corsair.thrivecart.api.accounts.ping({});
		expect(result.account_name).toBeDefined();
	});
});
