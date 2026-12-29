import { createCorsair } from 'corsair/core';
import { finmo } from './index';

const key = process.env.FINMO_API_KEY;
const secret = process.env.FINMO_API_SECRET;

if (!key || !secret)
	process.stderr.write(
		'Skipping Finmo live tests. Set FINMO_API_KEY and FINMO_API_SECRET to enable them.\n',
	);

(key && secret ? describe : describe.skip)('Finmo live API', () => {
	it('lists wallets', async () => {
		const corsair = createCorsair({ plugins: [finmo({ key, secret })] });
		const result = await corsair.finmo.api.wallets.list({ limit: 1, page: 1 });
		expect(result.data).toBeDefined();
	});
});
