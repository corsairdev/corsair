import { createCorsair } from 'corsair/core';
import { tripo } from './index';

const key = process.env.TRIPO_API_KEY;
const live = process.env.TRIPO_LIVE === '1' && key;
if (!live)
	process.stderr.write(
		'Skipping Tripo live tests. Set TRIPO_LIVE=1 and TRIPO_API_KEY to enable them.\n',
	);

(live ? describe : describe.skip)('Tripo live API', () => {
	it('calls account.getBalance', async () => {
		const corsair = createCorsair({ plugins: [tripo({ key })] });
		const result = await corsair.tripo.api.account.getBalance({});
		expect(result).toBeDefined();
	});
});
